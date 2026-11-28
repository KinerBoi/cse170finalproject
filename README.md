# TEC Café · Computer Hub

CSE 170 final project — an interactive redesign of the TEC Café workstation reservation prototype. The interface preserves the six-workstation map and the sign-in, find, book, confirmation and reservation-management flows from the walkthrough, with a compact dark navy and gold interface.

## Run locally

Open `index.html` in a browser, or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`. No packages, API keys or build step required.

## Demo walkthrough

1. Click **Sign in to demo** (no real credentials).
2. Select **TEC-12** on the computer map. Search and filters work too.
3. Choose an available slot or **Choose another time**. Pick a future date/time and duration.
4. Confirm and open **My reservations**.
5. Modify or cancel the reservation; toggle the reminder preference. Reset demo data to repeat the walkthrough.

## Deploy on GitHub Pages

Place `index.html`, `styles.css`, `app.js`, and this README in the repository root. Commit and push to `main`. In repository Settings → Pages, choose Deploy from a branch, `main`, `/ (root)`, then Save.

## Files

- `index.html`: application entry point
- `styles.css`: responsive visual design
- `app.js`: UI, booking logic and local persistence

## Scope

This is a simulated class prototype, not an official UC San Diego service. Sample availability, workstation features other than the demonstrated TEC-12, and 8 AM–8 PM booking hours are illustrative. Reservations and reminder preferences are stored locally in the browser; there is no authentication server, real-time availability feed, email delivery or shared booking database. No actual university credentials are needed. Cancellation and demo reset are added demonstration conveniences.

## Update 2 — daily scheduling and games

- All six computers can be booked for any free future session, regardless of their current physical-use status.
- Reservations use the current device clock converted to `America/Los_Angeles` (PST/PDT). The displayed clock and current occupancy update automatically; the booking handler checks time and overlaps again before saving. This is not an independently verified satellite/network clock.
- Daily 30-minute schedule blocks cover 8 AM–8 PM Pacific. Green is free, gold is booked, red is physically in use now, and gray is elapsed time. Select another day or tap a free block to book.
- Demo in-person check-in allows a student at an idle station (including one with an active unclaimed reservation) to simulate physical use for up to 30 minutes, without extending beyond the current booking or next scheduled session. It changes the status to occupied but does not erase the reservation.
- Sample daily schedules repeat for demonstration. Existing local reservations take precedence over conflicting sample blocks. Game titles and physical occupancy are simulated, not a verified TEC Café inventory or live computer telemetry.
- Game libraries are shown on workstation details and searchable from Find.

For a daytime walkthrough, TEC-11 and TEC-15 have sample checked-in sessions during their morning blocks, and TEC-13 has a sample reservation with no check-in. Outside demo hours, no computer is marked occupied merely to create a visual example. Future booked slots remain visible in the daily schedule.
