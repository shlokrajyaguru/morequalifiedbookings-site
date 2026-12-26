// Calendly booking link. If it changes, also update the href on each data-book link in index.html
// (those are the fallback when JavaScript is off).
const BOOKING_URL = "https://calendly.com/shlok-morequalifiedbookingsai/30min";

(function () {
  const $ = (id) => document.getElementById(id);
  $("yr").textContent = new Date().getFullYear();

  // Adds the calendar to a box once.
  function loadCalendar(box) {
    if (box.querySelector("iframe")) return;
    const f = document.createElement("iframe");
    f.src = BOOKING_URL + "?embed_type=Inline&embed_domain=" + encodeURIComponent(location.hostname) +
      "&hide_event_type_details=1&hide_gdpr_banner=1&primary_color=e8590c";
    f.title = "Pick a time for a free 15-minute call";
    box.appendChild(f);
  }

  // Wide screens show the calendar in the first screen. It loads after the page so it never slows the text down.
  const wide = matchMedia("(min-width:901px)");
  const heroCalendar = () => { if (wide.matches) loadCalendar($("heroCal")); };
  if (document.readyState === "complete") heroCalendar(); else addEventListener("load", heroCalendar);
  wide.addEventListener("change", heroCalendar);

  // Every booking button opens the calendar on the spot.
  const dlg = $("dlg");
  if (dlg.showModal) {
    document.querySelectorAll("[data-book]").forEach((a) => a.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      loadCalendar($("dlgCal"));
      dlg.showModal();
    }));
    $("dlgX").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }

  // Demo videos. YouTube loads only after a click, so it never slows the page down.
  // Without JavaScript the picture links to the video on YouTube.
  let stopOther = null; // puts the picture back on the video that was playing
  document.querySelectorAll("[data-video]").forEach((link) => {
    const { video, title } = link.dataset;
    const player = document.createElement("div");
    player.className = "video";
    const stop = () => { player.replaceChildren(); player.replaceWith(link); };
    const play = (at) => {
      if (stopOther && stopOther !== stop) stopOther();
      stopOther = stop;
      const f = document.createElement("iframe");
      f.referrerPolicy = "strict-origin-when-cross-origin"; // YouTube shows error 153 without a referrer
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      f.title = title;
      f.src = "https://www.youtube-nocookie.com/embed/" + video + "?autoplay=1&playsinline=1&rel=0&start=" + at;
      player.replaceChildren(f);
      if (link.isConnected) link.replaceWith(player);
      f.focus({ preventScroll: true });
      player.scrollIntoView({ block: "nearest" });
    };
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      play(0);
    });
    link.closest("article").querySelectorAll("[data-at]").forEach((b) => b.addEventListener("click", () => play(b.dataset.at)));
  });
})();
