# MoreQualifiedBookingsAI website (competing version)

An alternative to the page on `main`, built to get a visitor to the booking calendar faster. Plain HTML, CSS and JavaScript with no build step.

## Files

| File | Purpose |
|---|---|
| `index.html` | All page text |
| `styles.css` | All styling (colors are variables at the top; same palette as the original site) |
| `script.js` | Calendly calendar, booking pop-up, demo videos, example conversations |
| `assets/` | Portraits, video pictures and the Overpass font (open license included) |

## How booking works

- Wide screens show the Calendly calendar in the first screen.
- Every booking button opens the calendar in a pop-up, so the visitor never loses their place.
- Phones load the calendar only when a button is tapped. The header button stays on screen the whole way down. (A bottom bar was avoided because the "Powered by Netlify" badge sits there and would cover it.)
- If JavaScript is off, the buttons link straight to Calendly.

If the Calendly link changes, update `BOOKING_URL` in `script.js` and the Calendly links in `index.html`.

## Demo videos

The videos are on YouTube and play inside the page. Each one is an `<a class="video">` in `index.html`:

- `data-video` is the YouTube ID. Also change it in the `href`.
- The picture is a file in `assets/` (1120 x 630).
- The buttons below it start the video at `data-at` seconds. If the video is cut again, update those times.

Videos must be Public or Unlisted on YouTube. Private videos don't play here.

## To do

- **Voice receptionist video:** the second box in the demo section says "Video coming soon". A `TODO` comment in `index.html` shows how to add the video.
- **Phone number:** add one to the header and footer when there is a business line.

## Viewing it locally

Run `python3 -m http.server` in this folder and visit http://localhost:8000.
