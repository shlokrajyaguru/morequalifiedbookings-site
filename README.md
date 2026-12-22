# MoreQualifiedBookingsAI website (competing version)

An alternative to the page on `main`, built to get a visitor to the booking calendar faster. Plain HTML, CSS and JavaScript with no build step.

## Files

| File | Purpose |
|---|---|
| `index.html` | All page text |
| `styles.css` | All styling (colors are variables at the top; same palette as the original site) |
| `script.js` | Calendly calendar, booking pop-up, example conversations |
| `assets/` | Portraits and the Overpass font (open license included) |

## How booking works

- Wide screens show the Calendly calendar in the first screen.
- Every booking button opens the calendar in a pop-up, so the visitor never loses their place.
- Phones load the calendar only when a button is tapped. The header button stays on screen the whole way down. (A bottom bar was avoided because the "Powered by Netlify" badge sits there and would cover it.)
- If JavaScript is off, the buttons link straight to Calendly.

If the Calendly link changes, update `BOOKING_URL` in `script.js` and the Calendly links in `index.html`.

## To do

- **Demo recording:** add an audio clip or video of a sample call to the AI receptionist. The spot is marked with a `TODO` comment in the example section of `index.html`.
- **Phone number:** add one to the header and footer when there is a business line.

## Viewing it locally

Run `python3 -m http.server` in this folder and visit http://localhost:8000.
