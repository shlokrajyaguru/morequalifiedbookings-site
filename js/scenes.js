/* Flat "explainer" illustrations for the timeline. Pure string builders:
   every animated part carries a data-k key that js/animate.js looks up. */
(function (root) {
  var C = { ink: '#14161a', acc: '#e8590c', soft: '#ffe8d9', blob: '#f1f1ec', blue: '#3b82f6',
    green: '#2f9e44', red: '#e03131', grey: '#c9ccd2', mute: '#5b616b', white: '#fff',
    skin: ['#f1c8a5', '#c68a5e', '#8d5a3b'], line: '#d9d9d0' };

  function txt(x, y, s, o) {
    o = o || {};
    return '<text' + (o.k ? ' data-k="' + o.k + '"' : '') + ' x="' + x + '" y="' + y + '" font-size="' + (o.size || 12) +
      '" font-weight="' + (o.weight || 600) + '" fill="' + (o.fill || C.ink) + '" text-anchor="' + (o.anchor || 'middle') + '">' + s + '</text>';
  }
  function blob() { return '<circle cx="280" cy="172" r="150" fill="' + C.blob + '"/>'; }
  function ground(y) { return '<line x1="30" y1="' + y + '" x2="530" y2="' + y + '" stroke="' + C.line + '" stroke-width="3" stroke-linecap="round"/>'; }
  function link(x1, y1, x2, y2) {
    return '<line class="flow" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + C.grey + '" stroke-width="2" stroke-dasharray="4 7" stroke-linecap="round"/>';
  }
  function label(x, y, s) { return txt(x, y, s, { size: 11, fill: C.mute, weight: 600 }); }

  /* feet at (x,y). k = key of the head group (for bobbing); opts.arm adds a swinging arm */
  function person(k, x, y, o) {
    o = o || {};
    var shirt = o.shirt || C.blue, skin = o.skin || C.skin[0], hair = o.hair || C.ink, s = o.scale || 1;
    var head = '<rect x="-7" y="-74" width="14" height="14" fill="' + skin + '"/>' +
      '<circle cx="0" cy="-86" r="21" fill="' + skin + '"/>';
    if (o.hat) {
      head += '<path d="M-24 -95 A24 24 0 0 1 24 -95Z" fill="' + C.acc + '"/><rect x="-29" y="-97" width="58" height="6" rx="3" fill="' + C.acc + '"/>';
    } else {
      head += '<path d="M-21 -90 A21 21 0 0 1 21 -90 Q0 -101 -21 -90Z" fill="' + hair + '"/>';
    }
    head += '<circle cx="-7" cy="-83" r="2.4" fill="' + C.ink + '"/><circle cx="7" cy="-83" r="2.4" fill="' + C.ink + '"/>' +
      '<path d="M-6 -75 Q0 -70 6 -75" stroke="' + C.ink + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    var arm = o.arm ? '<g data-k="' + k + 'arm"><line x1="14" y1="-48" x2="46" y2="-42" stroke="' + skin + '" stroke-width="11" stroke-linecap="round"/>' +
      '<circle cx="52" cy="-41" r="8" fill="' + C.grey + '" stroke="' + C.ink + '" stroke-width="2.5"/></g>' : '';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="2" rx="30" ry="6" fill="' + C.ink + '" opacity=".08"/>' +
      '<rect x="-22" y="-64" width="44" height="64" rx="18" fill="' + shirt + '"/>' + arm +
      '<g data-k="' + k + '">' + head + '</g></g>';
  }

  function robot(k, x, y, o) {
    o = o || {};
    var s = o.scale || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="2" rx="36" ry="6" fill="' + C.ink + '" opacity=".08"/>' +
      '<rect x="-26" y="-62" width="52" height="58" rx="16" fill="' + C.ink + '"/>' +
      '<circle cx="0" cy="-34" r="7" fill="' + C.acc + '" data-k="' + k + 'core"/>' +
      '<g data-k="' + k + '">' +
      '<line x1="0" y1="-117" x2="0" y2="-104" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<circle cx="0" cy="-120" r="5" fill="' + C.acc + '" data-k="' + k + 'ant"/>' +
      '<rect x="-32" y="-106" width="64" height="44" rx="16" fill="#fff" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<rect x="-23" y="-97" width="46" height="26" rx="11" fill="' + C.ink + '"/>' +
      '<g data-k="' + k + 'eyes"><circle cx="-9" cy="-84" r="4.2" fill="#ffd8be"/><circle cx="9" cy="-84" r="4.2" fill="#ffd8be"/></g>' +
      (o.headset ? '<path d="M-35 -88 A35 32 0 0 1 35 -88" fill="none" stroke="' + C.acc + '" stroke-width="5" stroke-linecap="round"/>' +
        '<rect x="-40" y="-92" width="9" height="18" rx="4" fill="' + C.acc + '"/><rect x="31" y="-92" width="9" height="18" rx="4" fill="' + C.acc + '"/>' +
        '<path d="M-36 -72 Q-30 -62 -14 -64" fill="none" stroke="' + C.acc + '" stroke-width="3" stroke-linecap="round"/>' : '') +
      '</g></g>';
  }

  function chip(k, x, y, w, s, o) {
    o = o || {};
    return '<g data-k="' + k + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="11" fill="' + (o.fill || C.ink) + '"/>' +
      txt(x + w / 2, y + 15, s, { size: 11, fill: o.color || '#fff' }) + '</g>';
  }

  /* speech bubble. tail:{x,y} is the point it indicates; side 'b' = tail from bottom edge, 'l' = from left edge */
  function bubble(k, x, y, w, lines, tail, o) {
    o = o || {};
    if (typeof lines === 'string') lines = [lines];
    var h = 14 + lines.length * 16, fill = o.fill || '#fff', stroke = o.stroke || C.ink, t = '';
    if (o.side === 'l') {
      var ym = y + h / 2;
      t = '<path d="M' + (x + 1) + ' ' + (ym - 7) + ' L' + tail.x + ' ' + tail.y + ' L' + (x + 1) + ' ' + (ym + 7) + 'Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5" stroke-linejoin="round"/>';
    } else {
      var bx = Math.max(x + 16, Math.min(x + w - 16, tail.x));
      t = '<path d="M' + (bx - 8) + ' ' + (y + h - 1) + ' L' + tail.x + ' ' + tail.y + ' L' + (bx + 8) + ' ' + (y + h - 1) + 'Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5" stroke-linejoin="round"/>';
    }
    var body = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
    if (o.side === 'l') body += '<rect x="' + (x + 1.5) + '" y="' + (y + h / 2 - 6) + '" width="3" height="12" fill="' + fill + '"/>';
    else body += '<rect x="' + (Math.max(x + 16, Math.min(x + w - 16, tail.x)) - 6.5) + '" y="' + (y + h - 3) + '" width="13" height="4" fill="' + fill + '"/>';
    var tx = '';
    for (var i = 0; i < lines.length; i++) tx += txt(x + w / 2, y + 19 + i * 16, lines[i], { size: 11, fill: o.color || C.ink, weight: 600 });
    return '<g data-k="' + k + '">' + t + body + tx + '</g>';
  }

  function calendar(k, x, y, w, h, title, rows, o) {
    o = o || {};
    var n = rows.length, rh = (h - 44) / n, out = '<g transform="translate(' + x + ' ' + y + ')">' +
      '<rect width="' + w + '" height="' + h + '" rx="12" fill="#fff" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<path d="M1.5 28 V13.5 A10.5 10.5 0 0 1 12 3 H' + (w - 12) + ' A10.5 10.5 0 0 1 ' + (w - 1.5) + ' 13.5 V28Z" fill="' + C.acc + '"/>' +
      txt(w / 2, 19, title, { size: 12, fill: '#fff', weight: 700 });
    for (var i = 0; i < n; i++) {
      var yy = 38 + i * rh, bh = Math.min(26, rh - 8);
      out += txt(10, yy + bh / 2 + 4, rows[i].t, { size: 10, fill: C.mute, anchor: 'start', weight: 600 }) +
        '<rect x="50" y="' + yy + '" width="' + (w - 62) + '" height="' + bh + '" rx="8" fill="' + C.blob + '"/>' +
        '<g data-k="' + k + 's' + i + '"><rect x="50" y="' + yy + '" width="' + (w - 62) + '" height="' + bh + '" rx="8" fill="' + (rows[i].c || C.green) + '"/>' +
        txt(58, yy + bh / 2 + 4, rows[i].l || '', { size: 10, fill: '#fff', anchor: 'start', weight: 700 }) + '</g>';
    }
    return out + '</g>';
  }

  /* packets (drawn last so they sit on top), centred on 0,0, moved by GSAP */
  var pk = {
    msg: function (k) { return '<g data-k="' + k + '" opacity="0"><rect x="-15" y="-11" width="30" height="22" rx="5" fill="#fff" stroke="' + C.acc + '" stroke-width="3"/><path d="M-15 -8 L0 3 L15 -8" fill="none" stroke="' + C.acc + '" stroke-width="3" stroke-linejoin="round"/></g>'; },
    data: function (k) { return '<g data-k="' + k + '" opacity="0"><rect x="-14" y="-14" width="28" height="28" rx="7" fill="' + C.acc + '"/><path d="M-7 -5 H7 M-7 1 H7 M-7 7 H1" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>'; },
    ok: function (k) { return '<g data-k="' + k + '" opacity="0"><circle r="14" fill="' + C.green + '"/><path d="M-6 0 L-2 5 L7 -5" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>'; },
    call: function (k) { return '<g data-k="' + k + '" opacity="0"><circle r="15" fill="' + C.green + '"/><path d="M-5 -6 Q-6 -8 -3 -8 L-1 -4 L-3 -2 Q-1 3 3 5 L5 3 L9 5 Q9 8 7 8 Q-7 6 -5 -6Z" fill="#fff"/></g>'; }
  };

  function wrap(label, inner) {
    return '<svg viewBox="0 0 560 340" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system,BlinkMacSystemFont,Inter,Segoe UI,Roboto,Helvetica,Arial,sans-serif">' + inner + '</svg>';
  }

  var S = [];

  /* 0 · 7:00 on the job, phone piling up */
  S.push(wrap('An owner repairing an AC unit while his phone collects missed calls',
    blob() + ground(302) +
    '<rect x="352" y="204" width="120" height="98" rx="10" fill="#e4e7eb" stroke="' + C.ink + '" stroke-width="3"/>' +
    '<circle cx="412" cy="253" r="34" fill="#fff" stroke="' + C.ink + '" stroke-width="3"/>' +
    '<g data-k="fan"><path d="M412 253 L412 224 M412 253 L441 253 M412 253 L412 282 M412 253 L383 253" stroke="' + C.ink + '" stroke-width="5" stroke-linecap="round"/><circle cx="412" cy="253" r="6" fill="' + C.acc + '"/></g>' +
    '<rect x="364" y="302" width="12" height="10" fill="' + C.ink + '"/><rect x="448" y="302" width="12" height="10" fill="' + C.ink + '"/>' +
    person('own', 292, 302, { shirt: C.ink, hat: true, arm: true }) + label(292, 326, 'On a job') +
    '<g data-k="ph"><rect x="56" y="118" width="96" height="176" rx="16" fill="' + C.ink + '"/><rect x="62" y="126" width="84" height="160" rx="11" fill="#fff"/>' +
    txt(104, 146, '9:41', { size: 14, weight: 700 }) +
    '<g data-k="n0"><rect x="67" y="160" width="74" height="26" rx="7" fill="' + C.blob + '"/><circle cx="76" cy="173" r="4" fill="' + C.red + '"/>' + txt(84, 177, 'Missed call', { size: 10, anchor: 'start' }) + '</g>' +
    '<g data-k="n1"><rect x="67" y="192" width="74" height="26" rx="7" fill="' + C.blob + '"/><circle cx="76" cy="205" r="4" fill="' + C.red + '"/>' + txt(84, 209, 'New lead', { size: 10, anchor: 'start' }) + '</g>' +
    '<g data-k="n2"><rect x="67" y="224" width="74" height="26" rx="7" fill="' + C.blob + '"/><circle cx="76" cy="237" r="4" fill="' + C.red + '"/>' + txt(84, 241, 'New quote', { size: 10, anchor: 'start' }) + '</g>' +
    '<circle cx="152" cy="118" r="13" fill="' + C.red + '"/>' + txt(152, 123, '0', { size: 13, fill: '#fff', weight: 700, k: 'cnt' }) + '</g>' +
    label(104, 312, 'Unanswered')));

  /* 1 · 7:30 instant replies to several leads */
  S.push(wrap('Two customers message a company and an AI assistant replies to both within seconds',
    blob() + ground(312) +
    link(112, 96, 252, 160) + link(112, 262, 252, 200) + link(326, 170, 400, 140) +
    person('c1', 80, 150, { shirt: C.blue, skin: C.skin[1] }) + person('c2', 80, 312, { shirt: C.green, skin: C.skin[0], hair: '#6b4423' }) +
    chip('ch1', 36, 4, 88, 'Google ad', { fill: C.blue }) + chip('ch2', 22, 166, 116, 'Website form', { fill: C.green }) +
    robot('ai', 290, 250) +
    chip('timer', 252, 92, 104, 'Replied in 0:12', { fill: C.acc }) +
    calendar('cal', 404, 70, 140, 130, 'Thursday', [{ t: '10:00', l: '' }, { t: '2:00', l: 'Dana · AC' }, { t: '4:30', l: '' }]) +
    bubble('b1', 118, 50, 134, ['Hi Dana! Tomorrow', '2 PM work?'], { x: 104, y: 74 }, { side: 'l' }) +
    bubble('b2', 118, 224, 134, ['Hi Mike, I can book', 'you in. 9 or 11?'], { x: 104, y: 252 }, { side: 'l' }) +
    pk.msg('p1') + pk.msg('p2') + pk.msg('p3') + pk.msg('p4') + pk.data('p5')));

  /* 2 · 8:00 booked on the calendar */
  S.push(wrap('The AI assistant books two appointments on the owner\'s calendar and tells him',
    blob() + ground(312) +
    link(150, 200, 238, 150) + link(432, 150, 470, 215) +
    robot('ai', 105, 300) +
    calendar('cal', 232, 48, 200, 190, 'Thursday', [{ t: '9:00', l: 'Estimate · Rivera' }, { t: '11:30', l: 'Inspection · Cho' }, { t: '2:00', l: '' }]) +
    person('own', 490, 312, { shirt: C.ink, hat: true }) + label(490, 332, 'You') +
    bubble('bo', 438, 140, 116, ['2 new bookings'], { x: 484, y: 190 }, { fill: C.soft, stroke: C.acc }) +
    pk.data('p1') + pk.data('p2') + pk.ok('p3')));

  /* 3 · 9:30 quote follow-up */
  S.push(wrap('The AI follows up on a quote with no reply and the customer signs',
    blob() + ground(312) + link(150, 215, 258, 170) + link(340, 170, 442, 215) +
    robot('ai', 105, 312) +
    '<g data-k="doc"><g transform="translate(205 64) rotate(-3 65 85)"><rect width="140" height="186" rx="10" fill="#fff" stroke="' + C.ink + '" stroke-width="3"/>' +
    '<rect x="14" y="16" width="52" height="8" rx="4" fill="' + C.ink + '"/><rect x="14" y="36" width="112" height="6" rx="3" fill="' + C.grey + '"/><rect x="14" y="50" width="96" height="6" rx="3" fill="' + C.grey + '"/><rect x="14" y="64" width="104" height="6" rx="3" fill="' + C.grey + '"/>' +
    txt(70, 124, '$8,400', { size: 26, weight: 800 }) + txt(70, 146, 'New HVAC system', { size: 11, fill: C.mute }) +
    '<g data-k="stamp"><rect x="26" y="150" width="90" height="26" rx="6" fill="none" stroke="' + C.green + '" stroke-width="3"/>' + txt(71, 169, 'SIGNED', { size: 15, fill: C.green, weight: 800 }) + '</g></g></g>' +
    chip('wait', 216, 22, 116, 'Sent 3 days ago', { fill: C.grey, color: C.ink }) +
    person('c1', 470, 312, { shirt: C.green, skin: C.skin[2] }) +
    bubble('b1', 20, 98, 150, ['Still interested? Happy', 'to answer questions!'], { x: 86, y: 174 }) +
    bubble('b2', 392, 96, 140, ['Yes, let\'s do it!'], { x: 468, y: 200 }, { fill: C.soft, stroke: C.acc }) +
    pk.msg('p1') + pk.msg('p2') + pk.ok('p3')));

  /* 4 · 11:30 AI voice receptionist */
  S.push(wrap('A customer calls while the owner is busy and an AI receptionist books the job',
    blob() + ground(312) + link(112, 214, 250, 214) + link(316, 190, 410, 130) +
    person('c1', 70, 312, { shirt: C.blue, skin: C.skin[1] }) +
    '<g transform="translate(104 238) rotate(15)"><rect width="16" height="30" rx="4" fill="' + C.ink + '"/><rect x="2" y="3" width="12" height="22" rx="2" fill="#fff"/></g>' +
    robot('ai', 285, 312, { headset: true }) +
    '<circle data-k="ring1" cx="285" cy="228" r="20" fill="none" stroke="' + C.green + '" stroke-width="3"/><circle data-k="ring2" cx="285" cy="228" r="20" fill="none" stroke="' + C.green + '" stroke-width="3"/>' +
    calendar('cal', 395, 34, 150, 110, 'Today', [{ t: '2:00', l: 'Heater · Lee' }, { t: '4:00', l: '' }]) +
    person('own', 492, 312, { shirt: C.ink, hat: true, arm: true, scale: .9 }) + label(492, 332, 'On a job') +
    bubble('b1', 22, 134, 150, ['My heater just', 'stopped working!'], { x: 70, y: 214 }) +
    bubble('b2', 172, 100, 160, ['I can get a tech to', 'you at 2 PM. Sound good?'], { x: 285, y: 190 }, { fill: C.soft, stroke: C.acc }) +
    pk.call('p1') + pk.data('p2')));

  /* 5 · 12:30 lunch briefing */
  S.push(wrap('A summary of the morning arrives on the owner\'s phone at lunch',
    blob() + ground(312) + link(462, 220, 432, 160) +
    person('own', 120, 312, { shirt: C.ink, hat: true, skin: C.skin[0] }) + label(120, 332, 'Lunch') +
    '<g transform="translate(176 286)"><rect width="54" height="10" rx="5" fill="#f2c879" stroke="' + C.ink + '" stroke-width="2"/><rect y="9" width="54" height="6" rx="3" fill="' + C.green + '"/><rect y="14" width="54" height="12" rx="5" fill="#f2c879" stroke="' + C.ink + '" stroke-width="2"/></g>' +
    '<rect x="270" y="30" width="150" height="266" rx="20" fill="' + C.ink + '"/><rect x="278" y="40" width="134" height="246" rx="14" fill="#fff"/>' +
    txt(345, 66, 'Today\'s briefing', { size: 13, weight: 800 }) +
    '<g data-k="c0"><rect x="288" y="86" width="114" height="46" rx="10" fill="' + C.blob + '"/><circle cx="304" cy="109" r="7" fill="' + C.blue + '"/>' + txt(318, 106, '3 new leads', { size: 11, anchor: 'start', weight: 700 }) + txt(318, 121, 'all replied to', { size: 10, anchor: 'start', fill: C.mute }) + '</g>' +
    '<g data-k="c1"><rect x="288" y="142" width="114" height="46" rx="10" fill="' + C.blob + '"/><circle cx="304" cy="165" r="7" fill="' + C.green + '"/>' + txt(318, 162, '2 booked', { size: 11, anchor: 'start', weight: 700 }) + txt(318, 177, 'on your calendar', { size: 10, anchor: 'start', fill: C.mute }) + '</g>' +
    '<g data-k="c2"><rect x="288" y="198" width="114" height="46" rx="10" fill="' + C.soft + '"/><circle cx="304" cy="221" r="7" fill="' + C.acc + '"/>' + txt(318, 218, '1 needs you', { size: 11, anchor: 'start', weight: 700 }) + txt(318, 233, '$12k quote', { size: 10, anchor: 'start', fill: C.mute }) + '</g>' +
    robot('ai', 490, 312, { scale: .9 }) +
    pk.data('p1')));

  /* 6 · 2:00 dispatch */
  S.push(wrap('The AI assigns a free technician to a job when the owner and another tech are busy',
    blob() + ground(312) + link(285, 140, 285, 160) + link(325, 240, 440, 210) +
    calendar('cal', 205, 22, 160, 112, 'Thu 2:30', [{ t: '2:30', l: 'Estimate · Park' }, { t: '4:00', l: '' }]) +
    robot('ai', 285, 312) +
    person('t1', 85, 312, { shirt: C.grey, skin: C.skin[1], hat: true }) + label(85, 332, 'Tech 1') +
    chip('busy', 49, 160, 72, 'Busy', { fill: C.grey, color: C.ink }) +
    person('t2', 480, 312, { shirt: C.green, skin: C.skin[0], hat: true }) + label(480, 332, 'Tech 2') +
    '<g data-k="house"><path d="M440 118 L490 76 L540 118Z" fill="' + C.ink + '"/><rect x="452" y="118" width="76" height="50" fill="#fff" stroke="' + C.ink + '" stroke-width="3"/><rect x="478" y="136" width="22" height="32" fill="' + C.acc + '"/></g>' +
    '<g data-k="pin"><path d="M490 70 C480 56 474 50 474 42 A16 16 0 0 1 506 42 C506 50 500 56 490 70Z" fill="' + C.red + '"/><circle cx="490" cy="42" r="5.5" fill="#fff"/></g>' +
    bubble('b1', 326, 150, 112, ['Job at 2:30 PM,', 'Park residence'], { x: 466, y: 200 }, { fill: C.soft, stroke: C.acc }) +
    pk.data('p1') + pk.msg('p2') + pk.ok('p3')));

  /* 7 · 4:00 dashboard */
  S.push(wrap('A dashboard shows leads, quotes sent, and what the AI is working on',
    blob() +
    '<rect x="44" y="26" width="460" height="256" rx="16" fill="#fff" stroke="' + C.ink + '" stroke-width="3"/>' +
    '<rect x="44" y="26" width="460" height="30" rx="14" fill="' + C.ink + '"/><rect x="44" y="40" width="460" height="16" fill="' + C.ink + '"/>' +
    '<circle cx="62" cy="41" r="4" fill="' + C.acc + '"/><circle cx="76" cy="41" r="4" fill="#fff" opacity=".5"/><circle cx="90" cy="41" r="4" fill="#fff" opacity=".5"/>' +
    '<g data-k="t0"><rect x="60" y="70" width="130" height="58" rx="10" fill="' + C.blob + '"/>' + txt(72, 90, 'Quotes out', { size: 10, anchor: 'start', fill: C.mute }) + txt(72, 116, '$0', { size: 22, anchor: 'start', weight: 800, k: 'v0' }) + '</g>' +
    '<g data-k="t1"><rect x="200" y="70" width="90" height="58" rx="10" fill="' + C.blob + '"/>' + txt(212, 90, 'Leads', { size: 10, anchor: 'start', fill: C.mute }) + txt(212, 116, '0', { size: 22, anchor: 'start', weight: 800, k: 'v1' }) + '</g>' +
    '<g data-k="t2"><rect x="300" y="70" width="90" height="58" rx="10" fill="' + C.soft + '"/>' + txt(312, 90, 'Booked', { size: 10, anchor: 'start', fill: C.mute }) + txt(312, 116, '0', { size: 22, anchor: 'start', weight: 800, fill: C.acc, k: 'v2' }) + '</g>' +
    '<rect x="402" y="70" width="88" height="58" rx="10" fill="' + C.blob + '"/>' + txt(414, 90, 'Techs', { size: 10, anchor: 'start', fill: C.mute }) + '<g data-k="pins"><circle cx="420" cy="108" r="6" fill="' + C.green + '"/><circle cx="446" cy="112" r="6" fill="' + C.green + '"/><circle cx="470" cy="104" r="6" fill="' + C.grey + '"/></g>' +
    txt(60, 154, 'Leads this week', { size: 10, anchor: 'start', fill: C.mute }) +
    '<g transform="translate(60 258)"><g data-k="bar0"><rect width="26" height="70" y="-70" rx="5" fill="' + C.grey + '"/></g><g data-k="bar1" transform="translate(40 0)"><rect width="26" height="48" y="-48" rx="5" fill="' + C.grey + '"/></g><g data-k="bar2" transform="translate(80 0)"><rect width="26" height="86" y="-86" rx="5" fill="' + C.grey + '"/></g><g data-k="bar3" transform="translate(120 0)"><rect width="26" height="62" y="-62" rx="5" fill="' + C.grey + '"/></g><g data-k="bar4" transform="translate(160 0)"><rect width="26" height="96" y="-96" rx="5" fill="' + C.acc + '"/></g></g>' +
    '<g data-k="r0"><rect x="270" y="160" width="220" height="34" rx="9" fill="' + C.blob + '"/><circle cx="288" cy="177" r="9" fill="' + C.blue + '"/>' + txt(304, 181, 'Dana R. · AC repair', { size: 11, anchor: 'start' }) + '<rect x="418" y="168" width="62" height="18" rx="9" fill="' + C.green + '"/>' + txt(449, 181, 'Booked', { size: 10, fill: '#fff' }) + '</g>' +
    '<g data-k="r1"><rect x="270" y="202" width="220" height="34" rx="9" fill="' + C.blob + '"/><circle cx="288" cy="219" r="9" fill="' + C.green + '"/>' + txt(304, 223, 'Park · New system', { size: 11, anchor: 'start' }) + '<rect x="418" y="210" width="62" height="18" rx="9" fill="' + C.acc + '"/>' + txt(449, 223, 'AI follow-up', { size: 9, fill: '#fff' }) + '</g>' +
    '<g data-k="r2"><rect x="270" y="244" width="220" height="30" rx="9" fill="' + C.blob + '"/><circle cx="288" cy="259" r="9" fill="' + C.skin[1] + '"/>' + txt(304, 263, 'Cho · Inspection', { size: 11, anchor: 'start' }) + '<rect x="418" y="251" width="62" height="18" rx="9" fill="' + C.grey + '"/>' + txt(449, 264, 'Tomorrow', { size: 10 }) + '</g>' +
    robot('ai', 520, 328, { scale: .55 }) +
    pk.data('p1') + pk.data('p2') + pk.data('p3')));

  /* 8 · 6:00 evening outreach drafts */
  S.push(wrap('At night the AI drafts referral and membership messages to past customers for the morning',
    blob() + ground(312) + link(150, 240, 248, 120) +
    '<path d="M70 36 A26 26 0 1 0 92 78 A20 20 0 1 1 70 36Z" fill="' + C.ink + '"/><circle cx="118" cy="40" r="3" fill="' + C.acc + '"/><circle cx="46" cy="96" r="2.5" fill="' + C.acc + '"/><circle cx="128" cy="86" r="2" fill="' + C.acc + '"/>' +
    robot('ai', 105, 312) +
    '<g data-k="d0"><rect x="250" y="40" width="150" height="52" rx="12" fill="#fff" stroke="' + C.ink + '" stroke-width="3"/>' + txt(262, 63, 'Referral ask', { size: 12, anchor: 'start', weight: 700 }) + txt(262, 80, 'Sends 9:00 AM', { size: 10, anchor: 'start', fill: C.mute }) + '</g>' +
    '<g data-k="d1"><rect x="250" y="108" width="150" height="52" rx="12" fill="#fff" stroke="' + C.ink + '" stroke-width="3"/>' + txt(262, 131, 'Membership offer', { size: 12, anchor: 'start', weight: 700 }) + txt(262, 148, 'Sends 9:00 AM', { size: 10, anchor: 'start', fill: C.mute }) + '</g>' +
    '<g data-k="d2"><rect x="250" y="176" width="150" height="52" rx="12" fill="#fff" stroke="' + C.ink + '" stroke-width="3"/>' + txt(262, 199, 'Seasonal tune-up', { size: 12, anchor: 'start', weight: 700 }) + txt(262, 216, 'Sends 9:00 AM', { size: 10, anchor: 'start', fill: C.mute }) + '</g>' +
    '<g data-k="a0"><circle cx="498" cy="66" r="20" fill="' + C.skin[0] + '"/><path d="M478 62 A20 20 0 0 1 518 62 Q498 52 478 62Z" fill="' + C.ink + '"/></g>' +
    '<g data-k="a1"><circle cx="498" cy="134" r="20" fill="' + C.skin[1] + '"/><path d="M478 130 A20 20 0 0 1 518 130 Q498 120 478 130Z" fill="#6b4423"/></g>' +
    '<g data-k="a2"><circle cx="498" cy="202" r="20" fill="' + C.skin[2] + '"/><path d="M478 198 A20 20 0 0 1 518 198 Q498 188 478 198Z" fill="' + C.ink + '"/></g>' +
    label(498, 244, 'Past customers') + chip('morn', 226, 246, 198, 'Delivered tomorrow morning', { fill: C.acc }) +
    pk.data('p1') + pk.data('p2') + pk.data('p3') + pk.msg('q1') + pk.msg('q2') + pk.msg('q3')));

  root.SCENES = S;
  if (typeof module !== 'undefined') module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
