(() => {
  const f2 = (v) => (Math.round(v * 100) / 100).toString();
  const fill = (d, evenodd) => `<path d="${d}" fill="currentColor"${evenodd ? ' fill-rule="evenodd"' : ''}/>`;
  const line = (d, w) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  const gearPath = () => {
    const n = 8, R = 10.4, r = 8.2, pts = [];
    for (let i = 0; i < n; i++) {
      const t = (Math.PI * 2 * i) / n;
      [[r, -0.27], [R, -0.15], [R, 0.15], [r, 0.27]].forEach(([rr, w]) => pts.push(`${f2(12 + rr * Math.cos(t + w))} ${f2(12 + rr * Math.sin(t + w))}`));
    }
    return `M${pts.join('L')}Z`;
  };
  const gearFill = () => `<path d="${gearPath()} M15.5 12a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0Z" fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width=".9" stroke-linejoin="round"/>`;
  const gearLine = () => line(`${gearPath()} M15.2 12a3.2 3.2 0 1 0-6.4 0 3.2 3.2 0 1 0 6.4 0Z`, 1.5);

  const aperture = () => {
    let d = 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z';
    const v = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      v.push([12 + 3.7 * Math.cos(a), 12 + 3.7 * Math.sin(a)]);
      d += `M${f2(v[i][0])} ${f2(v[i][1])}L${f2(12 + 9 * Math.cos(a + 1.25))} ${f2(12 + 9 * Math.sin(a + 1.25))}`;
    }
    d += `M${v.map((p) => p.map(f2).join(' ')).join('L')}Z`;
    return line(d, 1.6);
  };

  const ICONS = {
    house: fill('M12 2.9a1.2 1.2 0 0 0-.8.3L2.6 10.6a1 1 0 0 0 1.3 1.5l.9-.8V19a2 2 0 0 0 2 2h3.4v-5.3c0-.6.4-1 1-1h1.6c.6 0 1 .4 1 1V21h3.4a2 2 0 0 0 2-2v-7.7l.9.8a1 1 0 0 0 1.3-1.5l-8.6-7.4a1.2 1.2 0 0 0-.8-.3Z'),
    bell: fill('M12 2.4c-.8 0-1.4.6-1.4 1.4v.7A6.1 6.1 0 0 0 5.9 10.5v3.9l-1.6 2.4a.9.9 0 0 0 .8 1.4h13.8a.9.9 0 0 0 .8-1.4l-1.6-2.4v-3.9a6.1 6.1 0 0 0-4.7-6v-.7c0-.8-.6-1.4-1.4-1.4ZM9.3 19.2a2.8 2.8 0 0 0 5.4 0Z'),
    gearshape: gearFill(),
    plus: line('M12 4.5v15M4.5 12h15', 2),
    'plus.thin': line('M12 4.8v14.4M4.8 12h14.4', 1.5),
    'tray.full': fill('M6.3 4h11.4c.9 0 1.6.6 1.9 1.4L21.5 12v5.8a2.2 2.2 0 0 1-2.2 2.2H4.7a2.2 2.2 0 0 1-2.2-2.2V12l1.9-6.6C4.7 4.6 5.4 4 6.3 4ZM4.6 12.4h4.3c.5 0 .8.4.9.8a2.2 2.2 0 0 0 4.4 0c.1-.4.4-.8.9-.8h4.3l-1.6-6c-.1-.3-.3-.4-.6-.4H6.8c-.3 0-.5.1-.6.4ZM8 7.4h8v1.5H8ZM7.4 9.9h9.2v1.5H7.4Z', true),
    'cloud.moon': fill('M15.2 2.3a6.3 6.3 0 1 0 6.6 8.6 5.1 5.1 0 0 1-6.6-8.6Z') + fill('M7.4 21.5h8.8a3.6 3.6 0 0 0 .5-7.2 5.1 5.1 0 0 0-9.6-1A4.1 4.1 0 0 0 7.4 21.5Z'),
    'square.stack': fill('M7.4 3h9.2c.7 0 1.3.5 1.4 1.2H6c.1-.7.7-1.2 1.4-1.2ZM5.4 5.9h13.2c.8 0 1.5.6 1.6 1.4H3.8c.1-.8.8-1.4 1.6-1.4ZM4.8 8.8h14.4a2.3 2.3 0 0 1 2.3 2.3v7.6a2.3 2.3 0 0 1-2.3 2.3H4.8a2.3 2.3 0 0 1-2.3-2.3v-7.6a2.3 2.3 0 0 1 2.3-2.3Z'),
    person: fill('M12 11.8a4.4 4.4 0 1 0 0-8.8 4.4 4.4 0 0 0 0 8.8ZM4.3 20.2c0-3.4 3.4-6.1 7.7-6.1s7.7 2.7 7.7 6.1c0 .5-.4.8-.9.8H5.2c-.5 0-.9-.3-.9-.8Z'),
    'camera.aperture': aperture(),
    bag: fill('M8 8V7.2a4 4 0 0 1 8 0V8h2.3c.5 0 .9.4 1 .9l1 11a1.9 1.9 0 0 1-1.9 2.1H5.6a1.9 1.9 0 0 1-1.9-2.1l1-11c.1-.5.5-.9 1-.9Zm1.7 0h4.6v-.8a2.3 2.3 0 0 0-4.6 0Z', true),
    waveform: line('M3.5 10.5v3M7 7.5v9M10.5 4v16M14 8v8M17.5 5.5v13M21 10v4', 2),
    checkmark: line('M5 12.6l4.4 4.4L19 7.4', 3),
  };

  const OUTLINE = {
    house: line('M3.4 11.2 12 3.9l8.6 7.3M5.6 9.6v9.3c0 .9.7 1.6 1.6 1.6h3.1v-5.2c0-.4.3-.7.7-.7h2c.4 0 .7.3.7.7v5.2h3.1c.9 0 1.6-.7 1.6-1.6V9.6', 1.6),
    bell: line('M6.6 10.6a5.4 5.4 0 0 1 10.8 0v3.9l1.7 2.5c.2.3 0 .7-.4.7H5.3c-.4 0-.6-.4-.4-.7l1.7-2.5ZM9.8 19.6a2.3 2.3 0 0 0 4.4 0M12 3.1v2', 1.6),
    gearshape: gearLine(),
    'square.stack': line('M7.3 3.8h9.4M5.4 6.7h13.2M5 9.6h14c1 0 1.8.8 1.8 1.8v7c0 1-.8 1.8-1.8 1.8H5c-1 0-1.8-.8-1.8-1.8v-7c0-1 .8-1.8 1.8-1.8Z', 1.6),
    person: line('M12 11.4a3.9 3.9 0 1 0 0-7.8 3.9 3.9 0 0 0 0 7.8ZM5 20.3c0-3.2 3.1-5.6 7-5.6s7 2.4 7 5.6', 1.6),
    bag: line('M8.6 8V7.2a3.4 3.4 0 0 1 6.8 0V8M6 8.6h12l1 11.3c.1.7-.5 1.3-1.2 1.3H6.2c-.7 0-1.3-.6-1.2-1.3Z', 1.6),
  };

  const svg = (inner, cls) => `<svg viewBox="0 0 24 24" aria-hidden="true"${cls ? ` class="${cls}"` : ''}>${inner}</svg>`;
  const key = (name) => String(name || '').replace(/\.fill$/, '');
  const isRaw = (name) => String(name || '').trim().startsWith('<');
  const icon = (name) => (!name ? '' : isRaw(name) ? name : svg(ICONS[key(name)] || ''));
  const dualIcon = (name, outlineName) => {
    if (!name) return '';
    const k = key(name);
    const f = isRaw(name) ? name : svg(ICONS[k] || '');
    const o = outlineName ? (isRaw(outlineName) ? outlineName : svg(OUTLINE[key(outlineName)] || ICONS[key(outlineName)] || '')) : isRaw(name) ? name : svg(OUTLINE[k] || ICONS[k] || '');
    return `<span class="dual"><span class="f">${f}</span><span class="o">${o}</span></span>`;
  };

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const mix = (a, b, t) => a + (b - a) * t;
  // Вибрация только после настоящего касания пользователя (иначе Chrome блокирует и пишет ошибку).
  const haptic = () => { try { const ua = navigator.userActivation; if ((!ua || ua.hasBeenActive) && navigator.vibrate) navigator.vibrate(8); } catch (e) {} };

  // Пропорции капли как в оригинале iOS (сняты с фото WhatsApp и видео Telegram).
  const LIFT_H = 1.22;
  // Насколько стеклянная кнопка тянется за пальцем: предел растяжения в долях её высоты.
  const BTN_STRETCH = 0.32;
  // Кнопка как .interactive() в iOS 26 (замерено по видео с iPhone): набухание при касании,
  // доля смещения центра к пальцу (от длины протяжки).
  const BTN_SWELL = 0.25;
  const BTN_FOLLOW = 0.45;
  // Отступ индикатора в покое от края плашки, доля высоты плашки (55 px → 4.5 px).
  const IND_INSET = 0.082;
  const LIFT_W = 1.16;
  // Преломление капли — одна функция для всего под каплей (иконки, тонировка и край плашки):
  // закон Снелла в фаске (см. snell() в шейдере). Центр почти плоский, слегка увеличен (MAG).
  // EDGE_W — ширина фаски в долях радиуса капли; EDGE_K — сила: смещение у самой кромки
  // в ширинах фаски. Линза выпуклая: у кромки изображение берётся изнутри и растягивается.
  const MAG = 1.1;
  const EDGE_W = 0.4;
  const EDGE_K = 1.21;
  // Вогнутая часть профиля (сжатие чуть глубже кромки): делает плашку в капле тоньше, как в оригинале.
  const EDGE_LIP = 0.352;
  // Сила дисперсии (RGB-расслоения у кромки капли): 0 — без радуги.
  const DISP = 0.3;
  // Показатель суперэллипса для всех капсул (плашка, капля, кнопка): 2 — круг, 2.6 — «живая» форма iOS
  // (между овалом и суперэллипсом), 4+ — уже квадрат со скруглениями.
  // Сейчас 2: все фигуры — капсулы с полукруглыми торцами, как в оригинале.
  const SQ_N = 2;
  // Насколько торцы поднятой капли вытянуты по длинной оси: 1 — капсула (как в оригинале), >1 — овал.
  const LENS_E = 1;
  // Ширина капли = её высота × DROP_AR (в оригинале ≈ 1.4).
  const DROP_AR = 1.4;
  const MARGIN = 40;

  const SVGNS = 'http://www.w3.org/2000/svg';
  const STYLE_KEYS = ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-miterlimit', 'fill-rule', 'fill-opacity', 'stroke-opacity', 'display'];
  const num = (v, d = 0) => { const n = parseFloat(v); return Number.isFinite(n) ? n : d; };
  const shapes = new Map();

  const shapeD = (el) => {
    const g = (a) => num(el.getAttribute(a));
    switch (el.localName) {
      case 'path': return el.getAttribute('d');
      case 'circle': { const cx = g('cx'), cy = g('cy'), r = g('r'); return r > 0 ? `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z` : null; }
      case 'ellipse': { const cx = g('cx'), cy = g('cy'), rx = g('rx'), ry = g('ry'); return rx > 0 && ry > 0 ? `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z` : null; }
      case 'rect': {
        const x = g('x'), y = g('y'), w = g('width'), h = g('height');
        if (!(w > 0 && h > 0)) return null;
        let rx = el.hasAttribute('rx') ? g('rx') : g('ry'), ry = el.hasAttribute('ry') ? g('ry') : rx;
        rx = Math.min(rx, w / 2); ry = Math.min(ry, h / 2);
        if (!(rx > 0 && ry > 0)) return `M${x} ${y}h${w}v${h}h${-w}Z`;
        return `M${x + rx} ${y}h${w - 2 * rx}a${rx} ${ry} 0 0 1 ${rx} ${ry}v${h - 2 * ry}a${rx} ${ry} 0 0 1 ${-rx} ${ry}h${-(w - 2 * rx)}a${rx} ${ry} 0 0 1 ${-rx} ${-ry}v${-(h - 2 * ry)}a${rx} ${ry} 0 0 1 ${rx} ${-ry}Z`;
      }
      case 'line': return `M${g('x1')} ${g('y1')}L${g('x2')} ${g('y2')}`;
      case 'polyline':
      case 'polygon': {
        const p = (el.getAttribute('points') || '').trim().split(/[\s,]+/).map(Number);
        if (p.length < 4) return null;
        let d = `M${p[0]} ${p[1]}`;
        for (let i = 2; i + 1 < p.length; i += 2) d += `L${p[i]} ${p[i + 1]}`;
        return el.localName === 'polygon' ? `${d}Z` : d;
      }
      default: return null;
    }
  };

  const parseIcon = (markup) => {
    let ic = shapes.get(markup);
    if (ic) return ic;
    ic = { vb: [0, 0, 24, 24], items: [] };
    try {
      let src = String(markup || '').trim();
      if (!src.startsWith('<svg')) src = `<svg viewBox="0 0 24 24">${src}</svg>`;
      if (!/^<svg[^>]*\sxmlns=/.test(src)) src = src.replace(/^<svg/, `<svg xmlns="${SVGNS}"`);
      const root = new DOMParser().parseFromString(src, 'image/svg+xml').documentElement;
      if (root && root.localName === 'svg') {
        const vb = (root.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
        if (vb.length === 4 && vb.every(Number.isFinite) && vb[2] > 0 && vb[3] > 0) ic.vb = vb;
        else if (root.hasAttribute('width') && root.hasAttribute('height')) ic.vb = [0, 0, num(root.getAttribute('width'), 24), num(root.getAttribute('height'), 24)];
        const walk = (el, inh) => {
          const st = { ...inh };
          for (const k of STYLE_KEYS) { const v = el.getAttribute(k); if (v != null) st[k] = v.trim(); }
          const css = el.getAttribute('style');
          if (css) css.split(';').forEach((r) => { const i = r.indexOf(':'); if (i > 0) { const k = r.slice(0, i).trim(); if (STYLE_KEYS.includes(k)) st[k] = r.slice(i + 1).trim(); } });
          st.op = (inh.op == null ? 1 : inh.op) * num(el.getAttribute('opacity'), 1);
          if (st.display === 'none') return;
          const d = shapeD(el);
          if (d) ic.items.push({ d, st });
          for (const c of el.children) if (!['defs', 'title', 'desc', 'mask', 'clipPath', 'symbol', 'style'].includes(c.localName)) walk(c, st);
        };
        walk(root, { fill: 'black' });
      }
    } catch (e) {}
    shapes.set(markup, ic);
    return ic;
  };

  const drawIcon = (ctx, markup, r, color) => {
    const ic = parseIcon(markup);
    if (!ic.items.length || typeof Path2D !== 'function') return;
    const [vx, vy, vw, vh] = ic.vb;
    const s = Math.min(r.w / vw, r.h / vh);
    ctx.save();
    ctx.translate(r.x + (r.w - vw * s) / 2 - vx * s, r.y + (r.h - vh * s) / 2 - vy * s);
    ctx.scale(s, s);
    const paint = (v) => (!v || v === 'none' ? null : v === 'currentColor' || v === 'currentcolor' ? color : v);
    for (const it of ic.items) {
      const p = it.p || (it.p = new Path2D(it.d));
      const f = paint(it.st.fill);
      if (f) {
        ctx.globalAlpha = it.st.op * num(it.st['fill-opacity'], 1);
        ctx.fillStyle = f;
        ctx.fill(p, it.st['fill-rule'] === 'evenodd' ? 'evenodd' : 'nonzero');
      }
      const k = paint(it.st.stroke);
      if (k) {
        ctx.globalAlpha = it.st.op * num(it.st['stroke-opacity'], 1);
        ctx.strokeStyle = k;
        ctx.lineWidth = num(it.st['stroke-width'], 1);
        ctx.lineCap = it.st['stroke-linecap'] || 'butt';
        ctx.lineJoin = it.st['stroke-linejoin'] || 'miter';
        ctx.miterLimit = num(it.st['stroke-miterlimit'], 4);
        ctx.stroke(p);
      }
    }
    ctx.restore();
  };

  const drawLabel = (ctx, el, r, color) => {
    const cs = getComputedStyle(el);
    const t0 = (el.textContent || '').trim();
    if (!t0) return;
    ctx.save();
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    if ('letterSpacing' in ctx && cs.letterSpacing && cs.letterSpacing !== 'normal') ctx.letterSpacing = cs.letterSpacing;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const pl = num(cs.paddingLeft), pr = num(cs.paddingRight), maxW = r.w - pl - pr + 0.5;
    let t = t0;
    if (ctx.measureText(t).width > maxW) {
      while (t.length > 1 && ctx.measureText(`${t}…`).width > maxW) t = t.slice(0, -1);
      t = `${t.trimEnd()}…`;
    }
    ctx.fillText(t, r.x + pl + (r.w - pl - pr) / 2, r.y + r.h / 2 + 0.5);
    ctx.restore();
  };

  const iconFor = (t, filled) => {
    if (!t.icon) return '';
    if (filled) return isRaw(t.icon) ? t.icon : svg(ICONS[key(t.icon)] || '');
    if (t.outlineIcon) return isRaw(t.outlineIcon) ? t.outlineIcon : svg(OUTLINE[key(t.outlineIcon)] || ICONS[key(t.outlineIcon)] || '');
    return isRaw(t.icon) ? t.icon : svg(OUTLINE[key(t.icon)] || ICONS[key(t.icon)] || '');
  };

  let probe = null;
  const rgba = (c) => {
    try {
      if (!probe) { const cv = document.createElement('canvas'); cv.width = cv.height = 1; probe = cv.getContext('2d', { willReadFrequently: true }); }
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = '#0000';
      probe.fillStyle = c;
      probe.fillRect(0, 0, 1, 1);
      const d = probe.getImageData(0, 0, 1, 1).data;
      return [d[0] / 255, d[1] / 255, d[2] / 255, d[3] / 255];
    } catch (e) { return [0, 0, 0, 0]; }
  };

  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}';
  const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uDpr;
uniform sampler2D uBase;
uniform sampler2D uHi;
uniform vec4 uBar;
uniform vec4 uTint;
uniform vec4 uLens;
uniform float uLensE;
uniform vec4 uBtn;
uniform vec4 uJ;
uniform vec4 uBrA;
uniform vec4 uBrB;
uniform vec4 uBrC;
uniform vec4 uBtnR;
uniform float uLift;
uniform float uUnion;
uniform float uMag;
uniform float uLip;
uniform vec2 uEdge;
uniform float uDisp;
uniform float uWarm;
uniform float uDark;
uniform vec4 uPill;
uniform vec3 uGlow;
uniform vec4 uSeg;
uniform float uW[8];

// Суперэллипс |x|^N + |y|^N = 1 вместо круга: «живая» форма между овалом и квадратом, как в iOS.
#define SQN ${SQ_N.toFixed(2)}
float sqn(vec2 m) {
  m = max(m, 0.0) + 1e-5;
  return pow(pow(m.x, SQN) + pow(m.y, SQN), 1.0 / SQN);
}

// Радиусы торца: по короткой оси — половина толщины, по длинной — в e раз больше
// (e = 1: капсула с торцами-суперэллипсами; e > 1: «живой» овал, как капля в iOS).
vec2 capR(vec4 r, float e) {
  vec2 h = r.zw * 0.5;
  return min(h, vec2(min(h.x, h.y) * e));
}

float sdCapE(vec2 p, vec4 r, float e) {
  vec2 h = r.zw * 0.5;
  vec2 rr = capR(r, e);
  vec2 q = abs(p - r.xy - h) - h + rr;
  return (sqn(max(q, 0.0) / rr) - 1.0) * min(rr.x, rr.y) + min(max(q.x, q.y), 0.0);
}

float sdCap(vec2 p, vec4 r) { return sdCapE(p, r, 1.0); }

float sdBox(vec2 p, vec4 r) {
  vec2 h = r.zw * 0.5;
  vec2 q = abs(p - r.xy - h) - h;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

// Тело стекла без капли: плашка, кнопка, перемычки. Его тонировку и край капля преломляет.
// Перемычка бар↔кнопка — та же геометрия, что в маске стекла: прямоугольник между точками
// касания минус два круга скругления (сверху и снизу). Одна цельная фигура — без шва посередине.
float bridge(vec2 p) {
  // Внутри полосы перемычки расстояние — только до дуг скругления (без сторон прямоугольника,
  // иначе на стыке с баром и кнопкой появляются ложные «края»).
  // Своя система координат перемычки: начало — центр торца бара, ось x — к кнопке.
  vec2 d0 = p - uBrC.xy;
  vec2 l = vec2(uBrC.z * d0.x + uBrC.w * d0.y, -uBrC.w * d0.x + uBrC.z * d0.y);
  if (l.x < uBrB.x || l.x > uBrB.y || abs(l.y) > uBrA.z) return 1e3;
  vec2 f = vec2(uBrA.x, l.y < 0.0 ? -uBrA.z : uBrA.z);
  return uBrA.w - length(l - f);
}

// Кнопка — овал (полуоси uBtn.zw), повёрнутый к пальцу (cos, sin в uBtnR.xy). Приближённое SDF эллипса.
float sdBtn(vec2 p) {
  vec2 d = p - uBtn.xy;
  vec2 q = vec2(uBtnR.x * d.x + uBtnR.y * d.y, -uBtnR.y * d.x + uBtnR.x * d.y);
  vec2 ab = max(uBtn.zw, vec2(0.01));
  float k0 = length(q / ab), k1 = length(q / (ab * ab));
  return k1 > 1e-5 ? k0 * (k0 - 1.0) / k1 : -min(ab.x, ab.y);
}

float sceneBody(vec2 p) {
  float d = sdCap(p, uBar);
  // Кнопка действия — круг (капсула, когда её растягивают пальцем).
  // Слипание бар↔кнопка — плавное объединение (smooth-min, как метаболы): на подходе обе фигуры
  // выпячиваются навстречу, затем срастаются широкой мягкой горловиной. k = uBrB.w.
  if (uBtn.z > 0.0) {
    float db = sdBtn(p), k = max(uBrB.w, 1e-3), h = max(k - abs(d - db), 0.0) / k;
    d = min(d, db) - h * h * k * 0.25;
  }
  if (uBrB.z > 0.5) d = min(d, bridge(p));
  return d;
}

// Общий силуэт стекла: тело + капля.
float scene(vec2 p) {
  float d = sceneBody(p);
  if (uUnion > 0.5) d = min(d, sdCapE(p, uLens, uLensE));
  return d;
}

float band(float u, float a, float b, float px) {
  return clamp((u - a) / px + 0.5, 0.0, 1.0) - clamp((u - b) / px + 0.5, 0.0, 1.0);
}

float selW(float x) {
  float i = floor((x - uSeg.x) / uSeg.y);
  float w = 0.0;
  for (int k = 0; k < 8; k++) { if (abs(float(k) - i) < 0.5) w = uW[k]; }
  return w;
}

vec4 tex(vec2 q, float hi) {
  vec2 c = uJ.zw + (q - uJ.zw) / uJ.xy;
  vec2 uv = c / uRes;
  vec4 b = texture2D(uBase, uv);
  vec4 h = texture2D(uHi, uv);
  return mix(b, h, uSeg.w > 0.5 ? selW(c.x) : hi);
}

vec4 over(vec4 top, vec4 bot) { return top + bot * (1.0 - top.a); }

// Преломление в фаске капли по закону Снелла (стекло n = 1.5), как в веб-реализациях
// Liquid Glass: профиль x = 1 − глубина/T, угол падения asin(x²), смещение tan(θi − θt).
// Центр почти не смещается, к кромке смещение резко растёт. Нормировано: 1 у самой кромки.
float snell(float u, float T) {
  float x = clamp(1.0 - u / T, 0.0, 1.0);
  float sI = min(x * x, 0.9999);
  float thI = asin(sI);
  float thT = asin(sI / 1.5);
  return tan(thI - thT) / 1.1180;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;
  float px = 1.0 / uDpr;
  float d = scene(p);
  float cov = clamp(0.5 - d / px, 0.0, 1.0);
  float ds = scene(p - vec2(0.0, 6.0));
  vec4 outer = vec4(0.0, 0.0, 0.0, (1.0 - smoothstep(-12.0, 20.0, ds)) * mix(0.13, 0.42, uDark) * (1.0 - cov));
  float hair = max(clamp(0.5 + (0.7 - d) / px, 0.0, 1.0) - cov, 0.0) * mix(0.09, 0.08, uDark);
  outer = over(vec4(vec3(uDark), 1.0) * hair, outer);
  if (cov <= 0.0) { gl_FragColor = outer; return; }

  vec2 n = vec2(0.0, -1.0);
  if (d > -3.0) {
    vec2 e = vec2(0.5, 0.0);
    n = normalize(vec2(scene(p + e.xy) - scene(p - e.xy), scene(p + e.yx) - scene(p - e.yx)) + 1e-6);
  }

  float L = uLift;
  vec2 lh = uLens.zw * 0.5;
  vec2 lc = uLens.xy + lh;
  float R = max(min(lh.x, lh.y), 1.0);
  float dl = sdCapE(p, uLens, uLensE);
  float u = -dl;
  float lcov = clamp(0.5 + u / px, 0.0, 1.0);
  vec2 lrr = capR(uLens, uLensE);
  vec2 qn = abs(p - lc) - lh + lrr;
  vec2 sg = vec2(p.x < lc.x ? -1.0 : 1.0, p.y < lc.y ? -1.0 : 1.0);
  vec2 nl = normalize(pow(max(qn, 0.0) / lrr + 1e-4, vec2(SQN - 1.0)) / lrr) * sg;

  // ЕДИНАЯ функция преломления капли. Через неё проходит всё, что под каплей:
  // иконки и подписи, тонировка стекла плашки и кнопки, край плашки. Поэтому контур
  // плашки изгибается у кромки сам, ровно так же, как иконки, без отдельных «форм».
  float T = max(R * uEdge.x, 4.0);
  float rim = snell(u, T);
  float mag = mix(1.0, uMag, L);
  // Выпуклая линза, как в iOS: у кромки изображение берётся ИЗНУТРИ (сдвиг к центру)
  // и растягивается к кромке. Поэтому у кромки тонкой полосой видно стекло плашки,
  // под ней — страница над плашкой (тёмная «таблетка»), к концам капли она закрывается.
  // Профиль «губа» (lip), замерен на фото оригинала: у самой кромки линза выпуклая
  // (изображение изнутри, сила uEdge.y по Снеллу), чуть глубже — вогнутая (сжимает, сила uLip):
  // поэтому плашка в середине капли тоньше, над ней тёмная «таблетка», а у кромки — полоса стекла.
  float sN = clamp(u / T, 0.0, 1.0);
  float lip = sin(3.14159265 * sN);
  vec2 disp = -(p - lc) * (1.0 - 1.0 / mag) - nl * T * (rim * uEdge.y - lip * uLip) * L;
  vec2 q = p + disp;

  // Дисперсия: каналы R, G, B с разным смещением, разнос растёт к кромке.
  vec2 dch = (-nl * T * rim * 0.9 * L + disp * 0.12) * uDisp;
  vec3 bgE = vec3(mix(0.95, 0.13, uDark));
  vec4 cb = tex(p, 0.0);
  vec4 cg = tex(q, 1.0);
  if (uDisp > 0.0 && L > 0.01 && lcov > 0.0) {
    vec4 cr = tex(q - dch, 1.0);
    vec4 ck = tex(q + dch * mix(1.0, 0.45, uWarm), 1.0);
    vec3 tgt = vec3(cr.r + bgE.r * (1.0 - cr.a), cg.g + bgE.g * (1.0 - cg.a), ck.b + bgE.b * (1.0 - ck.a));
    float A = max(cr.a, max(cg.a, ck.a));
    cg = vec4(clamp(tgt - bgE * (1.0 - A), 0.0, A), A);
  }
  vec4 content = mix(cb, cg, lcov);

  // Тонировка стекла тела (плашка, кнопка, перемычка): вне капли — как есть,
  // внутри капли — в преломлённой точке q. Там, где q выходит за плашку, тонировки нет:
  // так форма плашки под каплей искажается по-настоящему.
  float dbP = sceneBody(p), dbQ = sceneBody(q);
  float fb = mix(dbP, dbQ, lcov);
  float tcov = clamp(0.5 - fb / (px * 1.2), 0.0, 1.0);
  vec4 c = uTint * tcov;
  c = over(vec4(uGlow.z * max(1.0 - length(p - uGlow.xy) / 90.0, 0.0) * mix(0.8, 0.2, uDark)), c);
  c = over(vec4(uPill.rgb * uPill.a, uPill.a) * lcov * clamp(1.0 - L, 0.0, 1.0), c);
  // Подсветка стекла капли — только там, где под каплей стекло плашки. «Таблетка»
  // (страница над плашкой) остаётся тёмной, как в оригинале.
  c = over(vec4(mix(0.1, 0.05, uDark)) * lcov * L * tcov, c);

  // Край плашки внутри капли — тоже через преломление (с расслоением по каналам).
  vec2 bsh = dch * 0.22;
  vec3 bRim = vec3(band(-sceneBody(q - bsh), -0.6, 0.7, px), band(-dbQ, -0.6, 0.7, px), band(-sceneBody(q + bsh), -0.6, 0.7, px));
  float bHi = band(-dbQ, 0.7, 1.9, px);
  float rA = max(bRim.r, max(bRim.g, bRim.b)) * mix(0.2, 0.55, uDark) * clamp(-dl / 1.5, 0.0, 1.0);
  vec4 bc = vec4((1.0 - bRim) * 0.35 * rA, rA);
  bc = over(vec4(bHi * mix(0.3, 0.1, uDark)), bc);
  c = over(bc * lcov * L, c);
  c = over(content, c);

  vec2 ld = normalize(vec2(-0.55, -0.85));
  float spec = pow(max(dot(nl, ld), 0.0), 2.0) + 0.75 * pow(max(-dot(nl, ld), 0.0), 2.0);
  float topShade = (1.0 - smoothstep(0.0, 14.0, u)) * max(-nl.y, 0.0) * mix(0.08, 0.0, uDark);
  float edge = band(u, 0.0, 0.9, px) * mix(0.15, 0.5, uDark);
  float ring = band(u, 0.9, 2.4, px) * (0.25 + 0.75 * spec) * mix(0.95, 0.45, uDark);
  float side = 1.0 - smoothstep(0.0, 5.0, u);
  vec3 tA = mix(vec3(0.27, 0.59, 1.0), vec3(1.0, 0.69, 0.27), uWarm);
  vec3 tB = mix(vec3(1.0, 0.77, 0.24), vec3(1.0, 0.49, 0.24), uWarm);
  float sa = side * max(-nl.x, 0.0) * mix(0.34, 0.16, uWarm);
  float sb = side * max(nl.x, 0.0) * mix(0.34, 0.14, uWarm);
  vec4 sh = vec4(0.0, 0.0, 0.0, topShade);
  sh = over(vec4(0.0, 0.0, 0.0, edge), sh);
  sh = over(vec4(tA * sa, sa), sh);
  sh = over(vec4(tB * sb, sb), sh);
  sh = over(vec4(ring), sh);
  c = over(sh * lcov * L, c);

  float rimA = band(-d, 0.0, 1.1, px) * (0.35 + 0.65 * max(-n.y, 0.0) + 0.4 * max(n.y, 0.0)) * mix(0.95, 0.32, uDark);
  c = over(vec4(rimA), c);
  gl_FragColor = over(c * cov, outer);
}`;

  const UNIFORMS = ['uRes', 'uDpr', 'uBase', 'uHi', 'uBar', 'uTint', 'uLens', 'uLensE', 'uBtn', 'uJ', 'uBrA', 'uBrB', 'uBrC', 'uBtnR', 'uLift', 'uUnion', 'uMag', 'uLip', 'uEdge', 'uDisp', 'uWarm', 'uDark', 'uPill', 'uGlow', 'uSeg', 'uW[0]'];

  const createGL = (canvas) => {
    const opts = { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false };
    let gl = null;
    try { gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts); } catch (e) { gl = null; }
    if (!gl) return null;
    try {
      const sh = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
        return s;
      };
      const prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.bindAttribLocation(prog, 0, 'a');
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || 'link');
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const u = {};
      for (const name of UNIFORMS) u[name.replace('[0]', '')] = gl.getUniformLocation(prog, name);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      const tex = [0, 1].map((i) => {
        const t = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
        return t;
      });
      gl.uniform1i(u.uBase, 0);
      gl.uniform1i(u.uHi, 1);
      gl.disable(gl.BLEND);
      gl.clearColor(0, 0, 0, 0);
      return { gl, u, tex, W: new Float32Array(8) };
    } catch (e) {
      try { console.warn('glass-tab-bar: WebGL off', e); } catch (er) {}
      return null;
    }
  };

  const rubber = (o) => 0.3 * (1 - 1 / (1 + o * 1.8));

  // Перемычка (слипание) двух кругов. s — сила слипания 0…1 (0 — только коснулись, 1 — вдавлены друг в друга).
  // Шейка растёт плавно и толстеет до 0,8 меньшего радиуса; радиус вогнутой дуги выводится из толщины шейки,
  // поэтому скругление широкое и мягкое, как у слипающихся капель.
  const fillet = (ax, r1, bx, r2, s) => {
    const D = bx - ax;
    if (D <= 0 || !(s > 0)) return null;
    const rm = (r1 + r2) / 2, nk = Math.min(r1, r2) * 0.6 * Math.pow(Math.min(s, 1), 1.2);   // (только под размытие — уже нарисованной горловины)
    const Rn = Math.max(0.5, (D * D / 4 + nk * nk - rm * rm) / (2 * Math.max(rm - nk, 0.5)));
    const a1 = r1 + Rn, a2 = r2 + Rn, fx = (a1 * a1 - a2 * a2 + D * D) / (2 * D), fy2 = a1 * a1 - fx * fx;
    if (fy2 <= 0) return null;
    const Fy = Math.sqrt(fy2);
    if (Fy <= Rn + 0.3) return null;
    return { Rn, Fx: ax + fx, Fy, t1x: ax + (fx * r1) / a1, t1y: (Fy * r1) / a1, t2x: bx + ((fx - D) * r2) / a2, t2y: (Fy * r2) / a2 };
  };


  // Слои маски стекла. Капсула = два круга + полоса между ними (слои перекрываются на 1px,
  // поэтому швов нет). Полоса сглажена сверху и снизу градиентом.
  const CIRCLE = 'radial-gradient(closest-side,#000 calc(100% - .75px),transparent)';
  const EDGE_V = 'linear-gradient(transparent,#000 .75px,#000 calc(100% - .75px),transparent)';
  const capLayers = (r, out) => {
    const k = Math.min(r.w, r.h) / 2;
    if (!(k > 0)) return;
    out.push([CIRCLE, r.x, r.y, 2 * k, r.h], [CIRCLE, r.x + r.w - 2 * k, r.y, 2 * k, r.h]);
    if (r.w - 2 * k > 0.25) out.push([EDGE_V, r.x + k - 1, r.y, r.w - 2 * k + 2, r.h]);
  };
  class Spring {
    constructor(v, k, c) { this.x = v; this.t = v; this.v = 0; this.k = k; this.c = c; }
    step(dt) {
      const a = -this.k * (this.x - this.t) - this.c * this.v;
      this.v += a * dt;
      this.x += this.v * dt;
      if (Math.abs(this.v) < 0.002 && Math.abs(this.x - this.t) < 0.0015) { this.x = this.t; this.v = 0; return false; }
      return true;
    }
    snap(v) { this.x = this.t = v; this.v = 0; }
  }

  const sheets = new Map();
  const canAdopt = (() => {
    try { return 'adoptedStyleSheets' in Document.prototype && 'replaceSync' in CSSStyleSheet.prototype && !!new CSSStyleSheet(); } catch (e) { return false; }
  })();
  const applyCSS = (root, css) => {
    if (canAdopt) {
      let sh = sheets.get(css);
      if (!sh) { sh = new CSSStyleSheet(); sh.replaceSync(css); sheets.set(css, sh); }
      root.adoptedStyleSheets = [sh];
    } else {
      const st = document.createElement('style');
      st.textContent = css;
      root.prepend(st);
    }
  };

  const BASE = `
:host{--ink:#000;--muted:var(--ink);--tint:var(--ink);display:block;position:relative;-webkit-tap-highlight-color:transparent;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter",system-ui,sans-serif;color:var(--ink)}
@supports (color:light-dark(#000,#fff)){:host{--ink:light-dark(#000,#fff)}}
:host([theme=light]){color-scheme:light}
:host([theme=dark]){color-scheme:dark}
:host([hidden]){display:none}
*{box-sizing:border-box}
svg{display:block;overflow:visible}
button{all:unset;box-sizing:border-box;cursor:pointer}
.track,button,.seg{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
.liq{position:absolute;inset:-${MARGIN}px;pointer-events:none;z-index:0}
.gl{position:absolute;inset:0;background:rgb(250 250 252/.6);-webkit-backdrop-filter:blur(14px) saturate(1.9);backdrop-filter:blur(14px) saturate(1.9);-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}
.gp{position:absolute;left:0;top:0;width:0;height:0;display:none;transform-origin:0 0;background:rgb(250 250 252/.6);-webkit-backdrop-filter:blur(14px) saturate(1.9);backdrop-filter:blur(14px) saturate(1.9);-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}
.bgl{border-radius:50%}
.gx{position:absolute;left:0;top:0;width:100%;height:100%;display:none}
@supports (color:light-dark(#000,#fff)){.gl,.gp{background:light-dark(rgb(250 250 252/.6),rgb(30 30 33/.55))}}
.fg{position:relative;z-index:1}
.track{position:relative;display:flex;height:100%;touch-action:none;cursor:pointer;outline:none;border-radius:999px}
.track:focus-visible{box-shadow:0 0 0 2px var(--focus,#0a84ff)}
.ind,.lens{position:absolute;left:0;top:0;width:0;height:0;border-radius:999px;corner-shape:superellipse(${Math.log2(SQ_N).toFixed(3)});pointer-events:none}
.ind{z-index:0;background:var(--bar-tint);opacity:calc(1 - var(--lift,0))}
.lens{z-index:2;opacity:var(--lift,0);visibility:hidden;background:rgb(255 255 255/.12);box-shadow:inset 0 0 0 1px rgb(0 0 0/.16),inset 0 1.5px 1px rgb(255 255 255/.95),0 6px 18px rgb(0 0 0/.12)}
.lens.on{visibility:visible;-webkit-backdrop-filter:saturate(1.4) brightness(1.05);backdrop-filter:saturate(1.4) brightness(1.05)}
.seg{position:relative;z-index:1;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:999px;outline:none;white-space:nowrap}
.seg .lb{max-width:100%;padding:0 3px;overflow:hidden;text-overflow:ellipsis}
.dual{position:relative;display:grid}
.layer{position:absolute;inset:0;display:flex;pointer-events:none}
.base,.hi{z-index:1}
.hi{color:var(--tint)}
.dual>span{grid-area:1/1;display:grid}
.base .dual>.f,.hi .dual>.o{display:none}
:host([symbol-variant=fill]) .base .dual>.f{display:grid}:host([symbol-variant=fill]) .base .dual>.o{display:none}
:host([symbol-variant=outline]) .hi .dual>.o{display:grid}:host([symbol-variant=outline]) .hi .dual>.f{display:none}
:host([variant=overlay]) .hi .seg{opacity:0;transition:opacity .25s ease-in-out}
:host([variant=overlay]) .hi .seg.on{opacity:1}
.webgl .gx{display:block}
.webgl .gl,.webgl .gp{background:transparent}
.webgl .layer{opacity:0}
.webgl .ind,.webgl .lens{display:none}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01s!important}}
`;

  const GLASS_CSS = BASE + `
:host{padding-bottom:var(--safe-bottom,env(safe-area-inset-bottom,0px))}
:host([fixed]){position:fixed;left:0;right:0;bottom:0;z-index:50}
:host{--h:55px;--pad:20px;--tint:#0a84ff;--bar-tint:rgb(142 142 147/.15)}
.edge{position:absolute;left:0;right:0;top:-34px;bottom:0;pointer-events:none;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);-webkit-mask:linear-gradient(transparent,#000 55%);mask:linear-gradient(transparent,#000 55%);background:linear-gradient(transparent,rgb(255 255 255/.55))}
@supports (color:light-dark(#000,#fff)){.edge{background:linear-gradient(transparent,light-dark(rgb(255 255 255/.55),rgb(0 0 0/.55)))}}
:host(:not([scroll-edge])) .edge{display:none}
.row{position:relative;display:flex;gap:10px;height:var(--h);padding:0 var(--pad);max-width:var(--max,none);margin:0 auto}
.bar{flex:1;min-width:0;height:100%}
.seg{gap:var(--seg-gap,3px);flex-direction:var(--seg-dir,column)}
.base .seg{color:var(--muted)}
.hi .seg{color:var(--tint)}
.seg svg{width:var(--seg-icon,21px);height:var(--seg-icon,21px)}
.seg .lb{font-size:var(--seg-size,10px);font-weight:var(--seg-weight,500);line-height:var(--seg-lh,12px);letter-spacing:var(--seg-ls,.005em)}
.act{flex:none;position:relative;z-index:2;touch-action:none;width:var(--h);height:var(--h);border-radius:50%;display:grid;place-items:center;color:var(--ink)}
.act .ai{grid-area:1/1;display:grid;transition:filter .55s cubic-bezier(.32,.72,0,1),opacity .55s cubic-bezier(.32,.72,0,1)}
.act .ai:not(.on){filter:blur(10px);opacity:0}
.act svg{width:22px;height:22px}
.act:focus-visible{outline:2px solid var(--focus,#0a84ff);outline-offset:3px}
:host([no-action]) .act{display:none}
`;

  const PROM_CSS = BASE + `
:host{padding:0 25px 25px}
:host{--bar-tint:rgb(142 142 147/.18)}
.row{position:relative;display:flex;gap:10px;align-items:center}
.wrap{flex:1;min-width:0;display:flex;justify-content:center}
:host([compact]) .wrap{justify-content:flex-start}
.bar{padding:2px;width:100%}
:host([compact]) .bar{width:var(--cw)}
.track{height:60px}
.seg{gap:4px;color:var(--ink)}
.seg svg{width:21px;height:21px}
.seg .ic{height:25px;display:grid;place-items:center}
.seg .lb{font-size:11px;font-weight:400;line-height:13px;letter-spacing:.06px}
.pw{position:relative;z-index:2;flex:none;width:64px;height:64px}
.pb{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;color:var(--ink);touch-action:none;transition:transform .5s cubic-bezier(.32,.72,0,1),opacity .2s}
.pb svg{width:27px;height:27px}
.pb:focus-visible{outline:2px solid var(--focus,#0a84ff);outline-offset:3px}
:host([open]) .pb{opacity:0;transform:scale(.85)}
.scrim{position:absolute;inset:-4000px;display:none;z-index:9}
:host([open]) .scrim{display:block}
.pop{position:absolute;z-index:10;right:0;bottom:0;min-width:250px;border-radius:34px;corner-shape:superellipse(1.5);transform-origin:calc(100% - 32px) calc(100% - 32px);transform:scale(.26);opacity:0;pointer-events:none;background:rgb(255 255 255/.8);-webkit-backdrop-filter:blur(30px) saturate(2);backdrop-filter:blur(30px) saturate(2);box-shadow:inset 0 1px .5px rgb(255 255 255/.95),inset 0 0 0 .5px rgb(0 0 0/.06),0 24px 60px rgb(0 0 0/.18),0 2px 6px rgb(0 0 0/.08);transition:transform .34s cubic-bezier(.32,.72,0,1),opacity .2s ease .06s}
@supports (color:light-dark(#000,#fff)){.pop{background:light-dark(rgb(255 255 255/.8),rgb(38 38 41/.8));box-shadow:inset 0 1px .5px light-dark(rgb(255 255 255/.95),rgb(255 255 255/.22)),inset 0 0 0 .5px light-dark(rgb(0 0 0/.06),rgb(255 255 255/.12)),0 24px 60px light-dark(rgb(0 0 0/.18),rgb(0 0 0/.55)),0 2px 6px rgb(0 0 0/.08)}}
:host([open]) .pop{transform:none;opacity:1;pointer-events:auto;transition:transform .55s cubic-bezier(.34,1.3,.5,1),opacity .16s ease}
@supports (transition-timing-function:linear(0,1)){:host([open]) .pop{transition:transform .55s linear(0,.07 3%,.26 7%,.55 13%,.8 19%,.96 25%,1.05 31%,1.08 37%,1.07 43%,1.03 52%,1 63%,.993 75%,1),opacity .16s ease}}
.cnt{opacity:0;filter:blur(8px);transition:opacity .15s,filter .2s}
:host([open]) .cnt{opacity:1;filter:none;transition:opacity .22s ease .08s,filter .35s ease .05s}
.menu{display:flex;flex-direction:column;gap:8px;padding:16px 12px}
.mi{display:flex;align-items:center;gap:18px;padding:10px 14px;border-radius:22px;corner-shape:superellipse(1.5);font-size:20px;letter-spacing:-.2px;color:var(--ink);transition:background .15s,transform .2s cubic-bezier(.32,.72,0,1),opacity .15s}
.mi:hover,.mi:focus-visible,.mi.hot{background:rgb(0 0 0/.06)}
@supports (color:light-dark(#000,#fff)){.mi:hover,.mi:focus-visible,.mi.hot{background:light-dark(rgb(0 0 0/.06),rgb(255 255 255/.1))}}
.mi.hot{transform:scale(1.03)}
.mi:active{opacity:.45}
.mi i{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--b,#8e8e93);color:var(--f,#fff);box-shadow:inset 0 1px 1px rgb(255 255 255/.35),inset 0 -1px 2px rgb(0 0 0/.15)}
.mi i svg{width:17px;height:17px}
`;

  const motionMQ = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const darkMQ = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
  // Тема страницы может переключаться не системой, а самим приложением (data-theme, класс,
  // color-scheme в style на <html> или <body>). Следим за этим одним наблюдателем на все бары,
  // иначе бар остаётся в старой теме: тёмная тонировка, тень и белые подписи на светлом фоне.
  const themeBars = new Set();
  let themeMO = null;
  const watchTheme = (el) => {
    themeBars.add(el);
    if (themeMO || typeof MutationObserver !== 'function') return;
    themeMO = new MutationObserver(() => themeBars.forEach((b) => b._onScheme()));
    const opts = { attributes: true, attributeFilter: ['class', 'style', 'data-theme', 'data-mode', 'data-color-scheme', 'theme'] };
    [document.documentElement, document.body].forEach((n) => n && themeMO.observe(n, opts));
  };
  const unwatchTheme = (el) => {
    themeBars.delete(el);
    if (!themeBars.size && themeMO) { themeMO.disconnect(); themeMO = null; }
  };

  class LiquidSegments extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._tabs = [];
      this._i = 0;
      this._drag = null;
      this._ready = false;
      this._s = {
        pos: new Spring(0, 300, 24),
        lift: new Spring(0, 420, 26),
        st: new Spring(0, 500, 40),
        gb: new Spring(0, 360, 24),
        gt: new Spring(0, 420, 18),
        // Сила слипания бар↔кнопка (радиус smooth-min): включается/рвётся щелчком, без зависания в «щипке».
        mk: new Spring(0, 700, 46),
        // Растяжение стеклянной кнопки за пальцем (как .interactive() в iOS): недодемпфированные
        // пружины — после отпускания кнопка возвращается с небольшим отскоком.
        bx: new Spring(0, 320, 15),
        by: new Spring(0, 320, 15),
        vis: new Spring(1, 300, 26),
        oy: new Spring(0, 420, 30),
      };
      this._w = [];
      this._gp = { x: 0, y: 0 };
      this._tc = [];
      this._raf = 0;
      this._last = 0;
      this._ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { this._geo = null; this._onResize && this._onResize(); this._kick(); }) : null;
      // Пересчёт цветов только если они правда поменялись (смена класса на <body> бывает часто).
      this._onScheme = () => {
        if (!this._ready) return;
        const k = this._schemeKey$();
        if (k === this._schemeKey) return;
        this._texDirty = true; this._last$ = {}; this._kick();
      };
    }

    get tabs() { return this._tabs.slice(); }
    set tabs(v) {
      this._tabs = Array.isArray(v) ? v.filter(Boolean).map((t) => ({ ...t, value: String(t.value) })) : [];
      if (this._tabs.length && !this._tabs.some((t) => t.value === this.value)) this._silent(() => this.setAttribute('value', this._tabs[0].value));
      if (this.isConnected) this._render();
    }

    get value() { return this.getAttribute('value'); }
    set value(v) { this.setAttribute('value', String(v)); }

    _upgrade(prop) {
      if (Object.prototype.hasOwnProperty.call(this, prop)) {
        const v = this[prop];
        delete this[prop];
        this[prop] = v;
      }
    }

    connectedCallback() {
      clearTimeout(this._relT);
      if (darkMQ && darkMQ.addEventListener) darkMQ.addEventListener('change', this._onScheme);
      watchTheme(this);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { this._geo = null; this._texDirty = true; this._kick(); });
      this._upgrade('actions');
      this._upgrade('value');
      if (Object.prototype.hasOwnProperty.call(this, 'tabs')) { this._upgrade('tabs'); return; }
      if (!this._tabs.length && this.hasAttribute('tabs')) {
        try { this.tabs = JSON.parse(this.getAttribute('tabs')); return; } catch (e) {}
      }
      this._render();
    }

    disconnectedCallback() {
      if (darkMQ && darkMQ.removeEventListener) darkMQ.removeEventListener('change', this._onScheme);
      unwatchTheme(this);
      this._ro && this._ro.disconnect();
      cancelAnimationFrame(this._raf);
      this._raf = 0;
      clearTimeout(this._lt);
      this._drag = null;
      // не терять контекст сразу: бар могут тут же вставить обратно (экран пересобрали) — тогда он переиспользуется
      clearTimeout(this._relT);
      this._relT = setTimeout(() => { if (!this.isConnected) this._release(); }, 4000);
    }

    attributeChangedCallback(name, oldV, newV) {
      if (oldV === newV || !this._ready || this._mute) return;
      if (name === 'value') this._sync();
      else if (name === 'tabs') { try { this.tabs = JSON.parse(newV); } catch (e) {} }
      else {
        this._geo = null;
        this._texDirty = true;
        this._last$ = {};
        this._attr(name);
      }
    }

    _silent(fn) { this._mute = true; try { fn(); } finally { this._mute = false; } }

    _index() {
      const i = this._tabs.findIndex((t) => t.value === this.value);
      return i < 0 ? 0 : i;
    }

    _liquidHTML() {
      return '<div class="liq" aria-hidden="true"><div class="gl"></div><div class="gp bgl"></div><div class="gp ngl"></div><canvas class="gx"></canvas></div>';
    }

    _release() {
      if (!this._glx) return;
      try { const ext = this._glx.gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); } catch (e) {}
      this._glx = null;
    }

    _wire(bar, track, btn, geoBtn) {
      const sr = this.shadowRoot;
      this._row = sr.querySelector('.row');
      this._liq = sr.querySelector('.liq');
      this._gl = sr.querySelector('.gl');
      this._bgl = sr.querySelector('.bgl');
      this._ngl = sr.querySelector('.ngl');
      this._cv = sr.querySelector('.gx');
      this._ind = sr.querySelector('.ind');
      this._lens = sr.querySelector('.lens');
      this._segs = [...sr.querySelectorAll('.base .seg')];
      this._asegs = [...sr.querySelectorAll('.hi .seg')];
      this._actL = sr.querySelector('.hi');
      this._barEl = bar;
      this._track = track;
      this._btn = geoBtn || btn;
      this._btnIc = [...btn.children];
      this._drag = null;
      clearTimeout(this._lt);
      const sp = this._s;
      sp.pos.k = 300; sp.pos.c = 24;
      for (const k of ['lift', 'st', 'gb', 'gt', 'oy']) sp[k].snap(0);
      const sel = this._index();
      this._w = this._tabs.map((t, k) => (k === sel ? 1 : 0));
      this._geo = null;
      this._sig = '';
      this._last$ = {};
      this._texDirty = true;
      const re = this._glx && this._glCv && this._glx.gl && !this._glx.gl.isContextLost() ? this._glx : null;
      if (re) { this._cv.replaceWith(this._glCv); this._cv = this._glCv; }
      else { this._release(); this._glx = createGL(this._cv); }
      this._glCv = this._cv;
      this._row.classList.toggle('webgl', !!this._glx);
      const cv = this._cv;
      if (!re) cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (cv !== this._cv) return; this._glx = null; this._row.classList.remove('webgl'); this._last$ = {}; this._kick(); });
      if (!re) cv.addEventListener('webglcontextrestored', () => { if (cv !== this._cv) return; this._glx = createGL(cv); this._row.classList.toggle('webgl', !!this._glx); this._texDirty = true; this._last$ = {}; this._geo = null; this._kick(); });
      this._bindTrack(track);
      // Стеклянная кнопка тянется за пальцем с сопротивлением (резина): чем дальше палец,
      // тем сильнее держит. Сторона к пальцу вытягивается, поперёк кнопка чуть сплющивается.
      // Резина для протяжки: вектор к пальцу, длина стремится к M (половина высоты кнопки).
      const pullTo = (dx, dy, M) => { const L = Math.hypot(dx, dy); if (L < 0.01) return [0, 0]; const P = M * (1 - Math.exp(-L / (M * 6))); return [(dx / L) * P, (dy / L) * P]; };
      const pp = (e) => (this._P ? this._P(e) : { x: e.clientX, y: e.clientY });
      btn.addEventListener('pointerdown', (e) => {
        if (e.button > 0) return;
        this._geo = null; this._glowAt(e); this._s.gt.t = 1;
        const p0 = pp(e); this._bp = { x: p0.x, y: p0.y, id: e.pointerId };
        this._s.bx.k = this._s.by.k = 320; this._s.bx.c = this._s.by.c = 22;   // пока держат — плавно за пальцем
        try { btn.setPointerCapture(e.pointerId); } catch (er) {}
        this._kick();
      });
      btn.addEventListener('pointermove', (e) => {
        const b = this._bp;
        if (!b || b.id !== e.pointerId) return;
        const m = (this._geo ? this._geo.btn.h : 55) * BTN_STRETCH;
        const p = pp(e), d = pullTo(p.x - b.x, p.y - b.y, m);
        this._s.bx.t = d[0];
        this._s.by.t = d[1];
        this._glowAt(e);
        this._kick();
      });
      ['pointerup', 'pointerleave', 'pointercancel', 'lostpointercapture'].forEach((ev) => btn.addEventListener(ev, () => {
        this._bp = null; this._s.gt.t = 0; this._s.bx.t = 0; this._s.by.t = 0;
        this._s.bx.k = this._s.by.k = 520; this._s.bx.c = this._s.by.c = 26;   // отпустили — быстрый возврат (≈0,2 с) с лёгким отскоком
        this._kick();
      }));
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
      track.addEventListener('contextmenu', (e) => e.preventDefault());
      if (this._ro) { this._ro.disconnect(); this._ro.observe(this); }
      this._ready = true;
    }

    _measure() {
      // Холст стекла должен вмещать каплю целиком: у широких сегментов (2–3 вкладки) капля,
      // оттянутая за край, выходила за поле в 40 px и срезалась прямой линией — по краям были углы.
      // Вынос капли за дорожку ≈ 0,44 ширины сегмента + тень.
      { const tr = this._track, n = Math.max(this._tabs.length, 1);
        const tw = tr ? (this._R ? this._R(tr) : tr.getBoundingClientRect()).width : 0;
        const mg = Math.max(MARGIN, Math.ceil(0.46 * tw / n + 28));
        if (mg !== this._mg) { this._mg = mg; this._liq.style.inset = `-${mg}px`; } }
      const L = this._liq.getBoundingClientRect();
      const rel = (el) => { const r = el.getBoundingClientRect(); return { x: r.left - L.left, y: r.top - L.top, w: r.width, h: r.height }; };
      const segs = this._segs.map((s) => {
        const ic = [...s.querySelectorAll('.dual svg')].map(rel).find((r) => r.w > 0) || null;
        const lb = s.querySelector('.lb');
        return { ic, lb: lb ? rel(lb) : null, el: lb };
      });
      this._geo = { w: L.width, h: L.height, bar: rel(this._barEl), btn: rel(this._btn), tr: rel(this._track), segs };
      if (this._inR) this._in = Math.round(this._geo.bar.h * this._inR * 2) / 2;
      if (this._glx && L.width && L.height) {
        const cap = this.getAttribute('quality') === 'lite' ? 1.5 : 3;
        const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), cap);
        const W = Math.max(1, Math.round(L.width * dpr)), H = Math.max(1, Math.round(L.height * dpr));
        if (W !== this._cv.width || H !== this._cv.height) { this._cv.width = W; this._cv.height = H; }
        this._cv.style.width = `${W / dpr}px`;
        this._cv.style.height = `${H / dpr}px`;
        this._dpr = dpr;
        const sig = `${W}x${H}|${segs.map((s) => [s.ic && s.ic.x, s.ic && s.ic.y, s.lb && s.lb.x, s.lb && s.lb.y, s.lb && s.lb.w].map((v) => f2(v || 0)).join(',')).join(';')}`;
        if (sig !== this._sig) { this._sig = sig; this._texDirty = true; }
      }
      return this._geo;
    }

    _buildTex() {
      this._texDirty = false;
      const glx = this._glx, g = this._geo;
      if (!glx || !g) return;
      const { gl } = glx;
      const W = this._cv.width, H = this._cv.height, dpr = this._dpr;
      const sv = this.getAttribute('symbol-variant');
      const colors = [getComputedStyle(this._segs[0] || this).color, getComputedStyle(this._asegs[0] || this).color];
      [false, true].forEach((hi, i) => {
        const cv = this._tc[i] || (this._tc[i] = document.createElement('canvas'));
        if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
        const ctx = cv.getContext('2d', { willReadFrequently: true });
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, W, H);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const filled = hi ? sv !== 'outline' : sv === 'fill';
        this._tabs.forEach((t, k) => {
          const s = g.segs[k];
          if (!s) return;
          if (s.ic) drawIcon(ctx, iconFor(t, filled), s.ic, colors[i]);
          if (s.lb && s.el) drawLabel(ctx, s.el, s.lb, colors[i]);
        });
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, glx.tex[i]);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv);
      });
      this._schemeKey = this._schemeKey$();
      const ink = rgba(getComputedStyle(this).color);
      this._col = {
        pill: rgba(getComputedStyle(this._ind).backgroundColor),
        dark: 0.2126 * ink[0] + 0.7152 * ink[1] + 0.0722 * ink[2] > 0.5 ? 1 : 0,
      };
    }

    _schemeKey$() {
      const c = (el) => (el ? getComputedStyle(el).color : '');
      return `${c(this)}|${c(this._segs && this._segs[0])}|${c(this._asegs && this._asegs[0])}|${this._ind ? getComputedStyle(this._ind).backgroundColor : ''}`;
    }

    _var(prop, v) {
      if (!this._row) return;
      if (v == null || v === '') this._row.style.removeProperty(prop);
      else this._row.style.setProperty(prop, v);
    }

    _sync(instant) {
      if (!this._ready) return;
      this._i = this._index();
      this._s.pos.t = this._i;
      if (instant) {
        this._s.pos.snap(this._i);
        this._w = this._tabs.map((t, k) => (k === this._i ? 1 : 0));
      }
      this._asegs.forEach((s, k) => s.classList.toggle('on', k === this._i));
      this._segs.forEach((s, k) => {
        s.classList.toggle('on', k === this._i);
        s.setAttribute('aria-selected', k === this._i ? 'true' : 'false');
        s.tabIndex = -1;
      });
      this._track.setAttribute('aria-activedescendant', `t${this._i}`);
      this._afterSync && this._afterSync();
      this._kick();
    }

    _select(idx, user) {
      if (!this._tabs.length) return;
      idx = clamp(idx, 0, this._tabs.length - 1);
      const tab = this._tabs[idx];
      if (tab.value !== this.value) {
        this._silent(() => this.setAttribute('value', tab.value));
        this._sync();
        if (user) {
          haptic();
          this.dispatchEvent(new CustomEvent('change', { detail: { value: tab.value, index: idx, tab }, bubbles: true, composed: true }));
        }
      } else {
        this._sync();
        if (user) this.dispatchEvent(new CustomEvent('reselect', { detail: { value: tab.value, index: idx, tab }, bubbles: true, composed: true }));
      }
    }

    _glowAt(e) {
      const L = (this._drag && this._drag.l) || this._liq.getBoundingClientRect();
      this._gp.x = e.clientX - L.left;
      this._gp.y = e.clientY - L.top;
    }

    _bindTrack(track) {
      const n = () => this._tabs.length;
      const rect = () => (this._drag && this._drag.r) || track.getBoundingClientRect();
      const segAt = (x) => {
        const r = rect();
        return clamp(Math.floor((x - r.left) / (r.width / n())), 0, n() - 1);
      };
      const rawPos = (x) => {
        const r = rect(), w = (r.width - 2 * this._in) / n();
        return clamp((x - r.left - this._in) / w - 0.5, -0.9, n() - 1 + 0.9);
      };
      const s = this._s;
      const pullY = (dy) => {
        const m = rect().height * 0.26;
        return Math.sign(dy) * m * (1 - 1 / (1 + Math.abs(dy) / 40));
      };
      const end = (e, cancel) => {
        const d = this._drag;
        if (!d || d.id !== e.pointerId) return;
        this._drag = null;
        s.pos.k = 300; s.pos.c = 24;
        s.gb.t = 0;
        s.oy.t = 0;
        s.lift.t = 0;
        if (cancel) { this._sync(); return; }
        // Лёгкий свайп, как в iOS: бросок учитывает скорость, а небольшой сдвиг (≥ 0,2 вкладки)
        // в сторону соседней уже переключает на неё, если палец не тянули обратно.
        let idx = segAt(e.clientX);
        if (d.moved) {
          const pos = clamp(s.pos.t, -0.5, n() - 0.5), v = Date.now() - d.lt > 120 ? 0 : d.v || 0;
          idx = Math.round(clamp(pos, 0, n() - 1));   // где палец; скорость — только для шага на соседнюю (ниже)
          const dp = pos - d.i0, dir = Math.sign(dp);
          if (idx === d.i0 && dir && v * dir > -1.5 && (Math.abs(dp) >= 0.2 || (Math.abs(dp) >= 0.08 && v * dir >= 0.6))) idx = clamp(d.i0 + dir, 0, n() - 1);
        }
        const held = performance.now() - d.t0;
        if (Math.abs(s.pos.x - idx) > 0.3 || held < 220) {
          s.lift.t = 1;
          clearTimeout(this._lt);
          this._lt = setTimeout(() => { s.lift.t = 0; this._kick(); }, Math.max(150, 300 - held));
        }
        this._select(idx, true);
        this._kick();
      };
      track.addEventListener('pointerdown', (e) => {
        if (e.button > 0 || !n() || this._drag) return;
        try { track.setPointerCapture(e.pointerId); } catch (err) {}
        this._geo = null;
        this._drag = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false, v: 0, lt: Date.now(), t0: performance.now(), r: track.getBoundingClientRect(), l: this._liq.getBoundingClientRect() };
        this._glowAt(e);
        clearTimeout(this._lt);
        s.gb.t = 1;
        s.lift.t = 1;
        s.pos.t = segAt(e.clientX);
        this._drag.i0 = s.pos.t; this._drag.lp = s.pos.t;
        this._kick();
      });
      track.addEventListener('pointermove', (e) => {
        const d = this._drag;
        if (!d || d.id !== e.pointerId) return;
        this._glowAt(e);
        if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) {
          d.moved = true;
          s.pos.k = 700; s.pos.c = 46;
        }
        if (d.moved) {
          s.pos.t = rawPos(e.clientX);
          // скорость пальца в вкладках/с (сглаженная) — для броска
          const now = Date.now(), dt = Math.max(now - d.lt, 1) / 1000;
          d.v = 0.5 * (d.v || 0) + 0.5 * ((s.pos.t - d.lp) / dt); d.lp = s.pos.t; d.lt = now;
          s.oy.t = pullY(e.clientY - d.y);
        }
        this._kick();
      });
      track.addEventListener('pointerup', (e) => end(e, false));
      track.addEventListener('pointercancel', (e) => end(e, true));
      track.addEventListener('lostpointercapture', (e) => { if (this._drag && this._drag.id === e.pointerId) end(e, true); });
      track.addEventListener('keydown', (e) => {
        const k = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }[e.key];
        if (k) { e.preventDefault(); this._select(this._i + k, true); }
        else if (e.key === 'Home') { e.preventDefault(); this._select(0, true); }
        else if (e.key === 'End') { e.preventDefault(); this._select(n() - 1, true); }
      });
    }

    _kick() {
      if (this._raf || !this._ready || !this.isConnected) return;
      this._last = performance.now();
      this._raf = requestAnimationFrame((t) => this._loop(t));
    }

    _loop(t) {
      this._raf = 0;
      if (!this.isConnected) return;
      const s = this._s;
      const dt = clamp((t - this._last) / 1000, 0, 1 / 30);
      this._last = t;
      let active = false;
      const ov = this.getAttribute('variant') === 'overlay';
      if (motionMQ.matches) {
        Object.values(s).forEach((sp) => sp.snap(sp.t));
        this._w = this._tabs.map((x, k) => (k === this._i ? 1 : 0));
      } else {
        const lifted = clamp(s.lift.x, 0, 1);
        s.st.t = this._drag && this._drag.moved ? clamp(Math.abs(s.pos.v) * 0.035, 0, 0.22) * lifted : 0;
        for (let i = 0; i < 2; i++) Object.values(s).forEach((sp) => { if (sp.step(dt / 2)) active = true; });
        if (ov) {
          const a = 1 - Math.exp(-dt / 0.07);
          this._w = this._tabs.map((x, k) => {
            const target = k === this._i ? 1 : 0, w = this._w[k] == null ? target : this._w[k];
            if (Math.abs(target - w) < 0.003) return target;
            active = true;
            return w + (target - w) * a;
          });
        }
      }
      this._paint();
      if (active || this._drag || this._bp) this._raf = requestAnimationFrame((tt) => this._loop(tt));
    }

    _paint() {
      const g = this._geo || this._measure();
      if (!g.w || !g.h) { this._geo = null; return; }
      if (this._glx && this._texDirty) this._buildTex();
      const s = this._s, n = Math.max(this._tabs.length, 1), tr = g.tr, inset = this._in, bar = g.bar;
      const segW = Math.max(0, (tr.w - 2 * inset) / n);
      const x = s.pos.x;
      let vis = x, eL = 0, eR = 0;
      if (x < 0) { const o = rubber(-x); vis = -o; eL = o * segW * 0.6; }
      else if (x > n - 1) { const o = rubber(x - n + 1); vis = n - 1 + o; eR = o * segW * 0.6; }
      const lift = clamp(s.lift.x, 0, 1.2), L01 = clamp(lift, 0, 1), st = s.st.x;
      const pullMax = tr.h * 0.26, q = pullMax ? clamp(s.oy.x / pullMax, -1.3, 1.3) : 0, aq = Math.abs(q);
      const jx = q < 0 ? 1 - 0.06 * aq : 1 + 0.03 * aq, jy = q < 0 ? 1 + 0.1 * aq : 1 - 0.05 * aq;
      const ox = bar.x + bar.w / 2, oy = bar.y + bar.h;
      const J = (r) => ({ x: ox + (r.x - ox) * jx, y: oy + (r.y - oy) * jy, w: r.w * jx, h: r.h * jy });
      const restH = Math.max(0, tr.h - 2 * inset), liftH = bar.h * LIFT_H;
      const lh = mix(restH, liftH, lift) * (1 - 0.3 * st);
      const lw = mix(segW, Math.max(segW * LIFT_W, liftH * DROP_AR), lift) * (1 + st);
      const lcx = tr.x + inset + vis * segW + segW / 2, lcy = tr.y + tr.h / 2;
      const Lu = { x: lcx - lw / 2, y: lcy - lh / 2, w: lw, h: lh };
      const Lr = J(Lu);
      const B = J({ x: bar.x - eL, y: bar.y, w: bar.w + eL + eR, h: bar.h });
      const btn = g.btn, gt = s.gt.x, v = clamp(s.vis.x, 0, 1.2);
      // Кнопка как .interactive() в iOS 26 (замерено по видео с iPhone): при касании набухает,
      // при протяжке — овал, повёрнутый к пальцу (вдоль +12 %, поперёк −19 %, объём почти тот же),
      // центр смещается к пальцу примерно на 1/6 диаметра. Отпустил — быстрый возврат с проседанием.
      const rx = s.bx.x, ry = s.by.x, pl = Math.hypot(rx, ry);
      const tq = Math.min(pl / (Math.max(btn.h, 1) * BTN_STRETCH), 1.15);
      const sw0 = Math.max(0.5, 1 + BTN_SWELL * gt), sw = sw0 * v;
      const bcx = btn.x + btn.w / 2, bcy = btn.y + btn.h / 2;
      const E = { cx: bcx + rx * BTN_FOLLOW, cy: bcy + ry * BTN_FOLLOW, a: (btn.w / 2) * sw * (1 + 0.06 * tq), b: (btn.h / 2) * sw * (1 - 0.09 * tq), ang: pl > 0.01 ? Math.atan2(ry, rx) : 0 };
      if (this._btnIc) {
        const ix = rx * BTN_FOLLOW, iy = ry * BTN_FOLLOW, sc = 1 + (sw0 - 1) * 0.7;
        const tf = Math.abs(ix) + Math.abs(iy) > 0.05 || Math.abs(sc - 1) > 0.002 ? `translate(${f2(ix)}px,${f2(iy)}px) scale(${sc.toFixed(4)})` : '';
        if (tf !== this._last$.btf) { this._last$.btf = tf; this._btnIc.forEach((el) => { el.style.transform = tf; }); }
      }
      const hasC = v > 0.04 && E.a > 0.25 && E.b > 0.25 && btn.w > 0;
      const C = hasC ? { x: E.cx - E.a, y: E.cy - E.b, w: 2 * E.a, h: 2 * E.b } : { x: 0, y: 0, w: 0, h: 0 };
      const union = L01 > 0.01;
      const pieces = [];
      let br = null;
      // Перемычка (слипание) бар↔кнопка — по линии центров, в любом направлении: тянешь кнопку
      // вниз или вбок — перемычка вытягивается «ниточкой» и рвётся. Кнопку заменяет вписанный
      // в овал круг, касающийся его в точке на этой линии, — поэтому между перемычкой и овалом нет щели.
      let mkT = 0;
      if (hasC) {
        const r1 = B.h / 2, ax = B.x + B.w - r1, ay = B.y + r1;
        const dx = E.cx - ax, dy = E.cy - ay, D = Math.hypot(dx, dy);
        if (D > 0.5 && dx > 0) {
          const th = Math.atan2(dy, dx) - E.ang, c2 = Math.cos(th) ** 2, s2 = 1 - c2;
          const rT = (E.a * E.b) / Math.sqrt(E.b * E.b * c2 + E.a * E.a * s2);
          const rho = Math.min(rT, ((E.b * E.b) / E.a) * c2 + E.b * s2);
          // Слипание с гистерезисом: срастаются, когда зазор < 0,3 радиуса слипания, рвутся при > 0,42 —
          // перемычка не «висит» в тонком защемлённом виде (там она дала бы острый крестик).
          const gapN = D - r1 - rT, K = this._spacing * 1.8;
          if (gapN < K * 0.3) this._mOn = true; else if (gapN > K * 0.42) this._mOn = false;
          mkT = this._mOn ? clamp(gt, 0, 1) : 0;
          const ms = clamp(1 - gapN / this._spacing, 0, 1) * clamp(s.mk.x, 0, 1);
          const fl = fillet(0, r1, D - rT + rho, rho, ms);
          if (fl) br = { ax, ay, c: dx / D, s: dy / D, Fx: fl.Fx, Fy: fl.Fy, Rn: fl.Rn, t1x: fl.t1x, t2x: fl.t2x };
        }
      }
      if (s.mk.t !== mkT) s.mk.t = mkT;
      // Размытие под кнопкой и перемычкой — отдельные элементы (овал под любым углом без масок-заплаток).
      { const bs = hasC ? `${f2(E.cx)},${f2(E.cy)},${f2(E.a)},${f2(E.b)},${E.ang.toFixed(4)}` : '';
        if (bs !== this._last$.bgl && this._bgl) {
          this._last$.bgl = bs; const st = this._bgl.style;
          if (!hasC) st.display = 'none';
          else { st.display = 'block'; st.width = `${f2(2 * E.a)}px`; st.height = `${f2(2 * E.b)}px`;
            st.transform = `translate(${f2(E.cx)}px,${f2(E.cy)}px) rotate(${E.ang.toFixed(4)}rad) translate(${f2(-E.a)}px,${f2(-E.b)}px)`; } }
        const ns = br ? `${f2(br.ax)},${f2(br.ay)},${br.c.toFixed(4)},${br.s.toFixed(4)},${f2(br.Fx)},${f2(br.Fy)},${f2(br.Rn)},${f2(br.t1x)},${f2(br.t2x)}` : '';
        if (ns !== this._last$.ngl && this._ngl) {
          this._last$.ngl = ns; const st = this._ngl.style;
          if (!br) st.display = 'none';
          else {
            const w = Math.max(0, br.t2x - br.t1x) + 2, fy = br.Fy, cxl = br.Fx - br.t1x + 1;
            const g1 = (cy) => `radial-gradient(circle ${f2(br.Rn)}px at ${f2(cxl)}px ${f2(cy)}px,transparent calc(${f2(br.Rn)}px - .5px),#000 calc(${f2(br.Rn)}px + .5px))`;
            st.display = 'block'; st.width = `${f2(w)}px`; st.height = `${f2(2 * fy + 2)}px`;
            st.transform = `translate(${f2(br.ax)}px,${f2(br.ay)}px) rotate(${Math.atan2(br.s, br.c).toFixed(4)}rad) translate(${f2(br.t1x - 1)}px,${f2(-fy - 1)}px)`;
            st.webkitMaskImage = st.maskImage = `${g1(0)},${g1(fy + 1)}`;
            st.webkitMaskPosition = st.maskPosition = `0px 1px,0px ${f2(fy)}px`;
            st.webkitMaskSize = st.maskSize = `${f2(w)}px ${f2(fy + 1)}px,${f2(w)}px ${f2(fy + 1)}px`;
          } } }
      // Маска размытого стекла бара — бар и капля (кнопка и перемычка — свои элементы выше),
      // только целые слои: без clip-path (мерцал) и без вычитаний (давали швы).
      const layers = [];
      capLayers(B, layers);
      if (union) capLayers(Lr, layers);
      const mk = layers.map((l) => `${l[0]}|${l[5] || ''}:${f2(l[1])},${f2(l[2])},${f2(l[3])},${f2(l[4])}`).join(';');
      if (mk !== this._last$.mk) {
        this._last$.mk = mk;
        const top = layers.slice().reverse();
        const ops = top.map((l) => l[5] || 'add');
        const WK = { add: 'source-over', intersect: 'source-in' };
        const st$ = this._gl.style;
        st$.webkitMaskImage = st$.maskImage = top.map((l) => l[0]).join(',');
        st$.webkitMaskPosition = st$.maskPosition = top.map((l) => `${f2(l[1])}px ${f2(l[2])}px`).join(',');
        st$.webkitMaskSize = st$.maskSize = top.map((l) => `${f2(l[3])}px ${f2(l[4])}px`).join(',');
        st$.maskComposite = ops.join(',');
        st$.webkitMaskComposite = ops.map((o) => WK[o]).join(',');
      }
      if (this._glx) this._draw({ B, br, Lr, C: hasC ? C : null, E: hasC ? E : null, pieces, lift: L01, union, jx, jy, ox, oy, tr, segW, n });
      else this._fallback(Lu, L01, tr);
    }

    _draw(f) {
      const { gl, u } = this._glx;
      const W = this._cv.width, H = this._cv.height, dpr = this._dpr || 1;
      const col = this._col || { pill: [0.56, 0.56, 0.58, 0.15], dark: 0 };
      gl.viewport(0, 0, W, H);
      gl.uniform2f(u.uRes, W / dpr, H / dpr);
      gl.uniform1f(u.uDpr, dpr);
      gl.uniform4f(u.uBar, f.B.x, f.B.y, f.B.w, f.B.h);
      // Тонировка стекла (раньше была фоном .gl в CSS): теперь её рисует шейдер, чтобы капля её преломляла.
      // Тёмная тема — светло-серая дымка, как стекло iOS на тёмном (светлее чёрной страницы),
      // поэтому «таблетка» (страница) в капле тёмная, а стекло вокруг неё серое.
      const tc = col.dark ? [96, 96, 102, 0.42] : [250, 250, 252, 0.6];
      gl.uniform4f(u.uTint, (tc[0] / 255) * tc[3], (tc[1] / 255) * tc[3], (tc[2] / 255) * tc[3], tc[3]);
      gl.uniform4f(u.uLens, f.Lr.x, f.Lr.y, Math.max(f.Lr.w, 0.01), Math.max(f.Lr.h, 0.01));
      gl.uniform1f(u.uLensE, 1 + (LENS_E - 1) * f.lift);
      const E = f.E;
      if (E) { gl.uniform4f(u.uBtn, E.cx, E.cy, E.a, E.b); gl.uniform4f(u.uBtnR, Math.cos(E.ang), Math.sin(E.ang), 0, 0); }
      else { gl.uniform4f(u.uBtn, 0, 0, 0, 0); gl.uniform4f(u.uBtnR, 1, 0, 0, 0); }
      gl.uniform4f(u.uJ, f.jx, f.jy, f.ox, f.oy);
      const br = f.br;
      gl.uniform4f(u.uBrA, br ? br.Fx : 0, 0, br ? br.Fy : 0, br ? br.Rn : 0);
      gl.uniform4f(u.uBrC, br ? br.ax : 0, br ? br.ay : 0, br ? br.c : 1, br ? br.s : 0);
      gl.uniform4f(u.uBrB, 0, 0, 0, this._spacing * 1.8 * clamp(this._s.mk.x, 0, 1));   // перемычку рисует smooth-min (w — его радиус); в покое 0 — формы не трогаем
      gl.uniform1f(u.uLift, f.lift);
      gl.uniform1f(u.uUnion, f.union ? 1 : 0);
      const lite = this.getAttribute('quality') === 'lite', dm = this.getAttribute('dispersion');
      gl.uniform1f(u.uMag, MAG);
      gl.uniform2f(u.uEdge, EDGE_W, EDGE_K);
      gl.uniform1f(u.uLip, EDGE_LIP);
      gl.uniform1f(u.uDisp, lite || dm === 'none' ? 0 : DISP);
      gl.uniform1f(u.uWarm, dm === 'warm' ? 1 : 0);
      gl.uniform1f(u.uDark, col.dark);
      gl.uniform4f(u.uPill, col.pill[0], col.pill[1], col.pill[2], col.pill[3]);
      gl.uniform3f(u.uGlow, this._gp.x, this._gp.y, clamp(Math.max(this._s.gb.x, this._s.gt.x), 0, 1));
      const ov = this.getAttribute('variant') === 'overlay';
      gl.uniform4f(u.uSeg, f.tr.x + this._in, Math.max(f.segW, 1), f.n, ov ? 1 : 0);
      const Wt = this._glx.W;
      Wt.fill(0);
      for (let k = 0; k < Math.min(8, this._w.length); k++) Wt[k] = this._w[k];
      gl.uniform1fv(u.uW, Wt);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    _fallback(Lu, lift, tr) {
      const left = Lu.x - tr.x, top = Lu.y - tr.y, w = Lu.w, h = Lu.h;
      const box = `${f2(left)},${f2(top)},${f2(w)},${f2(h)}`;
      if (box !== this._last$.box) {
        this._last$.box = box;
        for (const el of [this._ind, this._lens]) {
          el.style.left = `${f2(left)}px`;
          el.style.top = `${f2(top)}px`;
          el.style.width = `${f2(w)}px`;
          el.style.height = `${f2(h)}px`;
        }
        this._actL.style.clipPath = this.getAttribute('variant') === 'overlay' ? 'none' : `inset(${f2(top)}px ${f2(tr.w - left - w)}px ${f2(tr.h - top - h)}px ${f2(left)}px round ${f2(Math.min(h, w) / 2)}px)`;
      }
      const lv = lift.toFixed(2);
      if (lv !== this._last$.lv) { this._last$.lv = lv; this._track.style.setProperty('--lift', lv); this._lens.classList.toggle('on', lift > 0.01); }
    }

    _segHTML(renderLabel) {
      const base = this._tabs.map((t, k) => `<div class="seg" role="tab" id="t${k}" aria-label="${esc(t.title)}">${renderLabel(t)}</div>`).join('');
      const act = this._tabs.map((t) => `<div class="seg">${renderLabel(t)}</div>`).join('');
      return `<div class="layer base">${base}</div><div class="layer hi" aria-hidden="true">${act}</div>`;
    }
  }

  class GlassTabBar extends LiquidSegments {
    static get observedAttributes() { return ['value', 'tabs', 'variant', 'active-tint', 'inactive-tint', 'bar-tint', 'height', 'padding', 'symbol-variant', 'theme', 'no-action', 'max-width', 'dispersion', 'quality']; }

    _render() {
      const tabs = this._tabs;
      // Отступ индикатора от края плашки — доля её высоты (как в ките Apple: ≈ 6.9% видимого).
      this._inR = IND_INSET;
      this._in = 55 * IND_INSET;
      this._spacing = 10;
      applyCSS(this.shadowRoot, GLASS_CSS);
      const html = `
<div class="edge" part="edge"></div>
<div class="row" part="row">
  ${this._liquidHTML()}
  <div class="bar fg" part="bar">
    <div class="track" role="tablist" tabindex="0" aria-orientation="horizontal">
      <div class="ind" part="indicator"></div>
      ${this._segHTML((t) => `${dualIcon(t.icon, t.outlineIcon)}<span class="lb">${esc(t.title)}</span>`)}
      <div class="lens" part="lens"></div>
    </div>
  </div>
  <button class="act" part="action" type="button" aria-label="Action">
    ${tabs.map((t, k) => `<span class="ai" data-k="${k}">${icon(t.actionIcon)}</span>`).join('')}
  </button>
</div>`;
      const keep = canAdopt ? null : this.shadowRoot.querySelector('style');
      this.shadowRoot.innerHTML = html;
      if (keep) this.shadowRoot.prepend(keep);
      const sr = this.shadowRoot;
      this._ais = [...sr.querySelectorAll('.ai')];
      this._act = sr.querySelector('button.act');
      this._wire(sr.querySelector('.bar'), sr.querySelector('.track'), this._act);
      this._act.addEventListener('click', () => {
        const tab = this._tabs[this._i];
        if (tab) this.dispatchEvent(new CustomEvent('action', { detail: { value: tab.value, index: this._i, tab }, bubbles: true, composed: true }));
      });
      ['active-tint', 'inactive-tint', 'bar-tint', 'height', 'padding', 'max-width'].forEach((a) => this._attr(a));
      this._sync(true);
    }

    _afterSync() {
      this._ais.forEach((a, k) => a.classList.toggle('on', k === this._i));
      const t = this._tabs[this._i];
      if (t) this._act.setAttribute('aria-label', t.actionLabel || `${t.title} action`);
    }

    _attr(name) {
      const map = { 'active-tint': '--tint', 'inactive-tint': '--muted', 'bar-tint': '--bar-tint', height: '--h', padding: '--pad', 'max-width': '--max' };
      const prop = map[name];
      if (prop) {
        const v = this.getAttribute(name);
        this._var(prop, v && /^\d+(\.\d+)?$/.test(v) ? `${v}px` : v);
      }
      this._kick();
    }
  }

  class ProminentTabBar extends LiquidSegments {
    static get observedAttributes() { return ['value', 'tabs', 'symbol', 'open', 'bar-tint', 'symbol-variant', 'theme', 'hold-delay', 'dispersion', 'quality']; }

    constructor() {
      super();
      this._actions = [];
      this._onKey = (e) => { if (e.key === 'Escape') this.close(); };
      this._onResize = () => this._layout();
    }

    get actions() { return this._actions.slice(); }
    set actions(v) { this._actions = Array.isArray(v) ? v.filter(Boolean) : []; if (this._ready) this._menu(); }

    get open() { return this.hasAttribute('open'); }
    set open(v) { this.toggleAttribute('open', !!v); }
    show() { this.open = true; }
    close() { this.open = false; }

    disconnectedCallback() {
      super.disconnectedCallback();
      document.removeEventListener('keydown', this._onKey);
      clearTimeout(this._ht);
      this._scrub = null;
    }

    _render() {
      this._in = 3;
      this._spacing = 10;
      applyCSS(this.shadowRoot, PROM_CSS);
      const html = `
<div class="row" part="row">
  ${this._liquidHTML()}
  <div class="wrap fg">
    <div class="bar" part="bar">
      <div class="track" role="tablist" tabindex="0" aria-orientation="horizontal">
        <div class="ind" part="indicator"></div>
        ${this._segHTML((t) => `<div class="ic">${dualIcon(t.icon, t.outlineIcon)}</div><span class="lb">${esc(t.title)}</span>`)}
        <div class="lens" part="lens"></div>
      </div>
    </div>
  </div>
  <div class="pw">
    <button class="pb" part="button" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="${esc(this.getAttribute('label') || 'More')}">${icon(this.getAttribute('symbol') || 'plus.thin')}</button>
    <div class="scrim"></div>
    <div class="pop" part="popover" role="dialog"><div class="cnt"><slot name="popover"><div class="menu" role="menu"></div></slot></div></div>
  </div>
</div>`;
      const keep = canAdopt ? null : this.shadowRoot.querySelector('style');
      this.shadowRoot.innerHTML = html;
      if (keep) this.shadowRoot.prepend(keep);
      const sr = this.shadowRoot;
      this._pb = sr.querySelector('.pb');
      this._wire(sr.querySelector('.bar'), sr.querySelector('.track'), this._pb, sr.querySelector('.pw'));
      this._bindScrub(this._pb);
      sr.querySelector('.scrim').addEventListener('pointerdown', (e) => { e.preventDefault(); this.close(); });
      this._menu();
      this._attr('bar-tint');
      this._layout();
      this._sync(true);
      this._openState(true);
    }

    _items() {
      const own = [...this.shadowRoot.querySelectorAll('.mi')];
      if (own.length && this.shadowRoot.querySelector('slot[name=popover]').assignedElements().length === 0) return own;
      const out = [];
      this.querySelectorAll('[slot=popover]').forEach((root) => {
        const list = root.querySelectorAll('[data-menu-item], [role=menuitem], button, a[href]');
        (list.length ? list : [root]).forEach((el) => out.push(el));
      });
      return out;
    }

    _hot(el) {
      if (this._hotEl === el) return;
      if (this._hotEl) { this._hotEl.classList.remove('hot'); this._hotEl.removeAttribute('data-hot'); }
      this._hotEl = el;
      if (el) { el.classList.add('hot'); el.setAttribute('data-hot', ''); haptic(); }
    }

    _bindScrub(pb) {
      const hit = (x, y) => this._items().find((el) => {
        const r = el.getBoundingClientRect();
        return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      }) || null;
      const begin = () => {
        if (!this._scrub || this._scrub.on) return;
        this._scrub.on = true;
        clearTimeout(this._ht);
        haptic();
        this.show();
      };
      pb.addEventListener('pointerdown', (e) => {
        if (e.button > 0 || this.open) return;
        try { pb.setPointerCapture(e.pointerId); } catch (err) {}
        this._scrub = { id: e.pointerId, x: e.clientX, y: e.clientY, on: false };
        const delay = Number(this.getAttribute('hold-delay')) || 300;
        clearTimeout(this._ht);
        this._ht = setTimeout(begin, delay);
      });
      pb.addEventListener('pointermove', (e) => {
        const sc = this._scrub;
        if (!sc || sc.id !== e.pointerId) return;
        if (!sc.on && Math.hypot(e.clientX - sc.x, e.clientY - sc.y) > 10) begin();
        if (sc.on) this._hot(hit(e.clientX, e.clientY));
      });
      const finish = (e, cancel) => {
        const sc = this._scrub;
        if (!sc || sc.id !== e.pointerId) return;
        clearTimeout(this._ht);
        this._scrub = null;
        if (!sc.on) return;
        this._skipClick = true;
        const el = cancel ? null : hit(e.clientX, e.clientY);
        this._hot(null);
        if (el) el.click();
      };
      pb.addEventListener('pointerup', (e) => finish(e, false));
      pb.addEventListener('pointercancel', (e) => finish(e, true));
      pb.addEventListener('click', () => {
        if (this._skipClick) { this._skipClick = false; return; }
        haptic();
        this.show();
      });
      pb.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); this.show(); }
      });
    }

    _menu() {
      const m = this.shadowRoot.querySelector('.menu');
      if (!m) return;
      m.innerHTML = this._actions.map((a, k) => `<button class="mi" type="button" role="menuitem" data-k="${k}"><i>${icon(a.icon)}</i><span>${esc(a.title)}</span></button>`).join('');
      m.querySelectorAll('.mi').forEach((b) => {
        const a = this._actions[+b.dataset.k];
        const i = b.querySelector('i');
        if (a.background) i.style.setProperty('--b', a.background);
        if (a.color) i.style.setProperty('--f', a.color);
        b.addEventListener('click', () => {
          this.close();
          this.dispatchEvent(new CustomEvent('action', { detail: { action: a, index: +b.dataset.k }, bubbles: true, composed: true }));
        });
      });
      m.addEventListener('keydown', (e) => {
        const items = [...m.querySelectorAll('.mi')];
        const i = items.indexOf(this.shadowRoot.activeElement);
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          const j = (i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
          items[j] && items[j].focus();
        }
      });
    }

    _layout() {
      if (!this._ready) return;
      const n = this._tabs.length;
      const c = n <= 2 || this.clientWidth >= 700;
      if (c !== this.hasAttribute('compact')) { this.toggleAttribute('compact', c); this._geo = null; }
      this.shadowRoot.querySelector('.bar').style.setProperty('--cw', `${n * 90 + 4}px`);
    }

    _openState(silent) {
      const o = this.open;
      this._pb.setAttribute('aria-expanded', o ? 'true' : 'false');
      this._s.vis.t = o ? 0 : 1;
      this._kick();
      if (o) {
        document.addEventListener('keydown', this._onKey);
        if (!this._scrub) setTimeout(() => { const f = this._items()[0]; f && f.focus && f.focus({ preventScroll: true }); }, 60);
      } else {
        document.removeEventListener('keydown', this._onKey);
        this._hot(null);
        if (!silent && this.shadowRoot.activeElement && this.shadowRoot.activeElement !== this._pb) this._pb.focus({ preventScroll: true });
      }
      if (!silent) this.dispatchEvent(new CustomEvent(o ? 'open' : 'close', { bubbles: true, composed: true }));
    }

    _attr(name) {
      if (name === 'open') return this._openState();
      if (name === 'symbol') { this._pb.innerHTML = icon(this.getAttribute('symbol') || 'plus.thin'); return; }
      if (name === 'bar-tint') this._var('--bar-tint', this.getAttribute('bar-tint'));
      this._kick();
    }
  }

  if (!customElements.get('glass-tab-bar')) customElements.define('glass-tab-bar', GlassTabBar);
  if (!customElements.get('prominent-tab-bar')) customElements.define('prominent-tab-bar', ProminentTabBar);
  window.GlassTabIcons = { fill: ICONS, outline: OUTLINE };
})();
