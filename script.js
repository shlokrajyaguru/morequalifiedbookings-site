// Set this to your Calendly (or other) booking URL, e.g. "https://calendly.com/yourname/30min"
const BOOKING_URL = "https://calendly.com/shlok-morequalifiedbookingsai/30min";

(function () {
  document.getElementById("yr").textContent = new Date().getFullYear();

  // Booking embed + CTA wiring
  if (BOOKING_URL) {
    const box = document.getElementById("bookingBox");
    const src = BOOKING_URL + "?hide_gdpr_banner=1&primary_color=e8590c";
    box.innerHTML = '<iframe src="' + src + '" title="Book a free 30-minute audit call" loading="lazy"></iframe>' +
      '<p class="fine">Calendar not loading? <a class="link light" href="' + BOOKING_URL + '" target="_blank" rel="noopener">Open the booking page</a></p>';
  }

  // "What is one recovered quote worth" calculator
  const avg = document.getElementById("cAvg"), n = document.getElementById("cN"), out = document.getElementById("cOut");
  if (avg && n && out) {
    const calc = () => {
      const v = Math.max(0, Number(avg.value) || 0) * Math.max(0, Number(n.value) || 0) * 12;
      out.textContent = "$" + Math.round(v).toLocaleString("en-US");
    };
    avg.addEventListener("input", calc); n.addEventListener("input", calc); calc();
  }
})();
