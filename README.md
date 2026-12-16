# The New York–Ben Gurion Corridor (`JFK` · `EWR` ↔ `TLV`)

A Shabbos- and Yom Tov-observant full-stack flight booking, daily schedule, and crazy-deal alert web application built with **Node.js**, **Express**, **Tailwind CSS**, and **Chart.js**.

## Features
- **Shabbos & Yom Tov Observant Filtering**:
  - Automatically hides all NYC (`JFK` / `EWR`) departures after **14:00 Thursday** (or 14:00 the day before Erev Yom Tov) until **2 hours after Shabbat / Yom Tov ends**.
  - Automatically hides all Tel Aviv (`TLV`) departures after **05:00 Friday** (or 05:00 Erev Yom Tov) until **2 hours after Shabbat / Yom Tov ends**.
  - Includes 2027 Yom Tov windows (Pesach, Shavuot, Rosh Hashanah, Yom Kippur, Sukkot, Shemini Atzeret/Simchat Torah).
- **14-Day Cheapest Date Finder & Multi-Ticket Pricing**: Compares `JFK` vs `EWR` across surrounding dates and calculates group pricing for 1–9 tickets.
- **Daily Corridor Schedules**: Filter nonstop flights by direction, NY airport, airline, and day of the week.
- **Crazy Deals Club & Booking API**: Persists deal alert subscriptions and flight bookings (`NYTLV-XXXXX` PNR) in `data/db.json`.

## Quick Start
```bash
npm install
npm start
```
Then open `http://localhost:3000` in your browser (or add to your phone's home screen via the included PWA manifest and app icon).

## API Endpoints
- `GET /api/health` — Server status
- `GET /api/schedules` — Observant daily flight schedules
- `GET /api/search` — Cheapest date matrix + ranked flights for 1–9 tickets
- `GET /api/deals` — Curated Crazy Deals
- `POST /api/deals/subscribe` — Save a Crazy Deal price alert
- `POST /api/bookings` — Create a reservation and return a PNR
- `GET /api/bookings/:pnr` — Look up a reservation
