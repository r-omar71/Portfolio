const touch = matchMedia('(hover: none)').matches;
if (touch) document.addEventListener('DOMContentLoaded', () => { const h = document.querySelector('.lb-hint'); if (h) h.textContent = 'Tap the image to zoom in · Close with ✕'; });
{
const P = [
  {
    id: 'remi', name: 'Remi', sub: 'Adaptive reminiscence platform', year: '2026–',
    tags: 'UX research · UX/UI · Front-end', color: '#5b3e96',
    meta: [['Type','Senior Project 1, University of Jeddah'],['Role','UX/UI Lead, Front-end Lead'],['Team','5 students'],['Platform','Tablet-first'],['Design','Figma'],['Front end','Flutter, Dart'],['Back end','Python, FastAPI, PostgreSQL'],['Status','In progress (sprints)']],
    shots: [['remi-cover','Remi cover',0],['remi-1','Caregiver dashboard',0],['remi-ux-2','UX study: the users',1],['remi-2','Camera check',2],['remi-3','A session, controls on tap',3],['remi-4','Pause, end, summary',3],['remi-5','Reactions per memory, every session',4],['remi-6','On the phone, too',4]],
    story: [
      ['Introduction','<p>An adaptive reminiscence platform that tailors therapy to each patient\'s emotional responses.</p>'],
      ['The UX study','<p>Reminiscence therapy works best with memories that resonate, yet caregivers pick photos by guesswork and reactions are rarely recorded.</p><p>I led the UX study: the users, how a session runs, devices, user flows, and open questions answered from a review of 38 studies.</p><div class="figs"><div><p class="big">6/38</p><small>studies measured engagement automatically</small></div><div><p class="big">3</p><small>users: patient, relative, caregiver</small></div></div><a class="fig" href="#" data-scroll="board">See the full UX study ↓</a>'],
      ['The idea','<p>The tablet reads the patient\'s facial reactions on the device, scores each memory, and shows the ones that help more often. A camera check makes sure the face is in view first.</p>'],
      ['The session','<p>Sessions run full screen on a locked tablet, and only the caregiver\'s PIN ends session mode. Controls stay hidden until a tap, so nothing distracts the patient.</p>'],
      ['After each session','<p>Caregivers see the reaction to every memory and how the patient is doing over time. Sprint 1 tracks positive and neutral reactions; negative comes next.</p><a class="fig" href="https://www.figma.com/design/ovpJCVJMLrLNN9wxjpLvWw/Remi?node-id=1039-409">View the design in Figma ↗</a>']
    ],
    board: [['remi-ux-1','About: the problem and the research'],['remi-ux-2','Users'],['remi-ux-3','The session'],['remi-ux-4','Accounts and devices'],['remi-ux-5','User flow'],['remi-ux-6','Open questions']]
  },
  {
    id: 'goodreads', name: 'Goodreads Redesign', sub: 'Usability study', year: '2026',
    tags: 'Usability testing · UX metrics', color: '#ff8a00',
    meta: [['Type','UX Metrics course project, University of Jeddah'],['Role','Team lead'],['Team','5 students'],['Method','Moderated usability testing'],['Tools','Figma']],
    shots: [['goodreads-cover','Goodreads Redesign cover',0],['goodreads-1','Book added to a new shelf, with Undo',0],['goodreads-3','Testing results',1],['goodreads-2','Redesigned flows, wireframes',2],['goodreads-4','Redesigned flow: create a shelf and add a book',2],['goodreads-5','Redesigned flow: update reading progress',2]],
    story: [
      ['Introduction','<p>A usability study of the Goodreads website, and a redesign of the two tasks people struggled with most.</p>'],
      ['The study','<p>We tested 6 everyday tasks with 5 casual readers, measuring task success, time, errors and ease, while they thought aloud.</p><div class="figs"><div><p class="big">0/5</p><small>fully created a custom shelf</small></div><div><p class="big">2/5</p><small>fully updated their reading progress</small></div></div>'],
      ['The redesign','<p>Create a shelf right from the book page, and update progress straight from My Books, with a confirmation and Undo every time.</p><a class="fig" href="https://www.figma.com/design/KdSTPlOL0JBy34iAivtd1K/Goodreads-Redesign-%E2%80%93-Prototype">View the prototype in Figma ↗</a>']
    ]
  },
  {
    id: 'badeel', name: 'Badeel', sub: 'SAUDIA ground operations', year: '2026',
    tags: 'Full stack · Mobile · SAUDIA co-op', color: '#00a85a',
    meta: [['Type','SAUDIA co-op project'],['Role','Full stack, requirements to testing'],['Team','Co-op team'],['Platform','Mobile'],['Front end','Flutter, Dart'],['Back end','C#, SQL Server (T-SQL)']],
    shots: [['badeel-cover','Badeel cover',0],['badeel-1','Sign in, staff and admin dashboards',1],['badeel-2','Schedule, attendance, flights, statistics',2]],
    story: [
      ['Introduction','<p>A role-based mobile app that brings SAUDIA ground operations work into one place.</p>'],
      ['Built for roles','<p>Staff, supervisors, managers and admins each get their own dashboard, approvals and view of their station.</p>'],
      ['One app for the day','<p>Attendance, monthly schedules, flight assignments, operational forms, leave requests, evaluations and announcements.</p><p>We built it end to end: requirements analysis, design, front-end, back-end and testing.</p>']
    ]
  }
];

const $ = s => document.querySelector(s);
const img = n => `shots/${n}.jpg?v=6`;
const pad = i => String(i + 1).padStart(2, '0');

/* ---------- home lists ---------- */
$('#index').innerHTML = P.map((p, i) => `<li><a href="#${p.id}" style="--c:${p.color}" data-peek="${img(p.shots[0][0])}"><span class="n"><b></b>${pad(i)}</span><span class="t">${p.name}<i>${p.sub}</i></span><span class="tag">${p.tags}</span></a></li>`).join('');
$('#grid').innerHTML = P.map(p => `<a href="#${p.id}" style="--c:${p.color}"><div class="frame"><img src="${img(p.shots[0][0])}" alt="${p.name}" loading="lazy"></div><p><b>${p.name}</b><span>${p.tags}</span></p></a>`).join('');
document.querySelectorAll('.toggle button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.toggle button').forEach(x => x.classList.toggle('on', x === b));
  const images = b.dataset.view === 'images';
  $('#index').hidden = images; $('#grid').hidden = !images;
}));

/* hover preview that follows the cursor */
const peek = $('#peek'), peekImg = peek.querySelector('img');
document.querySelectorAll('[data-peek]').forEach(a => {
  a.addEventListener('mouseenter', () => { peekImg.src = a.dataset.peek; peek.classList.add('show'); });
  a.addEventListener('mouseleave', () => peek.classList.remove('show'));
});
addEventListener('mousemove', e => { peek.style.left = e.clientX + 'px'; peek.style.top = e.clientY + 'px'; });

/* ---------- typing headline ---------- */
const roles = ['a UX/UI Designer', 'a Software Engineer', 'a Visual Artist'];
const spanify = t => [...t].map(ch => ch === ' ' ? ' ' : `<span class="ch">${ch}</span>`).join('');
const typed = $('#typed');
typed.innerHTML = spanify(typed.textContent);
let ri = 0, ci = roles[0].length, del = true;
const tick = () => {
  const r = roles[ri];
  if (del) { ci--; if (ci <= 2) { del = false; ri = (ri + 1) % roles.length; } }
  else { ci++; if (ci >= roles[ri].length) { del = true; typed.innerHTML = spanify(roles[ri]); return setTimeout(tick, 2600); } }
  typed.innerHTML = spanify((del ? r : roles[ri]).slice(0, ci));
  setTimeout(tick, del ? 45 : 90);
};
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(tick, 2600);

/* ---------- Jeddah clock ---------- */
const clock = () => {
  const t = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Riyadh', hour: 'numeric', minute: '2-digit' }).format(new Date());
  $('#clock').textContent = `Jeddah, Saudi Arabia — ${t}`;
};
clock(); setInterval(clock, 20000);

/* ---------- the wall: Reman's paintings hanging from a line ---------- */
// Reman's own paintings (oil and soft pastel); frame colors are the bright site colors.
const ART = [
  { src: 'paintings/p2.jpg', c: '#ff4a1c', w: 250, h: 205, len: 40, t: 'Canyon in bloom, oil' },
  { src: 'paintings/p1.jpg', c: '#7a5bc4', w: 220, h: 211, len: 78, t: 'Lavender sky, soft pastel' },
  { src: 'paintings/p4.jpg', c: '#ffb703', w: 200, h: 155, len: 30, t: 'Pouring coffee, oil' },
  { src: 'paintings/p3.jpg', c: '#f8a5dd', w: 236, h: 157, len: 64, t: 'Roses, soft pastel' },
  { src: 'paintings/p5.jpg', c: '#00a85a', w: 240, h: 146, len: 36, t: 'Green hills, oil' }
];
const PAL = ['#1438ff', '#ff4a1c', '#ffb703', '#00a85a', '#f8a5dd', '#17a7e0', '#5b3e96'];
const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pointer = { x: -1e4, y: -1e4, px: -1e4, py: -1e4, vx: 0, vy: 0 };
addEventListener('pointermove', e => { pointer.vx = e.clientX - pointer.x; pointer.vy = e.clientY - pointer.y; pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
{
  const wall = $('#wall'), path = $('#wire-path'), svg = $('#wire'), intro = $('.intro');
  let S0 = 1;
  const note = document.createElement('div');
  note.className = 'note';
  note.innerHTML = `<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M8 82 C 46 86, 82 66, 90 14" /><path d="M74 28 L90 10 L104 28" /></svg><span>I painted these!<small>(my paintings)</small></span>`;
  wall.appendChild(note);
  const items = ART.map((a, k) => {
    const el = document.createElement('button');
    el.className = 'art'; el.type = 'button';
    el.style.setProperty('--w', a.w + 'px'); el.style.setProperty('--h', a.h + 'px'); el.style.setProperty('--len', a.len + 'px'); el.style.setProperty('--c', a.c);
    el.setAttribute('aria-label', `Painting by Reman: ${a.t}, click to bring to front`);
    el.innerHTML = `<span class="thread"></span><span class="pin"></span><span class="canvas">${a.src ? `<img src="${a.src}" alt="${a.t}" draggable="false">` : `<span class="ph">(${pad(k)})</span>`}</span>`;
    wall.appendChild(el);
    return { el, a, th: 0, om: 0, i: 0, x: 0, y: 0, L: a.len + a.h * .6 };
  });

  // the line: a vibrating string pinned at both ends
  const N = 90;
  let W = 0, H = 0, base = [], dy = new Float32Array(N + 1), vy = new Float32Array(N + 1), dx = 0;
  const layout = () => {
    W = wall.clientWidth; H = wall.clientHeight; dx = W / N;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    base = Array.from({ length: N + 1 }, (_, i) => { const t = i / N; return Math.max(70, H * .11) + t * 14 + Math.sin(t * Math.PI) * 26; });
    // phone: 3 paintings, intro under them. Everything wider: intro + facts on the left, paintings on the right.
    const narrow = W <= 640, tall = !narrow && H > W * 1.15, huge = !narrow && W >= 1800 && H >= 1000;
    intro.style.top = ''; intro.style.bottom = ''; intro.classList.remove('tight');
    const iR = Math.min(W * .45, intro.getBoundingClientRect().right + 40);
    const span = W - iR;
    const few = !narrow && span < 620, four = !narrow && !few && span < 900;
    // portrait tablets: hang the line lower so there is no empty band under the paintings
    if (tall) base = base.map(b => b + H * .07);
    const n = narrow || few ? 3 : four ? 4 : 5, avgW = 230, ov = .78; // ov < 1: neighbours overlap (crammed)
    const fit = (narrow ? W - 16 : span - 30) / (avgW * (ov * (n - 1) + 1));
    S0 = narrow ? Math.min(.72, fit)
      : Math.max(.55, Math.min(huge ? 1.4 : tall ? .95 : 1.15, H / 820, fit));
    const t = items[1];
    // the note and the paintings must stay above the big headline
    const l1 = document.querySelector('.hello .l1');
    const wr = wall.getBoundingClientRect();
    const helloTop = l1 ? l1.getBoundingClientRect().top - wr.top : H;
    const nH = note.offsetHeight || 50;
    const room = (helloTop - 14 - nH - (narrow ? 26 : 0) - Math.max(...base)) / (t.a.len + t.a.h + (narrow ? 0 : 40));
    S0 = Math.max(H < 500 ? .3 : .42, Math.min(S0, room));
    const sp = avgW * S0 * ov, cx = narrow ? W / 2 : iR + (span - 20) / 2;
    items.forEach((it, k) => {
      it.el.hidden = k >= n;
      const half = it.a.w * S0 / 2 + 6;
      const x = Math.max((narrow ? 0 : iR) + half, Math.min(W - half - 10, cx + (Math.min(k, n - 1) - (n - 1) / 2) * sp));
      it.i = Math.max(1, Math.min(N - 1, Math.round(x / dx)));
    });
    // the note sits under the second painting, its arrow pointing up at it
    note.style.left = Math.max(8, t.i * dx - note.offsetWidth + (narrow ? 30 : 34)) + "px";
    let nTop = Math.min(base[t.i] + (t.a.len + t.a.h) * S0 + (narrow ? 26 : 40 * S0), helloTop - nH - 12);
    // phones and portrait tablets: share the spare height so there is no big empty band
    const iH = narrow ? intro.offsetHeight + 18 : 0;
    const free = helloTop - 20 - (nTop + nH + iH);
    if ((narrow || tall) && free > 0) { const sh = free * (tall ? .25 : .45); base = base.map(b => b + sh); nTop += sh; if (tall) intro.style.top = Math.max(parseFloat(getComputedStyle(intro).top), base[0] + 60) + 'px'; }
    note.style.top = nTop + 'px';
    // phones: the intro follows right under the note
    if (narrow) { intro.style.top = Math.min(nTop + nH + 18, helloTop - iH) + 'px'; intro.style.bottom = 'auto'; }
  };
  layout(); addEventListener('resize', layout); document.fonts?.ready.then(layout);
  if (window.ResizeObserver) new ResizeObserver(layout).observe(wall);

  // click a painting: the string snaps and it jumps to the front; click again to hang it back
  const dim = document.createElement('div'); dim.className = 'dim'; wall.insertBefore(dim, wall.firstChild);
  let front = null;
  const pluck = it => { for (let k = -6; k <= 6; k++) { const j = it.i + k; if (j > 0 && j < N) vy[j] -= 22 * (1 - Math.abs(k) / 7); } };
  const setFront = it => { if (front) pluck(front); front = it === front ? null : it; if (front) pluck(front); wall.classList.toggle('has-front', !!front); };
  dim.addEventListener('click', () => setFront(front));
  addEventListener('keydown', e => { if (e.key === 'Escape' && front) setFront(front); });
  // drag a painting to swing it
  let drag = null;
  // stacking: the painting you last played with sits in front of the others
  const order = items.slice();
  const raise = it => { if (order[order.length - 1] === it) return; order.splice(order.indexOf(it), 1); order.push(it); order.forEach((o, k) => o.z = 3 + k); };
  order.forEach((o, k) => o.z = 3 + k);
  items.forEach(it => {
    let moved = 0;
    it.el.addEventListener('pointerenter', () => raise(it));
    it.el.addEventListener('pointerdown', e => { raise(it); if (front === it) { moved = 0; return; } drag = it; moved = 0; it.el.setPointerCapture(e.pointerId); it.el.classList.add('held'); });
    it.el.addEventListener('pointermove', e => { if (drag === it) moved += Math.abs(e.movementX) + Math.abs(e.movementY); });
    const up = () => {
      if (front === it) { setFront(it); return; }
      if (drag !== it) return;
      drag = null; it.el.classList.remove('held');
      if (moved < 6) setFront(it);
    };
    it.el.addEventListener('pointerup', up); it.el.addEventListener('pointercancel', up);
  });

  let lastPY = -1e4, lastPX = -1e4;
  const step = () => {
    if (!W || wall.clientWidth !== W) layout();
    const r = wall.getBoundingClientRect(), mx = pointer.x - r.left, my = pointer.y - r.top;
    // cursor crossing or brushing the line pushes it
    if (r.bottom > 0 && mx > 0 && mx < W) {
      const i = Math.round(mx / dx), ly = base[i] + dy[i];
      const crossed = (lastPY - ly) * (my - ly) <= 0 && Math.abs(lastPX - mx) < 200 && lastPY > -1e3;
      if (crossed || Math.abs(my - ly) < 10) {
        const push = Math.max(-26, Math.min(26, (my - lastPY) * .9));
        for (let k = -4; k <= 4; k++) { const j = i + k; if (j > 0 && j < N) vy[j] += push * (1 - Math.abs(k) / 5) * .35; }
      }
    }
    lastPY = my; lastPX = mx;
    // string physics
    for (let s = 0; s < 2; s++) {
      for (let i = 1; i < N; i++) vy[i] += (dy[i - 1] + dy[i + 1] - 2 * dy[i]) * .45 - dy[i] * .012;
      for (let i = 1; i < N; i++) { vy[i] *= .985; dy[i] += vy[i] * .5; }
    }
    let d = `M0 ${(base[0]).toFixed(1)}`;
    for (let i = 1; i <= N; i++) d += ` L${(i * dx).toFixed(1)} ${(base[i] + dy[i]).toFixed(1)}`;
    path.setAttribute('d', d);
    // paintings: pendulums hanging from moving points on the line
    items.forEach(it => {
      if (it.el.hidden) return;
      const px = it.i * dx, py = base[it.i] + dy[it.i], ay = vy[it.i];
      if (it === drag) {
        const target = Math.max(-.7, Math.min(.7, Math.atan2(-(mx - px), Math.max(30, my - py))));
        it.om = (target - it.th) * .25; it.th += it.om;
      } else {
        const b = it.el.querySelector('.canvas').getBoundingClientRect();
        if (pointer.x > b.left && pointer.x < b.right && pointer.y > b.top && pointer.y < b.bottom) it.om -= Math.max(-1, Math.min(1, pointer.vx * .04)) * .0035;
        it.om += -Math.sin(it.th) * (.0042 + ay * .00008) - it.om * .035;
        it.th += it.om;
        it.th = Math.max(-.32, Math.min(.32, it.th));
      }
      const s0 = S0;
      it.f = (it.f || 0) + ((front === it ? 1 : 0) - (it.f || 0)) * .14;
      const f = it.f, e = f * f * (3 - 2 * f);
      const vh = Math.min(H, innerHeight), S = Math.min(2.6, vh * .62 / it.a.h, W * .7 / it.a.w);
      const fx = W / 2, fy = vh * .48 - (it.a.len + it.a.h / 2) * S;
      const X = px + (fx - px) * e, Y = py + (fy - py) * e, R = it.th * (1 - e), Sc = s0 + (S - s0) * e;
      it.el.style.transform = `translate(${X.toFixed(1)}px, ${Y.toFixed(1)}px) rotate(${R.toFixed(4)}rad) scale(${Sc.toFixed(3)})`;
      it.el.style.setProperty('--f', e.toFixed(3));
      it.el.style.zIndex = f > .01 ? 8 : it.z;
    });
    pointer.vx *= .5;
    requestAnimationFrame(step);
  };
  step();
}

/* ---------- letters light up in color when you pass over them ---------- */
const letterize = el => { el.innerHTML = el.textContent.split(' ').map(w => `<span class="wd">${[...w].map(ch => `<span class="ch">${ch}</span>`).join('')}</span>`).join(' '); };
document.querySelectorAll('.hello .l1, .intro p, .contact .mail').forEach(letterize);
document.addEventListener('pointerover', e => {
  const s = e.target.closest?.('.ch'); if (s) s.style.color = PAL[(Math.random() * PAL.length) | 0];
});
document.addEventListener('pointerout', e => {
  const s = e.target.closest?.('.ch'); if (s) s.style.color = '';
});

/* ---------- routing ---------- */
const home = $('#home'), cas = $('#case');
let io;
function show() {
  const h = location.hash.slice(1), p = P.find(x => x.id === h);
  peek.classList.remove('show');
  if (!p) {
    cas.hidden = true; home.hidden = false; document.body.classList.remove('on-case');
    const el = h && document.getElementById(h);
    if (el) el.scrollIntoView(); else scrollTo(0, 0);
    return;
  }
  home.hidden = true; cas.hidden = false; document.body.classList.add('on-case');
  const i = P.indexOf(p), nx = P[(i + 1) % P.length];
  document.documentElement.style.setProperty('--accent', p.color);
  $('#count').textContent = `0${P.length} projects`;
  $('#all').innerHTML = P.map(q => `<li><a href="#${q.id}" style="--c:${q.color}" class="${q === p ? 'cur' : ''}"><i></i><span>${q.name}</span><span class="yr">${q.year}</span></a></li>`).join('');
  $('#num').textContent = `(${pad(i)} / ${pad(P.length - 1)})`;
  $('#meta').innerHTML = p.meta.map(([k, v]) => `<dt>(${k})</dt><dd>${v}</dd>`).join('') + `<dt>(Year)</dt><dd>${p.year}</dd>`;
  $('#story').innerHTML = p.story.map(([t, body], k) => `<section data-k="${k}" class="${k ? '' : 'on'}"><h4>(${t})</h4>${body}</section>`).join('');
  $('#stack').innerHTML = p.shots.map(([n, cap, k]) => `<figure class="hang" data-k="${k}" style="--c:${p.color}"><div class="mat"><img src="${img(n)}" alt="${p.name}: ${cap}" loading="lazy"></div></figure>`).join('');
  const board = $('#board');
  board.hidden = !p.board;
  board.innerHTML = p.board ? `<div class="board-head"><span class="label">(The full UX study)</span><h3>The UX study, <em>section by section</em></h3><p class="label">${touch ? 'Tap' : 'Click'} any section to open it full size and zoom in.</p></div>` + p.board.map(([n, cap], k) => `<figure><figcaption><span>(${pad(k)})</span>${cap}</figcaption><img src="${img(n)}" alt="Remi UX study, ${cap}" loading="lazy"></figure>`).join('') : '';
  $('#giant').innerHTML = p.name.split(' ').map(w => `<em>${[...w].map(ch => `<span>${ch}</span>`).join('')}</em>`).join(' ');
  $('#dots').innerHTML = p.story.map((_, k) => `<button aria-label="Go to part ${k + 1}" data-k="${k}" class="${k ? '' : 'on'}"></button>`).join('');
  $('#next').href = '#' + nx.id; $('#next-name').textContent = nx.name;
  $('#next').style.setProperty('--next', nx.color);
  scrollTo(0, 0);
  io?.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    setPart(e.target.dataset.k);
  }), { rootMargin: '-45% 0px -45% 0px' });
  document.querySelectorAll('.hang').forEach(f => io.observe(f));
}
document.addEventListener('click', e => { const t = e.target.closest('[data-scroll]'); if (t) { e.preventDefault(); document.getElementById(t.dataset.scroll).scrollIntoView({ behavior: 'smooth' }); } });
const setPart = k => document.querySelectorAll('#story section, #dots button').forEach(s => s.classList.toggle('on', s.dataset.k === String(k)));
$('#dots').addEventListener('click', e => { const k = e.target.dataset?.k; const f = k && document.querySelector(`.hang[data-k="${k}"]`); if (f) { f.scrollIntoView({ block: 'center' }); setPart(k); } });
// short pages: the first part at the very top, the last part at the very bottom
addEventListener('scroll', () => {
  if (!location.hash || location.hash === '#') return;
  const ks = [...document.querySelectorAll('#dots button')].map(b => b.dataset.k); if (!ks.length) return;
  if (scrollY < 40) setPart(ks[0]);
  else if (innerHeight + scrollY >= document.documentElement.scrollHeight - 40) setPart(ks[ks.length - 1]);
}, { passive: true });
addEventListener('hashchange', show);
show();

document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  if (location.hash) { history.pushState(null, '', location.pathname); show(); }
  document.getElementById(a.dataset.go).scrollIntoView();
}));
$('.brand').addEventListener('click', e => { e.preventDefault(); history.pushState(null, '', location.pathname); show(); });

/* hanging images sway with scroll speed */
let last = scrollY, sway = 0;
const swing = () => {
  sway += (scrollY - last) * .04; sway *= .9; last = scrollY;
  const lim = innerWidth < 1100 ? 1.6 : 3, a = Math.max(-lim, Math.min(lim, sway));
  document.querySelectorAll('.hang').forEach((f, k) => f.style.transform = `rotate(${(k % 2 ? -a : a).toFixed(2)}deg)`);
  requestAnimationFrame(swing);
};
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) swing();

/* lightbox: fit to screen, click to zoom to full size and scroll around */
const lb = $('#lightbox'), lbImg = lb.querySelector('img');
const openLb = src => { lbImg.src = src; lb.classList.remove('zoom'); lb.hidden = false; document.body.style.overflow = 'hidden'; };
const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; };
document.addEventListener('click', e => { if (e.target.tagName === 'IMG' && e.target.closest('#stack, #board')) openLb(e.target.src); });
lbImg.addEventListener('click', e => {
  e.stopPropagation();
  const sc = lb.querySelector('.lb-scroll'), r = lbImg.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
  lb.classList.toggle('zoom');
  if (lb.classList.contains('zoom')) { sc.scrollLeft = fx * sc.scrollWidth - sc.clientWidth / 2; sc.scrollTop = fy * sc.scrollHeight - sc.clientHeight / 2; }
});
lb.addEventListener('click', closeLb);
addEventListener('keydown', e => { if (e.key === 'Escape') { closeLb(); document.activeElement?.blur?.(); } });

/* rainbow pixel cursor: a tight cluster at the pointer with a short trail */
{
  const cv = $('#trail'), ctx = cv.getContext('2d');
  const fine = matchMedia('(pointer: fine)').matches && !STILL;
  if (fine) {
    const G = 7, S = 6;
    let px = [], last = null, running = false;
    const size = () => { const d = devicePixelRatio || 1; cv.width = innerWidth * d; cv.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    size(); addEventListener('resize', size);
    const spawn = (x, y) => {
      const a = Math.random() * Math.PI * 2, r = Math.random() * 11;
      px.push({ x: Math.round((x + Math.cos(a) * r) / G) * G, y: Math.round((y + Math.sin(a) * r) / G) * G, c: PAL[(Math.random() * PAL.length) | 0], life: 16 + Math.random() * 16 });
    };
    addEventListener('pointermove', e => {
      const x = e.clientX, y = e.clientY;
      const d = last ? Math.hypot(x - last.x, y - last.y) : 0, n = Math.max(2, Math.min(14, Math.ceil(d / 6)));
      for (let i = 0; i < n; i++) { const t = last ? i / n : 1; spawn(last ? last.x + (x - last.x) * t : x, last ? last.y + (y - last.y) * t : y); }
      last = { x, y };
      if (!running) { running = true; requestAnimationFrame(draw); }
    }, { passive: true });
    document.addEventListener('pointerleave', () => { last = null; });
    function draw() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      px = px.filter(p => --p.life > 0).slice(-220);
      for (const p of px) { const s = p.life > 8 ? S : S * p.life / 8; ctx.fillStyle = p.c; ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s); }
      if (px.length) requestAnimationFrame(draw); else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
    }
  }
}
}
