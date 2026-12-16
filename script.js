// Set this to your Calendly (or other) booking URL, e.g. "https://calendly.com/yourname/30min"
const BOOKING_URL = "";

(function () {
  document.getElementById("yr").textContent = new Date().getFullYear();

  // Booking embed + CTA wiring
  if (BOOKING_URL) {
    const box = document.getElementById("bookingBox");
    box.innerHTML = '<iframe src="' + BOOKING_URL + '" title="Book a call" loading="lazy"></iframe>';
  }

  // Timeline: reveal items and fill the rail as you scroll
  const items = [...document.querySelectorAll(".tl")];
  const fill = document.getElementById("railFill");
  const tl = document.getElementById("timeline");
  function update() {
    const vh = window.innerHeight, line = vh * 0.6;
    items.forEach(i => i.classList.toggle("on", i.getBoundingClientRect().top < line));
    const r = tl.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (line - r.top) / r.height));
    fill.style.height = (p * 100) + "%";
  }
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();
