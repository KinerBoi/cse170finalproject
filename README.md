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
