/*
  The desk: scatters the letters, opens/closes them, runs the music.
  Content comes from content/letters.js — nothing personal lives here.
*/
(function () {
  'use strict';

  const C = window.COLLECTION;
  const S = window.Sprites;
  const $ = s => document.querySelector(s);
  const motionOK = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE_OUT = 'cubic-bezier(.22,.8,.24,1)';
  const EASE_IN_OUT = 'cubic-bezier(.6,0,.3,1)';

  /* How each sheet lies on the desk (presentation only).
     rot: tilt · mx: mobile sideways drift (-1 left … 1 right) · mw: mobile width
     dx/dy: desktop nudge in px · s: desktop scale (first letter is the largest) */
  const SCATTER = [
    { rot: -2.2, mx: -0.2, mw: 1,    dx: 0,   dy: 6,   s: 1.08 },
    { rot: 3,    mx: 0.75, mw: 0.9,  dx: 6,   dy: 34,  s: 0.95 },
    { rot: -3.4, mx: -0.7, mw: 0.94, dx: -10, dy: -4,  s: 0.98 },
    { rot: 2.2,  mx: 0.55, mw: 0.9,  dx: 12,  dy: 26,  s: 0.94 },
    { rot: -1.6, mx: -0.6, mw: 0.93, dx: 14,  dy: -14, s: 0.97 },
    { rot: 3.6,  mx: 0.65, mw: 0.9,  dx: -6,  dy: 14,  s: 0.99 },
    { rot: -2.8, mx: -0.45, mw: 0.94, dx: 10, dy: -22, s: 0.93 },
    { rot: 1.6,  mx: 0.3,  mw: 0.92, dx: -12, dy: 8,   s: 0.98 },
  ];
  const TINTS = ['#f8f0e2', '#f6eee4', '#f4ece0', '#f7efe6', '#f2eee1', '#f8efe7', '#f5eddf', '#f7f0e4'];
  // a small detail that makes each sheet its own
  const DETAILS = ['first', 'fold', 'notes', 'ring', 'tape', 'sage', 'breath', 'seal'];
  // big things that stay put on the desk (placed with CSS)
  const DESK_DECOR = ['book', 'typewriter', 'lamp', 'bouquet', 'breath', 'carnation'];

  /* Loose things you can move: drag them anywhere, or tap to slide aside.
     at: which letter they lie on · fx/fy: centre, as a fraction of that
     sheet (0–1 is on the paper, beyond that is beside it) · r: tilt */
  const PROPS = [
    { s: 'petal',     at: 0, fx: 0.34, fy: 0.14, r: 28 },
    { s: 'petal',     at: 0, fx: 0.6,  fy: 0.22, r: -40 },
    { s: 'petalw',    at: 0, fx: 0.16, fy: 0.27, r: 70 },
    { s: 'cup',       at: 1, fx: 0.5,  fy: 0.21, r: 0, steam: true },
    { s: 'cassette',  at: 2, fx: 0.46, fy: 0.17, r: -7 },
    { s: 'pen',       at: 2, fx: 0.8,  fy: 0.8,  r: 0 },
    { s: 'glasses',   at: 3, fx: 0.47, fy: 0.16, r: 5 },
    { s: 'clip',      at: 3, fx: -0.03, fy: 0.6, r: -14 },
    { s: 'carnation', at: 4, fx: 0.5,  fy: 0.19, r: -76 },
    { s: 'pencil',    at: 5, fx: 0.44, fy: 0.15, r: 4 },
    { s: 'tape',      at: 5, fx: 0.86, fy: 0.36, r: 0 },
    { s: 'inkwell',   at: 6, fx: 0.55, fy: 0.17, r: 0 },
    { s: 'petalw',    at: 6, fx: 0.2,  fy: 0.31, r: -20 },
    { s: 'stamp',     at: 7, fx: 0.5,  fy: 0.17, r: 0 },
    { s: 'postage',   at: 7, fx: 0.16, fy: 0.33, r: -9 },
    // loose bits around the letters
    { s: 'postage2',  at: 1, fx: 1.04, fy: 0.76, r: 8 },
    { s: 'leafy',     at: 2, fx: -0.07, fy: 0.42, r: 30 },
    { s: 'petal',     at: 4, fx: 1.05, fy: 0.6,  r: -15 },
    { s: 'leafy',     at: 6, fx: 1.04, fy: 0.82, r: -50 },
    { s: 'petal',     at: 7, fx: -0.05, fy: 0.9, r: 60 },
    { s: 'petalw',    at: 3, fx: 1.06, fy: 0.3,  r: 15 },
    { s: 'leafy',     at: 7, fx: 1.16, fy: 0.3,  r: 20 },
    { s: 'clip',      at: 7, fx: 1.12, fy: 0.72, r: 24 },
  ];

  const letters = C.letters || [];
  const byId = Object.fromEntries(letters.map(l => [l.id, l]));

  /* ── text helpers ──────────────────────────────────────────── */
  const clean = t => (t || '').replace(/\r/g, '').split('\n').map(l => l.trim()).join('\n').trim();
  const paragraphs = t => clean(t).split(/\n{2,}/).filter(Boolean);
  const lines = t => clean(t).split('\n').map(l => l.trim()).filter(Boolean);
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // faint "handwriting" lines on each sheet (decorative)
  function scribble(seed) {
    let s = seed * 9301 + 49297;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    let d = '';
    for (let i = 0; i < 9; i++) {
      const y = 7 + i * 10;
      let x = 4 + (i === 0 ? 14 : 0) + rnd() * 4;
      const end = i === 8 ? 30 + rnd() * 30 : 74 + rnd() * 22;
      d += `M${x.toFixed(1)} ${y}`;
      while (x < end) {
        const step = 2.2 + rnd() * 3.2;
        d += ` q${(step / 2).toFixed(1)} ${(-1.8 - rnd() * 1.6).toFixed(1)} ${step.toFixed(1)} 0`;
        x += step;
        if (rnd() < 0.12) { x += 3 + rnd() * 2; d += ` m${(3 + rnd() * 2).toFixed(1)} 0`; }
      }
    }
    return `<svg viewBox="0 0 100 92" preserveAspectRatio="none"><path d="${d}"/></svg>`;
  }

  /* ── the desk ──────────────────────────────────────────────── */
  function buildDesk() {
    $('#site-title').textContent = C.title || '';
    document.title = C.title || document.title;

    const desk = $('#desk');
    desk.style.setProperty('--wood', `url(${S.woodUrl()})`);
    desk.style.setProperty('--light', `url(${S.lightUrl()})`);

    const decor = $('#desk-decor');
    DESK_DECOR.forEach(name => {
      const wrap = el('span', `dd dd-${name}`);
      wrap.append(S.img(name));
      decor.append(wrap);
    });

    const list = $('#letters');
    letters.forEach((L, i) => {
      const j = i % SCATTER.length, sc = SCATTER[j];
      const slot = el('li', 'slot' + (i === 0 ? ' slot--first' : ''));
      slot.dataset.id = L.id;
      slot.style.cssText =
        `--rot:${sc.rot}deg;--mx:${sc.mx};--mw:${sc.mw};--dx:${sc.dx}px;--dy:${sc.dy}px;--s:${sc.s};--tint:${TINTS[j]};--i:${i}`;

      const a = el('a', `sheet sheet--${DETAILS[j]}`);
      a.href = '#/' + encodeURIComponent(L.id);
      a.dataset.id = L.id;
      a.append(el('span', 'sheet__title', L.title));
      const scrib = el('span', 'sheet__lines');
      scrib.setAttribute('aria-hidden', 'true');
      scrib.innerHTML = scribble(i + 1);
      a.append(scrib);
      addSheetDetail(a, DETAILS[j]);
      slot.append(a);

      if (i === 0) {
        const note = el('span', 'start-here');
        note.setAttribute('aria-hidden', 'true');
        note.innerHTML = '<span>start here</span><svg viewBox="0 0 40 34"><path d="M4 4c10 2 20 8 24 22m-7-5 7 6 4-9"/></svg>';
        slot.append(note);
        a.setAttribute('aria-label', `${L.title} (start here)`);
      }
      list.append(slot);
    });
  }

  function addSheetDetail(sheet, kind) {
    const add = (name, cls) => sheet.append(S.img(name, 'sheet__px ' + cls));
    if (kind === 'first') { add('pressed', 'sheet__pressed'); add('seal', 'sheet__seal'); }
    if (kind === 'notes') add('notes', 'sheet__notes');
    if (kind === 'ring') add('ring', 'sheet__ring');
    if (kind === 'sage') add('sage', 'sheet__sage');
    if (kind === 'breath') add('breath', 'sheet__breath');
    if (kind === 'seal') add('seal', 'sheet__seal sheet__seal--small');
    if (kind === 'tape') sheet.append(el('span', 'sheet__tape'));
  }

  /* ── loose things on the desk: drag, or tap to slide aside ── */
  const propItems = [];
  let zTop = 1, allSheets = [];

  const PHOTO_FRAMES = ['#9fb6c4', '#c9a27a', '#d99aa3', '#9cb88f', '#b9a3c4'];

  function buildProps() {
    const layer = $('#props');
    const sheets = allSheets = [...document.querySelectorAll('.sheet')];
    PROPS.forEach((p, i) => {
      const sheet = sheets[p.at];
      if (!sheet) return;
      const prop = el('span', 'prop');
      const bodyEl = el('span', 'prop__body');
      bodyEl.append(S.img(p.s));
      if (p.steam) bodyEl.append(el('span', 'steam'), el('span', 'steam steam--2'));
      prop.append(bodyEl);
      prop.style.setProperty('--r', p.r + 'deg');
      prop.style.setProperty('--i', i);
      if (p.at === 0) prop.classList.add('prop--hint');
      layer.append(prop);
      const item = { prop, bodyEl, p, sheet, x: 0, y: 0, aside: false };
      propItems.push(item);
      makeMovable(item);
    });
    buildPile(layer);
    placeProps();
    new ResizeObserver(placeProps).observe($('#desk'));
  }

  /* ── your photos, as little stamp prints scattered on the letters ── */
  function buildPile(layer) {
    const list = (C.photos || [])
      .map(ph => (typeof ph === 'string' ? { file: ph } : ph))
      .filter(ph => ph && (ph.file || ph.src));
    if (!list.length) return;
    $('#desk').classList.add('has-photos');
    let s = 11;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    list.forEach((ph, i) => {
      const file = ph.src || ph.file;
      const src = file.includes('/') ? file : 'assets/photos/' + file;
      const prop = el('span', 'prop prop--photo');
      const bodyEl = el('span', 'prop__body');
      const frame = el('span', 'photo');
      const inner = el('span', 'photo__inner');
      inner.style.borderColor = PHOTO_FRAMES[i % PHOTO_FRAMES.length];
      frame.append(inner);
      bodyEl.append(frame);
      prop.append(bodyEl);
      prop.style.setProperty('--r', Math.round(rnd() * 26 - 13) + 'deg');
      prop.style.setProperty('--i', PROPS.length + i);
      layer.append(prop);
      // each photo leans on the lower corner of a letter, taking turns
      // left / right so they spread over the whole desk
      const n = allSheets.length;
      const right = (i + Math.floor(i / n)) % 2 === 1;
      const item = {
        prop, bodyEl, photo: true, x: 0, y: 0, src, caption: ph.caption || '',
        sheet: allSheets[i % n],
        p: { fx: right ? 0.86 + rnd() * 0.16 : -0.02 + rnd() * 0.16, fy: 0.7 + rnd() * 0.28 },
        // on phones the letters overlap, so stay clear of the next one's title
        fyNarrow: 0.36 + rnd() * 0.26,
      };
      propItems.push(item);
      makeMovable(item, () => openViewer(item));

      const img = new Image();
      img.onload = () => {
        if ((ph.pixelate ?? C.pixelatePhotos) === false) { img.className = 'photo__img'; inner.append(img); return; }
        // shrink to a few dozen pixels so it matches the pixel-art desk
        const W = 40, H = 50, cv = document.createElement('canvas');
        cv.width = W; cv.height = H; cv.className = 'photo__img photo__img--px';
        const k = Math.max(W / img.naturalWidth, H / img.naturalHeight);
        const sw = W / k, sh = H / k;
        const ctx = cv.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, W, H);
        inner.append(cv);
      };
      img.onerror = () => {
        console.warn('Photo not found:', src);
        prop.remove();
        propItems.splice(propItems.indexOf(item), 1);
      };
      img.src = src;
    });
  }

  const viewer = $('#viewer'), viewerImg = $('#viewer-img'), viewerCap = $('#viewer-cap');
  function openViewer(item) {
    viewerImg.src = item.src;
    viewerImg.alt = item.caption || 'Photo';
    viewerCap.textContent = item.caption;
    viewerCap.hidden = !item.caption;
    viewer.hidden = false;
    viewerArmed = false; // the tap that opened it must not also close it
    $('#desk').inert = true;
    $('#viewer-close').focus({ preventScroll: true });
    if (motionOK()) {
      $('#viewer-fig').animate(
        [{ opacity: 0, transform: `scale(.55) rotate(${getComputedStyle(item.prop).getPropertyValue('--r')})` }, { opacity: 1, transform: 'none' }],
        { duration: 420, easing: EASE_OUT });
      viewer.animate([{ backgroundColor: 'rgba(58,40,42,0)' }, { backgroundColor: 'rgba(58,40,42,.62)' }], { duration: 300 });
    }
  }
  function closeViewer() {
    if (viewer.hidden) return;
    const done = () => { viewer.hidden = true; $('#desk').inert = false; viewerImg.removeAttribute('src'); };
    if (!motionOK()) return done();
    const a = viewer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
    after(a, () => { done(); a.cancel(); });
  }
  let viewerArmed = false;
  viewer.addEventListener('pointerdown', () => { viewerArmed = true; });
  viewer.addEventListener('click', e => {
    if (viewerArmed || e.target.closest('#viewer-close')) closeViewer();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeViewer(); });

  // where a point on a sheet ends up on the desk, including the sheet's tilt
  function sheetGeom(sheet) {
    const desk = $('#desk');
    let x = 0, y = 0, n = sheet;
    while (n && n !== desk) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    const cs = getComputedStyle(sheet.parentElement);
    const [tx = 0, ty = 0] = (cs.translate === 'none' ? '' : cs.translate).split(' ').map(parseFloat);
    return {
      cx: x + sheet.offsetWidth / 2 + (tx || 0),
      cy: y + sheet.offsetHeight / 2 + (ty || 0),
      w: sheet.offsetWidth, h: sheet.offsetHeight,
      s: parseFloat(cs.scale) || 1,
      a: ((parseFloat(cs.rotate) || 0) * Math.PI) / 180,
    };
  }

  function placeProps() {
    const W = $('#desk').clientWidth;
    const narrow = !matchMedia('(min-width: 1024px)').matches;
    propItems.forEach(item => {
      const { sheet } = item;
      let p = item.p;
      if (item.photo && narrow) p = { ...p, fy: item.fyNarrow };
      if (!sheet) return;
      const g = sheetGeom(sheet);
      const ox = (p.fx - 0.5) * g.w * g.s, oy = (p.fy - 0.5) * g.h * g.s;
      let cx = g.cx + ox * Math.cos(g.a) - oy * Math.sin(g.a) + (item.jx || 0);
      const cy = g.cy + ox * Math.sin(g.a) + oy * Math.cos(g.a) + (item.jy || 0);
      cx = Math.max(14, Math.min(W - 14, cx));
      item.prop.style.left = cx + 'px';
      item.prop.style.top = cy + 'px';
      item.g = g;
    });
  }

  function moveTo(item, x, y, slide) {
    item.x = x; item.y = y;
    item.prop.classList.toggle('is-sliding', !!slide);
    item.prop.style.setProperty('--x', x + 'px');
    item.prop.style.setProperty('--y', y + 'px');
  }

  function nudge(item) {
    const { p, g } = item;
    const onPaper = p.fx >= 0 && p.fx <= 1;
    const dir = p.fx < 0.45 ? -1 : 1;
    item.aside = !(item.x || item.y);
    if (item.aside) {
      const dx = onPaper ? dir * g.w * 0.3 : dir * 34, dy = onPaper ? g.h * 0.42 : 22;
      item.prop.style.setProperty('--r2', dir * 14 + 'deg');
      moveTo(item, dx, dy, true);
    } else {
      item.prop.style.setProperty('--r2', '0deg');
      moveTo(item, 0, 0, true);
    }
  }

  function makeMovable(item, onTap = nudge) {
    const { prop, bodyEl } = item;
    let id = null, sx = 0, sy = 0, ox = 0, oy = 0, dragging = false;
    bodyEl.addEventListener('pointerdown', e => {
      if (e.button > 0) return;
      id = e.pointerId;
      try { bodyEl.setPointerCapture(id); } catch (_) { /* not critical */ }
      sx = e.clientX; sy = e.clientY; ox = item.x; oy = item.y;
      dragging = false;
      prop.style.zIndex = ++zTop;
      prop.classList.add('is-held');
      prop.classList.remove('prop--hint');
      e.preventDefault();
    });
    bodyEl.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!dragging && Math.hypot(dx, dy) < 6) return;
      dragging = true;
      moveTo(item, ox + dx, oy + dy, false);
    });
    const end = e => {
      if (e.pointerId !== id) return;
      id = null;
      prop.classList.remove('is-held');
      if (!dragging && e.type === 'pointerup') onTap(item);
    };
    bodyEl.addEventListener('pointerup', end);
    bodyEl.addEventListener('pointercancel', end);
  }

  /* ── sunlight: dust in the air, a petal on the breeze ──────── */
  function buildMotes() {
    if (!motionOK()) return;
    const box = $('#motes');
    let s = 7;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 22; i++) {
      const m = el('span', 'mote');
      const size = 2 + Math.floor(rnd() * 3);
      m.style.cssText =
        `left:${(30 + rnd() * 70).toFixed(1)}%;top:${(rnd() * 90).toFixed(1)}%;width:${size}px;height:${size}px;` +
        `--dx:${(rnd() * 60 - 20).toFixed(0)}px;--dy:${(-30 - rnd() * 70).toFixed(0)}px;` +
        `animation-duration:${(9 + rnd() * 12).toFixed(1)}s;animation-delay:${(-rnd() * 20).toFixed(1)}s`;
      box.append(m);
    }
    ['petal', 'petalw'].forEach((name, i) => {
      const f = el('span', 'drift drift--' + (i + 1));
      f.append(S.img(name));
      box.append(f);
    });
  }

  /* ── the opened letter ─────────────────────────────────────── */
  const reader = $('#reader'), paper = $('#paper'), scroller = $('#reader-scroll');
  const backdrop = $('#reader-backdrop'), body = $('#paper-body'), nav = $('#paper-nav');
  const desk = $('#desk');
  let openId = null, liftedSheet = null, running = [];
  let gen = 0, openedAt = 0; // gen: bumps on every open/swap/close so late callbacks from an older one do nothing
  const songButtons = new Map();
  let player = null; // the music player card, while the songs letter is open

  const ICONS = {
    play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>',
    pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"/></svg>',
    prev: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 2.5h2v11h-2zM13.5 2.5v11L5 8z"/></svg>',
    next: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11.5 2.5h2v11h-2zM2.5 2.5v11L11 8z"/></svg>',
  };
  function eqBars() {
    const s = el('span', 'eq');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<i></i><i></i><i></i>';
    return s;
  }
  function iconButton(cls, icon, label, onClick) {
    const b = el('button', cls);
    b.type = 'button';
    b.innerHTML = ICONS[icon];
    b.setAttribute('aria-label', label);
    b.addEventListener('click', onClick);
    return b;
  }
  function buildPlayer() {
    const root = el('div', 'player');
    const info = el('div', 'player__info');
    const label = el('p', 'player__label', 'now playing');
    const title = el('p', 'player__title');
    const artist = el('p', 'player__artist');
    info.append(label, title, artist);

    const seek = el('input', 'player__seek');
    seek.type = 'range'; seek.min = 0; seek.max = 1000; seek.value = 0;
    seek.setAttribute('aria-label', 'Song position');
    seek.addEventListener('input', () => {
      if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration;
    });
    const times = el('div', 'player__times');
    const cur = el('span', null, '0:00'), dur = el('span', null, '0:00');
    times.append(cur, dur);

    const controls = el('div', 'player__controls');
    const toggle = iconButton('player__btn player__btn--main', 'play', 'Play', () => (audio.paused ? play() : audio.pause()));
    controls.append(
      iconButton('player__btn', 'prev', 'Previous song', () => step(-1)),
      toggle,
      iconButton('player__btn', 'next', 'Next song', () => step(1)),
    );
    root.append(info, seek, times, controls);
    player = { root, label, title, artist, seek, cur, dur, toggle };
    return root;
  }

  function render(L) {
    $('#paper-title').textContent = L.title;
    document.title = `${L.title} · ${C.title || ''}`;
    body.replaceChildren();
    songButtons.clear();
    player = null;
    const idx = letters.indexOf(L);
    $('#paper-ornament').className = `paper__ornament paper__ornament--${DETAILS[idx % DETAILS.length]}`;

    let wrote = false;
    // *word* in a paragraph becomes italics
    const para = (cls, p) => {
      const n = el('p', cls);
      p.split(/\*([^*\n]+)\*/).forEach((part, k) => n.append(k % 2 ? el('em', null, part) : part));
      return n;
    };
    const addParas = (text, cls) => paragraphs(text).forEach(p => { body.append(para(cls, p)); wrote = true; });

    addParas(L.body);

    if (L.type === 'list') {
      const items = lines(L.items);
      if (items.length) {
        const ol = el('ol', 'things');
        items.forEach(t => ol.append(el('li', null, t)));
        body.append(ol);
        wrote = true;
      }
    }

    const songs = L.type === 'songs' ? (L.songs || []).filter(s => s && s.title) : [];
    if (songs.length) {
      if (songs.some(s => s.src)) body.append(buildPlayer());
      const ol = el('ol', 'songs');
      songs.forEach((song, i) => {
        const li = el('li', 'song');
        const row = el(song.src ? 'button' : 'div', 'song__row');
        row.append(el('span', 'song__num', String(i + 1)));
        const text = el('span', 'song__text');
        text.append(el('span', 'song__title', song.title));
        if (song.artist) text.append(el('span', 'song__artist', song.artist));
        row.append(text);
        if (song.src) {
          row.type = 'button';
          row.append(eqBars());
          row.addEventListener('click', () => toggleSong(song));
          songButtons.set(row, song);
        }
        li.append(row);
        if (clean(song.note)) li.append(el('p', 'song__note', clean(song.note)));
        if (song.link) {
          const a = el('a', 'song__link', 'listen ↗');
          a.href = song.link; a.target = '_blank'; a.rel = 'noopener';
          a.setAttribute('aria-label', `Listen to ${song.title} (opens in a new tab)`);
          li.append(a);
        }
        ol.append(li);
      });
      body.append(ol);
      wrote = true;
      updateMusicUI();
    }

    addParas(L.closing);
    if (clean(L.signoff)) { body.append(el('p', 'signoff', clean(L.signoff))); wrote = true; }
    if (!wrote) body.append(el('p', 'paper__empty', 'This page is still waiting for its words.'));

    // previous / next
    nav.replaceChildren();
    const prev = letters[idx - 1], next = letters[idx + 1];
    const link = (L2, label, cls) => {
      const a = el('a', cls);
      a.href = '#/' + encodeURIComponent(L2.id);
      a.dataset.go = L2.id;
      a.innerHTML = label;
      a.querySelector('.t').textContent = L2.title;
      return a;
    };
    nav.append(prev ? link(prev, '<span aria-hidden="true">←</span> <span class="t"></span>', 'nav-prev') : el('span'));
    if (next) nav.append(link(next, '<span class="nav-label">next letter</span><span class="t"></span> <span aria-hidden="true">→</span>', 'nav-next'));
    else {
      const back = el('a', 'nav-next nav-desk', 'back to the desk');
      back.href = '#';
      back.dataset.close = '';
      nav.append(back);
    }
  }

  function sheetFor(id) { return document.querySelector(`.sheet[data-id="${CSS.escape(id)}"]`); }
  function inView(n) {
    const r = n.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight;
  }
  // jump any animation still playing to its end. Skips ones already cancelled:
  // finish() on a cancelled animation brings it back, and a revived closing
  // animation (fill: forwards) would pin the next letter back onto the desk
  function settle() { running.forEach(a => { if (a.playState !== 'idle') a.finish(); }); running = []; }
  // run fn when an animation ends, with a timer as a safety net
  function after(anim, fn) {
    let done = false;
    const once = () => { if (!done) { done = true; fn(); } };
    anim.onfinish = once;
    setTimeout(once, (anim.effect.getTiming().duration || 0) + 120);
  }

  // transform that puts the (untransformed) paper exactly over a desk sheet
  function flipFrom(sheet) {
    const slot = sheet.parentElement, cs = getComputedStyle(slot);
    const rot = parseFloat(cs.rotate) || 0;
    const sc = parseFloat(cs.scale) || 1;
    const r = sheet.getBoundingClientRect();
    const pr = paper.getBoundingClientRect();
    const w = sheet.offsetWidth * sc, h = sheet.offsetHeight * sc;
    const k = w / pr.width, a = (rot * Math.PI) / 180;
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const tx = cx + (Math.sin(a) * h) / 2, ty = cy - (Math.cos(a) * h) / 2;
    const clip = Math.max(0, pr.height - h / k);
    return {
      transform: `translate(${tx - (pr.left + pr.width / 2)}px, ${ty - pr.top}px) rotate(${rot}deg) scale(${k})`,
      clipPath: `inset(0px 0px ${clip}px 0px)`,
    };
  }

  function openLetter(L, animate) {
    settle();
    ++gen;
    openId = L.id;
    openedAt = performance.now();
    document.querySelectorAll('.sheet.is-lifted').forEach(s => s.classList.remove('is-lifted'));
    render(L);
    reader.hidden = false;
    document.documentElement.classList.add('is-reading');
    desk.inert = true;
    scroller.scrollTop = 0;

    const sheet = sheetFor(L.id);
    liftedSheet = sheet;
    if (animate && motionOK() && sheet && inView(sheet)) {
      const from = flipFrom(sheet);
      sheet.classList.add('is-lifted');
      running.push(
        paper.animate([from, { transform: 'none', clipPath: 'inset(0px 0px 0px 0px)' }], { duration: 560, easing: EASE_OUT }),
        backdrop.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' }),
      );
    } else {
      if (sheet) sheet.classList.add('is-lifted');
      running.push(reader.animate([{ opacity: 0 }, { opacity: 1 }], { duration: motionOK() ? 260 : 120 }));
    }
    paper.focus({ preventScroll: true });
  }

  function swapLetter(L) {
    if (L.id === openId) return;
    settle();
    const my = ++gen;
    openId = L.id;
    if (liftedSheet) liftedSheet.classList.remove('is-lifted');
    liftedSheet = sheetFor(L.id);
    if (liftedSheet) liftedSheet.classList.add('is-lifted');
    const show = () => { render(L); scroller.scrollTop = 0; paper.focus({ preventScroll: true }); };
    if (!motionOK()) return show();
    const out = paper.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateX(-14px) rotate(-.6deg)' }], { duration: 160, easing: 'ease-in', fill: 'forwards' });
    running.push(out);
    after(out, () => {
      out.cancel();
      if (my !== gen) return; // something else happened meanwhile
      show();
      running.push(paper.animate([{ opacity: 0, transform: 'translateX(14px) rotate(.6deg)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: EASE_OUT }));
    });
  }

  function closeLetter(animate) {
    settle();
    const my = ++gen;
    openId = null;
    const sheet = liftedSheet;
    liftedSheet = null;
    document.title = C.title || document.title;
    const done = () => {
      if (my !== gen) return; // a letter was opened again before this finished
      reader.hidden = true;
      document.documentElement.classList.remove('is-reading');
      desk.inert = false;
      if (sheet) { sheet.classList.remove('is-lifted'); sheet.focus({ preventScroll: true }); }
    };
    if (animate && motionOK() && sheet && inView(sheet)) {
      scroller.scrollTop = 0;
      const to = flipFrom(sheet);
      const a = paper.animate([{ transform: 'none', clipPath: 'inset(0px 0px 0px 0px)' }, to], { duration: 440, easing: EASE_IN_OUT, fill: 'forwards' });
      const b = backdrop.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 440, fill: 'forwards' });
      after(a, () => { done(); a.cancel(); b.cancel(); });
      running.push(a, b);
    } else {
      const a = reader.animate([{ opacity: 1 }, { opacity: 0 }], { duration: motionOK() ? 200 : 100, fill: 'forwards' });
      after(a, () => { done(); a.cancel(); });
      running.push(a);
    }
  }

  /* ── routing: #/letter-id ──────────────────────────────────── */
  function currentId() {
    const m = location.hash.match(/^#\/(.+)$/);
    return m ? decodeURIComponent(m[1]) : null;
  }
  function sync(animate = true) {
    const L = byId[currentId()];
    if (L) openId ? swapLetter(L) : openLetter(L, animate);
    else if (openId) closeLetter(animate);
  }
  function requestClose() {
    if (!openId) return;
    if (history.state && history.state.fromDesk) history.back();
    else { history.replaceState(null, '', location.pathname + location.search); sync(); }
  }

  $('#letters').addEventListener('click', e => {
    const a = e.target.closest('.sheet');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    history.pushState({ fromDesk: true }, '', '#/' + encodeURIComponent(a.dataset.id));
    sync();
  });
  nav.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    if (a.hasAttribute('data-close')) return requestClose();
    history.replaceState(history.state, '', '#/' + encodeURIComponent(a.dataset.go));
    sync();
  });
  $('#paper-close').addEventListener('click', requestClose);
  // tapping the dim area around the letter closes it, but only when the tap
  // started there (not a text selection dragged off the page) and not while
  // the letter is still flying open (a quick second tap would land here)
  let downOnBackdrop = false;
  scroller.addEventListener('pointerdown', e => {
    downOnBackdrop = e.target === scroller && performance.now() - openedAt > 700;
  });
  scroller.addEventListener('click', e => {
    if (e.target === scroller && downOnBackdrop) requestClose();
    downOnBackdrop = false;
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && openId) requestClose(); });
  addEventListener('popstate', () => sync());
  addEventListener('hashchange', () => sync());

  /* ── music ─────────────────────────────────────────────────── */
  const audio = $('#bgm'), musicBtn = $('#music-btn'), musicBox = $('#music'), nowEl = $('#music-now');
  const defaultTrack = C.music && C.music.src
    ? { src: C.music.src, title: C.music.title || '', artist: C.music.artist || '' } : null;
  // every song (with a file) from the songs letter(s), in order: prev / next walk through these
  const playlist = letters.flatMap(l => (l.type === 'songs' ? l.songs || [] : []).filter(s => s && s.title && s.src));
  let track = defaultTrack || playlist[0] || null, loaded = null, missing = false;

  if (!track) musicBox.hidden = true;

  function play(t) {
    if (t) track = t;
    if (!track) return;
    if (loaded !== track) { audio.src = track.src; loaded = track; }
    audio.loop = track === defaultTrack; // the theme loops; songs move on to the next one
    missing = false;
    audio.play().catch(() => {});
    updateMusicUI();
  }
  function toggleSong(song) {
    if (track === song) audio.paused ? play() : audio.pause();
    else play(song);
  }
  function step(d) {
    if (!playlist.length) return;
    if (d < 0 && audio.currentTime > 3 && playlist.includes(track)) { audio.currentTime = 0; return; }
    const i = playlist.indexOf(track);
    const n = i < 0 ? (d > 0 ? 0 : playlist.length - 1) : (i + d + playlist.length) % playlist.length;
    play(playlist[n]);
  }
  const fmt = s => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');
  function updateTime() {
    if (!player) return;
    const d = audio.duration, t = audio.currentTime;
    if (loaded !== track) { player.seek.value = 0; player.cur.textContent = player.dur.textContent = '0:00'; return; }
    player.seek.value = d ? Math.round((t / d) * 1000) : 0;
    player.cur.textContent = fmt(t);
    player.dur.textContent = fmt(d);
  }
  function updateMusicUI() {
    const on = !audio.paused && !missing;
    musicBox.classList.toggle('is-on', on);
    musicBox.classList.toggle('is-missing', missing);
    musicBtn.setAttribute('aria-label', on ? 'Turn music off' : 'Turn music on');
    musicBtn.title = missing ? `Music file not found: ${track && track.src}` : '';
    nowEl.textContent = missing ? 'music file missing' : on && track && track.title ? '♪ ' + track.title : '';

    songButtons.forEach((song, b) => {
      const cur = track === song;
      b.classList.toggle('is-current', cur);
      b.classList.toggle('is-playing', cur && on);
      b.setAttribute('aria-pressed', cur && on);
      b.setAttribute('aria-label', `${cur && on ? 'Pause' : 'Play'} ${song.title}${song.artist ? ' by ' + song.artist : ''}`);
    });

    if (player) {
      player.root.classList.toggle('is-on', on);
      player.label.textContent = missing ? 'music file missing' : on ? 'now playing' : 'paused';
      player.title.textContent = track ? track.title : '';
      player.artist.textContent = track ? track.artist || '' : '';
      player.toggle.innerHTML = ICONS[on ? 'pause' : 'play'];
      player.toggle.setAttribute('aria-label', on ? 'Pause' : 'Play');
      updateTime();
    }
  }
  musicBtn.addEventListener('click', () => (audio.paused ? play() : audio.pause()));
  ['play', 'pause', 'playing'].forEach(ev => audio.addEventListener(ev, updateMusicUI));
  ['timeupdate', 'loadedmetadata', 'durationchange'].forEach(ev => audio.addEventListener(ev, updateTime));
  audio.addEventListener('ended', () => step(1));
  audio.addEventListener('error', () => { missing = true; updateMusicUI(); });

  /* ── go ────────────────────────────────────────────────────── */
  buildDesk();
  buildProps();
  buildMotes();
  updateMusicUI();
  sync(false);
})();
