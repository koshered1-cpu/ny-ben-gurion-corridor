const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const CABIN_MULT = { economy: 1, premium: 1.75, business: 6.2 };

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

const YOM_TOV_WINDOWS = [
  { name: 'Pesach (First Days)', nyStart: '2027-04-20', tlvStart: '2027-04-21', end: '2027-04-24' },
  { name: 'Pesach (Last Days)', nyStart: '2027-04-26', tlvStart: '2027-04-27', end: '2027-04-29' },
  { name: 'Shavuot', nyStart: '2027-06-09', tlvStart: '2027-06-10', end: '2027-06-12' },
  { name: 'Rosh Hashanah', nyStart: '2027-09-30', tlvStart: '2027-10-01', end: '2027-10-03' },
  { name: 'Yom Kippur', nyStart: '2027-10-09', tlvStart: '2027-10-10', end: '2027-10-11' },
  { name: 'Sukkot (First Days)', nyStart: '2027-10-14', tlvStart: '2027-10-15', end: '2027-10-17' },
  { name: 'Shemini Atzeret / Simchat Torah', nyStart: '2027-10-21', tlvStart: '2027-10-22', end: '2027-10-24' }
];

function parseDateUTC(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function addDaysStr(str, delta) {
  const dt = parseDateUTC(str);
  dt.setUTCDate(dt.getUTCDate() + delta);
  return dt.toISOString().slice(0, 10);
}

function timeToMin(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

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

  if (flight.dir === 'NY_TLV') {
    if (dow === 4 && depMin > 14 * 60) return false;
    if (dow === 5) return false;
    if (dow === 6 && depMin < resumeMin) return false;
  } else {
    if (dow === 5 && depMin > 5 * 60) return false;
    if (dow === 6 && depMin < resumeMin) return false;
  }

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

function getSeasonalFactor(dateStr) {
  const dt = parseDateUTC(dateStr);
  const m = dt.getUTCMonth() + 1;
  const d = dt.getUTCDate();
  const dow = dt.getUTCDay();
  let factor = 1.0;
  if (m === 12 && d >= 16 && d <= 26) factor = 2.05;
  else if (m === 12 && d >= 27) factor = 1.38;
  else if (m === 1 || m === 2) factor = 0.96;
  else if (m === 3 || m === 4) factor = 1.24;
  else if (m >= 6 && m <= 8) factor = 1.45;
  else factor = 1.12;
  if (dow === 2 || dow === 3) factor *= 0.94;
  if (dow === 0 || dow === 4) factor *= 1.07;
  return factor;
}

function calcFlightPricing(flight, dateStr, passengers = 1, cabin = 'economy') {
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
  return { avgPerTicket: Math.round(total / passengers), total, promoLeft, bumpedSeats };
}

function getMatchingFlights(dir, airport, dateStr, airlineFilter = 'ALL') {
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

module.exports = {
  DAY_NAMES,
  FLIGHTS,
  CRAZY_DEALS,
  YOM_TOV_WINDOWS,
  addDaysStr,
  isFlightObservant,
  calcFlightPricing,
  getMatchingFlights
};
