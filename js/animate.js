/* Scene animations (GSAP) + the pinned horizontal scroll (ScrollTrigger). */
(function () {
  var q = function (svg, k) { return svg.querySelector('[data-k="' + k + '"]'); };
  var CENTER = { transformOrigin: '50% 50%' };

  function fly(tl, el, a, b, at, dur) {
    dur = dur || 0.9;
    tl.fromTo(el, { x: a[0], y: a[1], opacity: 0, scale: 0.5 }, { x: b[0], y: b[1], opacity: 1, scale: 1, duration: dur, ease: 'power1.inOut' }, at);
    tl.to(el, { opacity: 0, scale: 0.6, duration: 0.25 }, at + dur);
  }
  function pop(tl, el, at) {
    tl.fromTo(el, { opacity: 0, scale: 0.6, transformOrigin: '50% 100%' }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' }, at);
  }
  function fade(tl, el, at) { tl.to(el, { opacity: 0, duration: 0.25 }, at); }
  function fill(tl, el, at) {
    tl.fromTo(el, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.5, ease: 'power2.out' }, at);
  }
  function blink(tl, svg, k, times) {
    var e = q(svg, k + 'eyes'); if (!e) return;
    times.forEach(function (t) { tl.fromTo(e, { scaleY: 1, transformOrigin: '50% 50%' }, { scaleY: 0.1, duration: 0.09, yoyo: true, repeat: 1 }, t); });
  }
  function think(tl, svg, k, at) {
    var a = q(svg, k + 'ant'); if (!a) return;
    tl.fromTo(a, { scale: 1, transformOrigin: '50% 50%' }, { scale: 1.9, duration: 0.18, yoyo: true, repeat: 3 }, at);
  }
  function bob(tl, el, at, n) {
    tl.fromTo(el, { y: 0 }, { y: -5, duration: 0.25, yoyo: true, repeat: n || 3, ease: 'sine.inOut' }, at);
  }
  function pad(tl, t) { tl.to({}, { duration: 0.01 }, t); }
  function count(tl, el, to, at, dur, fmt) {
    var o = { v: 0 };
    tl.fromTo(o, { v: 0 }, { v: to, duration: dur, ease: 'power1.out', onUpdate: function () { el.textContent = fmt(Math.round(o.v)); } }, at);
  }

  var scenes = [
    /* 0 · 7:00 */
    function (svg, tl) {
      var cnt = q(svg, 'cnt');
      tl.call(function () { cnt.textContent = '0'; }, null, 0);
      tl.to(q(svg, 'ownarm'), { rotation: -22, transformOrigin: '0% 50%', duration: 0.35, yoyo: true, repeat: 17, ease: 'sine.inOut' }, 0);
      tl.to(q(svg, 'fan'), { rotation: 360, transformOrigin: '50% 50%', duration: 8, ease: 'none' }, 0);
      [0, 1, 2].forEach(function (i) {
        var t = 1 + i * 1.7;
        tl.fromTo(q(svg, 'n' + i), { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.35 }, t);
        tl.call(function () { cnt.textContent = String(i + 1); }, null, t);
        tl.fromTo(q(svg, 'ph'), { x: 0 }, { x: 3, duration: 0.06, repeat: 7, yoyo: true, ease: 'none' }, t);
      });
      pad(tl, 6.5);
    },
    /* 1 · 7:30 */
    function (svg, tl) {
      var s0 = q(svg, 'cals0'), s2 = q(svg, 'cals2');
      gsap.set([s0, s2], { scaleX: 0, transformOrigin: '0% 50%' });
      pop(tl, q(svg, 'ch1'), 0.2);
      fly(tl, q(svg, 'p1'), [112, 96], [258, 150], 0.5, 0.8);
      pop(tl, q(svg, 'ch2'), 0.6);
      fly(tl, q(svg, 'p2'), [112, 262], [258, 190], 0.9, 0.8);
      think(tl, svg, 'ai', 1.7);
      pop(tl, q(svg, 'timer'), 1.9);
      fly(tl, q(svg, 'p3'), [258, 150], [112, 96], 2.5, 0.8);
      pop(tl, q(svg, 'b1'), 3.3);
      fly(tl, q(svg, 'p4'), [258, 190], [112, 262], 2.9, 0.8);
      pop(tl, q(svg, 'b2'), 3.7);
      bob(tl, q(svg, 'c1'), 3.3, 1); bob(tl, q(svg, 'c2'), 3.7, 1);
      fly(tl, q(svg, 'p5'), [322, 190], [410, 150], 4.6, 0.8);
      fill(tl, q(svg, 'cals1'), 5.4);
      blink(tl, svg, 'ai', [2.4, 6]);
      pad(tl, 8);
    },
    /* 2 · 8:00 */
    function (svg, tl) {
      gsap.set(q(svg, 'cals2'), { scaleX: 0, transformOrigin: '0% 50%' });
      fly(tl, q(svg, 'p1'), [140, 232], [240, 100], 0.4, 0.9);
      fill(tl, q(svg, 'cals0'), 1.3);
      fly(tl, q(svg, 'p2'), [140, 238], [240, 148], 1.6, 0.9);
      fill(tl, q(svg, 'cals1'), 2.5);
      fly(tl, q(svg, 'p3'), [432, 150], [486, 196], 3.3, 0.8);
      pop(tl, q(svg, 'bo'), 4.1);
      bob(tl, q(svg, 'own'), 4.1, 1);
      blink(tl, svg, 'ai', [1.2, 5]);
      pad(tl, 7.5);
    },
    /* 3 · 9:30 */
    function (svg, tl) {
      tl.fromTo(q(svg, 'doc'), { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0);
      pop(tl, q(svg, 'wait'), 0.6);
      pop(tl, q(svg, 'b1'), 1.3);
      fly(tl, q(svg, 'p1'), [142, 236], [440, 230], 1.7, 1.1);
      pop(tl, q(svg, 'b2'), 3.1);
      bob(tl, q(svg, 'c1'), 3.1, 1);
      fly(tl, q(svg, 'p2'), [440, 236], [142, 236], 3.4, 1.1);
      fly(tl, q(svg, 'p3'), [142, 214], [214, 170], 4.7, 0.6);
      tl.fromTo(q(svg, 'stamp'), { opacity: 0, scale: 2.2, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, 5.3);
      tl.to(q(svg, 'wait'), { opacity: 0, duration: 0.3 }, 5.3);
      blink(tl, svg, 'ai', [2.8, 6.2]);
      pad(tl, 7.8);
    },
    /* 4 · 11:30 */
    function (svg, tl) {
      gsap.set(q(svg, 'cals1'), { scaleX: 0, transformOrigin: '0% 50%' });
      tl.to(q(svg, 'ownarm'), { rotation: -22, transformOrigin: '0% 50%', duration: 0.35, yoyo: true, repeat: 21, ease: 'sine.inOut' }, 0);
      fly(tl, q(svg, 'p1'), [112, 240], [258, 232], 0.3, 1.0);
      [q(svg, 'ring1'), q(svg, 'ring2')].forEach(function (r, i) {
        tl.fromTo(r, { scale: 0.5, opacity: 0.9, transformOrigin: '50% 50%' }, { scale: 2.6, opacity: 0, duration: 0.9, ease: 'power1.out' }, 1.3 + i * 0.3);
      });
      pop(tl, q(svg, 'b1'), 1.8);
      fade(tl, q(svg, 'b1'), 3.3);
      pop(tl, q(svg, 'b2'), 3.4);
      fly(tl, q(svg, 'p2'), [318, 244], [404, 100], 4.8, 0.9);
      fill(tl, q(svg, 'cals0'), 5.7);
      blink(tl, svg, 'ai', [2.2, 6.4]);
      pad(tl, 8);
    },
    /* 5 · 12:30 */
    function (svg, tl) {
      fly(tl, q(svg, 'p1'), [462, 240], [420, 170], 0.3, 0.8);
      [0, 1, 2].forEach(function (i) {
        tl.fromTo(q(svg, 'c' + i), { opacity: 0, x: 18 }, { opacity: 1, x: 0, duration: 0.45, ease: 'back.out(1.6)' }, 1.3 + i * 0.5);
      });
      bob(tl, q(svg, 'own'), 2.8, 1);
      blink(tl, svg, 'ai', [2, 5]);
      pad(tl, 6.5);
    },
    /* 6 · 2:00 */
    function (svg, tl) {
      gsap.set(q(svg, 'cals1'), { scaleX: 0, transformOrigin: '0% 50%' });
      fill(tl, q(svg, 'cals0'), 0.2);
      fly(tl, q(svg, 'p1'), [285, 136], [285, 190], 0.9, 0.7);
      think(tl, svg, 'ai', 1.5);
      pop(tl, q(svg, 'busy'), 1.7);
      fly(tl, q(svg, 'p2'), [322, 250], [446, 226], 2.2, 1.0);
      pop(tl, q(svg, 'b1'), 3.3);
      bob(tl, q(svg, 't2'), 3.3, 1);
      fly(tl, q(svg, 'p3'), [500, 200], [490, 150], 4.0, 0.8);
      tl.fromTo(q(svg, 'pin'), { y: -34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'bounce.out' }, 4.9);
      blink(tl, svg, 'ai', [3, 6.2]);
      pad(tl, 7.8);
    },
    /* 7 · 4:00 */
    function (svg, tl) {
      var money = function (n) { return '$' + n.toLocaleString('en-US'); }, plain = function (n) { return String(n); };
      var tgt = [[124, 100], [246, 100], [346, 100]];
      tgt.forEach(function (t, i) { fly(tl, q(svg, 'p' + (i + 1)), [508, 286], t, 0.3 + i * 0.7, 0.9); });
      tl.fromTo(q(svg, 't0'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 0.8);
      tl.fromTo(q(svg, 't1'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 1.5);
      tl.fromTo(q(svg, 't2'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 2.2);
      count(tl, q(svg, 'v0'), 48200, 0.9, 1.4, money);
      count(tl, q(svg, 'v1'), 12, 1.6, 1.0, plain);
      count(tl, q(svg, 'v2'), 7, 2.3, 1.0, plain);
      for (var i = 0; i < 5; i++) {
        tl.fromTo(q(svg, 'bar' + i).querySelector('rect'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.5, ease: 'back.out(1.5)' }, 2.6 + i * 0.12);
      }
      tl.fromTo(q(svg, 'pins'), { opacity: 0, scale: 0.5, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.4 }, 3.1);
      [0, 1, 2].forEach(function (i) {
        tl.fromTo(q(svg, 'r' + i), { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.4 }, 3.4 + i * 0.4);
      });
      blink(tl, svg, 'ai', [2, 5]);
      pad(tl, 7);
    },
    /* 8 · 6:00 */
    function (svg, tl) {
      var cy = [66, 134, 202];
      cy.forEach(function (y, i) {
        fly(tl, q(svg, 'p' + (i + 1)), [142, 240], [252, y], 0.3 + i * 0.6, 0.8);
        tl.fromTo(q(svg, 'd' + i), { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.4, ease: 'back.out(1.6)' }, 1.0 + i * 0.6);
      });
      pop(tl, q(svg, 'morn'), 3.2);
      cy.forEach(function (y, i) {
        fly(tl, q(svg, 'q' + (i + 1)), [404, y], [474, y], 4.1 + i * 0.4, 0.7);
        bob(tl, q(svg, 'a' + i), 4.8 + i * 0.4, 1);
      });
      blink(tl, svg, 'ai', [2.5, 6]);
      pad(tl, 7.2);
    }
  ];

  var built = {}, current = -1, visible = true;
  function timelineFor(i, loop) {
    if (built[i]) return built[i];
    var svg = document.querySelector('.panel[data-i="' + i + '"] svg');
    var tl = gsap.timeline({ paused: true, repeat: loop ? -1 : 0, repeatDelay: 2.4, defaults: { ease: 'power2.out' } });
    scenes[i](svg, tl);
    built[i] = tl;
    return tl;
  }

  function init() {
    var panels = Array.prototype.slice.call(document.querySelectorAll('.panel'));
    if (!window.SCENES) return;
    panels.forEach(function (p, i) { p.setAttribute('data-i', i); p.querySelector('.art').innerHTML = window.SCENES[i]; });

    var root = document.documentElement;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!window.gsap || !window.ScrollTrigger) return;
    if (reduce) {            // stacked layout, scenes shown in their finished state
      panels.forEach(function (p, i) { var tl = timelineFor(i, false); tl.progress(1).pause(); });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    root.classList.add('hscroll');
    var NAV = 58;
    var pin = document.querySelector('.h-pin'), track = document.querySelector('.h-track');
    var ticks = Array.prototype.slice.call(document.querySelectorAll('.clock li'));
    var fillBar = document.getElementById('clockFill');
    var dist = function () { return Math.max(1, track.scrollWidth - window.innerWidth); };

    function activate(i) {
      if (i === current) return;
      if (current > -1 && built[current]) built[current].pause(0);
      current = i;
      ticks.forEach(function (t, k) { t.classList.toggle('on', k === i); t.classList.toggle('done', k < i); });
      panels.forEach(function (p, k) { p.classList.toggle('active', k === i); });
      var tl = timelineFor(i, true);
      if (visible) tl.restart();
    }

    var tween = gsap.to(track, {
      x: function () { return -dist(); }, ease: 'none',
      scrollTrigger: {
        trigger: pin, pin: true, scrub: 0.5, start: 'top top+=' + NAV, end: function () { return '+=' + dist(); },
        invalidateOnRefresh: true, anticipatePin: 1,
        snap: { snapTo: 1 / (panels.length - 1), inertia: false, duration: { min: 0.15, max: 0.5 }, delay: 0.12, ease: 'power1.inOut' },
        onUpdate: function (self) { fillBar.style.width = (self.progress * 100) + '%'; }
      }
    });

    panels.forEach(function (p, i) {
      ScrollTrigger.create({
        trigger: p, containerAnimation: tween, start: 'left center', end: 'right center',
        onToggle: function (self) { if (self.isActive) activate(i); }
      });
    });

    activate(0);

    ticks.forEach(function (t, i) {      // click a time to jump to it
      t.addEventListener('click', function () {
        var st = tween.scrollTrigger;
        window.scrollTo({ top: st.start + (st.end - st.start) * (i / (panels.length - 1)), behavior: 'smooth' });
      });
    });

    // only animate while the section is on screen
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        var tl = built[current];
        if (tl) { visible ? tl.play() : tl.pause(); }
      }).observe(document.getElementById('day'));
    }

    // smooth anchor jumps that account for the pinned section
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href'); if (id.length < 2) return;
        var el = document.querySelector(id); if (!el) return;
        e.preventDefault();
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - NAV, behavior: 'smooth' });
      });
    });
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
