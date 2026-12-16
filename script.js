// Set this to your Calendly (or other) booking URL, e.g. "https://calendly.com/yourname/30min"
const BOOKING_URL = "";

(function () {
  document.getElementById("yr").textContent = new Date().getFullYear();

  // Booking embed + CTA wiring
  if (BOOKING_URL) {
    const box = document.getElementById("bookingBox");
    box.innerHTML = '<iframe src="' + BOOKING_URL + '" title="Book a call" loading="lazy"></iframe>';
  }

})();
