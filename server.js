require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const {
  DAY_NAMES,
  FLIGHTS,
  CRAZY_DEALS,
  addDaysStr,
  isFlightObservant,
  calcFlightPricing,
  getMatchingFlights
} = require('./data/flights');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, 'data', 'db.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function readDb() {
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  } catch {
    return { bookings: [], dealAlerts: [] };
  }
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'ny-ben-gurion-corridor', timestamp: new Date().toISOString() });
});

app.get('/api/schedules', (req, res) => {
  const { dir = 'NY_TLV', airport = 'ALL', airline = 'ALL', day = 'ALL' } = req.query;
  const REP_DATES = ['2026-12-20','2026-12-21','2026-12-22','2026-12-23','2026-12-24','2026-12-25','2026-12-26'];

  const rows = FLIGHTS.filter(f => {
    if (f.dir !== dir) return false;
    if (airport !== 'ALL' && f.nyAirport !== airport) return false;
    if (airline !== 'ALL' && f.airline !== airline) return false;
    if (day !== 'ALL') {
      const dIdx = Number(day);
      if (!f.days.includes(dIdx) || !isFlightObservant(f, REP_DATES[dIdx])) return false;
    } else {
      if (!f.days.some(dIdx => isFlightObservant(f, REP_DATES[dIdx]))) return false;
    }
    return true;
  })
    .map(f => ({
      ...f,
      observantDays: f.days.filter(dIdx => isFlightObservant(f, REP_DATES[dIdx])).map(d => DAY_NAMES[d])
    }))
    .sort((a, b) => a.dep.localeCompare(b.dep));

  res.json({ count: rows.length, schedules: rows });
});

app.get('/api/search', (req, res) => {
  const {
    dir = 'NY_TLV',
    airport = 'ALL',
    departDate = '2027-01-11',
    passengers = '2',
    cabin = 'economy',
    airline = 'ALL',
    sortBy = 'cheapest'
  } = req.query;

  const pax = Math.max(1, Math.min(9, Number(passengers) || 1));

  const flights = getMatchingFlights(dir, airport, departDate, airline).map(f => ({
    ...f,
    pricing: calcFlightPricing(f, departDate, pax, cabin)
  }));

  if (sortBy === 'cheapest') flights.sort((a, b) => a.pricing.total - b.pricing.total);
  else if (sortBy === 'fastest') flights.sort((a, b) => a.durMin - b.durMin);
  else if (sortBy === 'earliest') flights.sort((a, b) => a.dep.localeCompare(b.dep));

  const matrix = [];
  for (let i = -3; i < 11; i++) {
    const dStr = addDaysStr(departDate, i);
    if (dStr < '2026-12-16') continue;
    const dayFlights = getMatchingFlights(dir, airport, dStr, 'ALL');
    const jfkFlights = getMatchingFlights(dir, 'JFK', dStr, 'ALL');
    const ewrFlights = getMatchingFlights(dir, 'EWR', dStr, 'ALL');
    matrix.push({
      date: dStr,
      minTotal: dayFlights.length ? Math.min(...dayFlights.map(f => calcFlightPricing(f, dStr, pax, cabin).total)) : null,
      minJfk: jfkFlights.length ? Math.min(...jfkFlights.map(f => calcFlightPricing(f, dStr, pax, cabin).avgPerTicket)) : null,
      minEwr: ewrFlights.length ? Math.min(...ewrFlights.map(f => calcFlightPricing(f, dStr, pax, cabin).avgPerTicket)) : null
    });
  }

  res.json({ departDate, passengers: pax, cabin, flights, matrix });
});

app.get('/api/deals', (req, res) => {
  res.json({ deals: CRAZY_DEALS });
});

app.post('/api/deals/subscribe', (req, res) => {
  const { email, airport, tickets, maxPrice, freq } = req.body || {};
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email address is required.' });
  }
  const db = readDb();
  const entry = {
    id: 'ALERT-' + Date.now(),
    email: email.trim(),
    airport: airport || 'Both JFK & EWR',
    tickets: tickets || '1 Ticket',
    maxPrice: Number(maxPrice) || 850,
    freq: freq || 'Instant Flash Alerts',
    createdAt: new Date().toISOString()
  };
  db.dealAlerts.push(entry);
  writeDb(db);
  res.status(201).json({ status: 'subscribed', alert: entry });
});

app.post('/api/bookings', (req, res) => {
  const { email, passengers, passengerNames, outbound, returnFlight, total, cabin } = req.body || {};
  if (!email || !outbound) {
    return res.status(400).json({ error: 'Email and outbound flight selection are required.' });
  }
  const pnr = 'NYTLV-' + Math.random().toString(36).substring(2, 7).toUpperCase();
  const db = readDb();
  const record = {
    pnr,
    email: email.trim(),
    passengers: Number(passengers) || 1,
    passengerNames: Array.isArray(passengerNames) ? passengerNames : [],
    cabin: cabin || 'economy',
    outbound,
    returnFlight: returnFlight || null,
    total: Number(total) || 0,
    createdAt: new Date().toISOString()
  };
  db.bookings.push(record);
  writeDb(db);
  res.status(201).json({ status: 'confirmed', booking: record });
});

app.get('/api/bookings/:pnr', (req, res) => {
  const db = readDb();
  const found = db.bookings.find(b => b.pnr.toUpperCase() === req.params.pnr.toUpperCase());
  if (!found) return res.status(404).json({ error: 'Booking not found.' });
  res.json({ booking: found });
});

app.listen(PORT, () => {
  console.log(`NY-Ben Gurion Corridor server running on http://localhost:${PORT}`);
});
