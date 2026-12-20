/* =====================================================================
   CONTENT — edit this file to update text, order and images.
   Images live in img/works/<series-id>/<file>-1920.webp / -960.webp
   Hero cut-outs live in img/hero/<name>.webp
   Series logos live in logos/<series-id>.svg  (replace the file to swap)
   Every text field is { en, zh }. Names stay in English.
   ===================================================================== */

window.SITE = {
  name: 'Stanley Chang',
  nameZh: '張莛詳',
  email: 'stanleychang0916@gmail.com',
  /* contact rows, top to bottom: icon + text + arrow. text = what is shown. The email row is added in front automatically. icon = a key of ICONS below */
  social: [
    { label: 'ArtStation', text: 'sta0916', icon: 'artstation', url: 'https://sta0916.artstation.com/' },
    { label: 'Instagram', text: '@sta0916', icon: 'instagram', url: 'https://www.instagram.com/sta0916?psln=MWY2enNkdHAzbGRkYQ%3D%3D&utm_source=qr' },
    { label: 'Threads', text: '@sta0916', icon: 'threads', url: 'https://www.threads.com/@sta0916?igshid=NTc4MTIwNjQ2YQ==' },
    { label: 'Facebook', text: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/share/1CcSdokV2e/?mibextid=wwXIfr' },
    { label: 'LinkedIn', text: 'sta0916', icon: 'linkedin', url: 'https://www.linkedin.com/in/sta0916' }
  ]
};

/* Contact icons, solid set — Simple Icons (CC0, https://simpleicons.org), single filled paths on a 24 × 24 grid.
   Brand logos stay the property of their owners; they are used here only to link to the owner's own profiles. */
window.ICONS = {
  mail: '<path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>',
  instagram: '<path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/>',
  threads: '<path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z"/>',
  facebook: '<path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',
  linkedin: '<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
  artstation: '<path d="M0 17.723l2.027 3.505h.001a2.424 2.424 0 0 0 2.164 1.333h13.457l-2.792-4.838H0zm24 .025c0-.484-.143-.935-.388-1.314L15.728 2.728a2.424 2.424 0 0 0-2.142-1.289H9.419L21.598 22.54l1.92-3.325c.378-.637.482-.919.482-1.467zm-11.129-3.462L7.428 4.858l-5.444 9.428h10.887z"/>'
};

/* 'solid' = Simple Icons above, 'outline' = Tabler line icons below. Change this one word to switch the whole contact area. */
window.ICON_STYLE = 'solid';
window.iconSvg = key => ICON_STYLE === 'outline'
  ? `<svg class="gi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS_OUTLINE[key] || ICONS_OUTLINE.mail}</svg>`
  : `<svg class="gi" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS[key] || ICONS.mail}</svg>`;

/* Outline set — Tabler Icons (outline set, MIT licence, https://tabler.io/icons), drawn on a 24 × 24 grid with the
   stroke width set where they are used. Tabler has no ArtStation logo, so ArtStation uses its "palette" icon.
   Used when ICON_STYLE is 'outline'. */
window.ICONS_OUTLINE = {
  mail: '<path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10"/><path d="M3 7l9 6l9 -6"/>',
  instagram: '<path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10"/><path d="M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 0 0 -7 0"/><path d="M17 7v.01"/>',
  threads: '<path d="M19 7.5c-1.333 -3 -3.667 -4.5 -7 -4.5c-5 0 -8 2.5 -8 9s3.5 9 8 9s7 -3 7 -5s-1 -5 -7 -5c-2.5 0 -3 1.25 -3 2.5c0 1.5 1 2.5 2.5 2.5c2.5 0 3.5 -1.5 3.5 -5s-2 -4 -3 -4s-1.833 .333 -2.5 1"/>',
  facebook: '<path d="M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3"/>',
  linkedin: '<path d="M8 11v5"/><path d="M8 8v.01"/><path d="M12 16v-5"/><path d="M16 16v-3a2 2 0 1 0 -4 0"/><path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10"/>',
  artstation: '<path d="M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25"/><path d="M7.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M11.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M15.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>'
};

window.UI = {
  en: {
    navWorks: 'Characters', navBrand: 'Illustration', nav3d: '3D', navContact: 'Contact',
    heroKicker: 'Character Design Portfolio',
    heroLine: 'Original IP, game characters and skin concepts — from worldbuilding to final sheets.',
    heroCta: 'View works',
    indexTitle: 'Index', indexNote: '7 series',
    finals: 'Final design', process: 'Process',
    members: 'Characters',
    brandTitle: 'Illustration',
    d3Title: '3D Works', d3Note: 'Click a model to rotate and zoom.', m3dOpen: 'Click to view in 3D · rotate & zoom', vFront: 'Front', vSide: 'Side', vBack: 'Back', vReset: 'Reset', vHint: 'Drag to rotate · scroll or pinch to zoom · right-drag to pan', vLoad: 'Loading model…', vHintTouch: 'Drag to rotate · pinch to zoom', m3dOpenTouch: 'Tap to view in 3D · rotate & zoom', vClose: 'Close',
    soon: 'Coming soon',
    contactKicker: 'Open for commissions & collaboration',
    contactLine: 'Character design, skin concepts and visual development for games and original IP.',
    email: 'Email', social: 'Social',
    close: 'Close',
    menu: 'Menu', menuClose: 'Close', scroll: 'Scroll', role: 'Character Designer',
    heroLines: ['Characters', 'with a world', 'behind them.'],
    allWorks: 'View all', processBtn: 'Process', swipe: 'Swipe', drag: 'Scroll or drag',
    featured: 'Featured', pageHero: 'Home', pageChars: 'Characters',
    details: 'Details', moreTitle: 'Details', detailsFinal: 'Details', overview: 'Series', ovNote: 'Choose a series', notes: 'Design notes', contactBtn: 'Contact', together: ['Let’s work', 'together'], zoomHint: 'Scroll to zoom · drag to move', dFinal: 'Final design', dDetail: 'Details', dProcess: 'Process', language: 'Language', dNone: 'More sheets coming soon.', view: 'View'
  },
  zh: {
    navWorks: '角色設計', navBrand: '插畫', nav3d: '3D 作品', navContact: '聯絡',
    heroKicker: 'Character Design Portfolio',
    heroLine: '原創 IP、遊戲角色與造型概念 —— 從世界觀到完稿設定。',
    heroCta: '瀏覽作品',
    indexTitle: 'Index', indexNote: '7 個系列',
    finals: '完稿', process: '草稿與過程',
    members: '角色',
    brandTitle: '插畫',
    d3Title: '3D Works', d3Note: '點擊模型即可旋轉、縮放。', m3dOpen: '點擊進入 3D 檢視 · 旋轉、縮放', vFront: '正面', vSide: '側面', vBack: '背面', vReset: '重置', vHint: '拖曳旋轉 · 滾輪或雙指縮放 · 右鍵拖曳平移', vLoad: '模型載入中…', vHintTouch: '拖曳旋轉 · 雙指縮放', m3dOpenTouch: '點擊進入 3D 檢視 · 旋轉、縮放', vClose: '關閉',
    soon: '即將公開',
    contactKicker: '開放接案與合作',
    contactLine: '角色設計、造型概念，以及遊戲與原創 IP 的視覺開發。',
    email: '信箱', social: '社群',
    close: '關閉',
    menu: '選單', menuClose: '關閉', scroll: '向下', role: '角色設計師',
    heroLines: ['每個角色', '背後都有', '一個世界。'],
    allWorks: '全部瀏覽', processBtn: '草稿與過程', swipe: '左右滑動', drag: '滾動或拖曳',
    featured: '精選', pageHero: '首頁', pageChars: '角色設計',
    details: '細節圖', moreTitle: '細節圖', detailsFinal: '細節圖', overview: '系列總覽', ovNote: '選擇一個系列', notes: '設計筆記', contactBtn: '聯絡我', together: ['Let’s work', 'together'], zoomHint: '滾輪縮放 · 拖曳移動', dFinal: '完稿', dDetail: '細節', dProcess: '草稿與過程', language: '語言', dNone: '更多完稿即將上傳。', view: '查看'
  }
};

/* Hero carousel on the cover — picks from the cut-outs below */
/* Cover carousel: full-bleed, darkened. type 'img' = full illustration, 'cut' = cut-outs composed on a tinted ground */
window.HERO = [
  { type: 'img', src: 'img/feature/zata-key.webp', pos: '62% 35%', series: 'Phantom Superstar', color: '#8a5cff' },
  { type: 'cut', imgs: ['venatrix', 'columnus', 'lazarus'], series: 'Electricus', color: '#4a83ff' },
  { type: 'img', src: 'img/feature/stella-key.webp', pos: '50% 40%', series: 'Stella', color: '#d48a3a', ground: '#2a2420' },
  { type: 'img', src: 'img/feature/floating-core.webp', pos: '60% 50%', series: 'Electricus — Floating Core', color: '#4a83ff' }
];


window.SERIES = [
  {
    id: 'electricus', name: 'Electricus', color: '#4a83ff',
    features: [
      { type: 'world', img: 'img/feature/floating-core.webp', title: 'Floating Core',
        text: { en: 'Environment design — the squad’s field of operation, where the floating blue ore is mined.', zh: '場景設計 —— 小隊執勤的開採地，漂浮的藍色礦石就在這裡被開採。' } },
      { type: 'outpost', imgs: ['img/feature/ship-1.webp', 'img/feature/ship-2.webp'], title: 'Vanguard Outpost',
        text: { en: 'Vehicle design — a transformable outpost the squad deploys in the field, shown in ground mode and flight mode.', zh: '載具設計 —— 小隊在野外部署的可變形前哨站，左為地面模式、右為飛行模式。' } }
    ],
    cat: { en: 'Original IP · Squad design', zh: '原創 IP · 小隊設計' },
    intro: {
      en: 'A three-member exploration squad under Electricus Energy Corp. The world revolves around a blue ore that releases electricity and floats in the air.',
      zh: 'Electricus 能源公司旗下的三人探索小隊。世界觀圍繞著一種會釋放電能、漂浮在空中的藍色礦石展開。'
    },
    members: [
      { name: 'Venatrix', img: 'venatrix', fp: '38% 6%',
        note: { en: 'Reclusive, impulsive, fiercely loyal to a chosen few. Companion: a giant domestic lizard.', zh: '孤僻、衝動，只對認定的少數人忠誠。夥伴是一隻巨型家養蜥蜴。' } },
      { name: 'Columnus', img: 'columnus', fp: '62% 20%',
        note: { en: 'Heavy vanguard and siege specialist — “The Battering Ram”. Quiet, mild-mannered, reliable.', zh: '重裝先鋒與攻城專家，人稱「破城槌」。溫和、安靜、可靠。' } },
      { name: 'Lazarus', img: 'lazarus', fp: '52% 2%',
        note: { en: 'Calm strategist, in sharp contrast to his fierce animal partner. Drawn to Japanese bushido.', zh: '冷靜的戰術家，和凶猛的動物夥伴形成反差。嚮往日本武士道。' } }
    ],
    finals: [
      ['fin-1', 'Squad lineup'], ['fin-2', 'Venatrix'], ['fin-3', 'Columnus'], ['fin-4', 'Lazarus'],
      ['fin-5', 'Vanguard Outpost'], ['fin-6', 'Vanguard Outpost — details'], ['fin-7', 'Floating Core'], ['fin-8', 'Floating Core — process']
    ],
    process: [
      ['sketches-venatrix-1', 'Venatrix'], ['sketches-venatrix-2', 'Venatrix'],
      ['sketches-columnus-1', 'Columnus'], ['sketches-columnus-2', 'Columnus'],
      ['sketches-lazarus-1', 'Lazarus'], ['sketches-lazarus-2', 'Lazarus'],
      ['sketches-scene', 'Environment'], ['sketches-ship-1', 'Vehicle'], ['sketches-ship-2', 'Vehicle'], ['sketches-ship-3', 'Vehicle']
    ],
    /* what each "Details & sketches" drawer shows: fin = 16:9 final sheets, det = details (any ratio), pro = sketches */
    assets: {
      _series: { fin: ['fin-1'], det: [['characters', 'Squad lineup']], pro: [] },
      venatrix: { fin: ['fin-2'], det: [['character-venatrix', 'Character'], ['venatrix-perspectives', 'Turnaround'], ['venatrix-moves', 'Moves'], ['venatrix-pet', 'Companion'], ['venatrix-qversion', 'Chibi']],
        pro: [['sketches-venatrix-1', 'Exploration'], ['sketches-venatrix-2', 'Refinement']] },
      columnus: { fin: ['fin-3'], det: [['columnus-character', 'Character'], ['columnus-perspectives', 'Turnaround'], ['columnus-moves', 'Moves'], ['columnus-pet', 'Companion'], ['columnus-qversion', 'Chibi']],
        pro: [['sketches-columnus-1', 'Exploration'], ['sketches-columnus-2', 'Refinement']] },
      lazarus: { fin: ['fin-4'], det: [['character-lazarus', 'Character'], ['lazarus', 'Character sheet'], ['lazarus-perspectives', 'Turnaround'], ['lazarus-moves', 'Moves'], ['lazarus-pet', 'Companion'], ['lazarus-qversion', 'Chibi']],
        pro: [['sketches-lazarus-1', 'Exploration'], ['sketches-lazarus-2', 'Refinement']] },
      scene: { fin: ['fin-7', 'fin-8'], det: [['scene', 'Floating Core']], pro: [['sketches-scene', 'Thumbnails'], ['scene-colors', 'Colour & lighting']] },
      ship: { fin: ['fin-5', 'fin-6'], det: [['ship-1', 'Ground mode'], ['ship-2', 'Flight mode'], ['details-ship', 'Details']],
        pro: [['sketches-ship-1', 'Silhouettes'], ['sketches-ship-2', 'Forms'], ['sketches-ship-3', 'Transformation']] }
    }
  },
  {
    id: 'project-bone', name: 'Project BONE', color: '#ff6b3d',
    cat: { en: 'Original IP · Sci-fi squad', zh: '原創 IP · 科幻戰鬥小隊' },
    intro: {
      en: 'A sci-fi strike squad of war survivors. Each of them lost something to the war — and turned prosthetics, engineering and stubborn loyalty into a reason to keep fighting.',
      zh: '由戰爭倖存者組成的科幻戰鬥小隊。每個人都在戰爭中失去了些什麼，卻用義肢、機械與彼此的羈絆，把傷痕變成繼續戰鬥的理由。'
    },
    members: [
      { name: 'Airi', img: 'airi', fp: '58% 16%',
        note: { en: 'As fiery as her fashion. She lost her right arm in the war — a prosthetic arm and a rocket-powered hammer only make her fight harder.', zh: '個性和穿搭一樣火爆。戰爭中失去右臂，機械義肢加上火箭推進鎚，反而讓她打得更兇。' } },
      { name: 'Izan', img: 'izan', fp: '48% 3%',
        note: { en: 'Airi’s brother, not by blood. He lost a leg when the war destroyed their home. Together they are the “Spike Siblings”.', zh: 'Airi 沒有血緣的哥哥，在家鄉被戰火摧毀時失去一條腿。兩人合稱「尖刺兄妹」。' } },
      { name: 'Leces', img: 'leces', fp: '46% 2%',
        note: { en: 'A brilliant, pessimistic mechanical engineer who controls two retractable energy cannons with just her gloves — always the one with the backup plan.', zh: '悲觀的天才機械工程師，只靠一雙手套就能操控兩門可伸縮的能量砲，總能在關鍵時刻拿出備案。' } },
      { name: 'Lys', img: 'lys', fp: '52% 4%',
        note: { en: 'A lynx of rare intelligence. He invented an energy liquid that powers shields, bullets and stamina — toxic to anyone but felines.', zh: '智力超群的猞猁。他研發的能量液體能生成護盾、強化子彈與體力，但只有貓科能駕馭它的毒性。' } }
    ],
    finals: [['bone-fin-1', 'Squad lineup'], ['bone-fin-4', 'Airi'], ['bone-fin-5', 'Airi — moves'], ['bone-fin-8', 'Izan'], ['bone-fin-9', 'Izan — moves'],
      ['bone-fin-6', 'Leces'], ['bone-fin-7', 'Leces — moves'], ['bone-fin-2', 'Lys'], ['bone-fin-3', 'Lys — moves']],
    process: [],
    assets: {
      _series: { fin: ['bone-fin-1'], det: [['bone-characters', 'Squad lineup']], pro: [] },
      airi: { fin: ['bone-fin-4', 'bone-fin-5'], det: [['bone-character-airi', 'Character'], ['bone-details-airi', 'Details'], ['bone-moves-airi', 'Moves']], pro: [] },
      izan: { fin: ['bone-fin-8', 'bone-fin-9'], det: [['bone-character-izan', 'Character'], ['bone-details-izan', 'Details'], ['bone-moves-izan', 'Moves']], pro: [] },
      leces: { fin: ['bone-fin-6', 'bone-fin-7'], det: [['bone-character-leces', 'Character'], ['bone-details-leces', 'Details'], ['bone-moves-leces', 'Moves']], pro: [] },
      lys: { fin: ['bone-fin-2', 'bone-fin-3'], det: [['bone-character-lys', 'Character'], ['bone-details-lys', 'Details'], ['bone-moves-lys', 'Moves']], pro: [] },
    }
  },
  {
    id: 'zata', name: 'Phantom Superstar', color: '#8a5cff',
    cat: { en: 'Fan art · Arena of Valor skin — Zata', zh: '傳說對決 · 颯枷二創造型' },
    intro: {
      en: 'A fan-made skin concept for Zata in Arena of Valor, designed around the theme of a phantom superstar.',
      zh: '傳說對決英雄颯枷（Zata）的二創造型，以「幻影巨星」為主題設計。'
    },
    members: [
      { name: 'Zata', img: 'zata',
        note: { en: 'Black leather and iridescent crystal wings, with a cat-like familiar always at his side.', zh: '黑色皮革搭配幻彩水晶羽翼，身邊跟著一隻貓型使魔。' } }
    ],
    finals: [['zata-illustration', 'Splash illustration · AI-assisted'], ['zata-fin-1', 'Character'], ['zata-fin-2', 'Turnaround & familiar'], ['zata-fin-3', 'Skill effects'], ['zata-fin-4', 'Process & colours']],
    process: [['zata-sketches-0', 'Silhouettes'], ['zata-sketches-1', 'Exploration'], ['zata-sketches-2', 'Wing studies'], ['zata-sketches-cat', 'Familiar sketches']],
    assets: {
      zata: { fin: ['zata-illustration', 'zata-fin-1', 'zata-fin-2', 'zata-fin-3', 'zata-fin-4'],
        det: [['zata-character', 'Character'], ['zata-head', 'Portrait'], ['zata-perspectives-1', 'Back view'], ['zata-perspectives-2', 'In-game model'], ['zata-perspectives-3', 'Turnaround'],
              ['zata-cat', 'Familiar'], ['zata-skill-1', 'Skills in game'], ['zata-skill-2', 'Ultimate'], ['zata-recall', 'Recall']],
        pro: [['zata-sketches-0', 'Silhouettes'], ['zata-sketches-1', 'Exploration'], ['zata-sketches-2', 'Wing studies'], ['zata-sketches-cat', 'Familiar sketches'], ['zata-colors', 'Colour variations']] }
    }
  },
  {
    id: 'stella', name: 'Stella', color: '#d48a3a',
    cat: { en: 'Original character', zh: '原創角色' },
    intro: {
      en: 'A prodigy mage of the Paladin Angel Academy — arrogant, brilliant, and an outstanding cellist and composer who commands wing-like musical notes in flight.',
      zh: '聖騎士天使學院的天才法師，相當自負；同時是出色的大提琴手與作曲家，能操控如羽翼般的音符飛行。'
    },
    members: [
      { name: 'Stella', img: 'stella',
        note: { en: 'Cello, bow and score sheets become weapon, staff and wings.', zh: '大提琴、琴弓與樂譜，化為武器、法杖與羽翼。' } }
    ],
    finals: [['stella-fin-1', 'Character'], ['stella-fin-2', 'Details'], ['stella-fin-3', 'Illustration'], ['stella-fin-4', 'Process'], ['stella-fin-5', 'Colour variations']],
    process: [['stella-sketches-1', 'Thumbnails'], ['stella-sketches-2', 'Refinement'], ['stella-sketches-3', 'Refinement']],
    assets: {
      stella: { fin: ['stella-fin-1', 'stella-fin-2', 'stella-fin-3', 'stella-fin-4', 'stella-fin-5'],
        det: [['stella-illustration', 'Illustration'], ['stella-character', 'Character'], ['stella-details', 'Details']],
        pro: [['stella-sketches-1', 'Thumbnails'], ['stella-sketches-2', 'Refinement'], ['stella-sketches-3', 'Refinement'], ['stella-colors', 'Colour variations']] }
    }
  },
  {
    id: 'jax', name: 'Jax the Jackal', color: '#e2b04a',
    cat: { en: 'Fan art · Teamfight Tactics', zh: '聯盟戰棋 · 角色二創' },
    intro: {
      en: 'A Teamfight Tactics fan character based on the Egyptian jackal: a young mage apprentice with great talent and a clumsy nature, carrying a scarab gem amulet that grows with him.',
      zh: '以埃及胡狼為原型的聯盟戰棋角色二創：天賦異稟卻笨手笨腳的小法師學徒，古老的聖甲蟲寶石護符會隨他一起成長。'
    },
    members: [
      { name: 'Jax', img: 'jax', duo: ['img/feature/jax-1.webp', 'img/feature/jax-2.webp'],
        note: { en: 'Designed to read clearly from the in-game camera.', zh: '以遊戲內視角的辨識度為優先設計。' } }
    ],
    finals: [['jax-fin-1', 'Character'], ['jax-fin-2', 'In-game perspective'], ['jax-fin-3', 'Expressions & details'], ['jax-fin-4', 'Skins'], ['jax-fin-5', 'Sketches']],
    process: [['jax-sketches', 'Exploration']],
    assets: {
      jax: { fin: ['jax-fin-1', 'jax-fin-2', 'jax-fin-3', 'jax-fin-4', 'jax-fin-5'],
        det: [['jax-character', 'Character'], ['jax-character-1', 'Apprentice'], ['jax-character-2', 'Base form'], ['jax-perspective', 'In-game perspective'], ['jax-details', 'Expressions & details'], ['jax-skins', 'Skins']],
        pro: [['jax-sketches', 'Exploration'], ['jax-colors', 'Colour process']] }
    }
  },
  {
    id: 'emilia', name: 'Emilia', color: '#9a74e0',
    cat: { en: 'Original character', zh: '原創角色' },
    intro: {
      en: 'A chibi character with her travelling cooking kit and little spirit companions.',
      zh: 'Q 版角色設計，帶著她的料理工具箱與小小精靈夥伴。'
    },
    members: [
      { name: 'Emilia', img: 'emilia',
        note: { en: 'Turnaround, cooking kit, spirits and in-game top view.', zh: '三視圖、料理工具箱、精靈夥伴與遊戲俯視角。' } }
    ],
    finals: [['emilia-finish-1', 'Character'], ['emilia-finish-2', 'Turnaround'], ['emilia-finish-3', 'Cooking kit']],
    process: [['emilia-sketches', 'Exploration']],
    assets: {
      emilia: { fin: ['emilia-finish-1', 'emilia-finish-2', 'emilia-finish-3'],
        det: [['emilia-charater', 'Character'], ['emilia-illustrate', 'Illustration'], ['emilia-threesides', 'Turnaround'], ['emilia-topviwe', 'Top view'], ['emilia-cookingkit', 'Cooking kit'], ['emilia-spirits', 'Spirits'], ['emilia-proportion', 'Proportion']],
        pro: [['emilia-sketches', 'Exploration']] }
    }
  },
  {
    id: 'others', name: 'Selected Characters', color: '#9a9a9a',
    cat: { en: 'Character studies', zh: '其他角色設計' },
    intro: {
      en: 'Standalone character and faction designs.',
      zh: '獨立的角色與陣營設計。'
    },
    noWorks: true,
    /* each member is a group: img = the figure shown in the opener column, cut = the figures in its own split columns */
    members: [
      { name: 'The Song of Horn and Fang', img: 'fang-4', cut: ['fang-4', 'fang-3', 'fang-2', 'fang-1'], key: 'fang',
        note: { en: '“Forged by nature, guided by the Fang, blessed by the Horn.”', zh: '“Forged by nature, guided by the Fang, blessed by the Horn.”' } },
      { name: 'Soul Adherent', img: 'soul-1', cut: ['soul-1', 'soul-2', 'soul-3'], key: 'soul',
        note: { en: '“Binding the Unbound, Reclaiming the Lost.”', zh: '“Binding the Unbound, Reclaiming the Lost.”' } },
      { name: 'Shell Warrior', img: 'shell-3', cut: ['shell-1', 'shell-2', 'shell-3', 'shell-4'], key: 'shell',
        note: { en: 'Shelled but trapped.', zh: 'Shelled but trapped.' } }
    ],
    finals: [['fang-fin', 'The Song of Horn and Fang'], ['fang-fin-1', 'The Song of Horn and Fang'], ['fang-fin-2', 'The Song of Horn and Fang'], ['fang-fin-3', 'The Song of Horn and Fang'], ['fang-fin-4', 'The Song of Horn and Fang'], ['soul-fin', 'Soul Adherent'], ['shell-warrior-fin', 'Shell Warrior']],
    process: [],
    assets: {
      _series: { label: 'detailsFinal', fin: ['fang-fin', 'soul-fin', 'shell-warrior-fin'], det: [], pro: [] },
      fang: { label: 'detailsFinal', fin: ['fang-fin', 'fang-fin-1', 'fang-fin-2', 'fang-fin-3', 'fang-fin-4'], det: [['song-of-horn-and-fang', 'Lineup'],
        ['song-of-horn-and-fang-1', 'Character'], ['song-of-horn-and-fang-2', 'Character'], ['song-of-horn-and-fang-3', 'Character'], ['song-of-horn-and-fang-4', 'Character']], pro: [] },
      soul: { label: 'detailsFinal', fin: ['soul-fin'], det: [['soul-adherent', 'Lineup'], ['soul-adherent-1', 'Character'], ['soul-adherent-2', 'Character'], ['soul-adherent-3', 'Character']], pro: [] },
      shell: { label: 'detailsFinal', fin: ['shell-warrior-fin'], det: [['shell-warrior', 'Lineup'], ['shell-warrior-1', 'Variation 1'], ['shell-warrior-2', 'Variation 2'], ['shell-warrior-3', 'Variation 3'], ['shell-warrior-4', 'Variation 4']], pro: [] }
    }
  }
];

/* names for the single figures inside a group (Selected Characters), left to right */
window.FIG = {
  'fang-4': { en: 'Hjalmar · Archer', zh: 'Hjalmar · 弓手' }, 'fang-3': { en: 'Sigvald · Rune elder', zh: 'Sigvald · 符文長老' },
  'fang-2': { en: 'Astrid · Blade', zh: 'Astrid · 刃戰士' }, 'fang-1': { en: 'Kári · Raven scout', zh: 'Kári · 渡鴉斥候' },
  'soul-1': { en: 'Base form', zh: '一般狀態' }, 'soul-2': { en: 'Casting', zh: '施法狀態' }, 'soul-3': { en: 'Hooded', zh: '戴帽子狀態' },
  'shell-1': { en: 'Dragon', zh: '龍' }, 'shell-2': { en: 'Claw', zh: '鉤爪' }, 'shell-3': { en: 'Dagger', zh: '匕首' }, 'shell-4': { en: 'Sword', zh: '劍' }
};

/* cut-out size + eye position (fractions of the image) — used to frame every figure with the eyes above the upper third */
window.CUT = {"airi":[1127,1800,0.65,0.35],"columnus":[1332,1800,0.7,0.27],"emilia":[2489,1761,0.6,0.18],"izan":[726,1800,0.49,0.205],"jax":[1752,1537,0.61,0.47],"lazarus":[1471,1753,0.6,0.11],"leces":[1700,1800,0.43,0.145],"lys":[1280,1800,0.48,0.12],"stella":[2340,1800,0.435,0.23],"venatrix":[1929,1685,0.4,0.12],"zata":[2780,1782,0.605,0.08],"fang-1":[600,1205,0.56,0.2],"fang-2":[981,1334,0.469,0.08],"fang-3":[1109,1242,0.79,0.08],"fang-4":[1470,1419,0.606,0.08],"soul-1":[1037,1661,0.501,0.08],"soul-2":[1036,1704,0.493,0.08],"soul-3":[1036,1741,0.516,0.08],"shell-1":[1800,1563,0.399,0.08],"shell-2":[1222,1800,0.577,0.08],"shell-3":[1226,1800,0.49,0.08],"shell-4":[1244,1800,0.608,0.08]};

/* per-figure framing adjustments: z = zoom, ex = horizontal anchor (0 left … 1 right of the image), o = frame options */
window.FIT = {
  /* modes: solo = single-figure page, col = split column, ov = series overview column (starts from col), ghost = faint enlarged copy.
     dx / dy nudge the figure by a fraction of its box (right / down are positive). */
  columnus: { solo: { o: { x: .73 } } },
  lazarus: { solo: { z: 1.3 }, col: { z: 1.3 } },
  airi: { solo: { z: 1.3, dx: .03, dy: .035 }, col: { z: 1.3, ex: .57 } },
  izan: { col: { ex: .56 } },
  lys: { solo: { z: 1.12, dx: .03, dy: -.035 }, col: { ex: .56 } },
  zata: { solo: { z: 1.45, dy: -.04 }, ov: { z: 1.3, dy: -.06 } },
  stella: { solo: { z: 1.5 }, ov: { z: 1.3, dy: -.06 } },
  'soul-2': { ov: { dy: -.06 } },
  jax: { ov: { dy: .16 } },
  'fang-3': { col: { dx: .14 } },
  'fang-2': { col: { dx: .07 } },
  'shell-1': { col: { dx: -.24 } }
};

/* Design notes: hotspots on the single-character pages. x / y are fractions of the cut-out image (0 = left / top). */
window.NOTES = {
  venatrix: [
    { x: .40, y: .13, en: 'Red face paint — her hobby is high-fashion makeup and styling.', zh: '紅色面紋 —— 她的興趣是高級時裝妝容與造型。' },
    { x: .47, y: .40, en: 'Long white coat in the company’s blue and white.', zh: '白色長外套，配上能源公司的藍白配色。' } ],
  columnus: [
    { x: .34, y: .22, en: 'A heavy spiked stone pillar — the reason he is called “The Battering Ram”.', zh: '重型尖刺石柱 —— 「破城槌」這個稱號的由來。' },
    { x: .86, y: .30, en: 'His animal partner, a guinea pig, rides on his shoulder.', zh: '他的動物夥伴天竺鼠，就坐在肩上。' } ],
  lazarus: [
    { x: .60, y: .17, en: 'A high collar hides his face — calm and unreadable.', zh: '高領遮住表情 —— 冷靜、讓人看不透。' },
    { x: .76, y: .25, en: 'Layered shoulder plates borrowed from samurai armour; he admires bushido.', zh: '層疊的肩甲取自武士鎧甲，呼應他對武士道的嚮往。' } ],
  airi: [
    { x: .62, y: .10, en: 'Rocket-powered hammer.', zh: '火箭推進鎚。' },
    { x: .34, y: .43, en: 'Prosthetic right arm — lost in the war.', zh: '機械右臂 —— 在戰爭中失去的那隻手。' } ],
  izan: [
    { x: .50, y: .07, en: 'Rifle carried over the shoulder.', zh: '扛在肩上的步槍。' },
    { x: .32, y: .58, en: 'Prosthetic leg — lost when the war destroyed their home.', zh: '機械義肢 —— 家鄉被戰火摧毀時失去的腿。' } ],
  leces: [
    { x: .72, y: .43, en: 'Control gloves — she steers both cannons with her hands.', zh: '操控手套 —— 只靠雙手就能操控兩門能量砲。' },
    { x: .40, y: .62, en: 'Retractable energy cannon.', zh: '可伸縮的能量砲。' } ],
  lys: [
    { x: .16, y: .43, en: 'His energy liquid powers the bullets — and is toxic to anyone but felines.', zh: '他研發的能量液體能強化子彈，但只有貓科能承受它的毒性。' } ],
  zata: [
    { x: .30, y: .50, en: 'Iridescent crystal wings.', zh: '幻彩水晶羽翼。' },
    { x: .90, y: .45, en: 'A cat-like familiar that never leaves his side.', zh: '始終跟在身邊的貓型使魔。' } ],
  stella: [
    { x: .70, y: .16, en: 'The cello — instrument and weapon.', zh: '大提琴 —— 既是樂器也是武器。' },
    { x: .20, y: .50, en: 'Score sheets fold into wings.', zh: '樂譜化成羽翼。' } ],
  emilia: [
    { x: .86, y: .38, en: 'Travelling cooking kit.', zh: '隨身的料理工具箱。' } ]
};
/* representative figure for each series on the overview page */
window.OVERVIEW = { electricus: 'columnus', 'project-bone': 'airi', zata: 'zata', stella: 'stella', jax: 'jax', emilia: 'emilia', others: 'soul-2' };

/* 3D works: previews are pre-rendered turnaround views (img/3d/<id>-front|side|back.webp); the viewer loads the .glb on click */
const MODELS3D = [{ id: 'thin-body', title: 'Thin Body', glb: 'models/thin-body.glb' }];
