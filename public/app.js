// --- Grounded Corridor Flight Dataset ---
    const FLIGHTS = [
      // NY -> TLV
      { id: '6H974', dir: 'NY_TLV', airline: 'Israir', code: '6H', num: '6H 974', nyAirport: 'JFK', nyTerm: 'T4', tlvTerm: 'T3', dep: '00:30', arr: '18:10', nextDay: false, durMin: 640, aircraft: 'Airbus A330-200', days: [0,1,2,3,4,6], baseFare: 454, promoSeats: 3 },
      { id: 'LY14', dir: 'NY_TLV', airline: 'El Al', code: 'LY', num: 'LY 14', nyAirport: 'JFK', nyTerm: 'T4', tlvTerm: 'T3', dep: '01:50', arr: '19:05', nextDay: false, durMin: 615, aircraft: 'Boeing 787-9', days: [0,1,2,3,4], baseFare: 535, promoSeats: 4 },
      { id: 'LY28', dir: 'NY_TLV', airline: 'El Al', code: 'LY', num: 'LY 28', nyAirport: 'EWR', nyTerm: 'Term B', tlvTerm: 'T3', dep: '13:15', arr: '06:30', nextDay: true, durMin: 615, aircraft: 'Boeing 787-9', days: [0,1,2,3,4], baseFare: 545, promoSeats: 5 },
      { id: 'LY10', dir: 'NY_TLV', airline: 'El Al', code: 'LY', num: 'LY 10', nyAirport: 'JFK', nyTerm: 'T4', tlvTerm: 'T3', dep: '13:30', arr: '06:45', nextDay: true, durMin: 615, aircraft: 'Boeing 787-9', days: [0,1,2,3,4], baseFare: 525, promoSeats: 4 },
      { id: '6H972', dir: 'NY_TLV', airline: 'Israir', code: '6H', num: '6H 972', nyAirport: 'JFK', nyTerm: 'T4', tlvTerm: 'T3', dep: '14:30', arr: '08:10', nextDay: true, durMin: 640, aircraft: 'Airbus A330-200', days: [0,1,2,3,4,6], baseFare: 468, promoSeats: 2 },
      { id: 'DL248', dir: 'NY_TLV', airline: 'Delta', code: 'DL', num: 'DL 248', nyAirport: 'JFK', nyTerm: 'T4', tlvTerm: 'T3', dep: '15:15', arr: '08:50', nextDay: true, durMin: 635, aircraft: 'Airbus A330-900neo', days: [0,1,2,3,4,5,6], baseFare: 560, promoSeats: 6 },
      { id: 'UA84', dir: 'NY_TLV', airline: 'United', code: 'UA', num: 'UA 84', nyAirport: 'EWR', nyTerm: 'Term C', tlvTerm: 'T3', dep: '15:55', arr: '09:20', nextDay: true, durMin: 625, aircraft: 'Boeing 787-10', days: [0,1,2,3,4,5,6], baseFare: 550, promoSeats: 5 },
      { id: 'LY2', dir: 'NY_TLV', airline: 'El Al', code: 'LY', num: 'LY 2', nyAirport: 'JFK', nyTerm: 'T4', tlvTerm: 'T3', dep: '17:00', arr: '10:15', nextDay: true, durMin: 615, aircraft: 'Boeing 787-9', days: [0,1,2,3,4,6], baseFare: 540, promoSeats: 4 },
      { id: 'IZ992', dir: 'NY_TLV', airline: 'Arkia', code: 'IZ', num: 'IZ 992', nyAirport: 'JFK', nyTerm: 'T4', tlvTerm: 'T3', dep: '18:55', arr: '12:37', nextDay: true, durMin: 642, aircraft: 'Airbus A330-300', days: [0,2,4], baseFare: 462, promoSeats: 3 },
      { id: 'UA167', dir: 'NY_TLV', airline: 'United', code: 'UA', num: 'UA 167', nyAirport: 'EWR', nyTerm: 'Term C', tlvTerm: 'T3', dep: '20:40', arr: '14:05', nextDay: true, durMin: 625, aircraft: 'Boeing 787-9', days: [1,2,4,6], baseFare: 515, promoSeats: 3 },
      { id: 'LY8', dir: 'NY_TLV', airline: 'El Al', code: 'LY', num: 'LY 8', nyAirport: 'JFK', nyTerm: 'T4', tlvTerm: 'T3', dep: '20:50', arr: '14:05', nextDay: true, durMin: 615, aircraft: 'Boeing 787-9', days: [0,1,2,3,4,6], baseFare: 555, promoSeats: 5 },
      { id: 'LY26', dir: 'NY_TLV', airline: 'El Al', code: 'LY', num: 'LY 26', nyAirport: 'EWR', nyTerm: 'Term B', tlvTerm: 'T3', dep: '21:00', arr: '14:15', nextDay: true, durMin: 615, aircraft: 'Boeing 777 / 787-9', days: [0,1,2,3,4,6], baseFare: 530, promoSeats: 4 },
      { id: 'UA90', dir: 'NY_TLV', airline: 'United', code: 'UA', num: 'UA 90', nyAirport: 'EWR', nyTerm: 'Term C', tlvTerm: 'T3', dep: '23:35', arr: '17:00', nextDay: true, durMin: 625, aircraft: 'Boeing 787-10', days: [0,1,2,3,4,5,6], baseFare: 495, promoSeats: 4 },
      { id: 'DL234', dir: 'NY_TLV', airline: 'Delta', code: 'DL', num: 'DL 234', nyAirport: 'JFK', nyTerm: 'T4', tlvTerm: 'T3', dep: '23:55', arr: '17:30', nextDay: true, durMin: 635, aircraft: 'Airbus A330-900neo', days: [0,1,2,3,4,5,6], baseFare: 505, promoSeats: 4 },

      // TLV -> NY
      { id: 'LY3', dir: 'TLV_NY', airline: 'El Al', code: 'LY', num: 'LY 3', nyAirport: 'JFK', nyTerm: 'T4', tlvTerm: 'T3', dep: '00:05', arr: '04:55', nextDay: false, durMin: 710, aircraft: 'Boeing 787-8', days: [0,1,2,3,4], baseFare: 495, promoSeats: 4 },
      { id: 'LY27', dir: 'TLV_NY', airline: 'El Al', code: 'LY', num: 'LY 27', nyAirport: 'EWR', nyTerm: 'Term B', tlvTerm: 'T3', dep: '00:30', arr: '05:15', nextDay: false, durMin: 705, aircraft: 'Boeing 787-9', days: [0,1,2,3,4,5], baseFare: 510, promoSeats: 4 },
      { id: 'LY25', dir: 'TLV_NY', airline: 'El Al', code: 'LY', num: 'LY 25', nyAirport: 'EWR', nyTerm: 'Term B', tlvTerm: 'T3', dep: '01:00', arr: '05:45', nextDay: false, durMin: 705, aircraft: 'Boeing 777 / 787-9', days: [0,1,3,4], baseFare: 520, promoSeats: 3 },
      { id: 'LY9', dir: 'TLV_NY', airline: 'El Al', code: 'LY', num: 'LY 9', nyAirport: 'JFK', nyTerm: 'T4', tlvTerm: 'T3', dep: '05:55', arr: '10:45', nextDay: false, durMin: 710, aircraft: 'Boeing 787-9', days: [1,2], baseFare: 505, promoSeats: 5 },
      { id: 'LY7', dir: 'TLV_NY', airline: 'El Al', code: 'LY', num: 'LY 7', nyAirport: 'JFK', nyTerm: 'T4', tlvTerm: 'T3', dep: '10:15', arr: '15:05', nextDay: false, durMin: 710, aircraft: 'Boeing 777 / 787-9', days: [0,1,2,3,4], baseFare: 530, promoSeats: 4 },
      { id: 'UA85', dir: 'TLV_NY', airline: 'United', code: 'UA', num: 'UA 85', nyAirport: 'EWR', nyTerm: 'Term C', tlvTerm: 'T3', dep: '11:00', arr: '15:50', nextDay: false, durMin: 710, aircraft: 'Boeing 787-10', days: [0,1,2,3,4,5,6], baseFare: 515, promoSeats: 5 },
      { id: 'LY23', dir: 'TLV_NY', airline: 'El Al', code: 'LY', num: 'LY 23', nyAirport: 'EWR', nyTerm: 'Term B', tlvTerm: 'T3', dep: '13:15', arr: '18:00', nextDay: false, durMin: 705, aircraft: 'Boeing 787-9', days: [1,2,4], baseFare: 525, promoSeats: 4 },
      { id: 'LY11', dir: 'TLV_NY', airline: 'El Al', code: 'LY', num: 'LY 11', nyAirport: 'JFK', nyTerm: 'T4', tlvTerm: 'T3', dep: '16:55', arr: '21:35', nextDay: false, durMin: 700, aircraft: 'Boeing 787-9', days: [0,1,2,3,4], baseFare: 540, promoSeats: 5 },
      { id: 'UA91', dir: 'TLV_NY', airline: 'United', code: 'UA', num: 'UA 91', nyAirport: 'EWR', nyTerm: 'Term C', tlvTerm: 'T3', dep: '23:25', arr: '04:15', nextDay: true, durMin: 710, aircraft: 'Boeing 787-10', days: [0,1,2,3,4,5,6], baseFare: 485, promoSeats: 6 }
    ];

    const CRAZY_DEALS = [
      { id: 'deal1', tag: 'FLASH DROP', title: 'JFK → TLV Nonstop Steal', routeLabel: 'JFK ↔ TLV · Jan 11–21', price: '$454', sub: 'One-way from $454 · RT from $865', dir: 'NY_TLV_JFK', tripType: 'oneway', depart: '2027-01-11', ret: '2027-01-21', pax: 1 },
      { id: 'deal2', tag: 'EL AL SAVER', title: 'Winter Value Round-Trip', routeLabel: 'JFK ↔ TLV · Feb 4–10', price: '$865', sub: 'Round-trip nonstop Economy', dir: 'NY_TLV_JFK', tripType: 'roundtrip', depart: '2027-02-04', ret: '2027-02-10', pax: 1 },
      { id: 'deal3', tag: 'EWR NONSTOP', title: 'Newark Night-Flight Drop', routeLabel: 'EWR ↔ TLV · Jan 13–20', price: '$980', sub: 'United 787-10 · Great for 2+ tickets', dir: 'NY_TLV_EWR', tripType: 'roundtrip', depart: '2027-01-13', ret: '2027-01-20', pax: 2 },
      { id: 'deal4', tag: 'FAMILY 4+ DEAL', title: '4-Ticket Corridor Bundle', routeLabel: 'JFK+EWR ↔ TLV · Jan 25–Feb 4', price: '$920', sub: 'Per ticket RT · 4+ seats guaranteed', dir: 'NY_TLV_ALL', tripType: 'roundtrip', depart: '2027-01-25', ret: '2027-02-04', pax: 4 }
    ];

    const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const CABIN_MULT = { economy: 1, premium: 1.75, business: 6.2 };
    const AIRLINE_COLORS = {
      'El Al': 'bg-blue-900 text-white',
      'United': 'bg-sky-700 text-white',
      'Delta': 'bg-rose-800 text-white',
      'Israir': 'bg-cyan-700 text-white',
      'Arkia': 'bg-indigo-700 text-white'
    };

    // --- App State ---
    const state = {
      tripType: 'roundtrip',
      routeVal: 'NY_TLV_ALL',
      departDate: '2027-01-11',
      returnDate: '2027-01-21',
      passengers: 2,
      cabin: 'economy',
      sortBy: 'cheapest',
      resultsAirline: 'ALL',
      selectedOutbound: null,
      selectedReturn: null,
      schedDir: 'NY_TLV',
      schedAirport: 'ALL',
      schedAirline: 'ALL',
      schedDay: 'ALL',
      fareChart: null
    };

    // --- Helpers ---
    function parseDateUTC(str) {
      const [y, m, d] = str.split('-').map(Number);
      return new Date(Date.UTC(y, m - 1, d));
    }

    function addDaysStr(str, delta) {
      const dt = parseDateUTC(str);
      dt.setUTCDate(dt.getUTCDate() + delta);
      return dt.toISOString().slice(0, 10);
    }

    function formatShortDate(str) {
      const dt = parseDateUTC(str);
      return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
    }

    function formatWeekday(str) {
      return DAY_NAMES[parseDateUTC(str).getUTCDay()];
    }

    function formatDur(mins) {
      const h = Math.floor(mins / 60);
      const m = mins % 60;
      return `${h}h ${m.toString().padStart(2, '0')}m`;
    }

    // Grounded seasonal pricing multiplier based on real Dec/Jan/Feb/Spring patterns
    function getSeasonalFactor(dateStr) {
      const dt = parseDateUTC(dateStr);
      const m = dt.getUTCMonth() + 1;
      const d = dt.getUTCDate();
      const dow = dt.getUTCDay();
      let factor = 1.0;
      if (m === 12 && d >= 16 && d <= 26) factor = 2.05; // Peak late-Dec holidays ($998-$1310+ one-way)
      else if (m === 12 && d >= 27) factor = 1.38;
      else if (m === 1 || m === 2) factor = 0.96; // Jan-Feb value window ($454+ one-way)
      else if (m === 3 || m === 4) factor = 1.24; // Spring / Pesach
      else if (m >= 6 && m <= 8) factor = 1.45; // Summer peak
      else factor = 1.12;
      // Midweek Tue/Wed slightly cheaper than Thu/Sun
      if (dow === 2 || dow === 3) factor *= 0.94;
      if (dow === 0 || dow === 4) factor *= 1.07;
      return factor;
    }

    // Computes per-ticket and total price for N tickets, accounting for promo seat buckets
    function calcFlightPricing(flight, dateStr, passengers, cabin) {
      const seasonal = getSeasonalFactor(dateStr);
      const cab = CABIN_MULT[cabin] || 1;
      const basePerSeat = Math.round(flight.baseFare * seasonal * cab);
      const promoLeft = flight.promoSeats;
      let total = 0;
      let bumpedSeats = 0;
      if (passengers <= promoLeft) {
        total = basePerSeat * passengers;
      } else {
        bumpedSeats = passengers - promoLeft;
        const nextBucketSeat = Math.round(basePerSeat * 1.18);
        total = (promoLeft * basePerSeat) + (bumpedSeats * nextBucketSeat);
      }
      const avgPerTicket = Math.round(total / passengers);
      return { avgPerTicket, total, promoLeft, bumpedSeats };
    }

    function getRouteParts(routeVal) {
      const [a, b, airport] = routeVal.split('_');
      return { dir: `${a}_${b}`, airport };
    }

    // Grounded 2027 Jewish Holiday (Yom Tov) blackout windows
    // nyStart: day before Erev Yom Tov (14:00 cutoff), tlvStart: Erev Yom Tov (05:00 cutoff), end: Yom Tov ends (Havdalah + 2h)
    const YOM_TOV_WINDOWS = [
      { name: 'Pesach (First Days)', nyStart: '2027-04-20', tlvStart: '2027-04-21', end: '2027-04-24' },
      { name: 'Pesach (Last Days)', nyStart: '2027-04-26', tlvStart: '2027-04-27', end: '2027-04-29' },
      { name: 'Shavuot', nyStart: '2027-06-09', tlvStart: '2027-06-10', end: '2027-06-12' },
      { name: 'Rosh Hashanah', nyStart: '2027-09-30', tlvStart: '2027-10-01', end: '2027-10-03' },
      { name: 'Yom Kippur', nyStart: '2027-10-09', tlvStart: '2027-10-10', end: '2027-10-11' },
      { name: 'Sukkot (First Days)', nyStart: '2027-10-14', tlvStart: '2027-10-15', end: '2027-10-17' },
      { name: 'Shemini Atzeret / Simchat Torah', nyStart: '2027-10-21', tlvStart: '2027-10-22', end: '2027-10-24' }
    ];

    function timeToMin(hhmm) {
      const [h, m] = hhmm.split(':').map(Number);
      return h * 60 + m;
    }

    function minToTime(mins) {
      const h = Math.floor(mins / 60) % 24;
      const m = mins % 60;
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    }

    // Approximate Havdalah times (minutes since midnight) by month for NYC and TLV
    function getHavdalahMin(dateStr, city) {
      const m = parseDateUTC(dateStr).getUTCMonth() + 1;
      const nycByMonth = { 1: 1065, 2: 1105, 3: 1190, 4: 1225, 5: 1255, 6: 1275, 7: 1270, 8: 1235, 9: 1180, 10: 1125, 11: 1055, 12: 1040 };
      const tlvByMonth = { 1: 1060, 2: 1085, 3: 1135, 4: 1190, 5: 1215, 6: 1230, 7: 1225, 8: 1195, 9: 1145, 10: 1100, 11: 1045, 12: 1040 };
      return city === 'NYC' ? (nycByMonth[m] || 1100) : (tlvByMonth[m] || 1100);
    }

    function isFlightObservant(flight, dateStr) {
      const dow = parseDateUTC(dateStr).getUTCDay();
      const depMin = timeToMin(flight.dep);
      const city = flight.dir === 'NY_TLV' ? 'NYC' : 'TLV';
      const resumeMin = getHavdalahMin(dateStr, city) + 120;

      // Weekly Shabbat observance
      if (flight.dir === 'NY_TLV') {
        if (dow === 4 && depMin > 14 * 60) return false; // Thu after 14:00
        if (dow === 5) return false; // All Friday
        if (dow === 6 && depMin < resumeMin) return false; // Sat before Havdalah + 2h
      } else {
        if (dow === 5 && depMin > 5 * 60) return false; // Fri after 05:00
        if (dow === 6 && depMin < resumeMin) return false; // Sat before Havdalah + 2h
      }

      // Yom Tov observance
      for (const yt of YOM_TOV_WINDOWS) {
        if (flight.dir === 'NY_TLV') {
          if (dateStr === yt.nyStart && depMin > 14 * 60) return false;
          if (dateStr > yt.nyStart && dateStr < yt.end) return false;
          if (dateStr === yt.end && depMin < resumeMin) return false;
        } else {
          if (dateStr === yt.tlvStart && depMin > 5 * 60) return false;
          if (dateStr > yt.tlvStart && dateStr < yt.end) return false;
          if (dateStr === yt.end && depMin < resumeMin) return false;
        }
      }
      return true;
    }

    function getObservanceNotice(dir, dateStr) {
      const dow = parseDateUTC(dateStr).getUTCDay();
      const city = dir === 'NY_TLV' ? 'NYC' : 'TLV';
      for (const yt of YOM_TOV_WINDOWS) {
        if ((dir === 'NY_TLV' && dateStr >= yt.nyStart && dateStr <= yt.end) ||
            (dir === 'TLV_NY' && dateStr >= yt.tlvStart && dateStr <= yt.end)) {
          const resumeTime = minToTime(getHavdalahMin(yt.end, city) + 120);
          return `${yt.name} observance: ${dir === 'NY_TLV' ? 'NYC departures resume' : 'TLV departures resume'} ${formatShortDate(yt.end)} at ${resumeTime} (2h after Yom Tov).`;
        }
      }
      if (dow === 5 || dow === 6 || (dir === 'NY_TLV' && dow === 4)) {
        const satDate = dow === 6 ? dateStr : addDaysStr(dateStr, 6 - dow);
        const resumeTime = minToTime(getHavdalahMin(satDate, city) + 120);
        return `Shabbat observance: ${dir === 'NY_TLV' ? 'No NYC departures Thu after 14:00 through Sat' : 'No TLV departures Fri after 05:00 through Sat'} ${resumeTime} (2h after Shabbat).`;
      }
      return '';
    }

    function getMatchingFlights(dir, airport, dateStr, airlineFilter) {
      const dow = parseDateUTC(dateStr).getUTCDay();
      return FLIGHTS.filter(f => {
        if (f.dir !== dir) return false;
        if (airport !== 'ALL' && f.nyAirport !== airport) return false;
        if (airlineFilter !== 'ALL' && f.airline !== airlineFilter) return false;
        if (!f.days.includes(dow)) return false;
        if (!isFlightObservant(f, dateStr)) return false;
        return true;
      });
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      document.getElementById('toast-msg').textContent = msg;
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 3200);
    }

    // --- Clocks ---
    function updateClocks() {
      const now = new Date();
      document.getElementById('clock-nyc').textContent = now.toLocaleTimeString('en-US', {
        timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: false
      });
      document.getElementById('clock-tlv').textContent = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Jerusalem', hour: '2-digit', minute: '2-digit', hour12: false
      });
    }

    // --- Render 14-Day Cheapest Date Matrix & Chart ---
    function renderDateMatrixAndChart() {
      const { dir, airport } = getRouteParts(state.routeVal);
      const startOffset = -3;
      const dates = [];
      for (let i = 0; i < 14; i++) {
        const dStr = addDaysStr(state.departDate, startOffset + i);
        if (dStr < '2026-12-16') continue;
        const outFlights = getMatchingFlights(dir, airport, dStr, 'ALL');
        const jfkFlights = getMatchingFlights(dir, 'JFK', dStr, 'ALL');
        const ewrFlights = getMatchingFlights(dir, 'EWR', dStr, 'ALL');

        const minTotal = outFlights.length
          ? Math.min(...outFlights.map(f => calcFlightPricing(f, dStr, state.passengers, state.cabin).total))
          : null;
        const minJfk = jfkFlights.length
          ? Math.min(...jfkFlights.map(f => calcFlightPricing(f, dStr, state.passengers, state.cabin).avgPerTicket))
          : null;
        const minEwr = ewrFlights.length
          ? Math.min(...ewrFlights.map(f => calcFlightPricing(f, dStr, state.passengers, state.cabin).avgPerTicket))
          : null;

        dates.push({ dStr, minTotal, minJfk, minEwr });
      }

      const validTotals = dates.filter(x => x.minTotal !== null).map(x => x.minTotal);
      const overallMin = validTotals.length ? Math.min(...validTotals) : 0;

      document.getElementById('matrix-subtitle').textContent =
        `Lowest ${state.tripType === 'roundtrip' ? 'outbound' : 'one-way'} total for ${state.passengers} ${state.passengers === 1 ? 'ticket' : 'tickets'} (${state.cabin}) — click any date`;

      const matrixEl = document.getElementById('date-matrix');
      matrixEl.innerHTML = dates.map(item => {
        const isSelected = item.dStr === state.departDate;
        const isCheapest = item.minTotal === overallMin && overallMin > 0;
        let cls = 'border-slate-200 bg-slate-50 hover:border-navy-700 text-slate-800';
        if (isSelected) cls = 'border-navy-900 bg-navy-900 text-white shadow-md';
        else if (isCheapest) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 hover:bg-emerald-100';

        return `
          <button type="button" data-matrix-date="${item.dStr}" class="p-2 rounded-xl border text-left transition ${cls}">
            <div class="text-[10px] font-semibold opacity-75">${formatWeekday(item.dStr)}</div>
            <div class="text-xs font-bold">${formatShortDate(item.dStr)}</div>
            <div class="mt-1 text-xs font-extrabold ${isSelected ? 'text-amber-300' : isCheapest ? 'text-emerald-700' : item.minTotal ? 'text-navy-900' : 'text-slate-400'}">
              ${item.minTotal ? '$' + item.minTotal.toLocaleString() : 'Shabbat/YT'}
            </div>
          </button>
        `;
      }).join('');

      matrixEl.querySelectorAll('[data-matrix-date]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.departDate = btn.dataset.matrixDate;
          document.getElementById('search-depart').value = state.departDate;
          if (state.returnDate <= state.departDate) {
            state.returnDate = addDaysStr(state.departDate, 7);
            document.getElementById('search-return').value = state.returnDate;
          }
          state.selectedOutbound = null;
          state.selectedReturn = null;
          refreshSearch();
        });
      });

      // Render Chart.js
      const ctx = document.getElementById('fareChart').getContext('2d');
      if (state.fareChart) state.fareChart.destroy();
      state.fareChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: dates.map(d => formatShortDate(d.dStr)),
          datasets: [
            {
              label: 'JFK ($/ticket)',
              data: dates.map(d => d.minJfk),
              backgroundColor: '#0B192C',
              borderRadius: 4
            },
            {
              label: 'EWR ($/ticket)',
              data: dates.map(d => d.minEwr),
              backgroundColor: '#F59E0B',
              borderRadius: 4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } }
          },
          scales: {
            x: { ticks: { font: { size: 10 } }, grid: { display: false } },
            y: { ticks: { font: { size: 10 }, callback: v => '$' + v }, beginAtZero: false }
          }
        }
      });
    }

    // --- Render Flight Results ---
    function renderFlightResults() {
      const { dir, airport } = getRouteParts(state.routeVal);
      const isChoosingReturn = state.tripType === 'roundtrip' && state.selectedOutbound !== null;
      const activeDir = isChoosingReturn ? (dir === 'NY_TLV' ? 'TLV_NY' : 'NY_TLV') : dir;
      const activeDate = isChoosingReturn ? state.returnDate : state.departDate;

      const banner = document.getElementById('selection-banner');
      if (isChoosingReturn) {
        banner.classList.remove('hidden');
        const ob = state.selectedOutbound;
        document.getElementById('selected-outbound-summary').textContent =
          `${ob.airline} ${ob.num} · ${ob.dir === 'NY_TLV' ? ob.nyAirport + '→TLV' : 'TLV→' + ob.nyAirport} · ${formatShortDate(state.departDate)} ($${ob.pricing.total.toLocaleString()})`;
      } else {
        banner.classList.add('hidden');
      }

      let flights = getMatchingFlights(activeDir, airport, activeDate, state.resultsAirline).map(f => ({
        ...f,
        pricing: calcFlightPricing(f, activeDate, state.passengers, state.cabin)
      }));

      if (state.sortBy === 'cheapest') flights.sort((a, b) => a.pricing.total - b.pricing.total);
      else if (state.sortBy === 'fastest') flights.sort((a, b) => a.durMin - b.durMin);
      else if (state.sortBy === 'earliest') flights.sort((a, b) => a.dep.localeCompare(b.dep));

      const routeTitle = activeDir === 'NY_TLV'
        ? `${airport === 'ALL' ? 'New York (JFK / EWR)' : airport} → Tel Aviv (TLV)`
        : `Tel Aviv (TLV) → ${airport === 'ALL' ? 'New York (JFK / EWR)' : airport}`;

      document.getElementById('results-heading').textContent = isChoosingReturn
        ? `Select Return Flight: ${routeTitle}`
        : `Nonstop Flights: ${routeTitle}`;
      document.getElementById('results-subheading').textContent =
        `${formatWeekday(activeDate)}, ${formatShortDate(activeDate)} · ${state.passengers} ${state.passengers === 1 ? 'Ticket' : 'Tickets'} · ${state.cabin.charAt(0).toUpperCase() + state.cabin.slice(1)}`;

      const container = document.getElementById('flight-results');
      if (!flights.length) {
        const obsNote = getObservanceNotice(activeDir, activeDate);
        container.innerHTML = `
          <div class="bg-white rounded-2xl border border-amber-200 bg-amber-50/40 p-8 text-center">
            <p class="font-bold text-navy-900">${obsNote ? 'Shabbos &amp; Yom Tov Observant Schedule Filter' : `No nonstop flights match this exact filter on ${formatWeekday(activeDate)}, ${formatShortDate(activeDate)}.`}</p>
            <p class="text-sm text-slate-600 mt-1">${obsNote || 'Try switching airlines to "All Airlines" or selecting an adjacent date in the 14-Day Cheapest Date Finder above.'}</p>
          </div>`;
        return;
      }

      const cheapestTotal = Math.min(...flights.map(f => f.pricing.total));

      container.innerHTML = flights.map(f => {
        const fromCode = f.dir === 'NY_TLV' ? f.nyAirport : 'TLV';
        const toCode = f.dir === 'NY_TLV' ? 'TLV' : f.nyAirport;
        const fromTerm = f.dir === 'NY_TLV' ? f.nyTerm : f.tlvTerm;
        const toTerm = f.dir === 'NY_TLV' ? f.tlvTerm : f.nyTerm;
        const isBest = f.pricing.total === cheapestTotal;
        const badgeCls = AIRLINE_COLORS[f.airline] || 'bg-slate-700 text-white';

        return `
          <div class="bg-white rounded-2xl border ${isBest ? 'border-emerald-400 ring-1 ring-emerald-200' : 'border-slate-200'} p-4 sm:p-5 shadow-sm hover:shadow-md transition flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="flex items-start sm:items-center gap-4">
              <div class="w-12 h-12 rounded-xl ${badgeCls} flex flex-col items-center justify-center shrink-0 font-bold text-xs shadow-sm">
                <span>${f.code}</span>
                <span class="text-[10px] opacity-85">${f.num.split(' ')[1]}</span>
              </div>
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-bold text-navy-900">${f.airline} · ${f.num}</span>
                  ${isBest ? '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">Cheapest</span>' : ''}
                  ${f.pricing.bumpedSeats > 0
                    ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-semibold">Only ${f.pricing.promoLeft} promo seats left — blended ${state.passengers}-ticket rate</span>`
                    : `<span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium">${f.pricing.promoLeft}+ seats at this fare</span>`}
                </div>
                <div class="mt-2 flex flex-wrap items-center gap-3 sm:gap-5 text-sm">
                  <div>
                    <span class="text-lg font-extrabold text-navy-900">${f.dep}</span>
                    <span class="ml-1 font-semibold text-slate-600">${fromCode}</span>
                    <span class="text-xs text-slate-400">(${fromTerm})</span>
                  </div>
                  <div class="flex items-center gap-2 text-xs text-slate-500">
                    <span class="w-8 h-[1px] bg-slate-300"></span>
                    <span class="font-semibold">${formatDur(f.durMin)} · Nonstop</span>
                    <span class="w-8 h-[1px] bg-slate-300"></span>
                  </div>
                  <div>
                    <span class="text-lg font-extrabold text-navy-900">${f.arr}</span>
                    ${f.nextDay ? '<sup class="text-[10px] font-bold text-amber-600 ml-0.5">+1</sup>' : ''}
                    <span class="ml-1 font-semibold text-slate-600">${toCode}</span>
                    <span class="text-xs text-slate-400">(${toTerm})</span>
                  </div>
                </div>
                <div class="mt-1 text-xs text-slate-500">${f.aircraft}</div>
              </div>
            </div>

            <div class="flex sm:flex-row md:flex-col items-center md:items-end justify-between gap-2 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100 shrink-0">
              <div class="text-left md:text-right">
                <div class="text-2xl font-extrabold text-navy-900">$${f.pricing.total.toLocaleString()}</div>
                <div class="text-xs text-slate-500">
                  $${f.pricing.avgPerTicket.toLocaleString()}/ticket · ${state.passengers} ${state.passengers === 1 ? 'ticket' : 'tickets'}
                </div>
              </div>
              <button type="button" data-select-flight="${f.id}" class="px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-amber-500 hover:text-navy-950 text-white text-xs sm:text-sm font-bold transition">
                ${isChoosingReturn ? 'Select Return' : (state.tripType === 'roundtrip' ? 'Select Outbound' : 'Book Flight')}
              </button>
            </div>
          </div>
        `;
      }).join('');

      container.querySelectorAll('[data-select-flight]').forEach(btn => {
        btn.addEventListener('click', () => {
          const chosen = flights.find(x => x.id === btn.dataset.selectFlight);
          if (!chosen) return;
          if (state.tripType === 'oneway') {
            state.selectedOutbound = chosen;
            state.selectedReturn = null;
            openBookingModal();
          } else if (!state.selectedOutbound) {
            state.selectedOutbound = chosen;
            renderFlightResults();
            document.getElementById('selection-banner').scrollIntoView({ behavior: 'smooth', block: 'center' });
          } else {
            state.selectedReturn = chosen;
            openBookingModal();
          }
        });
      });
    }

    // --- Render Daily Schedules Table ---
    function renderSchedules() {
      // Map weekday index 0..6 to a representative week (Dec 20-26, 2026) for Shabbat schedule filtering
      const REP_DATES = ['2026-12-20','2026-12-21','2026-12-22','2026-12-23','2026-12-24','2026-12-25','2026-12-26'];
      const rows = FLIGHTS.filter(f => {
        if (f.dir !== state.schedDir) return false;
        if (state.schedAirport !== 'ALL' && f.nyAirport !== state.schedAirport) return false;
        if (state.schedAirline !== 'ALL' && f.airline !== state.schedAirline) return false;
        if (state.schedDay !== 'ALL') {
          const dIdx = Number(state.schedDay);
          if (!f.days.includes(dIdx)) return false;
          if (!isFlightObservant(f, REP_DATES[dIdx])) return false;
        } else {
          // Only show flights that operate on at least one Shabbat-observant day
          if (!f.days.some(dIdx => isFlightObservant(f, REP_DATES[dIdx]))) return false;
        }
        return true;
      }).sort((a, b) => a.dep.localeCompare(b.dep));

      const tbody = document.getElementById('schedule-tbody');
      if (!rows.length) {
        const dayMsg = state.schedDay !== 'ALL' ? getObservanceNotice(state.schedDir, REP_DATES[Number(state.schedDay)]) : '';
        tbody.innerHTML = `<tr><td colspan="8" class="py-8 px-4 text-center text-slate-600">${dayMsg || 'No Shabbat-observant flights match this combination. Try selecting "All Days" or "All Carriers".'}</td></tr>`;
        return;
      }

      tbody.innerHTML = rows.map(f => {
        const fromStr = f.dir === 'NY_TLV' ? `${f.nyAirport} (${f.nyTerm})` : `TLV (${f.tlvTerm})`;
        const toStr = f.dir === 'NY_TLV' ? `TLV (${f.tlvTerm})` : `${f.nyAirport} (${f.nyTerm})`;
        const obsDays = f.days.filter(dIdx => isFlightObservant(f, REP_DATES[dIdx]));
        const daysLabel = obsDays.map(d => DAY_NAMES[d]).join(', ');
        const badgeCls = AIRLINE_COLORS[f.airline] || 'bg-slate-700 text-white';

        return `
          <tr class="hover:bg-slate-50 transition">
            <td class="py-3 px-4">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded text-[11px] font-bold ${badgeCls}">${f.num}</span>
                <span class="font-semibold text-navy-900">${f.airline}</span>
              </div>
            </td>
            <td class="py-3 px-4 font-medium text-slate-700">${fromStr} → ${toStr}</td>
            <td class="py-3 px-4 font-bold text-navy-900">${f.dep}</td>
            <td class="py-3 px-4 font-bold text-navy-900">${f.arr}${f.nextDay ? ' <span class="text-xs text-amber-600">+1</span>' : ''}</td>
            <td class="py-3 px-4 text-slate-600">${formatDur(f.durMin)}</td>
            <td class="py-3 px-4 text-slate-600 text-xs">${f.aircraft}</td>
            <td class="py-3 px-4 text-xs font-medium text-slate-700">${daysLabel}</td>
            <td class="py-3 px-4 text-right">
              <button type="button" data-check-sched="${f.dir}_${f.nyAirport}" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-amber-500 hover:text-navy-950 text-navy-900 text-xs font-bold transition">
                Check Price
              </button>
            </td>
          </tr>
        `;
      }).join('');

      tbody.querySelectorAll('[data-check-sched]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.routeVal = btn.dataset.checkSched;
          document.getElementById('search-direction').value = state.routeVal;
          state.selectedOutbound = null;
          state.selectedReturn = null;
          refreshSearch();
          document.getElementById('search-section').scrollIntoView({ behavior: 'smooth' });
        });
      });
    }

    // --- Render Crazy Deals Cards ---
    function renderCrazyDeals() {
      const grid = document.getElementById('crazy-deals-grid');
      grid.innerHTML = CRAZY_DEALS.map(d => `
        <div class="bg-white/10 hover:bg-white/15 border border-white/15 rounded-2xl p-4 flex flex-col justify-between transition">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="px-2 py-0.5 rounded-full bg-amber-400 text-navy-950 text-[10px] font-extrabold tracking-wide">${d.tag}</span>
              <span class="text-xl font-extrabold text-amber-300">${d.price}</span>
            </div>
            <h4 class="font-bold text-white text-sm">${d.title}</h4>
            <p class="text-xs text-slate-300 mt-0.5">${d.routeLabel}</p>
            <p class="text-[11px] text-slate-400 mt-1">${d.sub}</p>
          </div>
          <button type="button" data-load-deal="${d.id}" class="mt-3 w-full py-2 rounded-xl bg-white text-navy-950 hover:bg-amber-400 text-xs font-bold transition">
            Load Deal in Search
          </button>
        </div>
      `).join('');

      grid.querySelectorAll('[data-load-deal]').forEach(btn => {
        btn.addEventListener('click', () => {
          const deal = CRAZY_DEALS.find(x => x.id === btn.dataset.loadDeal);
          if (!deal) return;
          state.tripType = deal.tripType;
          state.routeVal = deal.dir;
          state.departDate = deal.depart;
          state.returnDate = deal.ret;
          state.passengers = deal.pax;
          state.selectedOutbound = null;
          state.selectedReturn = null;
          syncSearchUI();
          refreshSearch();
          document.getElementById('search-section').scrollIntoView({ behavior: 'smooth' });
          showToast(`Loaded "${deal.title}" into fare finder`);
        });
      });
    }

    // --- Booking Modal ---
    function openBookingModal() {
      const modal = document.getElementById('booking-modal');
      const form = document.getElementById('booking-confirm-form');
      const confirmedView = document.getElementById('booking-confirmed-view');
      form.classList.remove('hidden');
      confirmedView.classList.add('hidden');

      const ob = state.selectedOutbound;
      const ret = state.selectedReturn;
      let total = ob.pricing.total + (ret ? ret.pricing.total : 0);

      let summaryHtml = `
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
          <div>
            <div class="text-xs font-bold text-amber-600 uppercase">Outbound · ${formatShortDate(state.departDate)}</div>
            <div class="font-bold text-navy-900">${ob.airline} ${ob.num} (${ob.dir === 'NY_TLV' ? ob.nyAirport + '→TLV' : 'TLV→' + ob.nyAirport})</div>
            <div class="text-xs text-slate-500">${ob.dep} – ${ob.arr}${ob.nextDay ? '+1' : ''} · ${ob.aircraft}</div>
          </div>
          <div class="font-extrabold text-navy-900">$${ob.pricing.total.toLocaleString()}</div>
        </div>
      `;

      if (ret) {
        summaryHtml += `
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <div class="text-xs font-bold text-amber-600 uppercase">Return · ${formatShortDate(state.returnDate)}</div>
              <div class="font-bold text-navy-900">${ret.airline} ${ret.num} (${ret.dir === 'NY_TLV' ? ret.nyAirport + '→TLV' : 'TLV→' + ret.nyAirport})</div>
              <div class="text-xs text-slate-500">${ret.dep} – ${ret.arr}${ret.nextDay ? '+1' : ''} · ${ret.aircraft}</div>
            </div>
            <div class="font-extrabold text-navy-900">$${ret.pricing.total.toLocaleString()}</div>
          </div>
        `;
      }

      document.getElementById('modal-itinerary-summary').innerHTML = summaryHtml;
      document.getElementById('modal-price-label').textContent = `Total for ${state.passengers} ${state.passengers === 1 ? 'Ticket' : 'Tickets'} (${state.cabin})`;
      document.getElementById('modal-total-price').textContent = '$' + total.toLocaleString();

      let paxInputs = '';
      for (let i = 1; i <= state.passengers; i++) {
        paxInputs += `
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Passenger ${i} Full Name</label>
            <input type="text" required placeholder="First & Last Name (as on passport)"
                   class="w-full h-9 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-navy-800" />
          </div>
        `;
      }
      document.getElementById('passenger-inputs').innerHTML = paxInputs;
      modal.classList.remove('hidden');
    }

    function closeBookingModal() {
      document.getElementById('booking-modal').classList.add('hidden');
    }

    // --- Sync & Refresh ---
    function syncSearchUI() {
      const rtBtn = document.getElementById('trip-roundtrip');
      const owBtn = document.getElementById('trip-oneway');
      const retWrap = document.getElementById('return-date-wrap');
      if (state.tripType === 'roundtrip') {
        rtBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition bg-navy-900 text-white shadow-sm';
        owBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition text-slate-600 hover:text-slate-900';
        retWrap.classList.remove('hidden');
      } else {
        owBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition bg-navy-900 text-white shadow-sm';
        rtBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition text-slate-600 hover:text-slate-900';
        retWrap.classList.add('hidden');
      }
      document.getElementById('search-direction').value = state.routeVal;
      document.getElementById('search-depart').value = state.departDate;
      document.getElementById('search-return').value = state.returnDate;
      document.getElementById('search-cabin').value = state.cabin;
      document.getElementById('pax-display').textContent = `${state.passengers} ${state.passengers === 1 ? 'Ticket' : 'Tickets'}`;
    }

    function refreshSearch() {
      renderDateMatrixAndChart();
      renderFlightResults();
    }

    // --- Event Listeners ---
    document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) lucide.createIcons();
      updateClocks();
      setInterval(updateClocks, 15000);

      document.getElementById('mobile-menu-btn').addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.toggle('hidden');
      });

      document.getElementById('trip-roundtrip').addEventListener('click', () => {
        state.tripType = 'roundtrip';
        state.selectedOutbound = null;
        syncSearchUI();
        refreshSearch();
      });
      document.getElementById('trip-oneway').addEventListener('click', () => {
        state.tripType = 'oneway';
        state.selectedOutbound = null;
        syncSearchUI();
        refreshSearch();
      });

      document.getElementById('pax-minus').addEventListener('click', () => {
        if (state.passengers > 1) {
          state.passengers--;
          syncSearchUI();
          refreshSearch();
        }
      });
      document.getElementById('pax-plus').addEventListener('click', () => {
        if (state.passengers < 9) {
          state.passengers++;
          syncSearchUI();
          refreshSearch();
        }
      });

      document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = btn.dataset.preset;
          if (p === 'jan') { state.departDate = '2027-01-11'; state.returnDate = '2027-01-21'; }
          if (p === 'dec') { state.departDate = '2026-12-20'; state.returnDate = '2026-12-28'; }
          if (p === 'feb') { state.departDate = '2027-02-04'; state.returnDate = '2027-02-14'; }
          state.selectedOutbound = null;
          syncSearchUI();
          refreshSearch();
        });
      });

      document.getElementById('flight-search-form').addEventListener('submit', e => {
        e.preventDefault();
        state.routeVal = document.getElementById('search-direction').value;
        state.departDate = document.getElementById('search-depart').value;
        state.returnDate = document.getElementById('search-return').value;
        state.cabin = document.getElementById('search-cabin').value;
        state.selectedOutbound = null;
        state.selectedReturn = null;
        refreshSearch();
      });

      document.getElementById('sort-select').addEventListener('change', e => {
        state.sortBy = e.target.value;
        renderFlightResults();
      });
      document.getElementById('results-airline-filter').addEventListener('change', e => {
        state.resultsAirline = e.target.value;
        renderFlightResults();
      });
      document.getElementById('clear-outbound-btn').addEventListener('click', () => {
        state.selectedOutbound = null;
        renderFlightResults();
      });

      // Schedule listeners
      document.getElementById('sched-dir-ny-tlv').addEventListener('click', () => {
        state.schedDir = 'NY_TLV';
        document.getElementById('sched-dir-ny-tlv').className = 'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold bg-navy-900 text-white shadow-sm transition';
        document.getElementById('sched-dir-tlv-ny').className = 'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 transition';
        renderSchedules();
      });
      document.getElementById('sched-dir-tlv-ny').addEventListener('click', () => {
        state.schedDir = 'TLV_NY';
        document.getElementById('sched-dir-tlv-ny').className = 'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold bg-navy-900 text-white shadow-sm transition';
        document.getElementById('sched-dir-ny-tlv').className = 'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 transition';
        renderSchedules();
      });

      document.querySelectorAll('.sched-airport-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.schedAirport = btn.dataset.schedAirport;
          document.querySelectorAll('.sched-airport-btn').forEach(b => {
            b.className = b === btn
              ? 'sched-airport-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-navy-900 text-white'
              : 'sched-airport-btn px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200';
          });
          renderSchedules();
        });
      });

      document.querySelectorAll('.sched-day-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.schedDay = btn.dataset.day;
          document.querySelectorAll('.sched-day-btn').forEach(b => {
            b.className = b === btn
              ? 'sched-day-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-500 text-navy-950'
              : 'sched-day-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200';
          });
          renderSchedules();
        });
      });

      document.getElementById('sched-airline-filter').addEventListener('change', e => {
        state.schedAirline = e.target.value;
        renderSchedules();
      });

      // Crazy Deals Signup
      const priceSlider = document.getElementById('deal-max-price');
      priceSlider.addEventListener('input', () => {
        document.getElementById('deal-price-readout').textContent = '$' + priceSlider.value;
      });

      function displayActiveAlert(alertObj) {
        const box = document.getElementById('active-alert-box');
        const form = document.getElementById('deals-signup-form');
        document.getElementById('active-alert-details').textContent =
          `${alertObj.email} · ${alertObj.airport} · ${alertObj.tickets} · Under $${alertObj.maxPrice} RT (${alertObj.freq})`;
        box.classList.remove('hidden');
        form.classList.add('hidden');
      }

      try {
        const saved = localStorage.getItem('ny_tlv_deal_alert');
        if (saved) displayActiveAlert(JSON.parse(saved));
      } catch (err) {}

      document.getElementById('deals-signup-form').addEventListener('submit', async e => {
        e.preventDefault();
        const alertObj = {
          email: document.getElementById('deal-email').value.trim(),
          airport: document.getElementById('deal-airport').value,
          tickets: document.getElementById('deal-tickets').value,
          maxPrice: document.getElementById('deal-max-price').value,
          freq: document.querySelector('input[name="deal-freq"]:checked').value
        };
        try {
          await fetch('/api/deals/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(alertObj)
          });
        } catch (err) {}
        try { localStorage.setItem('ny_tlv_deal_alert', JSON.stringify(alertObj)); } catch (err) {}
        displayActiveAlert(alertObj);
        showToast('Crazy Deal alerts activated!');
      });

      document.getElementById('reset-alert-btn').addEventListener('click', () => {
        document.getElementById('active-alert-box').classList.add('hidden');
        document.getElementById('deals-signup-form').classList.remove('hidden');
      });

      // Modal events
      document.getElementById('close-modal-btn').addEventListener('click', closeBookingModal);
      document.getElementById('done-booking-btn').addEventListener('click', () => {
        closeBookingModal();
        state.selectedOutbound = null;
        state.selectedReturn = null;
        renderFlightResults();
      });
      document.getElementById('booking-confirm-form').addEventListener('submit', async e => {
        e.preventDefault();
        const email = document.getElementById('booking-email').value.trim();
        const passengerNames = Array.from(document.querySelectorAll('#passenger-inputs input')).map(i => i.value.trim());
        const total = state.selectedOutbound.pricing.total + (state.selectedReturn ? state.selectedReturn.pricing.total : 0);
        let pnr = 'NYTLV-' + Math.random().toString(36).substring(2, 7).toUpperCase();
        try {
          const resp = await fetch('/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email,
              passengers: state.passengers,
              passengerNames,
              cabin: state.cabin,
              outbound: state.selectedOutbound,
              returnFlight: state.selectedReturn,
              total
            })
          });
          if (resp.ok) {
            const data = await resp.json();
            if (data.booking && data.booking.pnr) pnr = data.booking.pnr;
          }
        } catch (err) {}
        document.getElementById('confirm-pnr').textContent = pnr;
        document.getElementById('confirm-details').textContent =
          `Confirmation sent to ${email} for ${state.passengers} ${state.passengers === 1 ? 'ticket' : 'tickets'}.`;
        document.getElementById('booking-confirm-form').classList.add('hidden');
        document.getElementById('booking-confirmed-view').classList.remove('hidden');
      });

      // Initial render
      syncSearchUI();
      refreshSearch();
      renderSchedules();
      renderCrazyDeals();
    });
// Deter casual right-click & DevTools shortcuts
document.addEventListener('contextmenu', e => e.preventDefault());

document.addEventListener('keydown', e => {
  const key = e.key.toLowerCase();
  const blocked =
    e.key === 'F12' ||
    (e.ctrlKey && e.shiftKey && ['i', 'j', 'c'].includes(key)) ||
    (e.metaKey && e.altKey && ['i', 'j', 'c'].includes(key)) ||
    ((e.ctrlKey || e.metaKey) && ['u', 's'].includes(key));

  if (blocked) {
    e.preventDefault();
    return false;
  }
});
// --- Live API Status Badge & In-Flight Tracker ---
(function initLiveFeatures() {
  const dateInput = document.getElementById('track-date-input');
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().slice(0, 10);
  }

  const badge = document.getElementById('live-api-badge');
  if (badge) {
    fetch('/api/health')
      .then(r => r.json())
      .then(h => {
        if (h.liveFaresConfigured && h.liveTrackingConfigured) {
          badge.textContent = 'Live Fares & Radar Active';
          badge.className = 'text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800';
        } else {
          badge.textContent = 'Waiting for Render API Keys';
          badge.className = 'text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-100 text-amber-800';
        }
      })
      .catch(() => {
        badge.textContent = 'Live feed offline';
      });
  }

  async function trackFlight(flightNum, dateStr) {
    const out = document.getElementById('live-track-result');
    if (!out) return;
    out.classList.remove('hidden');
    out.innerHTML = `<p class="text-sm font-semibold text-slate-600">Fetching live status for ${flightNum}...</p>`;

    try {
      const q = dateStr ? `?date=${encodeURIComponent(dateStr)}` : '';
      const r = await fetch(`/api/track/${encodeURIComponent(flightNum)}${q}`);
      const data = await r.json();
      if (!r.ok) {
        out.innerHTML = `<p class="text-sm font-semibold text-rose-700">${data.error || 'Flight not found.'}</p>`;
        return;
      }

      const loc = data.location;
      const posHtml = loc
        ? `<div class="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-white p-3 rounded-xl border border-slate-200">
             <div><div class="text-slate-400">Position</div><div class="font-bold text-navy-900">${loc.lat.toFixed(2)}, ${loc.lon.toFixed(2)}</div></div>
             <div><div class="text-slate-400">Altitude</div><div class="font-bold text-navy-900">${loc.altitudeFt ? loc.altitudeFt.toLocaleString() + ' ft' : '—'}</div></div>
             <div><div class="text-slate-400">Ground Speed</div><div class="font-bold text-navy-900">${loc.groundSpeedKts ? loc.groundSpeedKts + ' kts' : '—'}</div></div>
             <div><div class="text-slate-400">Heading</div><div class="font-bold text-navy-900">${loc.trueTrackDeg != null ? loc.trueTrackDeg + '°' : '—'}</div></div>
           </div>`
        : `<p class="mt-3 text-xs text-slate-500">Live airborne GPS position appears once the aircraft is in flight and broadcasting ADS-B.</p>`;

      out.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
          <div>
            <div class="text-lg font-extrabold text-navy-900">${data.airline} ${data.flightNum}</div>
            <div class="text-xs text-slate-500">${data.aircraft || 'Aircraft TBD'}${data.registration ? ' · ' + data.registration : ''}</div>
          </div>
          <span class="px-3 py-1 rounded-full bg-navy-900 text-amber-300 text-xs font-bold">${data.status}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 text-sm">
          <div class="bg-white p-3 rounded-xl border border-slate-200">
            <div class="text-[11px] font-bold text-slate-400 uppercase">Departure · ${data.departure.airport}</div>
            <div class="font-bold text-navy-900 mt-0.5">${data.departure.revised || data.departure.scheduled || '—'}</div>
            <div class="text-xs text-slate-500">Term ${data.departure.terminal || '—'} · Gate ${data.departure.gate || '—'}</div>
          </div>
          <div class="bg-white p-3 rounded-xl border border-slate-200">
            <div class="text-[11px] font-bold text-slate-400 uppercase">Arrival · ${data.arrival.airport}</div>
            <div class="font-bold text-navy-900 mt-0.5">${data.arrival.revised || data.arrival.scheduled || '—'}</div>
            <div class="text-xs text-slate-500">Term ${data.arrival.terminal || '—'} · Gate ${data.arrival.gate || '—'}${data.arrival.baggageBelt ? ' · Belt ' + data.arrival.baggageBelt : ''}</div>
          </div>
        </div>
        ${posHtml}
      `;
    } catch (err) {
      out.innerHTML = `<p class="text-sm font-semibold text-rose-700">Could not reach live tracking server.</p>`;
    }
  }

  const form = document.getElementById('live-track-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const num = document.getElementById('track-flight-input').value.trim().toUpperCase();
      if (num) trackFlight(num, dateInput ? dateInput.value : '');
    });
  }

  document.querySelectorAll('.quick-track-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const num = btn.dataset.quickTrack;
      const inp = document.getElementById('track-flight-input');
      if (inp) inp.value = num;
      trackFlight(num, dateInput ? dateInput.value : '');
    });
  });
})();
