/* Lite version — served automatically on phones from the same address.
   Plain scrolling page built from js/content.js: no canvas, no animation loop, no filters,
   phone-size images only, everything below the fold loads when it is scrolled to. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const pad = n => String(n).padStart(2, '0');
  let lang; try { lang = localStorage.getItem('lang'); } catch (e) {}
  lang = lang || ((navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en');

  const T = o => (o && typeof o === 'object') ? (o[lang] || o.en) : (o || '');
  const U = k => (UI[lang] && UI[lang][k]) || UI.en[k] || '';
  const M = window.META || {};
  const work = (id, f) => `img/works/${id}/${f}-960.webp`;
  const size = src => { const k = /img\/works\/(.+)-960\.webp$/.exec(src); const m = k && M[k[1]]; return m ? ` width="${m[0]}" height="${m[1]}"` : ''; };
  const img = (src, alt, cls = '') => `<img loading="lazy" decoding="async" src="${src}" alt="${alt || ''}"${cls ? ` class="${cls}"` : ''}${size(src)}>`;
  /* justified rows: two images per row share one height (widths follow their proportions); an odd one out leads at full width */
  const ar = (id, f) => { const m = M[`${id}/${f}`]; return m ? m[0] / m[1] : 1.5; };
  const rows = (id, list) => {
    const out = [], L = list.slice();
    if (L.length % 2) { const [f, cap] = L.shift(); out.push(`<div class="row">${fig(id, f, cap)}</div>`); }
    for (let i = 0; i < L.length; i += 2) out.push(`<div class="row">${[L[i], L[i + 1]].map(([f, cap]) => fig(id, f, cap).replace('<figure>', `<figure style="flex:${ar(id, f).toFixed(3)} 1 0">`)).join('')}</div>`);
    return out.join('');
  };
  const fig = (id, f, cap) => `<figure><button class="shot" data-full="img/works/${id}/${f}-1920.webp" data-cap="${cap}">${img(work(id, f), cap)}<span class="cap">${cap}</span></button></figure>`;

  const C = window.CUT || {};
  const FIG = window.FIG || {};
  /* split columns: one rectangle per figure, edge to edge */
  const cols = (items, sid) => `<div class="cols">${items.map((it, q) =>
    `<button class="c" type="button" data-go="${it.go}" data-key="${it.key}">${img(`img/hero/sm/${it.key}.webp`, it.name, 'cimg')}<span class="cl"><b>${pad(q + 1)}</b>${it.name}</span></button>`).join('')}</div>`;
  /* single figure: frame + faint enlarged copy behind; the figure breaks out of the top of the frame */
  const stage = key => `<div class="mp" data-key="${key}"><div class="gh">${img(`img/hero/sm/${key}.webp`, '')}</div><div class="fg">${img(`img/hero/sm/${key}.webp`, '')}</div></div>`;

  document.body.innerHTML = `<svg class="svgdefs" width="0" height="0" aria-hidden="true" style="position:absolute"><filter id="outline" x="-2%" y="-10%" width="104%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1" result="d"/><feComposite in="d" in2="SourceAlpha" operator="out" result="o"/><feFlood flood-color="#fff" flood-opacity=".11"/><feComposite in2="o" operator="in"/></filter></svg>
<header class="top">
  <a class="brand" href="#top"><span class="mark"><svg class="lg" viewBox="0 0 20 20" aria-hidden="true"><defs><mask id="rM" maskUnits="userSpaceOnUse" x="-12" y="-12" width="44" height="44"><rect x="-12" y="-12" width="44" height="44" fill="#fff"/><path class="sq" fill="#000" d="M9 9H16A4 4 0 0 1 20 13V16A4 4 0 0 1 16 20H13A4 4 0 0 1 9 16Z"/></mask><mask id="sM" maskUnits="userSpaceOnUse" x="-12" y="-12" width="44" height="44"><rect x="-12" y="-12" width="44" height="44" fill="#fff"/><path fill="#000" fill-rule="evenodd" d="M0 0H9A6 6 0 0 1 15 6V9A6 6 0 0 1 9 15H6A6 6 0 0 1 0 9ZM.9 .9H9A5.1 5.1 0 0 1 14.1 6V9A5.1 5.1 0 0 1 9 14.1H6A5.1 5.1 0 0 1 .9 9Z"/></mask></defs><path fill="currentColor" fill-rule="evenodd" d="M0 0H9A6 6 0 0 1 15 6V9A6 6 0 0 1 9 15H6A6 6 0 0 1 0 9ZM.9 .9H9A5.1 5.1 0 0 1 14.1 6V9A5.1 5.1 0 0 1 9 14.1H6A5.1 5.1 0 0 1 .9 9Z" mask="url(#rM)"/><g mask="url(#sM)"><path class="sq" fill="currentColor" d="M9 9H16A4 4 0 0 1 20 13V16A4 4 0 0 1 16 20H13A4 4 0 0 1 9 16Z"/></g></svg></span>Stanley Chang</a>
  <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-label="Menu"><span class="burger"><i></i><i></i></span></button>
</header>
<div class="menu" id="menu" aria-hidden="true">
  <button class="menu-x" id="menuX" type="button" aria-label="Close"><span class="burger"><i></i><i></i></span></button>
  <nav id="menuNav">
    <a href="#overview" data-n="01" data-t="navWorks"></a>
    <a href="#ill" data-n="02" data-t="navBrand"></a>
    <a href="#sec-3d" data-n="03" data-t="nav3d"></a>
    <a href="#contact" data-n="04" data-t="navContact"></a>
  </nav>
  <div class="menu-series" id="menuSeries"></div>
  <div class="menu-foot">
    <div><p class="num" data-t="language"></p><button class="lang" id="lang" type="button" aria-label="Language / 語言"><span data-l="en">EN</span><span data-l="zh">繁中</span></button></div>
    <div class="mm"><p class="num" data-t="contactKicker"></p><a id="menuMail"></a></div>
  </div>
</div>
<section class="hero" id="top">
  <div class="slides" id="slides"></div>
  <div class="slide-ui"><span class="num" id="slideName"></span><div class="bars" id="bars"></div></div>
  <div class="hero-copy">
    <p class="status sl" style="--d:.1s"><i></i><span data-t="role"></span><b>·</b><span data-t="contactKicker"></span></p>
    <h1 class="wordmark sl" style="--d:.24s" aria-label="Portfolio">PORTFOLI<span class="o" aria-hidden="true"></span></h1>
    <p class="line sl" style="--d:.38s" data-t="heroLine"></p>
    <div class="btns"><a class="btn sl" style="--d:.5s" href="#overview" data-t="heroCta"></a><a class="btn alt sl" style="--d:.58s" href="#contact" data-t="contactBtn"></a></div>
  </div>
</section>
<section class="overview" id="overview">
  <div class="acc-m on"><button class="sec-h" type="button"><span class="num">01</span><h2 data-t="navWorks"></h2><span class="num">07</span><i class="pl"></i></button><div class="acc-body"><div class="acc-clip"><div class="ov-wrap"><div id="list" class="ov-list"></div></div></div></div></div>
  <div class="acc-m"><button class="sec-h" id="sec-brand" type="button"><span class="num">02</span><h2 data-t="navBrand"></h2><span class="num">03</span><i class="pl"></i></button><div class="acc-body"><div class="acc-clip">
  <div class="ov-list ill-list">${[1, 2, 3].map(n => `<a class="ov-card" href="#ill-${n}" style="--c:#9fb4c8">${img(work('illustration', 'ill-' + n), 'Illustration 0' + n, 'ov-img')}<span class="ov-label"><b>0${n}</b><span class="ov-name">Illustration 0${n}</span></span></a>`).join('')}</div></div></div></div>
  <div class="acc-m"><button class="sec-h" id="sec-3d" type="button"><span class="num">03</span><h2 data-t="nav3d"></h2><span class="num">01</span><i class="pl"></i></button><div class="acc-body"><div class="acc-clip"><div class="m3d" data-m3d></div></div></div></div>
</section>
<main id="series"></main>
<section class="illsec" id="ill">
  <div class="sec-h"><span class="num">02</span><h2 data-t="brandTitle"></h2><span class="num">03</span></div>
  <div class="grid one">${[1, 2, 3].map(n => fig('illustration', 'ill-' + n, 'Illustration 0' + n).replace('<figure>', `<figure id="ill-${n}">`)).join('')}</div>
</section>
<footer class="contact" id="contact">
  <div class="crowd" aria-hidden="true"><img class="cw1" loading="lazy" decoding="async" src="img/hero/sm/lys.webp" alt=""><img class="cw2" loading="lazy" decoding="async" src="img/hero/sm/izan.webp" alt=""><img class="cw3" loading="lazy" decoding="async" src="img/hero/sm/airi.webp" alt=""></div>
  <p class="status"><i></i><span data-t="contactKicker"></span></p>
  <p class="together">Let’s work<br>together</p>
  <p class="who">Stanley Chang <span>張莛詳</span></p>
  <p class="cline" data-t="contactLine"></p>
  <div class="links" id="links"></div>
  <div class="foot"><span>© 2026 Stanley Chang</span><a href="#top" aria-label="Back to top">↑</a></div>
</footer>
<nav class="dock" id="dock" aria-label="Series">
  <div class="dock-list" id="dockList"></div>
  <div class="dock-bar"><button type="button" class="dk-arrow" id="dkPrev" aria-label="Previous series">‹</button><button type="button" class="dk-cur" id="dkCur" aria-expanded="false"></button><button type="button" class="dk-arrow" id="dkNext" aria-label="Next series">›</button></div>
</nav>
<div class="lb" id="lb" hidden><div class="lb-bar"><span id="lbCap"></span><button id="lbX" type="button" data-t="close"></button></div><div class="lb-view" id="lbView"><img id="lbImg" alt=""></div></div>`;

  function renderOverview() {
    const n = SERIES.length;
    $('#list').innerHTML = SERIES.map((sr, k) => {
      const key = OVERVIEW[sr.id] || sr.members[0].img;
      return `<a class="ov-card${n % 3 === 1 && k === n - 1 ? ' wide' : ''}" href="#s-${sr.id}" style="--c:${sr.color}" data-key="${key}">
        ${img(`img/hero/sm/${key}.webp`, '', 'ov-img')}
        <span class="ov-label"><b>${pad(k + 1)}</b><span class="ov-name">${sr.name}</span></span>
      </a>`;
    }).join('');
  }

  const seen = {};
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  function renderSeries() {
    $('#series').innerHTML = SERIES.map((sr, k) => {
      const A = sr.assets || {};
      const members = sr.members.map((m, j) => {
        const a = A[m.key || m.img] || {};
        const det = rows(sr.id, (sr.noWorks ? (a.fin || []).map(f => [f, U('dFinal')]) : []).concat(a.det || []));
        const pic = m.cut ? cols(m.cut.map(c => ({ key: c, name: FIG[c] ? T(FIG[c]) : m.name, go: '' })), sr.id) : stage(m.img);
        return `<article class="member${m.cut ? ' group' : ''}" id="m-${sr.id}-${j}">
          ${pic}
          <h4>${m.name}</h4><p>${T(m.note)}</p>
          ${det ? `<details><summary><span>${U('details')}</span><i></i></summary><div class="grid">${det}</div></details>` : ''}
        </article>`;
      }).join('');
      const feats = (sr.features || []).map(ft => {
        const a = A[ft.type === 'world' ? 'scene' : 'ship'] || {};
        const det = (a.det || []).map(([f, cap]) => fig(sr.id, f, cap)).join('');
        return `<article class="member"><h4>${ft.title}</h4><p>${T(ft.text)}</p>${det ? `<div class="grid one">${det}</div>` : ''}</article>`;
      }).join('');
      const nSl = sr.members.length + (sr.features || []).length;
      const extra = A._series && A._series.det ? A._series.det.map(([f, cap]) => fig(sr.id, f, cap)).join('') : '';
      const finals = sr.noWorks ? '' : (sr.finals || []).map(([f, cap]) => fig(sr.id, f, cap)).join('');
      const seen = {}; const pro = [];
      Object.keys(A).forEach(key => (A[key].pro || []).forEach(p => { if (!seen[p[0]]) { seen[p[0]] = 1; pro.push(p); } }));
      const process = pro.length ? `<details><summary><span>${U('process')}</span><i></i></summary><div class="grid">${rows(sr.id, pro)}</div></details>` : '';
      return `
      <section class="series" id="s-${sr.id}" style="--c:${sr.color}">
        <div class="shw${seen[sr.id] ? ' in' : ''}" data-id="${sr.id}">
        <div class="mega sl" aria-hidden="true">${sr.name}</div>
        <header class="sh">
          <img class="sl" style="--d:.1s" src="logos/${sr.id}.svg" alt="" width="44" height="44">
          <div><p class="num sl">${pad(k + 1)} · ${T(sr.cat)}</p><h3 class="sl" style="--d:.18s">${sr.name}</h3></div>
        </header>
        <p class="intro sl" style="--d:.28s">${T(sr.intro)}</p>
        </div>
        ${sr.members.length > 1 ? `<div class="split">${cols(sr.members.map((m, j) => ({ key: m.img, name: m.name, go: `m-${sr.id}-${j}` })), sr.id)}</div>` : ''}
        ${nSl > 1 ? `<div class="mbar"><span class="ticks">${Array.from({ length: nSl }, (_, i) => `<button type="button">${pad(i + 1)}</button>`).join('')}</span><span class="num mcount"></span></div>` : ''}
        <div class="members${nSl > 1 ? ' snap' : ''}">${members}${feats}</div>
        ${finals || extra ? `<h5>${U('finals')}</h5><div class="grid one">${extra}${finals}</div>` : ''}
        ${process}
      </section>`;
    }).join('');
  }

  /* place a cut-out so its eyes sit at a given height; returns how far it rises above the box */
  function place(im, key, w, h, o) {
    const c = C[key]; if (!c) return 0;
    const [iw, ih, ex, ey] = c, r = iw / ih;
    let H = h * o.z; if (o.maxW) H = Math.min(H, o.maxW * w / r);
    const W = H * r, top = o.eye * h - ey * H;
    im.style.height = H + 'px'; im.style.width = W + 'px';
    im.style.top = top + 'px'; im.style.left = `calc(${(o.x || .5) * 100}% - ${ex * W}px)`;
    return -top;
  }
  function layout() {
    /* per-tile framing in the overview: x = where the eyes sit across the tile, z = zoom, eye = where they sit down the tile */
    const OVF = { columnus: { x: .6 }, airi: { x: .6 }, zata: { z: 2.35, eye: .27 }, stella: { z: 3.1, eye: .33 }, jax: { z: 1.45, eye: .4 }, emilia: { x: .6 }, 'soul-2': { z: 2.1, x: .8, eye: .27 } };
    document.querySelectorAll('.ov-card').forEach(c => {
      const wide = c.classList.contains('wide');
      place(c.querySelector('img'), c.dataset.key, c.clientWidth, c.clientHeight, Object.assign({ z: wide ? 3.2 : 1.9, eye: wide ? .42 : .36 }, OVF[c.dataset.key]));
    });
    document.querySelectorAll('.cols .c').forEach(c => {
      const im = c.querySelector('img'); place(im, c.dataset.key, c.clientWidth, c.clientHeight, { z: 1.25, eye: .26 });
    });
    /* landscape frame: the figure stands taller than the frame, its top breaks out, the frame's bottom edge cuts it around the calves */
    document.querySelectorAll('.mp').forEach(mp => {
      const w = mp.clientWidth, h = mp.clientHeight, k = mp.dataset.key, c = C[k]; if (!c) return;
      const [iw, ih, ex] = c, r = iw / ih, im = mp.querySelector('.fg img');
      const H = Math.max(Math.min(470, 1.2 * w / r), h * 1.45), W = H * r, top = h - .88 * H;
      im.style.height = H + 'px'; im.style.width = W + 'px'; im.style.top = top + 'px';
      im.style.left = (w * .5 - W * (.5 + (ex - .5) * .4)) + 'px';
      place(mp.querySelector('.gh img'), k, w, h, { z: 2.6, eye: .3 });
      mp.dataset.rise = Math.max(0, -top) + 8;
    });
    document.querySelectorAll('.members').forEach(ms => { const mps = ms.querySelectorAll('.mp'); let mx = 0; mps.forEach(m => { mx = Math.max(mx, +m.dataset.rise || 0); }); mps.forEach(m => { m.style.marginTop = mx + 'px'; }); });
  }
  let io;
  function watch() {
    if (io) io.disconnect();
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.mp,.cols,.shw').forEach(el => el.classList.add('in')); return; }
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); if (e.target.dataset.id) seen[e.target.dataset.id] = 1; io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('.mp,.cols,.shw:not(.in)').forEach(el => io.observe(el));
    snaps();
  }
  /* sideways snap between the characters of a series: counter + ticks follow the scroll position */
  function snaps() {
    document.querySelectorAll('.members.snap').forEach(sc => {
      const items = [...sc.children], bar = sc.previousElementSibling, ticks = bar.querySelectorAll('.ticks button'), count = bar.querySelector('.mcount');
      let cur = -1, raf = 0;
      const upd = () => {
        raf = 0; let k = 0, best = 1e9;
        items.forEach((el, j) => { const d = Math.abs(el.offsetLeft - sc.scrollLeft); if (d < best) { best = d; k = j; } });
        if (k === cur) return; cur = k;
        ticks.forEach((t, j) => t.classList.toggle('on', j === k));
        count.textContent = `${pad(k + 1)} / ${pad(items.length)}`;
        items.forEach((el, j) => { if (j !== k) el.querySelectorAll('details[open]').forEach(d => { d.open = false; }); });
        fit();
      };
      /* the row is only as tall as the character on screen, so a longer neighbour never leaves a gap underneath */
      const fit = () => { if (cur >= 0) sc.style.height = items[cur].offsetHeight + 'px'; };
      if ('ResizeObserver' in window) { const ro = new ResizeObserver(fit); items.forEach(el => ro.observe(el)); }
      sc.addEventListener('toggle', fit, true);
      sc.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
      bar.querySelector('.ticks').addEventListener('click', e => { const j = [...ticks].indexOf(e.target.closest('button')); if (j >= 0) sc.scrollTo({ left: items[j].offsetLeft, behavior: calm ? 'auto' : 'smooth' }); });
      upd();
    });
  }
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(layout, 120); });

  /* cover carousel: one slide at a time, the next image loads only when it is due */
  const HS = (window.HERO || []).map(sl => sl.type === 'cut'
    ? { name: sl.series, color: sl.color, html: `<div class="cutrow">${sl.imgs.map(k => `<img src="img/hero/sm/${k}.webp" alt="">`).join('')}</div>` }
    : { name: sl.series, color: sl.color, html: `<img class="bgimg" data-src="${sl.src.replace('zata-key.webp', 'zata-key-sm.webp')}" style="object-position:${sl.pos || '50% 40%'}" alt="">` });
  let hi = -1, ht;
  function heroInit() {
    if (!HS.length) return;
    $('#slides').innerHTML = HS.map((sl, i) => `<div class="slide" style="--c:${sl.color}">${sl.html}</div>`).join('');
    $('#bars').innerHTML = HS.map((_, i) => `<button type="button" aria-label="Slide ${i + 1}"><i></i></button>`).join('');
    $('#bars').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show([...b.parentNode.children].indexOf(b)); });
    show(0);
  }
  function load(i) { const im = document.querySelectorAll('#slides .slide')[i]; if (im) im.querySelectorAll('img[data-src]').forEach(x => { x.src = x.dataset.src; x.removeAttribute('data-src'); }); }
  function show(i) {
    hi = (i + HS.length) % HS.length; load(hi); load((hi + 1) % HS.length);
    document.querySelectorAll('#slides .slide').forEach((el, j) => el.classList.toggle('on', j === hi));
    document.querySelectorAll('#bars button').forEach((b, j) => { b.className = j < hi ? 'done' : j === hi ? 'run' : ''; void b.offsetWidth; });
    $('#slideName').textContent = HS[hi].name;
    clearTimeout(ht); ht = setTimeout(() => show(hi + 1), 5600);
  }

  /* bottom series switcher: shows the series you are in, arrows step to the neighbours, tap the name for the full list */
  let cur = -1, dockOn = false;
  function renderDock() {
    $('#dockList').innerHTML = SERIES.map((sr, k) => `<a href="#s-${sr.id}" style="--c:${sr.color}"><img src="logos/${sr.id}.svg" alt="" width="22" height="22"><b>${pad(k + 1)}</b><span>${sr.name}</span></a>`).join('');
    setCur(Math.max(cur, 0));
  }
  function setCur(k) {
    cur = k; const sr = SERIES[k]; if (!sr) return;
    $('#dkCur').innerHTML = `<img src="logos/${sr.id}.svg" alt="" width="20" height="20"><b>${pad(k + 1)}<em>/${pad(SERIES.length)}</em></b><span>${sr.name}</span><i></i>`;
    $('#dock').style.setProperty('--c', sr.color);
    document.querySelectorAll('#dockList a').forEach((a, j) => a.classList.toggle('on', j === k));
    $('#dkPrev').disabled = k === 0; $('#dkNext').disabled = k === SERIES.length - 1;
  }
  function dockList(open) { $('#dock').classList.toggle('open', open); $('#dkCur').setAttribute('aria-expanded', open); }
  $('#dkCur').addEventListener('click', () => dockList(!$('#dock').classList.contains('open')));
  const jump = k => { const t = document.getElementById('s-' + SERIES[k].id); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  $('#dkPrev').addEventListener('click', () => cur > 0 && jump(cur - 1));
  $('#dkNext').addEventListener('click', () => cur < SERIES.length - 1 && jump(cur + 1));
  function track() {
    const y = innerHeight * .4, secs = document.querySelectorAll('.series');
    let k = -1; secs.forEach((el, j) => { if (el.getBoundingClientRect().top < y) k = j; });
    const c = Math.min($('#contact').getBoundingClientRect().top, $('#ill').getBoundingClientRect().top + innerHeight * .35);
    const on = k >= 0 && c > innerHeight * .75;
    if (on !== dockOn) { dockOn = on; $('#dock').classList.toggle('show', on); if (!on) dockList(false); }
    if (k >= 0 && k !== cur) setCur(k);
  }
  let tk = 0; addEventListener('scroll', () => { if (!tk) tk = requestAnimationFrame(() => { tk = 0; track(); }); }, { passive: true });

  /* wordmark "O": sized from the real letters once the font is in */
  function fitO() {
    const wm = $('.wordmark'), o = $('.o', wm); if (!wm || !o || !document.fonts || !document.fonts.check('200 40px Jost')) return;
    const x = document.createElement('canvas').getContext('2d'); x.canvas.width = 1400; x.canvas.height = 1200; x.font = '200 1000px Jost';
    const P = x.measureText('P'), O = x.measureText('O'), em = v => (v / 1000).toFixed(4) + 'em';
    o.style.setProperty('--oh', em(P.actualBoundingBoxAscent));
    o.style.setProperty('--ow', em(O.actualBoundingBoxLeft + O.actualBoundingBoxRight));
    o.style.setProperty('--ol', em(Math.max(-O.actualBoundingBoxLeft, 0)));
    x.fillStyle = '#000'; x.canvas.width = 1400; x.canvas.height = 1200; x.font = '200 1000px Jost'; x.fillText('I', 100, 1000);
    const row = x.getImageData(0, 650, 1400, 1).data; let ink = 0; for (let i = 3; i < row.length; i += 4) ink += row[i] / 255;
    o.style.setProperty('--os', em(Math.min(60, Math.max(12, ink))));
  }
  if (document.fonts) { document.fonts.load('200 100px Jost').then(fitO).catch(() => {}); document.fonts.ready.then(fitO); }

  function renderMenu() {
    $('#menuSeries').innerHTML = SERIES.map(sr => `<a href="#s-${sr.id}"><img src="logos/${sr.id}.svg" alt="" width="20" height="20">${sr.name}</a>`).join('');
  }
  function menu(open) {
    document.body.classList.toggle('menu-open', open); document.body.classList.toggle('lock', open);
    $('#menuBtn').setAttribute('aria-expanded', open); $('#menu').setAttribute('aria-hidden', !open);
  }
  $('#menuBtn').addEventListener('click', () => menu(!document.body.classList.contains('menu-open')));
  $('#menuX').addEventListener('click', () => menu(false));

  function renderText() {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = U(el.dataset.t); });
    document.querySelectorAll('#lang span').forEach(s => s.classList.toggle('on', s.dataset.l === lang));
    ['#menuMail'].forEach(q => { $(q).textContent = SITE.email; $(q).href = 'mailto:' + SITE.email; });
    $('#links').innerHTML = [{ label: 'Email', text: SITE.email, icon: 'mail', url: 'mailto:' + SITE.email }, ...SITE.social].map(x => `<a href="${x.url}"${x.icon === 'mail' ? '' : ' target="_blank" rel="noopener"'} aria-label="${x.label}">${iconSvg(x.icon)}<span class="tx">${x.text || x.label}</span><svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg></a>`).join('');
  }

  function setLang(l) {
    lang = l; try { localStorage.setItem('lang', l); } catch (e) {}
    renderText(); renderOverview(); renderSeries(); renderMenu(); renderDock(); layout(); watch(); track();
  }
  $('#lang').addEventListener('click', () => setLang(lang === 'en' ? 'zh' : 'en'));

  /* in-page links: scroll without touching the address */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a) { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); const was = document.body.classList.contains('menu-open'); menu(false); dockList(false); const isAcc = window.__openAcc(a.getAttribute('href')); setTimeout(() => t.scrollIntoView({ behavior: 'smooth', block: 'start' }), isAcc ? (was ? 260 : 0) + 380 : was ? 260 : 0); } return; }
    const c = e.target.closest('.cols .c');
    if (c) {
      const row = c.parentNode; row.querySelectorAll('.c').forEach(x => x.classList.toggle('pick', x === c)); row.classList.add('picking');
      const t = c.dataset.go && document.getElementById(c.dataset.go);
      if (t) setTimeout(() => { const sc = t.parentNode; sc.scrollTo({ left: t.offsetLeft, behavior: 'auto' }); (sc.previousElementSibling || sc).scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); setTimeout(() => { row.classList.remove('picking'); c.classList.remove('pick'); }, 700); }, 520);
      else setTimeout(() => { row.classList.remove('picking'); c.classList.remove('pick'); }, 1600);
      return;
    }
    const s = e.target.closest('.shot');
    if (s) open(s);
  });

  /* overview panels open and close on their own: nothing above the tapped heading ever changes height, so the page cannot shift under the finger, and no scrolling is done from script */
  const accs = [...document.querySelectorAll('.acc-m')];
  const openAcc = a => a.classList.add('on');
  accs.forEach(a => a.querySelector('.sec-h').addEventListener('click', () => a.classList.toggle('on')));
  window.__openAcc = href => { const t = href === '#overview' ? accs[0] : (document.querySelector(href) || {}).closest && document.querySelector(href).closest('.acc-m'); if (t) openAcc(t); return !!t; };

  /* tap an image to view it large; tap again to enlarge and pan */
  const lb = $('#lb'), lbImg = $('#lbImg'), view = $('#lbView');
  function open(s) {
    $('#lbCap').textContent = s.dataset.cap || '';
    lbImg.src = s.querySelector('img').src; view.classList.remove('big');
    lbImg.dataset.full = s.dataset.full;
    lb.hidden = false; document.body.classList.add('lock');
  }
  function close() { lb.hidden = true; lbImg.removeAttribute('src'); document.body.classList.remove('lock'); }
  $('#lbX').addEventListener('click', close);
  view.addEventListener('click', e => {
    if (e.target !== lbImg) return close();
    const big = view.classList.toggle('big');
    if (big && lbImg.dataset.full) { lbImg.src = lbImg.dataset.full; lbImg.dataset.full = ''; }
    if (big) requestAnimationFrame(() => { view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2; });
  });

  window.M3D && M3D.scan();
  setLang(lang); heroInit();
  requestAnimationFrame(() => requestAnimationFrame(() => $('#top').classList.add('in')));
})();
