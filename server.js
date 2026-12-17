require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const nodemailer = require('nodemailer');
const cron = require('node-cron');

const app = express();
const PORT = process.env.PORT || 3000;
const ONEWAY_THRESHOLD = Number(process.env.ONEWAY_THRESHOLD || 200);
const ROUNDTRIP_THRESHOLD = Number(process.env.ROUNDTRIP_THRESHOLD || 400);
const SMTP_FROM = process.env.SMTP_FROM || 'NY-Ben Gurion Corridor <noreply@nytlvcorridor.com>';
const SERPAPI_KEY = process.env.SERPAPI_KEY || '';
const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY || '';
const AERODATABOX_HOST = process.env.AERODATABOX_HOST || 'aerodatabox.p.rapidapi.com';

const CORRIDOR_AIRPORTS = new Set(['JFK', 'EWR', 'TLV']);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- Simple In-Memory Cache (protects API quotas) ---
const cache = new Map();
function getCache(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}
function setCache(key, data, ttlMs) {
  cache.set(key, { data, expiresAt: Date.now() + ttlMs });
}

// --- SQLite Database Setup ---
const db = new Database(path.join(__dirname, 'corridor.db'));
db.exec(`
  CREATE TABLE IF NOT EXISTS subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    ny_airport TEXT NOT NULL DEFAULT 'Both JFK & EWR',
    tickets_needed TEXT NOT NULL DEFAULT '1 Ticket',
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS flight_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pnr TEXT UNIQUE NOT NULL,
    email TEXT NOT NULL,
    passengers INTEGER NOT NULL,
    passenger_names TEXT NOT NULL,
    cabin TEXT NOT NULL,
    outbound_json TEXT NOT NULL,
    return_json TEXT,
    total_price INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS alert_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    deal_key TEXT UNIQUE NOT NULL,
    route TEXT NOT NULL,
    trip_type TEXT NOT NULL,
    price INTEGER NOT NULL,
    recipients_count INTEGER NOT NULL,
    sent_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

// --- Nodemailer Transporter (No-Reply) ---
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 465),
  secure: process.env.SMTP_SECURE !== 'false',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// --- Health Check ---
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    liveFaresConfigured: Boolean(SERPAPI_KEY),
    liveTrackingConfigured: Boolean(RAPIDAPI_KEY)
  });
});

// --- LIVE FARES: SerpApi Google Flights ---
app.get('/api/live-fares', async (req, res) => {
  if (!SERPAPI_KEY) {
    return res.status(503).json({ source: 'unavailable', error: 'SERPAPI_KEY is not configured on server.' });
  }

  const dep = String(req.query.dep || 'JFK').toUpperCase();
  const arr = String(req.query.arr || 'TLV').toUpperCase();
  const outbound = String(req.query.outbound || '').trim();
  const returnDate = String(req.query.return || '').trim();
  const adults = Math.min(Math.max(Number(req.query.adults || 1), 1), 9);
  const travelClass = String(req.query.cabin || '1'); // 1=Econ, 2=Prem, 3=Biz
  const tripType = returnDate ? '1' : '2'; // 1=Round-trip, 2=One-way

  if (!outbound) {
    return res.status(400).json({ error: 'outbound date (YYYY-MM-DD) is required.' });
  }

  const cacheKey = `fares:${dep}:${arr}:${outbound}:${returnDate}:${adults}:${travelClass}`;
  const cached = getCache(cacheKey);
  if (cached) return res.json({ ...cached, cached: true });

  try {
    const params = new URLSearchParams({
      engine: 'google_flights',
      departure_id: dep,
      arrival_id: arr,
      outbound_date: outbound,
      type: tripType,
      travel_class: travelClass,
      adults: String(adults),
      stops: '1', // Nonstop only
      currency: 'USD',
      hl: 'en',
      api_key: SERPAPI_KEY
    });
    if (returnDate) params.set('return_date', returnDate);

    const apiRes = await fetch(`https://serpapi.com/search.json?${params.toString()}`);
    if (!apiRes.ok) {
      return res.status(apiRes.status).json({ error: 'Failed to fetch live fares from SerpApi.' });
    }
    const data = await apiRes.json();
    const rawFlights = [...(data.best_flights || []), ...(data.other_flights || [])];

    const fares = rawFlights.map(item => {
      const leg = item.flights && item.flights[0] ? item.flights[0] : {};
      return {
        airline: leg.airline || 'Unknown',
        flightNum: leg.flight_number || '',
        depAirport: leg.departure_airport?.id || dep,
        arrAirport: leg.arrival_airport?.id || arr,
        depTime: leg.departure_airport?.time || '',
        arrTime: leg.arrival_airport?.time || '',
        durationMin: item.total_duration || leg.duration || 0,
        aircraft: leg.airplane || '',
        priceTotal: item.price || null,
        pricePerTicket: item.price ? Math.round(item.price / adults) : null
      };
    }).filter(f => f.priceTotal !== null);

    const payload = {
      source: 'live',
      fetchedAt: new Date().toISOString(),
      dep,
      arr,
      outbound,
      returnDate: returnDate || null,
      adults,
      priceInsights: data.price_insights || null,
      fares
    };

    setCache(cacheKey, payload, 30 * 60 * 1000); // 30 minutes
    res.json(payload);
  } catch (err) {
    console.error('[LIVE FARES ERROR]', err);
    res.status(500).json({ error: 'Error fetching live fares.' });
  }
});

// --- LIVE SCHEDULES: AeroDataBox via RapidAPI ---
app.get('/api/live-schedules', async (req, res) => {
  if (!RAPIDAPI_KEY) {
    return res.status(503).json({ source: 'unavailable', error: 'RAPIDAPI_KEY is not configured on server.' });
  }

  const airport = String(req.query.airport || 'TLV').toUpperCase();
  if (!CORRIDOR_AIRPORTS.has(airport)) {
    return res.status(400).json({ error: 'Airport must be JFK, EWR, or TLV.' });
  }

  const cacheKey = `sched:${airport}`;
  const cached = getCache(cacheKey);
  if (cached) return res.json({ ...cached, cached: true });

  try {
    const now = new Date();
    const later = new Date(now.getTime() + 12 * 60 * 60 * 1000);
    const fmt = d => d.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm

    const url = `https://${AERODATABOX_HOST}/flights/airports/iata/${airport}/${fmt(now)}/${fmt(later)}?withLeg=true&withCancelled=true&withCodeshared=false&withCargo=false&withPrivate=false`;
    const apiRes = await fetch(url, {
      headers: {
        'X-RapidAPI-Key': RAPIDAPI_KEY,
        'X-RapidAPI-Host': AERODATABOX_HOST
      }
    });

    if (!apiRes.ok) {
      return res.status(apiRes.status).json({ error: 'Failed to fetch live schedule from AeroDataBox.' });
    }
    const data = await apiRes.json();

    const filterCorridor = (list, type) => (list || [])
      .filter(f => {
        const other = type === 'departure' ? f.arrival?.airport?.iata : f.departure?.airport?.iata;
        return other && CORRIDOR_AIRPORTS.has(other);
      })
      .map(f => ({
        flightNum: f.number || '',
        airline: f.airline?.name || '',
        status: f.status || 'Unknown',
        aircraft: f.aircraft?.model || '',
        depAirport: type === 'departure' ? airport : f.departure?.airport?.iata,
        arrAirport: type === 'departure' ? f.arrival?.airport?.iata : airport,
        depScheduled: f.departure?.scheduledTime?.local || '',
        depRevised: f.departure?.revisedTime?.local || '',
        depTerminal: f.departure?.terminal || '',
        depGate: f.departure?.gate || '',
        arrScheduled: f.arrival?.scheduledTime?.local || '',
        arrRevised: f.arrival?.revisedTime?.local || '',
        arrTerminal: f.arrival?.terminal || ''
      }));

    const payload = {
      source: 'live',
      airport,
      fetchedAt: new Date().toISOString(),
      departures: filterCorridor(data.departures, 'departure'),
      arrivals: filterCorridor(data.arrivals, 'arrival')
    };

    setCache(cacheKey, payload, 15 * 60 * 1000); // 15 minutes
    res.json(payload);
  } catch (err) {
    console.error('[LIVE SCHEDULES ERROR]', err);
    res.status(500).json({ error: 'Error fetching live schedules.' });
  }
});

// --- LIVE IN-FLIGHT TRACKER: AeroDataBox via RapidAPI ---
app.get('/api/track/:flightNum', async (req, res) => {
  if (!RAPIDAPI_KEY) {
    return res.status(503).json({ source: 'unavailable', error: 'RAPIDAPI_KEY is not configured on server.' });
  }

  const flightNum = String(req.params.flightNum || '').replace(/\s+/g, '').toUpperCase();
  const dateLocal = String(req.query.date || new Date().toISOString().slice(0, 10));

  if (!/^[A-Z0-9]{3,8}$/.test(flightNum)) {
    return res.status(400).json({ error: 'Invalid flight number (e.g. LY2, UA84, DL248).' });
  }

  const cacheKey = `track:${flightNum}:${dateLocal}`;
  const cached = getCache(cacheKey);
  if (cached) return res.json({ ...cached, cached: true });

  try {
    const url = `https://${AERODATABOX_HOST}/flights/number/${encodeURIComponent(flightNum)}/${dateLocal}?withAircraftImage=false&withLocation=true&withFlightPlan=false`;
    const apiRes = await fetch(url, {
      headers: {
        'X-RapidAPI-Key': RAPIDAPI_KEY,
        'X-RapidAPI-Host': AERODATABOX_HOST
      }
    });

    if (apiRes.status === 204 || apiRes.status === 404) {
      return res.status(404).json({ error: `No tracking data found for ${flightNum} on ${dateLocal}.` });
    }
    if (!apiRes.ok) {
      return res.status(apiRes.status).json({ error: 'Failed to fetch live tracking data.' });
    }

    const list = await apiRes.json();
    const f = Array.isArray(list) ? list[0] : list;
    if (!f) {
      return res.status(404).json({ error: `Flight ${flightNum} not found.` });
    }

    const payload = {
      source: 'live',
      fetchedAt: new Date().toISOString(),
      flightNum: f.number || flightNum,
      airline: f.airline?.name || '',
      status: f.status || 'Unknown',
      aircraft: f.aircraft?.model || '',
      registration: f.aircraft?.reg || '',
      departure: {
        airport: f.departure?.airport?.iata || '',
        name: f.departure?.airport?.name || '',
        terminal: f.departure?.terminal || '',
        gate: f.departure?.gate || '',
        scheduled: f.departure?.scheduledTime?.local || '',
        revised: f.departure?.revisedTime?.local || '',
        runway: f.departure?.runwayTime?.local || ''
      },
      arrival: {
        airport: f.arrival?.airport?.iata || '',
        name: f.arrival?.airport?.name || '',
        terminal: f.arrival?.terminal || '',
        gate: f.arrival?.gate || '',
        baggageBelt: f.arrival?.baggageBelt || '',
        scheduled: f.arrival?.scheduledTime?.local || '',
        revised: f.arrival?.revisedTime?.local || '',
        runway: f.arrival?.runwayTime?.local || ''
      },
      location: f.location ? {
        lat: f.location.lat,
        lon: f.location.lon,
        altitudeFt: f.location.altitude?.feet ?? null,
        groundSpeedKts: f.location.groundSpeed?.kt ?? null,
        trueTrackDeg: f.location.trueTrack?.deg ?? null,
        reportedAt: f.location.reportedAtUtc || null
      } : null
    };

    setCache(cacheKey, payload, 60 * 1000); // 60 seconds
    res.json(payload);
  } catch (err) {
    console.error('[LIVE TRACK ERROR]', err);
    res.status(500).json({ error: 'Error tracking flight.' });
  }
});

// --- Subscribers & Flight Requests ---
app.post('/api/subscribers', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const nyAirport = String(req.body.airport || 'Both JFK & EWR').trim();
  const ticketsNeeded = String(req.body.tickets || '1 Ticket').trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Valid email address is required.' });
  }

  db.prepare(`
    INSERT INTO subscribers (email, ny_airport, tickets_needed, active)
    VALUES (?, ?, ?, 1)
    ON CONFLICT(email) DO UPDATE SET
      ny_airport = excluded.ny_airport,
      tickets_needed = excluded.tickets_needed,
      active = 1
  `).run(email, nyAirport, ticketsNeeded);

  return res.status(201).json({
    ok: true,
    message: 'Subscribed to NY–Ben Gurion Corridor Crazy Deals.',
    rule: { oneWayUnder: ONEWAY_THRESHOLD, roundTripUnder: ROUNDTRIP_THRESHOLD }
  });
});

app.post('/api/requests', (req, res) => {
  const { pnr, email, passengers, passengerNames, cabin, outbound, returnFlight, totalPrice } = req.body || {};
  if (!email || !outbound || !pnr) {
    return res.status(400).json({ error: 'Missing required flight request fields.' });
  }
  db.prepare(`
    INSERT INTO flight_requests (pnr, email, passengers, passenger_names, cabin, outbound_json, return_json, total_price)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    String(pnr),
    String(email).trim().toLowerCase(),
    Number(passengers || 1),
    JSON.stringify(passengerNames || []),
    String(cabin || 'economy'),
    JSON.stringify(outbound),
    returnFlight ? JSON.stringify(returnFlight) : null,
    Number(totalPrice || 0)
  );
  res.status(201).json({ ok: true, pnr });
});

app.get('/api/subscribers/count', (req, res) => {
  const row = db.prepare('SELECT COUNT(*) AS count FROM subscribers WHERE active = 1').get();
  res.json({ activeSubscribers: row.count });
});

app.get('/api/unsubscribe', (req, res) => {
  const email = String(req.query.email || '').trim().toLowerCase();
  if (email) {
    db.prepare('UPDATE subscribers SET active = 0 WHERE email = ?').run(email);
  }
  res.send('<h2>You have been unsubscribed from NY–Ben Gurion Corridor Crazy Deals.</h2>');
});

// --- Automated Crazy Deal Dispatcher ---
function isCrazyDeal(deal) {
  if (deal.tripType === 'oneway' && deal.price < ONEWAY_THRESHOLD) return true;
  if (deal.tripType === 'roundtrip' && deal.price < ROUNDTRIP_THRESHOLD) return true;
  return false;
}

async function processDealsAndNotify(deals) {
  const qualifying = deals.filter(isCrazyDeal);
  if (!qualifying.length) return { dispatched: 0, dealsChecked: deals.length };

  let dispatched = 0;
  for (const deal of qualifying) {
    const dealKey = `${deal.route}_${deal.tripType}_${deal.departDate}_${deal.price}`;
    if (db.prepare('SELECT id FROM alert_logs WHERE deal_key = ?').get(dealKey)) continue;

    const subs = db.prepare(`
      SELECT email FROM subscribers
      WHERE active = 1
        AND (ny_airport = 'Both JFK & EWR' OR ny_airport LIKE ?)
    `).all(`%${deal.nyAirport}%`);
    if (!subs.length) continue;

    const subject = `CRAZY DEAL: ${deal.route} $${deal.price} (${deal.tripType === 'oneway' ? 'One-Way' : 'Round-Trip'})`;
    const htmlBody = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:16px;">
        <h2 style="color:#0B192C;margin:0 0 8px;">New York–Ben Gurion Corridor Alert</h2>
        <p style="color:#475569;font-size:14px;margin:0 0 16px;">A Shabbos-observant fare just dropped below our Crazy Deal threshold:</p>
        <div style="background:#0B192C;color:#fff;padding:16px;border-radius:12px;margin-bottom:16px;">
          <div style="font-size:12px;color:#FBBF24;font-weight:700;text-transform:uppercase;">${deal.airline} · ${deal.flightNum}</div>
          <div style="font-size:20px;font-weight:800;margin:4px 0;">${deal.route} — $${deal.price}</div>
          <div style="font-size:13px;color:#cbd5e1;">${deal.tripType === 'oneway' ? 'One-Way' : 'Round-Trip'} · Depart ${deal.departDate}${deal.returnDate ? ' · Return ' + deal.returnDate : ''}</div>
        </div>
        <p style="font-size:12px;color:#64748b;">Sent automatically from an unmonitored no-reply address.</p>
      </div>
    `;

    if (process.env.SMTP_HOST && process.env.SMTP_PASS) {
      await transporter.sendMail({
        from: SMTP_FROM,
        to: SMTP_FROM,
        bcc: subs.map(s => s.email),
        subject,
        text: `${deal.route} dropped to $${deal.price} (${deal.tripType}) on ${deal.airline} ${deal.flightNum} departing ${deal.departDate}.`,
        html: htmlBody
      });
    } else {
      console.log(`[DRY-RUN EMAIL] From: ${SMTP_FROM} | To ${subs.length} subscribers | ${subject}`);
    }

    db.prepare(`
      INSERT INTO alert_logs (deal_key, route, trip_type, price, recipients_count)
      VALUES (?, ?, ?, ?, ?)
    `).run(dealKey, deal.route, deal.tripType, deal.price, subs.length);
    dispatched++;
  }

  return { dispatched, dealsChecked: deals.length };
}

app.post('/api/deals/check', async (req, res) => {
  const token = req.headers['x-admin-token'];
  if (process.env.ADMIN_TOKEN && token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    const result = await processDealsAndNotify(Array.isArray(req.body.deals) ? req.body.deals : []);
    res.json({ ok: true, ...result });
  } catch (err) {
    console.error('Error dispatching deal emails:', err);
    res.status(500).json({ error: 'Failed to process deals.' });
  }
});

// Check live SerpApi corridor deals every 6 hours (conserves free tier quota)
cron.schedule('0 */6 * * *', async () => {
  if (!SERPAPI_KEY) return;
  const checkDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  console.log(`[CRON] Checking live JFK/EWR -> TLV one-way fares for ${checkDate}...`);
  const found = [];
  for (const nyAirport of ['JFK', 'EWR']) {
    try {
      const params = new URLSearchParams({
        engine: 'google_flights', departure_id: nyAirport, arrival_id: 'TLV',
        outbound_date: checkDate, type: '2', stops: '1', currency: 'USD', hl: 'en', api_key: SERPAPI_KEY
      });
      const r = await fetch(`https://serpapi.com/search.json?${params.toString()}`);
      if (!r.ok) continue;
      const d = await r.json();
      const first = (d.best_flights || d.other_flights || [])[0];
      const leg = first?.flights?.[0];
      if (first?.price && leg) {
        found.push({
          route: `${nyAirport} → TLV`, nyAirport, tripType: 'oneway', price: first.price,
          airline: leg.airline || '', flightNum: leg.flight_number || '', departDate: checkDate
        });
      }
    } catch (err) {
      console.error(`[CRON] ${nyAirport} fetch failed:`, err.message);
    }
  }
  if (found.length) await processDealsAndNotify(found);
});

app.listen(PORT, () => {
  console.log(`NY–Ben Gurion Corridor server running on http://localhost:${PORT}`);
});