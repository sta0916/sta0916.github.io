(() => {
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const h = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html) e.innerHTML = html; return e; };
const pad = n => String(n).padStart(2, '0');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(pointer: coarse)').matches;
if (touch) document.documentElement.classList.add('touch');
const mobile = () => innerWidth < 900;

/* ================= language ================= */
let lang; try { lang = localStorage.getItem('lang'); } catch (e) {}
lang = lang || ((navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en');
const binds = [];
const apply = ([el, fn]) => { const v = fn(); if (v !== null) el.textContent = v; };
const bind = (el, fn) => { binds.push([el, fn]); apply([el, fn]); return el; };
const T = o => (typeof o === 'string' ? o : (o[lang] || o.en));
function roll(el, text) {
  el.innerHTML = '';
  [...text].forEach((c, i) => {
    const ch = c === ' ' ? ' ' : c;
    const s = h('span', { class: 'ch', style: `--i:${i}`, 'aria-hidden': 'true' });
    s.append(h('span', { class: 'a' }), h('span', { class: 'b' }));
    s.firstChild.textContent = ch; s.lastChild.textContent = ch; el.appendChild(s);
  });
  el.setAttribute('aria-label', text);
}
const rollBind = (el, key) => binds.push([el, () => { roll(el, UI[lang][key]); return null; }]);
function setLang(l) {
  lang = l; try { localStorage.setItem('lang', l); } catch (e) {}
  document.documentElement.lang = l === 'zh' ? 'zh-Hant' : 'en';
  $$('[data-t]').forEach(el => el.textContent = UI[lang][el.dataset.t]);
  $$('[data-roll]').forEach(el => {
    const target = el.classList.contains('rl') ? el : (el.querySelector('.rl') || el.appendChild(h('span', { class: 'rl' })));
    roll(target, UI[lang][el.dataset.roll]);
  });
  binds.forEach(apply);
  $$('.lang .opt').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  hud();
}
$$('.lang [data-fix]').forEach(el => roll(el, el.dataset.fix));
$('#langBtn').onclick = () => { $('#langBtn').classList.toggle('flip'); setLang(lang === 'en' ? 'zh' : 'en'); };

/* ================= menu ================= */
const menuBtn = $('#menuBtn');
function menu(open) {
  document.body.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', open); $('#menu').setAttribute('aria-hidden', !open);
}
menuBtn.onclick = () => menu(!document.body.classList.contains('menu-open'));
addEventListener('keydown', e => { if (e.key === 'Escape') { menu(false); closeDrawers(); } });

/* ================= background: an aligned dot grid behind everything =================
   9 × 5 on landscape, 5 × 9 on portrait. Dots are the site's corner shape at one size.
   The cursor pushes nearby dots away; they spring back to their grid point. */
const cv = $('#bg'), cx = cv.getContext('2d');
let W = 0, H = 0, DPR = 1, dots = [];
let tint = [236, 236, 236], tintTo = [236, 236, 236];
const hexRgb = hx => [1, 3, 5].map(i => parseInt(hx.slice(i, i + 2), 16));
function seed() {
  DPR = 1; W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR;
  const cols = innerWidth >= innerHeight ? 9 : 5, rows = innerWidth >= innerHeight ? 5 : 9;
  dots = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const hx = (i + .5) * W / cols, hy = (j + .5) * H / rows;
    dots.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0 });
  }
}
seed(); addEventListener('resize', () => { seed(); bgRest = false; });
let px = -9999, py = -9999;
let lastMove = 0;
addEventListener('pointermove', e => { px = e.clientX * DPR; py = e.clientY * DPR; lastMove = performance.now(); bgRest = false; }, { passive: true });
document.addEventListener('mouseleave', () => { px = py = -9999; });
function dot(x, y, s) {
  const r = s * .34;
  cx.moveTo(x, y); cx.lineTo(x + s - r, y); cx.quadraticCurveTo(x + s, y, x + s, y + r); cx.lineTo(x + s, y + s - r); cx.quadraticCurveTo(x + s, y + s, x + s - r, y + s);
  cx.lineTo(x + r, y + s); cx.quadraticCurveTo(x, y + s, x, y + s - r); cx.closePath();
}
let bgRest = false;   // true once the dots sit still on their grid points: nothing to redraw
function drawBg() {
  const near = performance.now() - lastMove < 500;
  const tinting = tint.some((v, i) => Math.abs(tintTo[i] - v) > .4);
  if (bgRest && !near && !tinting) return;
  tint = tint.map((v, i) => Math.abs(tintTo[i] - v) > .4 ? v + (tintTo[i] - v) * .12 : tintTo[i]);
  const R = 200 * DPR, s = 6 * DPR;
  cx.clearRect(0, 0, W, H); cx.fillStyle = `rgba(${tint.map(Math.round).join(',')},.38)`; cx.beginPath();
  for (const d of dots) {
    const dx = d.x - px, dy = d.y - py, dd = Math.hypot(dx, dy);
    if (dd < R && dd > .1) { const f = (1 - dd / R) ** 2 * 4 * DPR; d.vx += dx / dd * f; d.vy += dy / dd * f; }
    d.vx = (d.vx + (d.hx - d.x) * .03) * .86; d.vy = (d.vy + (d.hy - d.y) * .03) * .86;
    d.x += d.vx; d.y += d.vy;
    dot(d.x - s / 2, d.y - s / 2, s);
  }
  cx.fill();
  bgRest = !near && !tinting && dots.every(d => Math.abs(d.vx) + Math.abs(d.vy) < .02);
}

/* ================= framing: eyes on the upper third ================= */
// key → [w, h, eyeX, eyeY]. Height is chosen so the figure runs off the bottom edge,
// capped so at most half of what is above the eyes can be cropped at the top.
function frame(img, key, box, o = {}) {
  const B = (window.FIT && FIT[key]) || {}, md = o.mode || 'solo';
  const F = md === 'ov' ? Object.assign({}, B.col, B.ov) : (B[md] || {});
  let [iw, ih, ex, ey] = CUT[key]; const r = iw / ih; if (F.ex !== undefined) ex = F.ex;
  o = Object.assign({}, o, F.o || {});
  const eye = o.eye ?? (mobile() ? .22 : .27), below = o.below ?? .38, topMargin = o.top ?? .07;
  let Hh = box.h * (1 - eye + below) / (1 - ey);
  if (o.maxW) Hh = Math.min(Hh, o.maxW / r);
  Hh = Math.min(Hh, box.h * (eye - topMargin) / (.5 * ey));
  Hh *= F.z || 1;
  const Ww = Hh * r;
  img.style.height = Hh + 'px'; img.style.width = Ww + 'px';
  const dx = (F.dx || 0) * box.w, dy = (F.dy || 0) * box.h;
  img.style.top = (eye * box.h - ey * Hh + dy) + 'px';
  img.style.left = `calc(${(o.x ?? .5) * 100}% - ${ex * Ww - dx}px)`;
  return { left: (o.x ?? .5) * box.w - ex * Ww + dx, top: eye * box.h - ey * Hh + dy, w: Ww, h: Hh };
}
const framers = [];
// design-note hotspots on a framed figure
function spots(fig, key, getGeo) {
  const list = (window.NOTES || {})[key]; if (!list || !fig) return;
  fig.closest('article').dataset.notes = '1';
  list.forEach((n, k) => {
    const b = h('button', { class: 'spot', style: `--k:${k}`, 'aria-label': n.en }, '<span class="note"></span>');
    bind($('.note', b), () => n[lang] || n.en);
    b.onclick = e => { e.stopPropagation(); b.classList.toggle('on'); };
    fig.appendChild(b);
    framers.push(() => { const g = getGeo(); if (!g) return; const x = g.left + n.x * g.w, y = g.top + n.y * g.h;
      b.style.left = x + 'px'; b.style.top = y + 'px';
      b.classList.toggle('off', y > innerHeight - 70 || y < 70 || x < 40 || x > innerWidth - 110);
      b.classList.toggle('r', x < innerWidth * .5); });
  });
}
// a larger, faint copy of the figure behind it, offset and arriving later
function ghost(panel, key) {
  const g = h('div', { class: 'ghost sl', style: '--d:.45s;--dt:3.4s;--from:-14vw' });
  const im = h('img', { 'data-src': heroSrc(key), alt: '', 'aria-hidden': 'true' });
  g.appendChild(im); panel.insertBefore(g, panel.querySelector('.fig'));
  framers.push(() => frame(im, key, { w: innerWidth, h: innerHeight }, { mode: 'ghost', eye: mobile() ? .3 : .34, below: 1.6, top: -.6, x: mobile() ? .3 : .3, maxW: innerWidth * 2.4 }));
}
// faint enlarged copy for pages whose figure is a plain image (vehicle, duo)
function ghostImg(panel, src, cls) {
  const g = h('div', { class: 'ghost sl ' + cls, style: '--d:.45s;--dt:3.4s;--from:-14vw' });
  g.appendChild(h('img', { 'data-src': src, alt: '', 'aria-hidden': 'true' }));
  panel.insertBefore(g, panel.querySelector('.ships, .duo'));
}
const reframe = () => framers.forEach(f => f());

/* ================= hero carousel ================= */
const heroAll = {}; SERIES.forEach(s => s.members.forEach(m => heroAll[m.img] = { m, s }));
const slidesEl = $('#slides'), bars = $('#bars'), slideName = $('#slideName');
const DUR = 6500; let si = 0, sTimer;
HERO.forEach((sl, i) => {
  const d = h('div', { class: 'slide', style: `--ground:${sl.ground || '#111'}` });
  if (sl.type === 'img') d.innerHTML = `<div class="bgimg" style="background-image:url(${sl.src});background-position:${sl.pos || 'center'}"></div>`;
  else {
    d.style.background = `radial-gradient(ellipse 70% 80% at 60% 40%, ${sl.color}44, #0d0d0d 70%)`;
    const row = h('div', { class: 'cutrow' }); const n = sl.imgs.length;
    sl.imgs.forEach((k, j) => {
      const col = h('div', { class: 'col', style: `left:${j * 100 / n}%;width:${100 / n}%` });
      const im = h('img', { src: `img/hero/${innerWidth < 900 ? 'sm/' : ''}${k}.webp`, alt: heroAll[k].m.name }); im.style.position = 'absolute'; im.style.maxWidth = 'none';
      col.appendChild(im); row.appendChild(col);
      framers.push(() => frame(im, k, { w: col.clientWidth, h: innerHeight }, { eye: .3, below: .5, mode: 'col' }));
    });
    d.appendChild(row);
  }
  slidesEl.appendChild(d);
  const b = h('button', { 'aria-label': sl.series, style: `--dur:${DUR}ms` }, '<i></i>'); b.onclick = () => showSlide(i); bars.appendChild(b);
});
function showSlide(i) {
  si = i;
  $$('.slide', slidesEl).forEach((s, k) => s.classList.toggle('on', k === i));
  $$('button', bars).forEach((b, k) => { b.classList.remove('on'); b.classList.toggle('done', k < i); });
  const cur = $$('button', bars)[i]; void cur.offsetWidth; cur.classList.add('on');
  slideName.textContent = HERO[i].series;
  clearTimeout(sTimer); sTimer = setTimeout(() => showSlide((si + 1) % HERO.length), DUR);
}

/* ================= series pages ================= */
const wrap = $('#seriesWrap'), rail = $('#rail');
const heroSrc = n => `img/hero/${innerWidth < 900 ? 'sm/' : ''}${n}.webp`;
const workSrc = (sid, f, w) => `img/works/${sid}/${f}-${w}.webp`;
const S = [];             // per series: { sec, track, panels:[el], idx, snav }
let lbList = [], lbI = 0;

function tiles(items, sid) {
  return items.map(([f, cap], k) => {
    const m = META[`${sid}/${f}`] || [16, 9], sq = Math.abs(m[0] / m[1] - 1) < .15;
    return `<button class="tile${sq ? ' sq' : ''}" data-k="${k}"><img data-src="${workSrc(sid, f, 960)}" alt="${cap}"><span>${cap}</span></button>`;
  }).join('');
}
// load images that were deferred (data-src) inside an element
function hydrate(el) { if (el) $$('img[data-src]', el).forEach(i => { i.src = i.dataset.src; i.removeAttribute('data-src'); }); }
function hookTiles(root, items, s) {
  $$('.tile', root).forEach(t => t.onclick = () => openLb(items.map(([f, cap]) => ({ src: workSrc(s.id, f, 1920), cap: `${s.name} — ${cap}` })), +t.dataset.k));
}
// details drawer: everything that belongs to this member (or the whole series)
function drawer(panel, s, key) {
  const A = s.assets && s.assets[key || '_series'];
  const pick = arr => key ? arr.filter(([f]) => f.includes(key)) : arr;
  const capOf = f => (s.finals.find(x => x[0] === f) || [f, f])[1];
  const fin = A ? A.fin.map(f => [f, capOf(f)]) : pick(s.finals), det = A ? A.det : [], pro = A ? A.pro : pick(s.process);
  const box = h('aside', { class: 'drawer' });
  const head = h('div', { class: 'dh' }, '<button class="drawer-x" aria-label="Close"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor"><path d="M2 2l8 8M10 2l-8 8"/></svg></button>');
  $('button', head).onclick = () => panel.classList.remove('open');
  const d = h('div', { class: 'db' }); box.append(head, d);
  const sec = (items, label) => {
    const head = h('h3', {}, `<span class="label"></span><i></i><span class="label">${pad(items.length)}</span>`);
    bind($('.label', head), () => UI[lang][label]);
    d.appendChild(head);
    if (!items.length) { d.appendChild(bind(h('p', { class: 'none' }), () => UI[lang].dNone)); return; }
    const g = h('div', { class: (label === 'dFinal' ? 'grid' : 'free') + (items.length === 1 ? ' one' : '') }, tiles(items, s.id));
    if (label !== 'dFinal') $$('.tile', g).forEach(t => t.classList.add('obj'));
    hookTiles(g, items, s); d.appendChild(g);
  };
  if (A) { if (fin.length) sec(fin, 'dFinal'); if (det.length) sec(det, 'dDetail'); if (pro.length) sec(pro, 'dProcess'); }
  else { sec(fin, 'dFinal'); sec(pro, 'dProcess'); }
  panel.appendChild(box);
  const btn = h('button', { class: 'dbtn sl', style: '--d:.5s' }, '<span class="rl"></span><span class="plus"></span>');
  rollBind($('.rl', btn), (A && A.label) || 'details');
  btn.onclick = () => { const open = !panel.classList.contains('open'); closeDrawers(); if (open) hydrate(box); panel.classList.toggle('open', open); };
  return btn;
}
const ILL = [['ill-1', 'Illustration 01'], ['ill-2', 'Illustration 02'], ['ill-3', 'Illustration 03']], ILLS = { id: 'illustration', name: 'Illustration' };
{ const r = $('#illPage'); r.innerHTML = tiles(ILL, 'illustration'); hydrate(r); hookTiles(r, ILL, ILLS); }
{ const r = $('#illAcc');
  ILL.forEach(([f, cap], k) => {
    const c = h('div', { class: 'c', style: '--c:#9fb4c8', role: 'button', tabindex: '0', 'aria-label': cap });
    c.innerHTML = `<img class="ill-i" src="${workSrc('illustration', f, 960)}" alt="${cap}"><div class="label"><b>${pad(k + 1)}</b>${cap}</div>`;
    c.onclick = () => goTo(stepOf(OFF + S.length, 0)); c.onkeydown = e => { if (e.key === 'Enter') c.onclick(); };
    r.appendChild(c);
  }); }
function closeDrawers() { $$('.panel.open').forEach(p => p.classList.remove('open')); }

SERIES.forEach((s, sIdx) => {
  const sec = h('section', { class: 'page series', id: 's-' + s.id, style: `--c:${s.color}` });
  const track = h('div', { class: 'track' }); sec.appendChild(track);
  const panels = [];
  const add = (el, kind) => { el.classList.add('panel', kind); track.appendChild(el); panels.push(el); return el; };
  const info = (extra = '') => `<div class="pinfo">
      <div class="num sl" style="--d:.2s"><b>${pad(sIdx + 1)}</b><span>/ ${pad(SERIES.length)}</span></div>
      <img class="logo sl" style="--d:.26s" src="logos/${s.id}.svg" alt="${s.name} logo">
      <h2 class="sl" style="--d:.32s">${s.name}</h2>
      <div class="label sl cat" style="--d:.38s"></div>
      <p class="sl intro-t" style="--d:.44s"></p>${extra}</div>`;
  const multi = s.members.length > 1;

  // 1 — opener
  const op = h('article');
  if (multi) {
    op.innerHTML = `<div class="tint"></div><div class="cols"></div><div class="scrim"></div>${info()}`;
    const cols = $('.cols', op);
    s.members.forEach((m, j) => {
      const c = h('div', { class: 'c sl', style: `--d:${j * .07}s` });
      const im = h('img', { 'data-src': heroSrc(m.img), alt: m.name });
      c.append(im, h('div', { class: 'label' }, `<b>${pad(j + 1)}</b>${m.name}`));
      c.onclick = () => goTo(stepOf(OFF + sIdx, 1 + j));
      cols.appendChild(c);
      framers.push(() => frame(im, m.img, { w: c.clientWidth, h: innerHeight }, { eye: .3, below: .55, top: .1, mode: 'col' }));
    });
  } else {
    const m = s.members[0];
    const sm = u => innerWidth < 900 ? u.replace('.webp', '-sm.webp') : u;
    const figHtml = m.duo ? `<div class="duo"><img class="d1 sl" style="--from:16vw;--dt:2.6s" data-src="${sm(m.duo[0])}" alt="${m.name}"><img class="d2 sl" style="--d:.1s;--from:22vw;--dt:2.8s" data-src="${sm(m.duo[1])}" alt="${m.name} — base form"></div>`
      : `<div class="fig sl"><img data-src="${heroSrc(m.img)}" alt="${m.name}"></div>`;
    op.innerHTML = `<div class="tint"></div><div class="mega sl">${s.name}</div>${figHtml}<div class="scrim"></div>
      ${info(`<div class="rule sl" style="--d:.5s"></div><div class="label sl" style="--d:.54s;color:var(--ink2)">${m.name}</div><p class="sl note-t" style="--d:.58s;margin-top:6px"></p>`)}`;
    bind($('.note-t', op), () => T(m.note));
    const im = $('.fig img', op);
    let geo = null; if (im) { framers.push(() => { geo = frame(im, m.img, { w: innerWidth, h: innerHeight }, { x: mobile() ? .5 : .63, maxW: innerWidth * (mobile() ? 1.3 : .95) }); }); spots($('.fig', op), m.img, () => geo); }
    if (!m.duo) ghost(op, m.img); else ghostImg(op, m.duo[0], 'g-duo');
  }
  bind($('.cat', op), () => T(s.cat)); bind($('.intro-t', op), () => T(s.intro));
  add(op, 'opener');
  $('.pinfo', op).appendChild(drawer(op, s, multi ? null : s.members[0].img));

  // 2 — members
  if (multi) s.members.forEach((m, j) => {
    const p = h('article');
    const group = !!m.cut;
    p.innerHTML = `<div class="tint"></div>
      <div class="mega sl">${m.name.split(' ').pop()}</div>
      <div class="mname sl${group ? ' small' : ''}" style="--d:.12s;--dt:2.2s;--from:16vw"><small>${s.name} · ${pad(j + 1)} / ${pad(s.members.length)}</small>${m.name}</div>
      ${group ? '<div class="cols"></div>' : `<div class="fig sl"><img data-src="${heroSrc(m.img)}" alt="${m.name}"></div>`}<div class="scrim"></div>
      <div class="pinfo"><div class="rule sl" style="--d:.4s"></div><p class="sl note-t" style="--d:.46s"></p></div>`;
    bind($('.note-t', p), () => T(m.note));
    if (group) {
      m.cut.forEach((k, q) => {
        const c = h('div', { class: 'c sl', style: `--d:${q * .07}s` });
        const im = h('img', { 'data-src': heroSrc(k), alt: `${m.name} ${q + 1}` });
        const lb = h('div', { class: 'label' }, `<b>${pad(q + 1)}</b><span></span>`);
        if (window.FIG && FIG[k]) bind($('span', lb), () => T(FIG[k])); else $('span', lb).textContent = m.name;
        c.append(im, lb); $('.cols', p).appendChild(c);
        framers.push(() => frame(im, k, { w: c.clientWidth, h: innerHeight }, { eye: .26, below: .12, top: .1, mode: 'col' }));
      });
    } else {
      const im = $('.fig img', p);
      let geo = null; framers.push(() => { geo = frame(im, m.img, { w: innerWidth, h: innerHeight }, { x: mobile() ? .5 : .63, maxW: innerWidth * (mobile() ? 1.3 : .95) }); }); spots($('.fig', p), m.img, () => geo);
      ghost(p, m.img);
    }
    add(p, 'member');
    $('.pinfo', p).appendChild(drawer(p, s, m.key || m.img));
  });

  // 3 — Electricus features
  (s.features || []).forEach(ft => {
    const p = h('article');
    const title = `<h2 class="sl" style="--d:.2s;font-size:var(--t-h2);font-weight:200;line-height:1;margin-top:14px">${ft.title}</h2>`;
    if (ft.type === 'world') {
      p.innerHTML = `<div class="art"><img src="${ft.img}" alt="${ft.title}" loading="lazy"></div>
        <div class="pinfo"><div class="label sl" style="--d:.12s">${s.name} · World</div>${title}<p class="sl ft-t" style="--d:.3s"></p></div>`;
      add(p, 'world');
    } else {
      p.innerHTML = `<div class="tint"></div><div class="mega sl">${ft.title.split(' ').pop()}</div>
        <div class="ships"><img class="s1 sl" style="--d:.08s;--from:16vw;--dt:2.6s" src="${ft.imgs[0]}" alt="${ft.title} — ground mode" loading="lazy"><img class="s2 sl" style="--d:0s;--from:22vw;--dt:2.8s" src="${ft.imgs[1]}" alt="${ft.title} — flight mode" loading="lazy"></div>
        <div class="pinfo"><div class="label sl" style="--d:.12s">${s.name} · Vehicle</div>${title}<p class="sl ft-t" style="--d:.3s"></p></div>
        <div class="spec"><span class="label sl" style="--d:.4s">Ground mode · Flight mode</span><span class="label sl" style="--d:.46s">Deployable · Transformable</span></div>`;
      ghostImg(p, ft.imgs[1], 'g-ship');
      add(p, 'outpost');
    }
    bind($('.ft-t', p), () => T(ft.text));
    $('.pinfo', p).appendChild(drawer(p, s, ft.type === 'world' ? 'scene' : 'ship'));
  });

  // 4 — works: 16:9 tiles
  if (!s.noWorks) {
  const g = h('article');
  const top = s.finals;
  g.innerHTML = `<div class="tint"></div>
    <div class="pinfo"><div class="label sl" style="--d:.1s">${s.name}</div>
      <h2 class="sl fin" style="--d:.16s;font-size:var(--t-h2);font-weight:200;line-height:1;margin-top:14px"></h2>
      <div class="gal-actions sl" style="--d:.26s"><button class="chip all"><span class="rl"></span><span>${pad(s.finals.length + s.process.length)}</span></button></div></div>
    <div class="wscroll sl${Math.ceil((top.length + 3) / 3) <= 3 ? ' fit' : ''}" style="--d:.1s;--dt:2.2s;--rows:${Math.ceil((top.length + 3) / 3)}"><div class="wgrid">${tiles(top, s.id)}</div></div>`;
  const solo = s.members.length === 1 && s.assets && s.assets[s.members[0].img];
  if (solo && (solo.det.length || solo.pro.length)) {
    const more = h('div', { class: 'more' }, `<button class="more-btn"><span class="rl"></span><span class="plus"></span></button><div class="more-body"><div class="more-in"></div></div>`);
    const inner = $('.more-in', more);
    [[solo.det, 'dDetail'], [solo.pro, 'dProcess']].forEach(([items, label]) => {
      if (!items.length) return;
      const head = h('h3', {}, `<span class="label"></span><i></i><span class="label">${pad(items.length)}</span>`);
      bind($('.label', head), () => UI[lang][label]);
      const gr = h('div', { class: 'free' }, tiles(items, s.id)); $$('.tile', gr).forEach(t => t.classList.add('obj')); hookTiles(gr, items, s);
      inner.append(head, gr);
    });
    rollBind($('.more-btn .rl', more), 'moreTitle');
    $('.more-btn', more).onclick = () => {
      const open = !more.classList.contains('on'); hydrate(more);
      more.classList.toggle('on', open); $('.wscroll', g).classList.toggle('open', open); if (!open) $('.wscroll', g).scrollTo({ top: 0, behavior: 'smooth' });
      if (open) setTimeout(() => { const sc = $('.wscroll', g); sc.scrollTo({ top: more.offsetTop - 80, behavior: 'smooth' }); }, 350);
    };
    $('.wscroll', g).appendChild(more);
  }
  bind($('.fin', g), () => UI[lang].finals);
  rollBind($('.chip .rl', g), 'allWorks');
  hookTiles($('.wgrid', g), top, s);
  $('.chip.all', g).onclick = () => openLb([...s.finals, ...s.process].map(([f, cap]) => ({ src: workSrc(s.id, f, 1920), cap: `${s.name} — ${cap}` })), 0);
  add(g, 'works');
  }

  wrap.appendChild(sec);
  S.push({ s, sec, track, panels, idx: 0 });

});

/* ================= one linear path =================
   The wheel only ever goes "next" or "previous". Inside a series the view moves sideways,
   from the last panel of a series it moves down to the next series, whose first panel
   then slides in from the right. Every step is a whole screen. */
const deck = $('#deck');
const OFF = 2;   // hero, overview, then the series
const pages = [$('#hero'), $('#overview'), ...S.map(x => x.sec), $('#brand'), $('#three'), $('#contact')];
const seriesOf = p => (p >= OFF && p < OFF + S.length) ? p - OFF : -1;
const steps = [];
pages.forEach((_, p) => { const k = seriesOf(p); if (k < 0) steps.push({ p, i: 0 }); else S[k].panels.forEach((_, i) => steps.push({ p, i })); });
const stepOf = (p, i = 0) => steps.findIndex(st => st.p === p && st.i === i);
let cur = 0, page = 0, busy = false, lastWheel = 0, lastFire = 0;

function setTrack(k, i, jump) {
  const t = S[k].track;
  if (jump) { t.classList.add('jump'); t.style.transform = `translate3d(${-i * 100}vw,0,0)`; void t.offsetWidth; t.classList.remove('jump'); }
  else t.style.transform = `translate3d(${-i * 100}vw,0,0)`;
}
function play(el, dir) {   // run the slide-in from the side we are coming from
  el.classList.remove('active'); el.classList.toggle('back', dir < 0); void el.offsetWidth; el.classList.add('active');
}
function retire(el) { setTimeout(() => { const st = steps[cur]; const k = seriesOf(st.p); if (!(k >= 0 && S[k].panels[st.i] === el)) el.classList.remove('active'); }, 1200); }

function goTo(n) {
  n = clamp(n, 0, steps.length - 1);
  if (n === cur && !arguments[1]) return;
  const dir = n >= cur ? 1 : -1, from = steps[cur], to = steps[n];
  busy = true; lastFire = performance.now();
  closeDrawers();
  const kf = seriesOf(from.p), kt = seriesOf(to.p);
  if (kf >= 0 && !(kf === kt && from.i === to.i)) retire(S[kf].panels[from.i]);
  if (to.p !== from.p || arguments[1]) {
    if (kt >= 0) setTrack(kt, to.i, true);                        // arrive already on the right panel
    deck.style.transform = `translate3d(0,${-to.p * 100}svh,0)`;
    page = to.p;
  } else if (kt >= 0) setTrack(kt, to.i, false);                  // sideways inside a series
  cur = n;
  if (kt >= 0) { S[kt].idx = to.i; play(S[kt].panels[to.i], to.p === from.p ? dir : 1); }
  pages.forEach((pg, j) => pg.classList.toggle('active', j === page));
  [page - 1, page, page + 1].forEach(j => { const pg = pages[j]; if (pg) $$('.track > .panel, .ghost', pg).forEach(el => $$('.fig img, .cols img, .ghost img, .wgrid img, .duo img', el).forEach(i => { if (i.dataset.src) { i.decoding = 'async'; i.src = i.dataset.src; i.removeAttribute('data-src'); if (i.decode) i.decode().catch(() => {}); } })); });
  if (page === 0) { const hh = $('#hero'); hh.classList.remove('active'); void hh.offsetWidth; hh.classList.add('active'); }
  tintTo = hexRgb(kt >= 0 ? S[kt].s.color : '#ececec');
  railUpdate(); hud();
  setTimeout(() => busy = false, 1000);
}
const next = () => goTo(cur + 1), prev = () => goTo(cur - 1);

addEventListener('wheel', e => {
  if ($('#lb').classList.contains('on') || document.body.classList.contains('menu-open')) return;
  if (e.target.closest('.drawer')) return;           // an open drawer never turns the page
  const sc = e.target.closest('.wscroll');
  if (sc && sc.scrollHeight > sc.clientHeight + 2) {
    const down = e.deltaY > 0, atEnd = down ? sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 2 : sc.scrollTop <= 0;
    if (!atEnd) { lastWheel = performance.now(); lastFire = lastWheel; return; }   // scroll the column itself
  }
  e.preventDefault();
  const now = performance.now(), gap = now - lastWheel; lastWheel = now;
  const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  if (Math.abs(d) < 3 || busy) return;
  if (gap < 160 && now - lastFire < 1500) return;               // momentum of the same gesture
  d > 0 ? next() : prev();
}, { passive: false });
addEventListener('keydown', e => {
  if ($('#lb').classList.contains('on') || document.body.classList.contains('menu-open') || busy) return;
  if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
  if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
});
// touch: a swipe in any direction is one step (up or left = next)
let t0 = null;
addEventListener('touchstart', e => { if (e.target.closest('.drawer,.lb,.wscroll')) return; t0 = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
addEventListener('touchend', e => {
  if (!t0) return; const dx = e.changedTouches[0].clientX - t0[0], dy = e.changedTouches[0].clientY - t0[1]; t0 = null;
  if (busy || Math.max(Math.abs(dx), Math.abs(dy)) < 40) return;
  (Math.abs(dy) > Math.abs(dx) ? dy : dx) < 0 ? next() : prev();
}, { passive: true });
$$('[data-go]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault(); menu(false);
  const v = +a.dataset.go; goTo(stepOf([0, 1, S.length + OFF, S.length + OFF + 1, S.length + OFF + 2][v]));
}));
addEventListener('resize', () => { reframe(); const k = seriesOf(page); if (k >= 0) setTrack(k, S[k].idx, true); });

/* right rail: previous series · this series · next series */
function railUpdate() {
  const k = seriesOf(page);
  if (k < 0) return;
  const p = S[k - 1], n = S[k + 1], x = S[k];
  rail.style.setProperty('--c', x.s.color);
  rail.innerHTML = `
    <button class="nb up ${p ? '' : 'off'}" aria-label="${p ? p.s.name : ''}"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor"><path d="M2 8l4-4 4 4"/></svg>${p ? `<img src="logos/${p.s.id}.svg" alt=""><span class="tip">${p.s.name}</span>` : ''}</button>
    <div class="cur"><img src="logos/${x.s.id}.svg" alt=""><b>${pad(k + 1)}</b><div class="ticks">${x.panels.map((_, j) => `<i class="${j === x.idx ? 'on' : ''}"></i>`).join('')}</div><span>${x.s.name}</span></div>
    <button class="nb down ${n ? '' : 'off'}" aria-label="${n ? n.s.name : ''}">${n ? `<img src="logos/${n.s.id}.svg" alt=""><span class="tip">${n.s.name}</span>` : ''}<svg viewBox="0 0 12 12" fill="none" stroke="currentColor"><path d="M2 4l4 4 4-4"/></svg></button>`;
  if (p) $('.up', rail).onclick = () => goTo(stepOf(page - 1, 0));
  if (n) $('.down', rail).onclick = () => goTo(stepOf(page + 1, 0));
}

/* ================= HUD ================= */
const where = $('#where'), count = $('#count');
function hud() {
  if (!where) return;
  const k = seriesOf(page);
  document.body.classList.toggle('on-series', k >= 0);
  document.body.classList.toggle('on-hero', page === 0);
  document.body.classList.toggle('on-overview', page === 1);
  document.body.classList.toggle('at-end', page === pages.length - 1);
  where.textContent = page === 0 ? UI[lang].role : page === 1 ? UI[lang].overview : k >= 0 ? S[k].s.name : page === pages.length - 3 ? UI[lang].brandTitle : page === pages.length - 2 ? UI[lang].d3Title : UI[lang].navContact;
  count.textContent = `${pad(page + 1)} / ${pad(pages.length)}`;
  $('#progress').style.setProperty('--p', steps.length > 1 ? cur / (steps.length - 1) : 0);
  const ap = k >= 0 ? S[k].panels[S[k].idx] : null;
  $('#notesBtn').classList.toggle('none', !(ap && ap.dataset.notes));
  if (page >= pages.length - 2) hydrate($('#crowd'));
}

/* ================= lightbox ================= */
const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
const lbPic = $('.lb-pic', lb);
let zs = 1, zx = 0, zy = 0;
const zApply = () => { lbImg.style.transform = `translate(${zx}px,${zy}px) scale(${zs})`; lbPic.classList.toggle('zoomed', zs > 1.01); };
const zClamp = () => { const w = lbImg.clientWidth, hh = lbImg.clientHeight; zx = clamp(zx, w - w * zs, 0); zy = clamp(zy, hh - hh * zs, 0); };
function zoomAt(cx, cy, ns) {            // keep the point under the cursor fixed
  ns = clamp(ns, 1, 5); const r = lbPic.getBoundingClientRect(), px = cx - r.left, py = cy - r.top;
  zx = px - (px - zx) * ns / zs; zy = py - (py - zy) * ns / zs; zs = ns; zClamp(); zApply();
}
const zReset = () => { zs = 1; zx = zy = 0; zApply(); };
function openLb(list, i) { lbList = list; lbI = i; drawLb(); lb.classList.add('on'); }
function drawLb() { const g = lbList[lbI]; zReset(); lbImg.src = g.src; lbImg.alt = g.cap; lbCap.textContent = `${g.cap} · ${pad(lbI + 1)} / ${pad(lbList.length)}`; }
function stepLb(d) { const n = lbList.length; lbI = (lbI + d + n) % n; drawLb(); }
function closeLb() { lb.classList.remove('on'); zReset(); }
$('#lbX').onclick = closeLb; $('#lbPrev').onclick = () => stepLb(-1); $('#lbNext').onclick = () => stepLb(1);
lb.addEventListener('click', e => { if (e.target.classList.contains('lb-view')) closeLb(); });
addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') stepLb(1); if (e.key === 'ArrowLeft') stepLb(-1); });
lbPic.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.clientX, e.clientY, zs * (e.deltaY < 0 ? 1.18 : 1 / 1.18)); }, { passive: false });
lbPic.addEventListener('dblclick', e => zs > 1.01 ? zReset() : zoomAt(e.clientX, e.clientY, 2.5));
// drag to pan, two fingers to pinch, swipe (when not zoomed) to change image
const pts = new Map(); let pinch = 0, moved = 0, sx0 = 0;
lbPic.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); lbPic.setPointerCapture(e.pointerId); moved = 0; sx0 = e.clientX;
  if (pts.size === 2) { const [a, b2] = [...pts.values()]; pinch = Math.hypot(a[0] - b2[0], a[1] - b2[1]) / zs; } });
lbPic.addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 2) { const [a, b2] = [...pts.values()]; zoomAt((a[0] + b2[0]) / 2, (a[1] + b2[1]) / 2, Math.hypot(a[0] - b2[0], a[1] - b2[1]) / pinch); }
  else if (zs > 1.01) { zx += e.clientX - prev[0]; zy += e.clientY - prev[1]; zClamp(); zApply(); }
  moved += Math.abs(e.clientX - prev[0]) + Math.abs(e.clientY - prev[1]);
});
const pUp = e => { if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId);
  if (zs <= 1.01 && e.pointerType !== 'mouse' && Math.abs(e.clientX - sx0) > 50) stepLb(e.clientX < sx0 ? 1 : -1); };
lbPic.addEventListener('pointerup', pUp); lbPic.addEventListener('pointercancel', pUp);

/* ================= contact ================= */
[$('#menuMail')].forEach(a => { a.href = 'mailto:' + SITE.email; roll(a.appendChild(h('span', { class: 'rl' })), SITE.email); });
[{ label: 'Email', text: SITE.email, icon: 'mail', url: 'mailto:' + SITE.email }, ...SITE.social].forEach((x, i) => {
  const a = h('a', Object.assign({ href: x.url, class: 'ic sl', style: `--d:${.3 + i * .07}s`, 'aria-label': x.label }, x.icon === 'mail' ? {} : { target: '_blank', rel: 'noopener' }),
    `${iconSvg(x.icon)}<span class="tx">${x.text || x.label}</span><svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg>`);
  $('#links').appendChild(a); });

/* ================= wordmark "O" sized from the real font ================= */
function fitO() {
  const wm = $('.wordmark'), o = $('.o', wm); if (!wm || !o) return;
  const cs = getComputedStyle(wm);
  if (!(document.fonts && document.fonts.check(`${cs.fontWeight} 40px Jost`))) return;   // keep CSS defaults until Jost is loaded
  const c = document.createElement('canvas'); c.width = 1400; c.height = 1200; const x = c.getContext('2d');
  x.font = `${cs.fontWeight} 1000px monospace`; const mono = x.measureText('PORTFOLI').width;
  x.font = `${cs.fontWeight} 1000px Jost, monospace`; if (Math.abs(x.measureText('PORTFOLI').width - mono) < 1) return;   // Jost not present: keep defaults
  x.textBaseline = 'alphabetic';
  const P0 = x.measureText('P'), O = x.measureText('O');
  // stem width: draw "I" and count inked pixels across its middle
  x.fillStyle = '#000'; x.fillText('I', 100, 1000);
  const row = x.getImageData(0, 650, 1400, 1).data; let ink = 0; for (let i = 3; i < row.length; i += 4) ink += row[i] / 255;
  const em = v => (v / 1000).toFixed(4) + 'em';
  o.style.setProperty('--oh', em(P0.actualBoundingBoxAscent));
  o.style.setProperty('--ow', em(O.actualBoundingBoxLeft + O.actualBoundingBoxRight));
  o.style.setProperty('--os', em(clamp(ink, 12, 60)));
  o.style.setProperty('--ol', em(Math.max(-O.actualBoundingBoxLeft, 0)));
}
fitO(); if (document.fonts) { document.fonts.ready.then(() => { fitO(); reframe(); }); document.fonts.load('200 100px Jost').then(fitO).catch(() => {}); }

/* ================= overview page ================= */
// while a column grows or shrinks on hover its picture keeps its size; it is re-fitted once things settle
let ovHover = false, ovT;
{ const oc = $('#ovCols');
  oc.addEventListener('mouseenter', () => { clearTimeout(ovT); ovHover = true; });
  oc.addEventListener('mouseleave', () => { clearTimeout(ovT); ovT = setTimeout(() => { ovHover = false; reframe(); }, 900); }); }
SERIES.forEach((sr, k) => {
  const key = OVERVIEW[sr.id] || sr.members[0].img;
  const c = h('div', { class: 'c sl', style: `--d:${k * .06}s;--c:${sr.color}`, role: 'button', tabindex: '0', 'aria-label': sr.name });
  const im = h('img', { src: `img/hero/sm/${key}.webp`, alt: '', decoding: 'async' });
  const lab = h('div', { class: 'label' }, `<img src="logos/${sr.id}.svg" alt=""><b>${pad(k + 1)}</b>${sr.name}<em></em>`);
  bind($('em', lab), () => T(sr.cat));
  c.append(im, lab); $('#ovCols').appendChild(c);
  c.onclick = () => goTo(stepOf(OFF + k, 0));
  c.onkeydown = e => { if (e.key === 'Enter') c.onclick(); };
  const fr = () => { if (ovHover) return; if (c.clientHeight > 40) frame(im, key, { w: c.clientWidth, h: c.clientHeight }, { eye: mobile() ? .42 : .34, below: mobile() ? .4 : .5, top: .12, mode: 'ov' }); };
  framers.push(fr); if (window.ResizeObserver) new ResizeObserver(fr).observe(c);
  const mb = h('button', {}, `<img src="logos/${sr.id}.svg" alt=""><span>${sr.name}</span>`);
  mb.onclick = () => { menu(false); goTo(stepOf(OFF + k, 0)); };
  $('#menuSeries').appendChild(mb);
});

$$('.acc').forEach(a => $('.acc-h', a).onclick = () => { const was = a.classList.contains('on'); $$('.acc').forEach(x => x.classList.remove('on')); (was ? $('.acc') : a).classList.add('on'); });

/* ================= design notes ================= */
$('#notesBtn').onclick = () => { const on = !document.body.classList.contains('notes'); document.body.classList.toggle('notes', on); $('#notesBtn').setAttribute('aria-pressed', on); if (!on) $$('.spot.on').forEach(x => x.classList.remove('on')); };

/* ================= closing page ================= */
{ const crowd = $('#crowd');
  const rows = [
    ['r3', ['zata', 'columnus', 'stella', 'lys', 'leces'], [100, 92, 84, 96, 80]],
    ['r2', ['shell-3', 'airi', 'lazarus', 'venatrix', 'izan', 'fang-4', 'emilia'], [92, 84, 100, 86, 96, 80, 70]],
    ['r1', ['fang-3', 'izan', 'venatrix', 'lys', 'soul-1', 'columnus', 'jax', 'zata', 'airi', 'lazarus', 'leces', 'emilia', 'shell-2', 'stella', 'fang-2'], [70, 90, 82, 96, 72, 100, 58, 98, 84, 92, 86, 66, 94, 88, 78]]
  ];
  rows.forEach(([cls, keys, hs]) => { const r = h('div', { class: 'row ' + cls });
    for (let n = 0; n < 4; n++) keys.forEach((k, i) => r.appendChild(h('img', { 'data-src': `img/hero/sm/${k}.webp`, alt: '', style: `--h:${hs[i]}%` }))); crowd.appendChild(r); });
  binds.push([$('#together'), () => { $('#together').innerHTML = UI[lang].together.join('<br>'); return null; }]); }

/* ================= outline words: drawn once into a picture =================
   An SVG filter on a big word that also slides in was re-run on every frame, which made every wheel step stutter.
   The same hollow word (a 1px ring just outside the letters) is now drawn once on a canvas and used as a background. */
let megaTimer;
function bakeMegas() {
  const els = $$('.panel .mega'); if (!els.length || !document.fonts) return;
  const probe = getComputedStyle(els[0]);
  if (!document.fonts.check(`${probe.fontWeight} 40px Jost`)) return;       // Jost not here: keep the filter version
  const sc = Math.min(window.devicePixelRatio || 1, 2), c = document.createElement('canvas'), x = c.getContext('2d');
  let k = 0;
  const one = () => {
    const el = els[k++]; if (!el) return;
    const cs = getComputedStyle(el), fs = parseFloat(cs.fontSize), text = el.textContent.toUpperCase(), padX = 6;
    x.font = `${cs.fontWeight} ${fs * sc}px Jost`;
    const m = x.measureText(text), asc = m.fontBoundingBoxAscent, desc = m.fontBoundingBoxDescent;
    if (!(m.width > 0) || asc === undefined) { setTimeout(one, 0); return; }
    const W = Math.ceil(m.width / sc) + padX * 2, L = fs * .9, Hh = Math.ceil(L + fs * .4);
    c.width = Math.ceil(W * sc); c.height = Math.ceil(Hh * sc);
    x.font = `${cs.fontWeight} ${fs * sc}px Jost`; x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
    const bx = padX * sc, by = (fs * .2 + (L - (asc + desc) / sc) / 2) * sc + asc;
    x.globalCompositeOperation = 'source-over'; x.strokeStyle = '#fff'; x.lineWidth = 2 * sc; x.strokeText(text, bx, by);
    x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.fillText(text, bx, by);
    x.globalCompositeOperation = 'source-in'; x.fillStyle = 'rgba(255,255,255,.11)'; x.fillRect(0, 0, c.width, c.height);
    el.style.backgroundImage = `url(${c.toDataURL()})`; el.style.backgroundSize = `${W}px ${Hh}px`;
    el.classList.add('baked');
    setTimeout(one, 0);
  };
  one();
}
const scheduleMegas = () => { clearTimeout(megaTimer); megaTimer = setTimeout(bakeMegas, 300); };
if (document.fonts) document.fonts.ready.then(scheduleMegas);
addEventListener('resize', scheduleMegas);

/* ================= loader ================= */
{ const ld = $('#loader'), t0 = performance.now(); let gone = false;
  const done = () => { if (gone) return; gone = true; setTimeout(() => { ld.classList.add('done'); const hh = $('#hero'); hh.classList.remove('active'); void hh.offsetWidth; hh.classList.add('active'); }, Math.max(0, 1300 - (performance.now() - t0))); };
  addEventListener('load', done); setTimeout(done, 3500); }

/* ================= custom cursor ================= */
if (matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) {
  document.documentElement.classList.add('cc');
  const dot = h('div', { class: 'cur-dot' }), ring = h('div', { class: 'cur-ring' });
  document.body.append(dot, ring);
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, sc = 1;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; dot.style.transform = `translate3d(${x}px,${y}px,0)`; document.body.classList.remove('cur-hide');
    const t = e.target;
    ring.classList.toggle('link', !!t.closest('a, button, .tile, .cols .c, .spot, .lang, .acc-h'));
    dot.classList.toggle('plus', !!t.closest('.lb-pic'));
  }, { passive: true });
  document.addEventListener('mouseleave', () => document.body.classList.add('cur-hide'));
  addEventListener('pointerdown', () => sc = .82); addEventListener('pointerup', () => sc = 1);
  let last = performance.now();
  (function tick(now = performance.now()) {
    const k = 1 - Math.pow(1 - .55, Math.min((now - last) / 16.7, 3)); last = now;   // same feel at any frame rate
    rx += (x - rx) * k; ry += (y - ry) * k;
    if (Math.abs(x - rx) < .05) rx = x; if (Math.abs(y - ry) < .05) ry = y;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0) scale(${sc})`;
    requestAnimationFrame(tick);
  })();
}

/* ================= start ================= */
function loop() { if (!document.body.classList.contains('on-overview')) drawBg(); requestAnimationFrame(loop); }
setLang(lang);
reframe(); requestAnimationFrame(reframe);
goTo(0, true);
showSlide(0);
requestAnimationFrame(loop);
})();

/* brand mark: replay slide-in on hover; never cancel mid-way, ignore re-entry while playing */
(() => {
  const br = document.querySelector('.brand'); if (!br || !br.animate) return;
  const sqs = [...br.querySelectorAll('.mark .sq')]; let busy = false;
  br.addEventListener('pointerenter', () => {
    if (busy) return; busy = true;
    const run = sqs.map(q => [
      q.animate([{ transform: 'translate(17px,0)' }, { transform: 'translate(0,0)' }], { duration: 1100, easing: 'cubic-bezier(.16,1,.3,1)' }),
      q.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 190, easing: 'linear', fill: 'both' })
    ]).flat();
    Promise.all(run.map(a => a.finished.catch(() => 0))).then(() => { busy = false; });
  });
})();
