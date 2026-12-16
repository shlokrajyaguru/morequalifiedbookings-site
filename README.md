# MoreQualifiedBookingsAI website

One-page landing site for an AI automation business serving HVAC, plumbing and roofing companies. Plain HTML, CSS and JavaScript, with no build step.

**Live site:** https://shlokrajyaguru.github.io/morequalifiedbookings-site/

## Files

| File | Purpose |
|---|---|
| `index.html` | Page content: hero, "a day with it" timeline, services, about, booking |
| `styles.css` | All styling (colors are CSS variables at the top) |
| `script.js` | Timeline scroll animation and the booking link (see below) |
| `assets/shlok.jpg` | Portrait used in the About section |

## Viewing it locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Common edits

- **Add online booking:** put your Calendly (or similar) link in `BOOKING_URL` at the top of `script.js`. The booking section then shows the embedded calendar.
- **Add a testimonial:** needs the quote, name, title and permission. If the person is a relative, say so next to the quote.
- **Add contact info:** edit the footer and booking section in `index.html`.
- **Change the accent color:** edit `--acc` in `styles.css`.

## Hosting

GitHub Pages, served from the `main` branch root. Changes pushed to `main` go live in about a minute. To use a custom domain later, add it under Settings > Pages and point the domain's DNS to GitHub.
