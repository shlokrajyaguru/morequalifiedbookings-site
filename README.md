# MoreQualifiedBookingsAI website

One-page landing site for an AI automation business serving HVAC, plumbing and roofing companies. Plain HTML, CSS and JavaScript, with no build step.

**Live site:** [https://shlokrajyaguru.github.io/morequalifiedbookings-site/](https://shlokrajyaguru.github.io/morequalifiedbookings-site/)

## Files

| File | Purpose |
|---|---|
| `index.html` | Page content: hero, "a day with it" timeline, services, about, booking |
| `styles.css` | All styling (colors are CSS variables at the top) |
| `script.js` | Booking link (see below) and footer year |
| `js/scenes.js` | The eight illustrated scenes (people, AI assistant, phone, calendar, dashboard) as inline SVG |
| `js/animate.js` | Scene animations and the pinned horizontal scroll |
| `vendor/` | GSAP and ScrollTrigger (animation libraries), included locally so the site has no external dependencies |
| `assets/shlok.jpg` | Portrait used in the About section |

## Built with

Plain HTML, CSS and JavaScript, plus [GSAP](https://gsap.com) 3 and its ScrollTrigger plugin (free under GSAP's standard license). Illustrations are hand-built SVG, so there are no image files to load besides the portrait.

## Viewing it locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## To do

- **Demo recording section:** add an audio clip or video of a sample call to the AI receptionist (a caller phoning a made-up plumbing company). It goes between the timeline and "What you get"; the spot is marked with a `TODO` comment in `index.html`. Once it is live, update the 11:30 AM timeline line that says the demo is heard on a call.

## Common edits

- **Add online booking:** put your Calendly (or similar) link in `BOOKING_URL` at the top of `script.js`. The booking section then shows the embedded calendar.
- **Add a testimonial:** needs the quote, name, title and permission. If the person is a relative, say so next to the quote.
- **Add contact info:** edit the footer and booking section in `index.html`.
- **Change the accent color:** edit `--acc` in `styles.css`.

## Hosting

GitHub Pages, served from the `main` branch root. Changes pushed to `main` go live in about a minute. To use a custom domain later, add it under Settings > Pages and point the domain's DNS to GitHub.
