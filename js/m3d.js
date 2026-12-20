/* 3D works: three-view preview cards + a lazy-loaded orbit viewer (shared by desktop and phone) */
(function () {
  const VIEWS = ['front', 'side', 'back'];
  const tr = k => { const l = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'; return (UI[l] && UI[l][k]) || UI.en[k] || ''; };
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  function card(m) {
    const b = el('button', 'm3d-card');
    b.type = 'button'; b.setAttribute('aria-label', '3D · ' + m.title);
    b.innerHTML = '<span class="m3d-views">' + VIEWS.map(v =>
      '<span class="m3d-v"><img src="img/3d/' + m.id + '-' + v + '.webp" alt="' + m.title + ' · ' + v + '" decoding="async" draggable="false"><i data-t="v' + v[0].toUpperCase() + v.slice(1) + '"></i></span>').join('') +
      '</span><span class="m3d-cap"><b>' + m.title + '</b><em data-t="' + (window.LITE ? 'm3dOpenTouch' : 'm3dOpen') + '"></em><span class="m3d-go" aria-hidden="true"></span></span>';
    b.addEventListener('click', () => open(m));
    return b;
  }
  function scan() {
    document.querySelectorAll('[data-m3d]:not([data-built])').forEach(host => {
      host.dataset.built = '1';
      MODELS3D.forEach(m => host.appendChild(card(m)));
      if (!window.LITE && window.ResizeObserver) new ResizeObserver(() => {        // desktop: frame width follows its height (three 3:5 views)
        host.querySelectorAll('.m3d-card').forEach(cd => {
          const cap = cd.querySelector('.m3d-cap'), h = host.clientHeight - cap.offsetHeight - 14;
          if (h > 0) cd.style.width = Math.min(h * 1.8, host.clientWidth) + 'px';
        });
      }).observe(host);
    });
  }

  let ov, view = null, loadingScript = null;
  function overlay() {
    if (ov) return ov;
    ov = el('div', 'v3d');
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = '<div class="v3d-top"><b class="v3d-title"></b><span class="v3d-btns">' +
      VIEWS.map(v => '<button type="button" data-v="' + v + '"></button>').join('') + '<button type="button" data-v="reset"></button></span>' +
      '<button type="button" class="v3d-x"></button></div><div class="v3d-stage"></div><p class="v3d-load"></p><p class="v3d-hint"></p>';
    document.body.appendChild(ov);
    ov.querySelector('.v3d-x').addEventListener('click', close);
    ov.querySelector('.v3d-btns').addEventListener('click', e => {
      const v = e.target.closest('button'); if (!v || !view) return;
      v.dataset.v === 'reset' ? view.reset() : view.setView(v.dataset.v);
    });
    ov.addEventListener('wheel', e => e.stopPropagation(), { passive: true });
    return ov;
  }
  const loadBundle = () => window.Viewer3D ? Promise.resolve() : (loadingScript = loadingScript || new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = 'js/viewer3d.js?v=20261220g'; s.onload = ok; s.onerror = () => { loadingScript = null; no(); }; document.head.appendChild(s);
  }));

  function open(m) {
    const o = overlay(), L = k => tr(k);
    o.querySelector('.v3d-title').textContent = m.title;
    VIEWS.concat('reset').forEach(v => o.querySelector('[data-v="' + v + '"]').textContent = L(v === 'reset' ? 'vReset' : 'v' + v[0].toUpperCase() + v.slice(1)));
    const x = o.querySelector('.v3d-x'); x.textContent = '✕'; x.setAttribute('aria-label', L('vClose'));
    o.querySelector('.v3d-hint').textContent = L(window.LITE ? 'vHintTouch' : 'vHint');
    const ld = o.querySelector('.v3d-load'); ld.textContent = L('vLoad'); ld.classList.add('on');
    o.classList.add('on'); document.body.classList.add('v3d-open');
    loadBundle().then(() => {
      if (!o.classList.contains('on')) return;
      view = Viewer3D.mount(o.querySelector('.v3d-stage'), m.glb);
      view.ready.then(() => ld.classList.remove('on'), () => { ld.textContent = '⚠'; });
    }, () => { ld.textContent = '⚠'; });
  }
  function close() {
    if (!ov) return;
    ov.classList.remove('on'); document.body.classList.remove('v3d-open');
    if (view) { view.dispose(); view = null; }
  }
  addEventListener('keydown', e => { if (e.key === 'Escape' && ov && ov.classList.contains('on')) close(); });

  window.M3D = { scan, open, close };
  scan();
})();
