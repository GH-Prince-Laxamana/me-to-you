/*
  Pixel-art decorations, drawn in code (no image files needed).
  Each sprite is painted pixel by pixel on a tiny canvas and shown
  scaled up with `image-rendering: pixelated`.
  Light comes from the top-left; shadows fall to the bottom-right.
*/
(function () {
  'use strict';

  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + 0.5) / 16);
  const SHADOW = '#8a7590';

  function rgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function hash(x, y, s) {
    let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul((s | 0) + 1, 1442695041);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  }

  // Tileable value noise, 0..1
  function vnoise(x, y, cell, period, seed) {
    const gx = x / cell, gy = y / cell;
    const x0 = Math.floor(gx), y0 = Math.floor(gy);
    const fx = gx - x0, fy = gy - y0;
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const p = i => ((i % period) + period) % period;
    const a = hash(p(x0), p(y0), seed), b = hash(p(x0 + 1), p(y0), seed);
    const c = hash(p(x0), p(y0 + 1), seed), d = hash(p(x0 + 1), p(y0 + 1), seed);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  }

  function newCanvas(w, h) {
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    return cv;
  }

  /* ── tiny pixel painter ─────────────────────────────────────── */
  function paint(w, h, draw) {
    const cv = newCanvas(w, h);
    const ctx = cv.getContext('2d');
    const img = ctx.createImageData(w, h);
    const d = img.data;

    function set(x, y, col, a) {
      x = Math.floor(x); y = Math.floor(y);
      if (!col || x < 0 || y < 0 || x >= w || y >= h) return;
      const [r, g, b] = rgb(col);
      const i = (y * w + x) * 4;
      if (a === undefined || a >= 1) { d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255; return; }
      const da = d[i + 3] / 255, oa = a + da * (1 - a);
      d[i] = (r * a + d[i] * da * (1 - a)) / oa;
      d[i + 1] = (g * a + d[i + 1] * da * (1 - a)) / oa;
      d[i + 2] = (b * a + d[i + 2] * da * (1 - a)) / oa;
      d[i + 3] = oa * 255;
    }
    const dith = (x, y, t) => t > BAYER[((y & 3) << 2) | (x & 3)];
    const res = (col, ...args) => (typeof col === 'function' ? col(...args) : col);

    const P = {
      w, h, set, dith,
      // col(x, y, u, v, k): u,v in -1..1 (rotated), k = distance from centre 0..1
      ellipse(cx, cy, rx, ry, col, a, ang = 0) {
        const ca = Math.cos(ang), sa = Math.sin(ang), R = Math.max(rx, ry) + 1;
        for (let y = Math.floor(cy - R); y <= cy + R; y++)
          for (let x = Math.floor(cx - R); x <= cx + R; x++) {
            const px = x + 0.5 - cx, py = y + 0.5 - cy;
            const u = (px * ca + py * sa) / rx, v = (-px * sa + py * ca) / ry;
            const k = Math.hypot(u, v);
            if (k <= 1) set(x, y, res(col, x, y, u, v, k), a);
          }
      },
      // radius as a function of angle; col(x, y, k, angle, u, v)
      polar(cx, cy, R, rf, col, a) {
        for (let y = Math.floor(cy - R - 1); y <= cy + R + 1; y++)
          for (let x = Math.floor(cx - R - 1); x <= cx + R + 1; x++) {
            const dx = x + 0.5 - cx, dy = y + 0.5 - cy;
            const dist = Math.hypot(dx, dy), th = Math.atan2(dy, dx), r = rf(th);
            if (dist <= r) set(x, y, res(col, x, y, dist / r, th, dx / R, dy / R), a);
          }
      },
      // col(x, y, u, v) with u,v in 0..1
      rect(x0, y0, rw, rh, col, a) {
        for (let y = y0; y < y0 + rh; y++)
          for (let x = x0; x < x0 + rw; x++) set(x, y, res(col, x, y, (x - x0) / rw, (y - y0) / rh), a);
      },
      // thick line; rf(t) = radius along it; col(x, y, t, s) with s = side -1..1
      seg(x0, y0, x1, y1, rf, col, a) {
        const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
        let R = 0;
        for (let t = 0; t <= 1.001; t += 0.05) R = Math.max(R, rf(t));
        R += 1;
        for (let y = Math.floor(Math.min(y0, y1) - R); y <= Math.max(y0, y1) + R; y++)
          for (let x = Math.floor(Math.min(x0, x1) - R); x <= Math.max(x0, x1) + R; x++) {
            const px = x + 0.5 - x0, py = y + 0.5 - y0;
            const t = (px * dx + py * dy) / (L * L);
            if (t < 0 || t > 1) continue;
            const s = (px * dy - py * dx) / L, r = rf(t);
            if (Math.abs(s) <= r) set(x, y, res(col, x, y, t, s / r), a);
          }
      },
    };
    draw(P);
    ctx.putImageData(img, 0, 0);
    return cv;
  }

  // hard pixel drop-shadow, offset down-right
  function withShadow(cv, dx = 2, dy = 3, alpha = 0.28) {
    const out = newCanvas(cv.width + dx, cv.height + dy);
    const sil = newCanvas(cv.width, cv.height);
    const s = sil.getContext('2d');
    s.drawImage(cv, 0, 0);
    s.globalCompositeOperation = 'source-in';
    s.fillStyle = SHADOW;
    s.fillRect(0, 0, cv.width, cv.height);
    const o = out.getContext('2d');
    o.imageSmoothingEnabled = false;
    o.globalAlpha = alpha;
    o.drawImage(sil, dx, dy);
    o.globalAlpha = 1;
    o.drawImage(cv, 0, 0);
    return out;
  }

  /* ── reusable pieces ───────────────────────────────────────── */
  function carnation(P, cx, cy, R, seed) {
    P.polar(cx, cy, R + 2,
      th => R * (0.86 + 0.1 * Math.sin(th * 9 + seed)) + hash(Math.round((th + 4) * 6), seed, 3) * 1.4,
      (x, y, k, th) => {
        const band = (Math.sin(th * 13 + k * 10 + seed) + 1) / 2;
        const t = k * 0.55 + band * 0.35 + ((x - cx) + (y - cy)) / (R * 7);
        if (k > 0.9) return '#d68b96';
        if (t > 0.72) return '#e39ba5';
        if (t > 0.55) return P.dith(x, y, (t - 0.55) / 0.17) ? '#e9a9b1' : '#f2c0c3';
        if (t > 0.35) return '#f6cfcf';
        return '#fbe3df';
      });
  }

  function stem(P, x0, y0, x1, y1, r = 1) {
    P.seg(x0, y0, x1, y1, () => r, (x, y, t, s) => (s < 0 ? '#88a67a' : '#617f58'));
  }

  function leaf(P, cx, cy, len, wid, ang) {
    P.ellipse(cx, cy, len, wid, (x, y, u, v, k) =>
      k > 0.8 ? '#5b7a55' : Math.abs(v) < 0.2 ? '#6f8f66' : v < 0 ? '#9cb88f' : '#82a275', undefined, ang);
  }

  function lily(P, cx, cy, R, rot) {
    P.polar(cx, cy, R + 1,
      th => R * (0.3 + 0.7 * Math.pow(Math.abs(Math.cos(3 * (th - rot))), 0.6)),
      (x, y, k, th) => {
        const lobe = Math.abs(Math.sin(3 * (th - rot)));
        if (k > 0.9) return '#ddcdd6';
        if (k < 0.62 && lobe < 0.3) return hash(x, y, 9) > 0.8 ? '#c86f80' : '#f1bcc6';
        const t = k * 0.35 + lobe * 0.45 + ((x - cx) + (y - cy)) / (R * 5);
        return P.dith(x, y, t - 0.2) ? '#efe6ec' : '#fffbf7';
      });
    P.ellipse(cx, cy, R * 0.2, R * 0.2, '#d3dfac');
    for (let i = 0; i < 6; i++) {
      const a = rot + Math.PI / 6 + (i * Math.PI) / 3, L = R * 0.62;
      const ex = cx + Math.cos(a) * L, ey = cy + Math.sin(a) * L;
      P.seg(cx, cy, ex, ey, () => 0.7, '#c6d29a');
      P.set(ex, ey, '#b8652f');
      P.set(ex + 1, ey, '#cf8045');
    }
  }

  function floret(P, x, y) {
    P.ellipse(x, y, 1.6, 1.6, (px, py, u, v, k) => (k > 0.75 ? '#e2d6dc' : '#fffdf8'));
  }

  function inRoundRect(x, y, x0, y0, w, h, r) {
    if (x < x0 || y < y0 || x >= x0 + w || y >= y0 + h) return false;
    const cx = Math.min(Math.max(x + 0.5, x0 + r), x0 + w - r);
    const cy = Math.min(Math.max(y + 0.5, y0 + r), y0 + h - r);
    return Math.hypot(x + 0.5 - cx, y + 0.5 - cy) <= r;
  }

  /* ── sprite definitions ────────────────────────────────────── */
  const DEFS = {
    cup: () => withShadow(paint(48, 40, P => {
      P.ellipse(23, 23, 22, 15.5, (x, y, u, v, k) => {
        if (k > 0.92) return '#c3c6d4';
        if (k > 0.56 && k < 0.63) return '#e3e5ee';
        return P.dith(x, y, (u + v) * 0.3 + 0.45) ? '#eceef5' : '#fffdfb';
      });
      P.ellipse(25.5, 22.5, 12.5, 10, '#d7d9e5');
      P.ellipse(37, 20, 5, 4.4, (x, y, u, v, k) => (k > 0.45 ? (k > 0.8 ? '#bfc2d1' : '#f6f6fa') : null));
      P.ellipse(23, 20, 12.5, 10, (x, y, u, v, k) =>
        k > 0.86 ? '#bdc0cf' : P.dith(x, y, (u + v) * 0.35 + 0.4) ? '#ecedf4' : '#fffdfb');
      P.ellipse(23, 20, 10, 7.8, (x, y, u, v, k) => {
        if (k > 0.86) return '#6b4532';
        if (Math.hypot(u + 0.35, v + 0.45) < 0.25) return '#87593f';
        return P.dith(x, y, (u + v) * 0.3 + 0.45) ? '#2e1b12' : '#3d2519';
      });
    }), 3, 4),

    bouquet: () => withShadow(paint(112, 100, P => {
      stem(P, 30, 66, 46, 30); stem(P, 28, 64, 34, 18); stem(P, 32, 68, 62, 46);
      stem(P, 33, 70, 80, 58); stem(P, 34, 72, 96, 76); stem(P, 27, 66, 14, 34);
      stem(P, 30, 66, 54, 20, 0.8);
      leaf(P, 44, 56, 10, 3, -0.5); leaf(P, 62, 62, 11, 3, -0.2); leaf(P, 38, 42, 9, 2.6, -1.1);
      leaf(P, 18, 50, 9, 2.6, -2.0); leaf(P, 80, 70, 10, 2.8, 0.15);
      [[56, 30], [62, 26], [52, 36], [70, 40], [66, 34], [12, 26], [8, 32], [18, 22]].forEach(([x, y], i) => {
        stem(P, i < 5 ? 46 : 16, i < 5 ? 42 : 36, x, y, 0.6);
        floret(P, x, y);
      });
      P.ellipse(24, 82, 21, 19, (x, y, u, v, k) =>
        k > 0.9 ? '#9fb6c4' : Math.hypot(u + 0.45, v + 0.3) < 0.22 ? '#f4f9fb'
          : P.dith(x, y, (u + v) * 0.35 + 0.5) ? '#b7ccd8' : '#d0e0e9');
      P.ellipse(24, 66, 13, 5, (x, y, u, v, k) => (k > 0.75 ? '#9fb6c4' : '#e6eff3'));
      P.ellipse(55, 18, 7, 2.8, (x, y, u, v, k) => (k > 0.8 ? '#cfd8b8' : v < 0 ? '#fbf8f2' : '#ede8dc'), undefined, -0.8);
      lily(P, 36, 22, 15, 0.25);
      lily(P, 15, 40, 11, 0.7);
      carnation(P, 60, 48, 9.5, 1);
      carnation(P, 79, 58, 8.5, 2.3);
      carnation(P, 96, 76, 8.5, 4.1);
    }), 3, 4),

    carnation: () => withShadow(paint(34, 72, P => {
      stem(P, 10, 70, 17, 22);
      leaf(P, 9, 52, 9, 2.2, -1.25);
      leaf(P, 19, 40, 8, 2, -2.1);
      P.ellipse(17, 23, 4, 3, '#7f9e70');
      carnation(P, 17, 14, 11, 0.6);
    }), 2, 3),

    pen: () => withShadow(paint(72, 44, P => {
      P.seg(4, 40, 68, 4, t => (t < 0.11 ? 0.5 + (t / 0.11) * 1.9 : t < 0.32 ? 2.4 : t < 0.36 ? 2.9 : t < 0.95 ? 2.8 : 2.3),
        (x, y, t, s) => {
          if (t < 0.11) return t < 0.08 && Math.abs(s) < 0.28 ? '#5b4325' : s > 0.2 ? '#f4d77e' : '#c9962f';
          if (t < 0.32) return s > 0.35 ? '#5a5361' : '#2f2a33';
          if (t < 0.36) return s > 0.2 ? '#f0cf74' : '#b0832c';
          if (t > 0.95) return s > 0.2 ? '#d7a948' : '#8f6a24';
          if (t > 0.6 && t < 0.63) return '#b0832c';
          return s > 0.4 ? '#f4d77e' : s < -0.45 ? '#b0832c' : '#e2b64f';
        });
    }), 2, 3),

    stamp: () => withShadow(paint(50, 48, P => {
      P.seg(8, 40, 42, 8, t => (t < 0.2 ? 4.6 : t < 0.27 ? 2.6 : 2.8 + Math.sin((Math.PI * (t - 0.27)) / 0.73) * 1.6),
        (x, y, t, s) => {
          if (t < 0.2) return s > 0.4 ? '#f3d27e' : s < -0.4 ? '#a57a2c' : '#d7a948';
          if (t < 0.27) return s > 0.2 ? '#c99a3e' : '#8f6a24';
          return s > 0.45 ? '#b65e47' : s < -0.4 ? '#5f281e' : '#8a3c2b';
        });
    }), 2, 3),

    seal: () => withShadow(paint(20, 20, P => {
      P.polar(10, 10, 9,
        th => 7.6 + 0.7 * Math.sin(th * 5 + 1) + hash(Math.round((th + 4) * 4), 2, 5) * 0.9,
        (x, y, k, th, u, v) => {
          if (k > 0.86) return '#962634';
          if (k > 0.6 && k < 0.72) return '#a52f3c';
          if (k < 0.12) return '#d9646c';
          if (k < 0.42 && k < 0.16 + 0.26 * Math.abs(Math.cos(2.5 * th))) return '#cf5660';
          return P.dith(x, y, (u + v) * 0.5 + 0.5) ? '#b13643' : '#c4434f';
        });
    }), 1, 2, 0.25),

    pressed: () => paint(22, 30, P => {
      P.seg(9, 29, 11, 14, () => 0.8, '#8aa57c');
      leaf(P, 7, 22, 4.5, 1.6, -1.1);
      carnation(P, 11, 10, 8, 2.2);
    }),

    sage: () => withShadow(paint(26, 46, P => {
      stem(P, 13, 45, 14, 3, 0.8);
      for (let i = 0; i < 6; i++) {
        const y = 40 - i * 6.2, side = i % 2 ? 1 : -1;
        leaf(P, 13.5 + side * 5, y - 2, 5.8, 2.3, side > 0 ? -0.55 : 0.55);
      }
      leaf(P, 14, 3, 3.5, 1.8, -1.57);
    }), 1, 2, 0.2),

    breath: () => withShadow(paint(36, 42, P => {
      const s = [[18, 41, 8, 10], [18, 41, 20, 4], [18, 41, 31, 12], [16, 30, 6, 22], [20, 26, 28, 22]];
      s.forEach(([a, b, c, d]) => P.seg(a, b, c, d, () => 0.75, '#8aa57c'));
      [[8, 10], [6, 6], [11, 7], [20, 4], [17, 2], [23, 3], [31, 12], [33, 8], [28, 9],
        [6, 22], [3, 19], [28, 22], [31, 19], [14, 14], [24, 15]].forEach(([x, y]) => floret(P, x, y));
    }), 1, 2, 0.2),

    ring: () => paint(30, 26, P => {
      P.ellipse(15, 13, 13, 11, (x, y, u, v, k) => (k > 0.8 && hash(x, y, 4) > 0.22 ? '#8a5a3c' : null), 0.26);
    }),

    notes: () => paint(28, 22, P => {
      const ink = '#6b5448';
      P.ellipse(6, 17, 3, 2.1, ink, undefined, -0.4);
      P.ellipse(19, 15, 3, 2.1, ink, undefined, -0.4);
      P.rect(8, 5, 1, 12, ink);
      P.rect(21, 3, 1, 12, ink);
      P.seg(8, 5.5, 22, 3.5, () => 1.1, ink);
    }),

    book: () => withShadow(paint(80, 100, P => {
      P.rect(70, 4, 7, 92, (x, y) => (y % 3 === 0 ? '#d8cbb0' : '#f3ead6'));
      P.rect(4, 90, 73, 7, (x, y) => (x % 3 === 0 ? '#d8cbb0' : '#f3ead6'));
      P.rect(0, 0, 72, 92, (x, y, u, v) => {
        if (x < 2 || y < 2 || x > 69 || y > 89) return '#5c7c5f';
        if (x < 10) return x === 9 ? '#5c7c5f' : x < 5 ? '#86a684' : '#6f9071';
        const base = P.dith(x, y, (u + v) * 0.45 + 0.2) ? '#88a987' : '#94b492';
        const f1 = ((x === 15 || x === 64) && y >= 8 && y <= 83) || ((y === 8 || y === 83) && x >= 15 && x <= 64);
        const f2 = ((x === 18 || x === 61) && y >= 11 && y <= 80) || ((y === 11 || y === 80) && x >= 18 && x <= 61);
        if (f1) return '#dcc892';
        if (f2 && (x + y) % 2 === 0) return '#cdb77e';
        if (Math.hypot(x - 40, (y - 46) * 1.2) < 8 && Math.hypot(x - 40, (y - 46) * 1.2) > 6.5) return '#d4bf86';
        return base;
      });
    }), 4, 5),

    lamp: () => withShadow(paint(124, 86, P => {
      P.ellipse(62, 46, 58, 37, (x, y, u, v, k) => {
        if (k > 0.95) return '#bfc3d3';
        if (k > 0.62 && k < 0.67) return '#d9dce7';
        return P.dith(x, y, (u + v) * 0.35 + 0.4) ? '#e7e9f1' : '#fbfbfd';
      });
      P.ellipse(64, 42, 27, 18, '#dfe1ea');
      P.ellipse(62, 40, 26, 17, (x, y, u, v, k) =>
        k > 0.9 ? '#c9ccda' : P.dith(x, y, (u + v) * 0.4 + 0.35) ? '#eceef5' : '#ffffff');
      P.ellipse(63, 36, 10, 8, (x, y, u, v, k) => (k > 0.85 ? '#b9bdcc' : u < -0.2 ? '#ffffff' : '#e7e9f1'));
    }), 5, 6, 0.22),

    typewriter: () => withShadow(paint(104, 136, P => {
      P.rect(0, 0, 104, 136, (x, y) => {
        if (!inRoundRect(x, y, 4, 14, 96, 118, 12)) return null;
        if (!inRoundRect(x, y, 6, 16, 92, 113, 10)) return x > 60 || y > 110 ? '#cdbb92' : '#e3d3ac';
        return P.dith(x, y, (x / 104 + y / 136) * 0.55) ? '#ebdfbf' : '#f4eacf';
      });
      P.rect(10, 2, 84, 13, (x, y, u, v) => (v < 0.25 ? '#5a5560' : v > 0.75 ? '#1f1c21' : '#36323a'));
      P.ellipse(9, 8, 6, 6.5, (x, y, u, v, k) => (k > 0.8 ? '#1f1c21' : u + v < -0.3 ? '#6a6570' : '#3d3940'));
      P.ellipse(95, 8, 5, 6, (x, y, u, v, k) => (k > 0.8 ? '#1f1c21' : '#3d3940'));
      P.rect(20, 24, 64, 22, (x, y, u, v) => (v < 0.15 ? '#c9b78c' : '#e5d8b5'));
      P.rect(14, 56, 80, 70, (x, y, u, v) => (v < 0.04 || u < 0.02 ? '#26232a' : '#3a363e'));
      for (let r = 0; r < 5; r++)
        for (let c = 0; c < 6; c++) {
          const kx = 22 + c * 12 + (r % 2) * 5, ky = 64 + r * 12.5;
          if (kx > 90) continue;
          P.ellipse(kx, ky, 5.2, 4.8, (x, y, u, v, k) =>
            k > 0.8 ? '#1d1a1f' : v < -0.15 && u < 0.3 ? '#fbf5e6' : '#e9ddc0');
        }
    }), 4, 5, 0.25),
  };

  function postage(bg, frame) {
    return () => withShadow(paint(24, 28, P => {
      P.rect(0, 0, 24, 28, (x, y) => {
        const edge = x === 0 || y === 0 || x === 23 || y === 27;
        if (edge && (x + y) % 2 === 0) return null;
        if (x < 2 || y < 2 || x > 21 || y > 25) return '#fbf6ec';
        if (x < 3 || y < 3 || x > 20 || y > 24) return frame;
        return bg;
      });
      stem(P, 12, 16, 12, 23, 0.7);
      leaf(P, 14.5, 20, 2.8, 1.2, -0.6);
      carnation(P, 12, 11, 5, 1.7);
    }), 1, 2, 0.22);
  }

  Object.assign(DEFS, {
    petal: () => withShadow(paint(10, 8, P => {
      P.ellipse(5, 4, 4.4, 3, (x, y, u, v, k) => (k > 0.8 ? '#e39aa4' : u + v < -0.3 ? '#fbe0de' : '#f4c4c7'), undefined, 0.3);
    }), 1, 1, 0.2),

    petalw: () => withShadow(paint(12, 8, P => {
      P.ellipse(6, 4, 5.4, 2.8, (x, y, u, v, k) =>
        k > 0.85 ? '#e2d4dc' : Math.abs(v) < 0.25 && u < 0.2 ? '#f1bcc6' : '#fffaf5', undefined, 0.15);
    }), 1, 1, 0.2),

    leafy: () => withShadow(paint(18, 10, P => { leaf(P, 9, 5, 8, 3.2, 0.25); }), 1, 1, 0.22),

    cassette: () => withShadow(paint(46, 30, P => {
      P.rect(0, 0, 46, 30, (x, y) => {
        if (!inRoundRect(x, y, 0, 0, 46, 30, 3)) return null;
        if (!inRoundRect(x, y, 1, 1, 44, 28, 2)) return '#b9a78e';
        return '#ece0ca';
      });
      P.rect(4, 3, 38, 17, (x, y, u, v) => (v < 0.2 ? '#e7a9b0' : '#f6d6d5'));
      P.rect(7, 17, 32, 1, '#e3b9ba');
      P.rect(12, 8, 22, 8, '#3e3439');
      P.ellipse(17, 12, 5.4, 5.4, (x, y) => (x >= 12 && x < 34 && y >= 8 && y < 16 ? '#6a4a3c' : null));
      [17, 29].forEach(cx => P.ellipse(cx, 12, 3.2, 3.2, (x, y, u, v, k) => (k < 0.4 ? '#3e3439' : '#f7f1e8')));
      P.rect(9, 22, 28, 7, '#ddcfb6');
      P.ellipse(14, 25.5, 1.6, 1.6, '#8a7a66');
      P.ellipse(32, 25.5, 1.6, 1.6, '#8a7a66');
      P.rect(20, 24, 2, 2, '#8a7a66'); P.rect(24, 24, 2, 2, '#8a7a66');
      [[3, 3], [42, 3], [3, 26], [42, 26]].forEach(([x, y]) => P.set(x, y, '#a8977f'));
    }), 2, 3),

    glasses: () => withShadow(paint(62, 26, P => {
      [[16, 14], [46, 14]].forEach(([cx, cy]) => {
        P.ellipse(cx, cy, 11, 10, (x, y, u, v, k) =>
          k <= 0.8 ? (Math.abs(u + v + 0.6) < 0.16 && k < 0.7 ? '#ffffff' : '#dbe8ef') : null, 0.4);
        P.ellipse(cx, cy, 11, 10, (x, y, u, v, k) => (k > 0.8 ? (u + v < 0 ? '#a47a5c' : '#6e4c39') : null));
      });
      P.seg(26, 12, 31, 9, () => 1, '#7d5843');
      P.seg(31, 9, 36, 12, () => 1, '#7d5843');
      P.seg(5, 11, 1, 1, () => 0.9, '#7d5843');
      P.seg(57, 11, 61, 1, () => 0.9, '#7d5843');
    }), 2, 3),

    pencil: () => withShadow(paint(64, 34, P => {
      P.seg(4, 30, 60, 4, t => (t < 0.05 ? 0.4 + t * 20 : t < 0.14 ? 1.4 + ((t - 0.05) / 0.09) * 1.2 : 2.6),
        (x, y, t, s) => {
          if (t < 0.05) return '#3b3438';
          if (t < 0.14) return s > 0.2 ? '#f3dcb6' : '#d9b585';
          if (t > 0.95) return s > 0.2 ? '#f2b6bb' : '#dc8f98';
          if (t > 0.89) return Math.round(t * 160) % 2 ? '#c9ccd6' : '#9ea3b2';
          return s > 0.35 ? '#b9d2ad' : s < -0.4 ? '#7f9a74' : '#9fbd95';
        });
    }), 2, 3),

    tape: () => withShadow(paint(34, 28, P => {
      P.ellipse(17, 14, 16, 13, (x, y, u, v, k) => {
        if (k < 0.42) return null;
        if (k < 0.53) return P.dith(x, y, (u + v) * 0.5 + 0.5) ? '#c9b08a' : '#dcc59f';
        if (k > 0.93) return '#c8a7ae';
        const stripe = Math.floor((Math.atan2(v, u) + Math.PI) / (Math.PI / 9)) % 2;
        return stripe ? '#f2c9cc' : '#f8dedd';
      });
    }), 2, 3),

    inkwell: () => withShadow(paint(30, 32, P => {
      P.rect(0, 0, 30, 32, (x, y) => {
        if (!inRoundRect(x, y, 1, 3, 28, 28, 6)) return null;
        if (!inRoundRect(x, y, 2, 4, 26, 26, 5)) return '#9fb3c1';
        if (inRoundRect(x, y, 5, 8, 20, 20, 4)) return P.dith(x, y, (x + y) / 60) ? '#2c2840' : '#3a3552';
        return x < 8 && y < 16 ? '#f4f8fb' : '#d6e2ea';
      });
      P.ellipse(15, 17, 7, 6.5, (x, y, u, v, k) => (k > 0.8 ? '#1c1a24' : u + v < -0.5 ? '#4a465c' : '#2a2633'));
      P.ellipse(15, 17, 4.5, 4, '#141220');
    }), 2, 3),

    clip: () => withShadow(paint(10, 24, P => {
      P.rect(0, 0, 10, 24, (x, y) => {
        const outer = inRoundRect(x, y, 0, 0, 10, 24, 5) && !inRoundRect(x, y, 1, 1, 8, 22, 4);
        const inner = inRoundRect(x, y, 2, 5, 6, 16, 3) && !inRoundRect(x, y, 3, 6, 4, 14, 2);
        return outer || inner ? (x < 5 ? '#dfe2ea' : '#a9aebd') : null;
      });
    }), 1, 1, 0.25),

    postage: postage('#d9e7ea', '#9fb6c4'),
    postage2: postage('#f1e3c9', '#c9a27a'),
  });

  /* ── desk wood + dappled light (tileable) ──────────────────── */
  function wood() {
    const W = 256, H = 64, PL = 16;
    return paint(W, H, P => {
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const plank = Math.floor(y / PL), py = y % PL;
          const joint = (plank * 97 + 41) % W;
          if (py === 0) { P.set(x, y, '#d3c5bf'); continue; }
          if (x === joint) { P.set(x, y, '#d8cbc5'); continue; }
          if (py === 1) { P.set(x, y, '#efe8e2'); continue; }
          const g = Math.sin((2 * Math.PI * (x + plank * 53)) / W * 2 + Math.sin((y + plank * 7) * 0.45) * 1.6 + Math.sin(2 * Math.PI * x / W * 5) * 0.5);
          const n = vnoise(x, y * 3, 16, W / 16, plank + 3) * 0.5;
          const t = g * 0.3 + n + (hash(x, y, plank) - 0.5) * 0.1;
          P.set(x, y, t > 0.6 ? '#ddd2cb' : t > 0.3 ? '#e5dcd5' : '#ebe3dd');
        }
    });
  }

  function light() {
    const W = 64;
    return paint(W, W, P => {
      for (let y = 0; y < W; y++)
        for (let x = 0; x < W; x++) {
          const f = vnoise(x, y, 8, W / 8, 11) * 0.65 + vnoise(x, y, 4, W / 4, 12) * 0.35;
          if (f > 0.68) P.set(x, y, '#6f5a80', 1);
          else if (f > 0.6) P.set(x, y, '#6f5a80', 0.6);
          else if (f > 0.54) P.set(x, y, '#6f5a80', 0.3);
        }
    });
  }

  /* ── public API ────────────────────────────────────────────── */
  const cache = {};
  function get(name) {
    if (!cache[name]) cache[name] = DEFS[name]();
    return cache[name];
  }
  const urls = {};
  function url(name) {
    if (!urls[name]) urls[name] = get(name).toDataURL();
    return urls[name];
  }

  function img(name, cls) {
    const el = new Image();
    el.alt = '';
    el.setAttribute('aria-hidden', 'true');
    el.decoding = 'async';
    el.className = 'px ' + (cls || '');
    const cv = get(name);
    el.style.setProperty('--pw', cv.width);
    el.style.setProperty('--ph', cv.height);
    const custom = ((window.COLLECTION || {}).images || {})[name];
    if (custom) { el.src = custom; el.classList.add('px--custom'); }
    else el.src = url(name);
    return el;
  }

  window.Sprites = {
    img,
    woodUrl: () => wood().toDataURL(),
    lightUrl: () => light().toDataURL(),
  };
})();
