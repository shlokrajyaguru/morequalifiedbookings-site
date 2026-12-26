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

  // Example conversations (made up).
  const talks = [
    ["Dana", "2:14 PM", "Our heat stopped working this morning.", "We can help. A tech can come today at 4:00 or tomorrow at 9:00. Which works?", "Today at 4", "Booked: heater repair, today 4:00 PM"],
    ["Mike", "10:32 AM", "There's water under my kitchen sink.", "Turn the valve under the sink to the right to stop it. We can be there today at 1:00 or 3:30.", "1 works, thanks", "Booked: sink leak, today 1:00 PM"],
    ["Lee", "7:48 PM", "I found a wet spot on the ceiling after the rain.", "We can check the roof tomorrow at 8:00 or 11:00. Which is better?", "11 please", "Booked: roof inspection, tomorrow 11:00 AM"]
  ];
  const thread = $("thread"), picks = document.querySelectorAll("[data-ex]");
  picks.forEach((b) => b.addEventListener("click", () => {
    const t = talks[b.dataset.ex];
    picks.forEach((p) => p.setAttribute("aria-pressed", p === b));
    $("exWho").textContent = t[0];
    const rows = [["missed", "Missed call, " + t[1]], ["me", "Hi, sorry we missed you. We're out on a job. What's going on?"],
      ["them", t[2]], ["me", t[3]], ["them", t[4]], ["done", t[5]]];
    thread.classList.add("play");
    thread.replaceChildren(...rows.map(([c, s], i) => {
      const p = document.createElement("p");
      p.className = c; p.textContent = s; p.style.setProperty("--i", i);
      return p;
    }));
  }));
})();
