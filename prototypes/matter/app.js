(() => {
  const $ = s => document.querySelector(s), app = $('#app'), bar = $('#bar');
  const G = 9, X = 16, TABS = ['today', 'pockets', 'rhythm'];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
  const fmt = n => (n < 0 ? '−' : '') + String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
  const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.keys(ICO).map(k => `<symbol id="i-${k}" viewBox="0 0 256 256"><path d="${ICO[k]}"/></symbol>`).join('')}</svg>`);
  const el = (h, p) => { const t = document.createElement('template'); t.innerHTML = h.trim(); const e = t.content.firstChild; p.appendChild(e); return e; };
  const buzz = n => { try { navigator.vibrate && navigator.vibrate(n || 8); } catch (e) {} };
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const plural = (n, a, b, c) => (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? b : c);

  const DAYS = 13;
  const S = {
    tab: 'today', pad: null, sheet: false, min: null, ops: Q.ops, undo: null, checked: false, pull: null, swipe: 0, sheetY: null,
    life: 118300, fam: 24000, save: 41000, joy: 12400, shown: 0, marks: {}
  };
  const mt = new Matter($('#gl'));
  if (!mt.ok) app.classList.add('nogl');

  const now = () => (S.min == null ? Date.now() : +Q.today + S.min * 6e4);
  const isLife = o => Q.cat[o.c].pocket !== 'joy';
  const sum = a => { let s = 0; for (const o of a) s += o.a; return s; };
  let base = null, ver = 0;
  const stale = () => { base = null; ver++; };
  function data() {
    if (base) return base;
    const n = now(), d = +Q.day0(n), t = S.ops.filter(o => o.d === d && o.t <= n).sort((a, b) => b.t - a.t), life = t.filter(isLife), spent = sum(life);
    return (base = { n, t, life, spent, joy: sum(t) - spent, m: Q.mins(n), pr: Q.predict(S.ops, n) });
  }
  function money() {
    const b = data(), P = S.pull, D = S.pad; let c = null, a = 0;
    if (P && P.kind === 'cat') { c = P.c; a = P.a; } else if (D && D.dir === 'out') { c = D.cat; a = +D.str || 0; }
    const j = c && Q.cat[c].pocket === 'joy', spent = b.spent + (c && !j ? a : 0), limit = Math.round(S.life / DAYS / 10) * 10;
    return { t: b.t, spent, joy: S.joy - b.joy - (j ? a : 0), limit, left: limit - spent, life: S.life - spent, next: Math.max(0, Math.round((S.life - spent) / (DAYS - 1) / 10) * 10) };
  }

  const binds = [];
  const bind = (e, slot, scr) => { e.classList.add('at'); binds.push({ e, slot, scr, w: -1, h: -1, x: NaN, y: NaN }); return e; };
  const sec = Object.fromEntries(['today', 'pockets', 'rhythm', 'pad'].map(k => [k, { e: $('#' + k), o: k === 'today' ? 1 : 0, to: k === 'today' ? 1 : 0, x: 0, xt: 0, so: '', sx: '', sd: '' }]));

  bind($('#hero'), 0, 'today').dataset.act = 'hero';
  const chips = [1, 2, 3].map(i => { const b = bind(el('<button class="chip" data-act="chip"></button>', sec.today.e), i, 'today'); b.dataset.i = i - 1; return b; });
  const tiles = Q.CATS.map((c, i) => { const b = bind(el(`<button class="tile" data-act="tile" data-c="${c.id}">${ic(c.ic)}<span>${c.n}</span></button>`, sec.today.e), 4 + i, 'today'); b.dataset.slot = 4 + i; return b; });

  const PK = [['life', 'На жизнь', null, 0], ['joy', 'Радость', 'hamburger', 5], ['fam', 'Близким', 'hand-heart', 7], ['save', 'Накопления', 'plant', 6]];
  const pk = {};
  PK.forEach(([id, n, i, slot]) => { pk[id] = bind(el(`<button class="pk${id === 'life' ? ' big' : ''}" data-act="pocket" data-p="${id}">${i ? ic(i) : ''}<span><span class="n">${n}</span><br><span class="a"></span></span>${id === 'life' ? '<span class="d"></span>' : ''}</button>`, sec.pockets.e), slot, 'pockets'); });
  bind(el(`<div class="owe"><span>Мне должны</span><b>14\u202f000</b><span>Я должен</span><b>45\u202f000</b></div>`, sec.pockets.e), 4, 'pockets');

  const heat = bind(el('<div class="heat"><svg></svg></div>', sec.rhythm.e), 0, 'rhythm');
  const ins = bind(el('<button class="ins" data-act="ins"></button>', sec.rhythm.e), 1, 'rhythm');
  const HS = [4, 7, 5, 6];
  const hb = Q.HABITS.map((h, i) => ({
    h, card: bind(el(`<div class="hb"><span class="n">${h.n}</span><span class="v"></span><span class="dots"></span></div>`, sec.rhythm.e), HS[i], 'rhythm'),
    ok: bind(el(`<button class="ok" data-act="habit" data-i="${i}" aria-label="${h.n}">${ic('check')}</button>`, sec.rhythm.e), 8 + i, 'rhythm')
  }));

  const KEYS = ['1', '2', '3', '<', '4', '5', '6', '7', '8', '9', '000', '0'];
  const ph = bind(el('<div class="hero" data-hit data-act="padhero"><span class="cap"></span><span class="num"><span></span><i>₸</i></span><div class="picks"></div><div class="body split"></div></div>', sec.pad.e), 0, 'pad');
  KEYS.forEach((k, i) => { const b = bind(el(`<button class="key" data-act="key" data-k="${k}" aria-label="${k === '<' ? 'Стереть' : k}">${k === '<' ? ic('backspace') : k}</button>`, sec.pad.e), 1 + i, 'pad'); b.dataset.slot = 1 + i; });
  const ent = bind(el(`<button class="key ent" data-act="enter" aria-label="Записать">${ic('check')}</button>`, sec.pad.e), 13, 'pad');

  $('#hBody').innerHTML = `<span class="days">${'<i></i>'.repeat(DAYS)}</span><em></em>`; $('#hBite').innerHTML = '<span></span><b></b>';
  const D = { L: $('#hdL'), R: $('#hdR'), cap: $('#hCap'), num: $('#hNum'), body: $('#hBody'), days: $('.days'), d0: $('.days i'), em: $('#hBody em'), bite: $('#hBite'), rows: $('#hBite span'), sp: $('#hBite b'), sheet: $('#sheet'), list: $('#list'), pull: $('#pull'), pb: [...document.querySelectorAll('#pull i')], pn: $('#pull span'), rule: $('#pull canvas'),
    la: pk.life.querySelector('.a'), ld: pk.life.querySelector('.d'), ja: pk.joy.querySelector('.a'), fa: pk.fam.querySelector('.a'), sa: pk.save.querySelector('.a'),
    pc: ph.querySelector('.cap'), pv: ph.querySelector('.num>span'), pm: ph.querySelector('.num'), pp: ph.querySelector('.picks'), ps: ph.querySelector('.split') };
  hb.forEach(q => { q.v = q.card.querySelector('.v'); q.d = q.card.querySelector('.dots'); });
  const set = (e, h) => { if (e._h !== h) { e._h = h; e.innerHTML = h; } };
  const txt = (e, h) => { if (e._t !== h) { e._t = h; e.textContent = h; } };
  const sty = (e, k, v) => { const c = e._s || (e._s = {}); if (c[k] !== v) { c[k] = v; e.style[k] = v; } };
  const cls = (e, v) => { if (e._c !== v) { e._c = v; e.className = v; } };

  let W = 390, H = 844, top = 100, bot = 750, box = { left: 0, top: 0 };
  function measure() {
    const r = box = app.getBoundingClientRect(), cs = getComputedStyle($('#hd'));
    W = r.width; H = r.height; top = parseFloat(cs.top) + 48;
    const b = bar.getBoundingClientRect(), pb = parseFloat(getComputedStyle(bar).paddingBottom) || 23;
    bot = H - pb - 58 - 12; if (b.height > 40 && b.height < 160) bot = H - b.height - 12;
    mt.size(W, H);
    $('#sheet').style.height = H - top + 'px';
  }

  const hide = (x, y) => ({ x: x ?? W / 2 - 20, y: y ?? bot - 60, w: 40, h: 40, r: 20, o: 0 });
  const sheetSlot = () => ({ x: 0, y: S.sheetY != null ? S.sheetY : S.sheet ? top : H + 12, w: W, h: H - top + 80, r: 38, glow: .06, o: 1 });
  const heroGlow = m => ({ glow: .62, tone: m.left < 0 ? 2 : clamp(m.spent / m.limit, 0, 1) * .95 });
  function heroRect(h, m, hd = 172) {
    const w = W - 2 * X, f = clamp(m.spent / m.limit, 0, 1), headH = Math.min(hd, h * (hd > 172 ? .62 : .5)), bw = w * f;
    return { x: X, y: top, w, h, r: 36, ...heroGlow(m), eat: bw > 14 ? { x: X + w - bw, y: top + headH, w: bw, h: h - headH, r: 26 } : null };
  }

  const LAY = {
    today(m) {
      const A = bot - top, w = W - 2 * X, th = clamp(Math.round(A * .122), 58, 84), ch = clamp(A * .085, 46, 56), tw = (w - 3 * G) / 4;
      const yt = bot - 2 * th - G, yc = yt - G - ch, L = [];
      L[0] = heroRect(yc - G - top, m);
      const cs = chipList(); const fl = cs.reduce((s, c) => s + (c.f || 1), 0) || 1; let x = X;
      for (let i = 0; i < 3; i++) {
        const c = cs[i];
        if (!c) { L[1 + i] = { x: W - X - 40, y: yc, w: 40, h: ch, r: 24, o: 0 }; continue; }
        const cw = (w - G * (cs.length - 1)) * (c.f || 1) / fl; L[1 + i] = { x, y: yc, w: cw, h: ch, r: ch / 2, glow: c.hot ? 1 : c.k === 'undo' ? .3 : .14, tone: c.k === 'check' ? 2 : 0 }; x += cw + G;
      }
      for (let i = 0; i < 8; i++) L[4 + i] = { x: X + (i % 4) * (tw + G), y: yt + (i / 4 | 0) * (th + G), w: tw, h: th, r: 24, glow: S.pull && S.pull.slot === 4 + i ? 1 : .07 };
      L[12] = hide(); L[13] = hide();
      return L;
    },
    pad(m) {
      const A = bot - top, w = W - 2 * X, kh = clamp((A * .44 - 3 * G) / 4, 48, 64), kw = (w - 3 * G) / 4, y0 = bot - 4 * kh - 3 * G, L = [];
      const at = (c, r) => ({ x: X + c * (kw + G), y: y0 + r * (kh + G), w: kw, h: kh, r: 22, glow: .07 });
      L[0] = S.pad && S.pad.dir === 'in' ? { x: X, y: top, w, h: y0 - G - top, r: 36, glow: .62, tone: .2 } : heroRect(y0 - G - top, m, 212);
      const pos = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2], [0, 3], [1, 3]];
      pos.forEach((p, i) => { L[1 + i] = at(p[0], p[1]); });
      const e = at(2, 1);
      L[13] = { x: e.x, y: e.y, w: 2 * kw + G, h: 3 * kh + 2 * G, r: 22, glow: S.pad && +S.pad.str ? 1 : .16, eat: { x: e.x, y: e.y, w: kw, h: 2 * kh + G, r: 22 } };
      return L;
    },
    pockets(m) {
      const w = W - 2 * X, oh = 54, h = bot - top - oh - G, L = [], a = { life: m.life, joy: Math.max(0, m.joy), fam: S.fam, save: S.save };
      const T = a.life + a.joy + a.fam + a.save, k = {}; let q = 0;
      for (const i in a) { k[i] = Math.max(a[i], T * (i === 'life' ? .2 : .085)); q += k[i]; }
      const Ar = w * h, s = i => k[i] / q * Ar, e = 72, r2 = s('fam') + s('save');
      let lo = 80, hi = h - 160;
      for (let i = 0; i < 40; i++) { const y = (lo + hi) / 2; (r2 / (h - y) + e) * y < s('joy') ? lo = y : hi = y; }
      const h3 = (lo + hi) / 2, wr = clamp(r2 / (h - h3), 112, w - 150), h1 = clamp((h - h3) * s('fam') / r2, 84, h - h3 - 84), xr = X + w - wr;
      const hot = i => (S.pull && S.pull.p === i ? 1 : .1);
      const J = { x: xr - e, y: top + h - h3 + G / 2, w: wr + e, h: h3 - G / 2, r: 28 };
      L[0] = { x: X, y: top, w: w - wr - G / 2, h, r: 36, glow: .62, tone: clamp(m.spent / m.limit, 0, 1) * .95, eat: { ...J, r: 28 } };
      L[5] = { ...J, glow: hot('joy') };
      L[7] = { x: xr + G / 2, y: top, w: wr - G / 2, h: h1 - G / 2, r: 30, glow: hot('fam') };
      L[6] = { x: xr + G / 2, y: top + h1 + G / 2, w: wr - G / 2, h: h - h3 - h1 - G, r: 28, glow: hot('save') };
      L[4] = { x: X, y: bot - oh, w, h: oh, r: 27, glow: .07 };
      for (const i of [1, 2, 3, 8, 9, 10, 11, 12, 13]) L[i] = hide(X + 30 + (i % 4) * 60, i < 4 ? top + 200 : bot - 90);
      return L;
    },
    rhythm() {
      const w = W - 2 * X, A = bot - top, ih = 52, hh = clamp(A * .36, 180, 250), y1 = top + hh + G, y2 = y1 + ih + G, cw = (w - G) / 2, ch = (bot - y2 - G) / 2, L = [], bs = Math.min(56, ch * .42);
      L[0] = { x: X, y: top, w, h: hh, r: 36, glow: .4, tone: .5 };
      L[1] = { x: X, y: y1, w, h: ih, r: 26, glow: .07 };
      hb.forEach((q, i) => {
        const x = X + (i % 2) * (cw + G), y = y2 + (i / 2 | 0) * (ch + G), b = { x: x + cw - bs, y: y + ch - bs, w: bs, h: bs, r: bs / 2 };
        L[HS[i]] = { x, y, w: cw, h: ch, r: 30, glow: .1, eat: b }; L[8 + i] = { ...b, glow: isOn(q.h) ? 1 : .12 };
      });
      for (const i of [2, 3, 12, 13]) L[i] = hide(W / 2 - 20, y1);
      return L;
    }
  };

  function chipList() {
    const b = data(), t = b.t, r = [];
    if (S.undo) r.push({ k: 'undo', ic: 'arrow-counter-clockwise', a: S.undo.a, label: 'Отменить' });
    const p = b.pr, late = b.m >= 1260 || b.m < 180;
    if (late && !S.checked && !S.undo && t.length) r.push({ k: 'check', f: 2.1, ic: 'check', tx: `Сверить · ${t.length}`, hot: true, label: 'Сверить день' });
    for (const s of p) if (r.length < (r[0] && r[0].k === 'check' ? 2 : 3)) r.push({ k: 'op', c: s.c, a: s.a, ic: Q.cat[s.c].ic, hot: !r.some(x => x.hot) && !S.undo, label: Q.cat[s.c].n + ' ' + s.a });
    return r;
  }

  const habitDays = h => {
    if (h.auto) { const b = data(); if (!b.hd) { const s = new Set(S.ops.filter(o => o.c === h.auto && o.t <= b.n).map(o => o.d)), n = Q.day0(b.n); b.hd = Array.from({ length: 14 }, (_, i) => !s.has(+Q.addDays(n, i - 13))); } return b.hd; }
    const a = h.done.slice(); if (S.marks[h.id] != null) a[13] = S.marks[h.id]; if (h.id === 'check') a[13] = S.checked; return a;
  };
  const isOn = h => habitDays(h)[13];

  const lay = {};
  function cur(m) {
    if (S.pad) return (lay.pad = LAY.pad(m));
    const p = S.swipe, w = S.sw;
    if (!p || !w) return (lay[S.tab] = LAY[S.tab](m));
    const b = p > 0 ? w.b : w.z; if (!b) return w.a.map(o => ({ ...o, x: o.x - p * 60 }));
    const q = Math.abs(p); return w.a.map((o, j) => (j ? pinch(mixSlot(o, b[j], q), q) : mixSlot(o, b[j], q)));
  }
  function pinch(o, p) {
    const k = Math.sin(Math.PI * p), s = 1 - .5 * k, w = o.w * s, h = o.h * s, m = Math.min(w, h);
    return { ...o, x: o.x + (o.w - w) / 2, y: o.y + (o.h - h) / 2, w: lerp(w, m, k * .8), h: lerp(h, m, k * .8), r: lerp(o.r, m / 2, k), eat: k > .08 ? null : o.eat };
  }
  const NOE = o => ({ x: o.x + o.w + 30, y: o.y + o.h + 30, w: 2, h: 2, r: 1 });
  function mixSlot(a, b, t) {
    const r = {}; for (const k of ['x', 'y', 'w', 'h']) r[k] = lerp(a[k], b[k], t);
    r.r = lerp(a.r ?? 28, b.r ?? 28, t); r.glow = lerp(a.glow ?? 0, b.glow ?? 0, t); r.tone = lerp(a.tone ?? 0, b.tone ?? 0, t); r.o = lerp(a.o ?? 1, b.o ?? 1, t);
    if (a.eat || b.eat) { const x = a.eat || NOE(a), y = b.eat || NOE(b); r.eat = {}; for (const k of ['x', 'y', 'w', 'h', 'r']) r.eat[k] = lerp(x[k], y[k], t); }
    return r;
  }

  const MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'], WD = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
  const dm = d => { d = new Date(d); return d.getDate() + ' ' + MON[d.getMonth()]; };
  const hm = t => { const d = new Date(t); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); };

  const T = {
    head(m) {
      const n = data().n, p = !!S.pad;
      txt(D.L, S.sheet ? 'История' : S.tab === 'today' || p ? `${WD[new Date(n).getDay()]}, ${dm(n)}` : S.tab === 'pockets' ? 'Карманы' : 'Ритм');
      txt(D.R, S.sheet ? '' : S.tab === 'pockets' && !p ? fmt(m.life + m.joy + S.fam + S.save) + ' ₸' : S.tab === 'rhythm' && !p ? '14 дней' : `до ${dm(Q.addDays(n, DAYS))}`);
    },
    today(m) {
      const w = W - 2 * X, bw = w * clamp(m.spent / m.limit, 0, 1), body = w - bw, over = m.left < 0;
      txt(D.cap, over ? 'Больше дня на' : 'Можно сегодня');
      sty(D.body, 'opacity', body < 96 ? '0' : '1'); sty(D.days, 'width', clamp(Math.floor((body - 40) / 10), 3, DAYS) * 10 - 4 + 'px');
      sty(D.d0, 'transform', `scaleY(${clamp(m.left / m.limit, .09, 1).toFixed(2)})`); cls(D.d0, over ? 'o' : 'n');
      if (body > 176) txt(D.em, `Завтра ${fmt(m.next)}`); sty(D.em, 'opacity', body > 176 ? '1' : '0');
      sty(D.bite, 'opacity', bw < 58 ? '0' : '1'); txt(D.sp, fmt(m.spent));
      const l = data().life, k = `${ver}|${bw > 70 ? 1 : 0}${bw > 150 ? 1 : 0}`;
      if (D.rk !== k) { D.rk = k; set(D.rows, bw > 70 ? l.slice(0, 5).map(o => `<div>${bw > 150 ? fmt(o.a) : ''}${ic(Q.cat[o.c].ic)}</div>`).join('') : ''); }
      if (D.ck === ver) return; D.ck = ver; const cs = chipList();
      chips.forEach((b, i) => {
        const c = cs[i]; b._k = c; sty(b, 'opacity', c ? '1' : '0'); sty(b, 'pointerEvents', c ? '' : 'none'); if (!c) return;
        cls(b, 'chip at' + (c.hot ? '' : ' undo')); b.setAttribute('aria-label', c.label); set(b, ic(c.ic) + `<b>${c.tx || fmt(c.a)}</b>`);
      });
    },
    pockets(m) {
      const s = fmt(m.life), L = lay.pockets; txt(D.la, s); if (L) sty(D.la, 'fontSize', Math.min(50, (L[0].w - 38) / (s.length * .575)).toFixed(0) + 'px');
      txt(D.ld, `${fmt(m.limit)} в день`); txt(D.ja, fmt(m.joy)); txt(D.fa, fmt(S.fam)); txt(D.sa, fmt(S.save));
      const h = S.pull && S.pull.p; if (D.hot !== h) { D.hot = h; for (const i in pk) pk[i].classList.toggle('hot', h === i); }
    },
    rhythm() {
      const k = ver + '|' + W + '|' + H; if (D.hk !== k) {
        D.hk = k; hb.forEach(q => {
          const d = habitDays(q.h), on = d[13]; let r = 0; for (let i = on ? 13 : 12; i >= 0 && d[i]; i--) r++;
          set(q.v, q.h.auto ? `${r}<small>${plural(r, 'день', 'дня', 'дней')}</small>` : `${d.filter(Boolean).length}<small>из 14</small>`);
          set(q.d, d.slice(7).map(y => (y ? '<i class="y"></i>' : '<i></i>')).join('')); q.ok.setAttribute('aria-pressed', !!on);
        }); drawHeat();
      }
      const fx = data().fx || (data().fx = facts()); if (fx.length) { const q = fx[(S.fact || 0) % fx.length]; set(ins, `${ic(q.ic)}<span>${q.tx}</span>`); }
    },
    pad() {
      const P = S.pad; if (!P) return; const v = +P.str || 0, g0 = P.g, inn = P.dir === 'in';
      txt(D.pc, inn ? 'Гонорар' : 'Трата'); txt(D.pv, v ? fmt(v) : '0'); cls(D.pm, 'num' + (v > 999999 ? ' s' : v > 99999 ? ' m' : '')); sty(D.pm, 'opacity', v ? '1' : '.35');
      set(D.pp, inn ? '' : g0.slice(0, 3).map(c => `<button data-act="pick" data-c="${c}" class="${c === P.cat ? 'on' : ''}">${ic(Q.cat[c].ic)}${Q.cat[c].n}</button>`).join(''));
      sty(D.pp, 'transform', `translateY(${Math.min(212, lay.pad[0].h * .62) - 60}px)`);
      if (inn) { const s = split(v); set(D.ps, [['Близким', s.fam], ['Накопления', s.save], ['Радость', s.joy], ['На жизнь', s.life]].map(r => `<div><span>${r[0]}</span><b>${fmt(r[1])}</b></div>`).join('')); } else set(D.ps, '');
      sty(ent, 'color', v ? '' : 'var(--faint)');
    }
  };
  function sort() { const P = S.pad; if (!P || P.dir === 'in') return; const g = Q.guess(S.ops, now(), +P.str || 0); if (!P.lock) P.cat = g[0]; P.g = P.lock ? [P.cat, ...g.filter(x => x !== P.cat)] : g; }
  function facts() {
    const b = data(), past = S.ops.filter(o => o.t <= b.n).sort((x, y) => x.t - y.t), mo = past.filter(o => o.t > b.n - 30 * Q.DAY), r = [], p = b.pr[0];
    if (p) { const c = Q.cat[p.c], a = past.filter(o => o.c === p.c).map(o => o.m), near = a.filter(m => Math.abs(m - b.m) < 150), t = Q.median(near.length ? near : a); r.push({ ic: c.ic, tx: `${c.n} около ${t / 60 | 0}:${String(Math.round(t % 60 / 5) * 5 % 60).padStart(2, '0')}` }); }
    const n = {}, co = {};
    past.forEach((o, i) => { n[o.c] = (n[o.c] || 0) + 1; const s = new Set(); for (let j = i + 1; j < past.length && past[j].t - o.t < 72e5; j++) if (past[j].c !== o.c) s.add(past[j].c); s.forEach(c => { const k = o.c + '>' + c; co[k] = (co[k] || 0) + 1; }); });
    let q = null; for (const k in co) { const [x, y] = k.split('>'), s = co[k] / n[x] - n[y] / 60; if (n[x] > 4 && co[k] > 2 && (!q || s > q.s)) q = { s, k: co[k], x, y }; }
    if (q) r.push({ ic: Q.cat[q.y].ic, tx: `После «${Q.cat[q.x].n}» — ${Q.cat[q.y].n.toLowerCase()}: ${q.k} из ${n[q.x]}` });
    const by = {}; mo.forEach(o => (by[o.c] = (by[o.c] || 0) + o.a)); const e = Object.entries(by).sort((x, y) => y[1] - x[1])[0];
    if (e) { const k = mo.filter(o => o.c === e[0]).length; r.push({ ic: Q.cat[e[0]].ic, tx: `${Q.cat[e[0]].n}: ${k} ${plural(k, 'раз', 'раза', 'раз')}, ${fmt(e[1])} ₸ за месяц` }); }
    return r;
  }
  const split = v => { const fam = Math.round(v * .2), r = v - fam, save = Math.round(r * .1), joy = Math.round(r * .15); return { fam, save, joy, life: r - save - joy }; };

  function drawHeat() {
    const v = LAY.rhythm()[0], w = v.w, h = v.h, b0 = data(), B = 18, cnt = new Float32Array(7 * B), from = b0.n - 42 * Q.DAY; let mx = 1;
    for (const o of S.ops) if (o.t > from && o.t <= b0.n && o.m >= 360) { const k = (o.w + 6) % 7 * B + Math.min(B - 1, (o.m - 360) / 60 | 0); mx = Math.max(mx, ++cnt[k]); }
    const x0 = 48, y0 = 26, sx = (w - x0 - 22) / (B - 1), sy = (h - y0 - 44) / 6, nb = clamp((b0.m - 360) / 60 - .5, 0, B - 1), wd = (new Date(b0.n).getDay() + 6) % 7, L = ['', '', '', '', ''];
    for (let i = 0; i < 7; i++) for (let b = 0; b < B; b++) { const q = Math.sqrt(cnt[i * B + b] / mx), r = 1.5 + q * Math.min(sx * .46, sy * .4), k = q ? 1 + Math.min(3, q * 4 | 0) : 0; L[k] += `M${(x0 + b * sx - r).toFixed(1)} ${(y0 + i * sy).toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0`; }
    let s = `<rect x="${(x0 + nb * sx - 1).toFixed(1)}" y="${y0 - 10}" width="2" height="${(sy * 6 + 20).toFixed(0)}" rx="1" fill="#ede6da" opacity=".5"/>` + L.map((d, k) => (d ? `<path d="${d}" fill="${k ? '#6ee7d8' : '#ede6da'}" opacity="${[.16, .5, .66, .84, 1][k]}"/>` : '')).join('');
    ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].forEach((d, i) => { s += `<text x="18" y="${(y0 + i * sy + 5).toFixed(0)}"${i === wd ? ' style="fill:#ede6da"' : ''}>${d}</text>`; });
    for (const q of [6, 12, 18, 23]) s += `<text x="${(x0 + (q - 6) * sx).toFixed(0)}" y="${(h - 14).toFixed(0)}" text-anchor="middle">${q}</text>`;
    set(heat.firstChild, s);
  }

  function list() {
    D.list.scrollTop = 0; if (D.lk === ver) return; D.lk = ver;
    const n = data().n, g = new Map(), d0 = +Q.day0(n), y0 = +Q.addDays(d0, -1), from = +Q.addDays(d0, -21);
    S.ops.filter(o => o.t <= n && o.d > from).sort((a, b) => b.t - a.t).forEach(o => { const a = g.get(o.d); a ? a.push(o) : g.set(o.d, [o]); });
    D.list.innerHTML = [...g].map(([d, a]) => `<div class="day" style="contain-intrinsic-size:auto ${a.length * 56 + 45}px"><h2><span>${d === d0 ? 'Сегодня' : d === y0 ? 'Вчера' : WD[a[0].w] + ', ' + dm(d)}</span><span>${fmt(sum(a))}</span></h2>` +
      a.map(o => `<div class="row" data-id="${o.id}"><div class="act">${ic('repeat')}${ic('trash')}</div><div class="in">${ic(Q.cat[o.c].ic)}<span class="nm">${Q.cat[o.c].n}<small>${hm(o.t)}</small></span><b>${fmt(o.a)}</b></div></div>`).join('') + '</div>').join('');
  }

  function aim(jump) {
    const m = money(), L = cur(m), hid = hide(); L[14] = sheetSlot(); L[15] = hid;
    for (let i = 0; i < 16; i++) mt.aim(i, L[i] || hid);
    const i = TABS.indexOf(S.tab), p = S.swipe, nb = TABS[i + Math.sign(p)];
    for (const k in sec) {
      const c = sec[k]; let to = 0, x = 0;
      if (S.pad) to = k === 'pad' ? 1 : 0;
      else if (k === S.tab) { to = 1 - clamp(Math.abs(p) * 4.5, 0, 1); x = -p * 46; }
      else if (p && k === nb) { to = clamp(Math.abs(p) * 2.6 - 1.3, 0, 1); x = Math.sign(p) * (1 - Math.abs(p)) * 46; }
      else x = (TABS.indexOf(k) > i ? 1 : -1) * 20;
      if (S.sheet && S.sheetY == null) to = 0;
      c.to = to; c.xt = x; const on = to > .5; if (c.on !== on) { c.on = on; c.e.classList.toggle('on', on); }
      if (jump) { c.o = to; c.x = x; }
    }
    const off = S.sheet || S.sheetY != null; if (D.off !== off) { D.off = off; bar.classList.toggle('off', off); }
    return m;
  }
  function paint(jump) {
    stale(); sort(); const m = aim(jump); T.head(m); if (S.pad) T.pad(m); else T[S.tab](m);
    if (jump) { mt.snap(); S.shown = m.left; } go();
  }
  const soft = () => { const m = aim(); T.head(m); S.pad ? T.pad(m) : T[S.tab](m); };

  let P = null, run = false, last = 0, pend = null, hot = 0, ema = .016;
  const go = () => { if (!run) { run = true; last = 0; hot = 0; requestAnimationFrame(tick); } };
  const veiled = (e, h) => { e.style.visibility = h ? 'hidden' : 'visible'; e.style.contentVisibility = h ? 'hidden' : 'visible'; if (h) e.style.opacity = '0'; };
  function place(all) {
    for (const b of binds) {
      const s = sec[b.scr]; if (s.sd === 'none' && !all) continue;
      const v = mt.cur[b.slot].v, x = Math.round(v[0] * 10) / 10, y = Math.round(v[1] * 10) / 10, q = lay[b.scr] && lay[b.scr][b.slot];
      if (x !== b.x || y !== b.y) { b.x = x; b.y = y; b.e.style.transform = `translate3d(${x}px,${y}px,0)`; }
      if (q && (Math.abs(q.w - b.w) > .3 || Math.abs(q.h - b.h) > .3)) { b.w = q.w; b.h = q.h; b.e.style.width = q.w.toFixed(1) + 'px'; b.e.style.height = q.h.toFixed(1) + 'px'; }
    }
    const y = mt.cur[14].v[1], on = y < H - 4; if (D.on !== on) { D.on = on; D.sheet.style.visibility = on ? 'visible' : 'hidden'; D.sheet.style.contentVisibility = on ? 'visible' : 'hidden'; } if (on) sty(D.sheet, 'transform', `translate3d(0,${y.toFixed(1)}px,0)`);
  }
  let idleT = 0;
  function idle() {
    if (run || P) return; const m = money();
    for (const k of TABS) if (k !== S.tab && !S.pad) { lay[k] = LAY[k](m); T[k](m); }
    if (!S.sheet) list();
  }
  function tick(t) {
    const raw = last ? (t - last) / 1000 : .016; last = t; let dt = Math.min(.032, raw), live = false;
    if (raw < .1) { ema += (raw - ema) * .12; if (++hot > 24 && ema > .0215 && mt.d > 1.3) { mt.cap = mt.d > 1.6 ? 1.5 : 1.25; mt.size(W, H); hot = -40; ema = .016; } }
    if (pend) { const e = pend; pend = null; move(e); }
    if (calm.matches) { mt.snap(); mt.rip = []; dt = .016; for (const k in sec) { sec[k].o = sec[k].to; sec[k].x = 0; } }
    const st = S.swipe || S.sheetY != null ? 3.4 : S.pull ? 1.7 : 1; live = mt.step(dt / 2, st); live = mt.step(dt / 2, st) || live;
    for (const k in sec) {
      const c = sec[k]; c.o += (c.to - c.o) * (1 - Math.exp(-dt * (S.swipe ? 40 : c.to > c.o ? 9 : 20))); c.x += (c.xt - c.x) * (1 - Math.exp(-dt * 12));
      if (Math.abs(c.to - c.o) > .006) live = true; else c.o = c.to; if (Math.abs(c.xt - c.x) < .2) c.x = c.xt; if (c.o >= .01 && c.sd === 'none') c.so = '0';
      const d = c.o < .01 ? 'none' : 'block'; if (d !== c.sd) { c.sd = d; veiled(c.e, d === 'none'); } if (d === 'none') continue;
      const o = c.o > .995 ? '' : c.o.toFixed(3), x = Math.abs(c.x) < .2 ? '' : `translate3d(${c.x.toFixed(1)}px,0,0)`;
      if (o !== c.so) { c.so = o; c.e.style.opacity = o; } if (x !== c.sx) { c.sx = x; c.e.style.transform = x; }
    }
    if (sec.today.sd !== 'none') {
      const m = money(); S.shown += (m.left - S.shown) * (1 - Math.exp(-dt * 15)); if (Math.abs(m.left - S.shown) > 1) live = true; else S.shown = m.left;
      const a = Math.abs(S.shown); txt(D.num, fmt(S.shown === m.left ? a : Math.round(a / 10) * 10)); cls(D.num.parentNode, a > 99999 ? 'num m' : 'num');
    } else S.shown = money().left;
    const g = mt.tongue;
    if (g.own >= 0) {
      const P = S.pull && S.pull.kind === 'cat' ? S.pull : null; g.k += ((P ? 1 : 0) - g.k) * (1 - Math.exp(-dt * (P ? 26 : 15)));
      const v = mt.cur[g.own].v, bx = v[0], by = v[1], bw = v[2], bh = v[3];
      const z = P && P.lv ? 14 : 0, wt = P ? HW : bw, x0 = P ? clamp(lerp(bx + bw / 2, P.x, .5) - HW / 2, X, W - X - HW) : bx, xt = P && P.over ? lerp(x0, P.sd ? Math.max(X, P.x - HW - 34) : Math.min(W - X - HW, P.x + 34), P.over) : x0, yt = P ? P.y - 100 - z : by + 4, ht = P ? 82 + z : bh - 8, q = 1 - Math.exp(-dt * (P ? 34 : 17));
      const mv = Math.abs(xt - g.x) + Math.abs(yt - g.y) + Math.abs(wt - g.w) > .4;
      g.w += (wt - g.w) * q; g.x += (xt - g.x) * q; g.y += (yt - g.y) * q; g.h += (ht - g.h) * q; g.neck = clamp(32 - (by - g.y) * .055, 15, 32) * Math.min(1, g.k * 1.6);
      sty(D.pull, 'transform', `translate3d(${(g.x + g.w / 2 - HW / 2).toFixed(1)}px,${(g.y + g.h / 2 - 26).toFixed(1)}px,0)`); sty(D.pull, 'opacity', P && P.a > 0 ? '1' : '0');
      if (P && rule(P, dt)) live = true;
      if (!P && g.k < .015) { g.own = -1; g.k = 0; live = true; } else if (!P || mv) live = true;
      veil(g);
    }
    mt.draw(); place();
    if (live || pend) requestAnimationFrame(tick); else { run = false; clearTimeout(idleT); idleT = setTimeout(idle, 260); }
  }

  function veil(g) {
    const on = g.own >= 0 && S.pull, x0 = g.x - 14, x1 = g.x + g.w + 14, y0 = g.y - 14, y1 = on ? mt.cur[g.own].v[1] : 0;
    const hit = (e, r) => { const h = on && r[0] < x1 && r[0] + r[2] > x0 && r[1] < y1 && r[1] + r[3] > y0; if (e._v !== h) { e._v = h; e.style.visibility = h ? 'hidden' : ''; } };
    chips.forEach((c, i) => hit(c, mt.cur[1 + i].v));
    tiles.forEach((e, i) => { if (i < 4 && 4 + i !== g.own) hit(e, mt.cur[4 + i].v); });
    const h = mt.cur[0].v, m = money(), bw = h[2] * clamp(m.spent / m.limit, 0, 1);
    hit(D.body, [h[0] + 24, h[1] + h[3] - 90, Math.min(130, h[2] - bw - 40), 80]); hit(D.bite, [h[0] + h[2] - 96, h[1] + h[3] - 150, 96, 150]);
  }
  const HW = 156, FP = 9, FAST = .5, HOLD = 340;
  const steps = c => { const q = Q.cat[c]; return q.step === 500 ? [500, 50, 10] : q.step === 100 ? [100, 10] : q.typ > 1000 ? [200, 10] : [10, 1]; };
  function amt(u) {
    const s = u.a ? fmt(u.a) : '', st = steps(u.c)[u.lv], n = st >= 100 && u.a % 100 === 0 ? 2 : st >= 10 && u.a % 10 === 0 ? 1 : 0, [h, t, o] = D.pb;
    txt(h, s.slice(0, -2)); txt(t, s.slice(-2, -1)); txt(o, s.slice(-1)); sty(t, 'opacity', n > 1 ? '.3' : '1'); sty(o, 'opacity', n ? '.3' : '1');
  }
  function hold(y) { if (P.hy != null && Math.abs(y - P.hy) <= 5) return; P.hy = y; clearTimeout(P.ht); P.ht = setTimeout(zoom, HOLD, P); }
  function zoom(p) {
    const u = S.pull; if (p !== P || !u) return; if (pend) { P.hy = null; return hold(P.ly); }
    const v = u.kind === 'cat' ? u.a : S[u.p], L = u.kind === 'cat' ? steps(u.c) : [500, 100]; if (v <= 0 || u.lv >= L.length - 1) return;
    u.lv++; u.st = L[u.lv]; u.fa = v; u.fy = P.ly; u.fn = 0; buzz(9);
    if (u.kind === 'cat') { amt(u); mt.ripple(mt.tongue.x + HW / 2, mt.tongue.y + 41, .5); } else mt.ripple(P.lx, P.ly, .7); go();
  }
  function fine(u, y) { const k = (u.fy - y) / FP; if (Math.abs(k - u.fn) > .62) u.fn = Math.round(k); return Math.max(u.st, u.fa + u.fn * u.st); }
  function undial(c, a) { const n = a / steps(c)[0]; return 12 + (n <= 22 ? n * 8.6 : 190 + (n - 22) * 2.1); }
  function rule(u, dt) {
    const L = steps(u.c), z1 = u.lv ? FP / L[u.lv] : 4.4 / L[0], cv = D.rule, w = 32 * mt.d, h = 108 * mt.d;
    u.z = u.z && !calm.matches ? u.z * Math.pow(z1 / u.z, 1 - Math.exp(-dt * 12)) : z1; u.va += (u.a - u.va) * (1 - Math.exp(-dt * 26));
    if (cv.width !== Math.round(w)) { cv.width = w; cv.height = h; }
    const g = D.rx || (D.rx = cv.getContext('2d')); g.setTransform(mt.d, 0, 0, mt.d, 0, 0); g.clearRect(0, 0, 32, 108); g.lineCap = 'round'; g.strokeStyle = '#03121a';
    const al = L.map((s, i) => (i ? clamp((s * u.z - 3.4) / 4, 0, 1) : 1)), r = 42 / u.z;
    L.forEach((s, i) => {
      if (!al[i]) return; const up = al[i + 1] || 0;
      for (let v = Math.max(0, Math.ceil((u.va - r) / s) * s); v <= u.va + r; v += s) {
        if (i && v % L[i - 1] === 0) continue; const y = (u.va - v) * u.z, k = y / 42, len = 7 + 6 * up + (v % (5 * s) ? 0 : 4), x = 30 - 9 * k * k;
        g.globalAlpha = al[i] * Math.max(0, 1 - k * k) * .62; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - len, 54 + y); g.lineTo(x, 54 + y); g.stroke();
      }
    });
    g.globalAlpha = 1; g.lineWidth = 3; g.beginPath(); g.moveTo(9, 54); g.lineTo(29.5, 54); g.stroke();
    return Math.abs(Math.log(z1 / u.z)) > .004 || Math.abs(u.a - u.va) * u.z > .1;
  }
  function dial(c, d) {
    const q = Q.cat[c]; d -= 12; if (d <= 0) return 0;
    const n = d < 190 ? d / 8.6 : 22 + (d - 190) / 4.2 * 2; let a = Math.round(n) * steps(c)[0];
    if (Math.abs(a - q.typ) <= q.step * 1.6 || (q.typ > 1000 && Math.abs(a - q.typ) <= q.typ * .06)) a = q.typ;
    return a;
  }
  let undoT;
  function commit(c, a, x, y) {
    const o = Q.mk(now(), c, a); S.ops.push(o); S.undo = o; clearTimeout(undoT); undoT = setTimeout(() => { S.undo = null; paint(); }, 5200);
    mt.ripple(x ?? W / 2, y ?? top + 200, 1.1); buzz(10); $('#live').textContent = `${Q.cat[c].n}, ${a} тенге`;
  }
  function undo() { if (!S.undo) return; S.ops.splice(S.ops.indexOf(S.undo), 1); S.undo = null; clearTimeout(undoT); mt.ripple(W / 2, top + 200, .6); paint(); }
  function goTab(t) { if (t === S.tab && !S.pad && !S.sheet) return; S.tab = t; S.pad = null; S.sheet = false; S.swipe = 0; if (bar.value !== t) bar.value = t; paint(); }
  function openPad(dir, c) { S.pad = { dir, str: '', cat: c || Q.guess(S.ops, now(), 0)[0] || 'lunch', lock: !!c }; paint(); }
  function enter() {
    const v = +S.pad.str || 0; if (!v) return; const P = S.pad;
    if (P.dir === 'out') { S.pad = null; S.tab = 'today'; bar.value = 'today'; commit(P.cat, v, W * .8, bot - 80); }
    else { const s = split(v); S.pad = null; S.life += s.life; S.fam += s.fam; S.save += s.save; S.joy += s.joy; S.tab = 'pockets'; bar.value = 'pockets'; mt.ripple(W / 2, top + 60, 1.6); buzz(14); }
    paint();
  }
  function key(k) { let s = S.pad.str; if (k === '<') s = s.slice(0, -1); else if (s.length + k.length <= 7 && !(k[0] === '0' && !s)) s += k; S.pad.str = s; paint(); }
  function openSheet(v) { const was = S.sheetY != null; S.sheet = v; S.sheetY = null; if (v && !was) list(); const m = aim(); T.head(m); go(); }

  const ACT = {
    chip(e) { const c = e._k; if (!c) return; const v = mt.cur[1 + +e.dataset.i].v, x = v[0] + v[2] / 2, y = v[1] + v[3] / 2; if (c.k === 'undo') return undo(); if (c.k === 'check') { S.checked = true; mt.ripple(x, y, 1.8); buzz(14); return paint(); } commit(c.c, c.a, x, y); paint(); },
    tile(e) { openPad('out', e.dataset.c); }, hero() { openSheet(true); }, padhero() { S.pad = null; paint(); },
    key(e) { key(e.dataset.k); }, enter, pick(e) { S.pad.cat = e.dataset.c; S.pad.lock = true; paint(); },
    ins() { S.fact = (S.fact || 0) + 1; const v = mt.cur[1].v; mt.ripple(v[0] + 30, v[1] + v[3] / 2, .6); T.rhythm(); go(); },
    habit(e) { const i = +e.dataset.i, h = Q.HABITS[i]; if (h.auto) return; const v = mt.cur[8 + i].v; if (h.id === 'check') S.checked = !S.checked; else S.marks[h.id] = !isOn(h); if (isOn(h)) { mt.ripple(v[0] + v[2] / 2, v[1] + v[3] / 2, 1.3); buzz(10); } paint(); }
  };

  P = null;
  const loc = e => [e.clientX - box.left, e.clientY - box.top];
  app.addEventListener('pointerdown', e => {
    if (e.button || e.target.closest('#bar') || (P && P.id !== e.pointerId)) return;
    box = app.getBoundingClientRect(); const [x, y] = loc(e), a = e.target.closest('[data-act]'), inS = e.target.closest('#sheet');
    if (inS && !e.target.closest('.grab')) return rowDown(e, x, y);
    P = { id: e.pointerId, x, y, lx: x, ly: y, lt: e.timeStamp, v: 0, vy: 0, sm: [[e.timeStamp, y]], a, mode: null, grab: !!inS };
    try { app.setPointerCapture(e.pointerId); } catch (_) {}
    if (a && (a.dataset.act === 'key' || a.dataset.act === 'tile')) { const c = mt.cur[+a.dataset.slot]; c.to[6] = c.v[6] = .5; c.on = true; go(); }
  });
  app.addEventListener('pointermove', e => { if (P && e.pointerId === P.id) { pend = e; go(); } });
  function move(e) {
    if (!P || e.pointerId !== P.id) return; const [x, y] = loc(e), dx = x - P.x, dy = y - P.y;
    const dt = e.timeStamp - P.lt; if (dt > 0) { P.v = P.v * .6 + (x - P.lx) / dt * .4; P.lx = x; P.lt = e.timeStamp; }
    P.ly = y; P.sm.push([e.timeStamp, y]); while (P.sm.length > 2 && e.timeStamp - P.sm[1][0] >= 60) P.sm.shift(); P.vy = (y - P.sm[0][1]) / Math.max(60, e.timeStamp - P.sm[0][0]);
    if (!P.mode) {
      if (Math.hypot(dx, dy) < 8) return; const act = P.a && P.a.dataset.act;
      if (P.grab) P.mode = 'sheet';
      else if (S.pad) P.mode = dy > 30 && Math.abs(dy) > Math.abs(dx) ? 'close' : act === 'key' || act === 'enter' || act === 'pick' ? 'none' : null;
      else if (S.sheet) P.mode = 'none';
      else if (Math.abs(dx) > Math.abs(dy) * 1.1) { P.mode = 'swipe'; const i = TABS.indexOf(S.tab), m = money(), mk = k => (k ? (lay[k] = LAY[k](m)) : null); S.sw = { a: mk(S.tab), b: mk(TABS[i + 1]), z: mk(TABS[i - 1]) }; [TABS[i + 1], TABS[i - 1]].forEach(k => k && T[k](m)); }
      else if (act === 'tile' && dy < 0) { P.mode = 'pull'; const c = P.a.dataset.c, s = +P.a.dataset.slot, v = mt.cur[s].v; S.pull = { kind: 'cat', c, slot: s, a: 0, x, y, lv: 0, z: 0, va: 0, over: 0 }; Object.assign(mt.tongue, { own: s, x: v[0], y: v[1], w: v[2], h: v[3], k: 0 }); P.a.classList.add('hot'); txt(D.pn, Q.cat[c].n); amt(S.pull); S.pull.sd = x > W / 2; S.pull.r = Math.max(1, undial(c, Q.cat[c].typ) / ((P.y - top - 242) * .82)); mt.ripple(x, y, .5); }
      else if (act === 'pocket' && P.a.dataset.p !== 'life') { P.mode = 'pocket'; const p = P.a.dataset.p; S.pull = { kind: 'pocket', p, a0: S[p], l0: S.life, b0: S[p], y0: P.y, lv: 0 }; mt.ripple(x, y, .5); }
      else if (dy < 0 && S.tab === 'today') { P.mode = 'sheet'; list(); }
      else P.mode = 'none';
    }
    if (P.mode === 'swipe') { const i = TABS.indexOf(S.tab); let p = -dx / (W * .82); if (!TABS[i + Math.sign(p)]) p *= .22; S.swipe = clamp(p, -1, 1); aim(); }
    else if (P.mode === 'pull') {
      const u = S.pull, d = P.y - y, wa = u.wa; let a; hold(y);
      if (d <= 12) { a = 0; u.lv = 0; u.wa = null; }
      else if (u.lv && Math.abs(P.vy) <= FAST) a = fine(u, y);
      else if (u.lv) { u.lv = 0; u.wa = { e: Math.max(d, 20), q: undial(u.c, u.a) }; a = u.a; }
      else a = dial(u.c, wa ? (d < wa.e ? d * wa.q / wa.e : wa.q + (d - wa.e) * u.r) : d * u.r);
      if (a !== u.a) { if (!u.lv && a === Q.cat[u.c].typ) { buzz(12); mt.ripple(x, u.y - 50, .55); } u.pa = u.a; u.pt = u.at || 0; u.at = e.timeStamp; u.a = a; amt(u); soft(); }
      const lim = top + 242 + (u.lv ? 14 : 0); u.x = x; u.y = Math.max(lim, y); u.over = clamp((lim - y) / 50, 0, 1);
    }
    else if (P.mode === 'pocket') { const q = S.pull, sp = money().spent; hold(y); if (q.lv && Math.abs(P.vy) > FAST) { q.lv = 0; q.b0 = S[q.p]; q.y0 = y; } const a = clamp(q.lv ? fine(q, y) : q.b0 + Math.round((q.y0 - y) / 3) * 500, q.p === 'joy' ? S.joy - money().joy : 0, q.a0 + q.l0 - sp - 1000); S[q.p] = a; S.life = q.l0 - (a - q.a0); soft(); }
    else if (P.mode === 'sheet') { const b = P.grab ? top : H + 12; S.sheetY = clamp(b + dy * (P.grab ? 1 : 1.35), top, H + 12); aim(); }
  }
  const up = e => {
    if (!P || e.pointerId !== P.id) return; if (pend) { const z = pend; pend = null; move(z); } const q = P, [x, y] = loc(e); P = null; clearTimeout(q.ht);
    if (q.mode === 'swipe') { const i = TABS.indexOf(S.tab), p = S.swipe, n = TABS[i + Math.sign(p)], fast = -q.v * Math.sign(p) > .45 && e.timeStamp - q.lt < 120; S.swipe = 0; S.sw = null; if (n && (Math.abs(p) > .2 || (Math.abs(p) > .08 && fast)) && -q.v * Math.sign(p) > -.25) goTab(n); else { aim(); go(); } return; }
    if (q.mode === 'pull') { const u = S.pull; S.pull = null; q.a.classList.remove('hot'); if (u.lv && u.pa > 0 && e.timeStamp - u.at < 80 && u.at - u.pt > 180) u.a = u.pa; if (e.type === 'pointerup' && u.a > 0) commit(u.c, u.a, x, u.y); paint(); return; }
    if (q.mode === 'pocket') { S.pull = null; mt.ripple(x, y, .7); buzz(8); paint(); return; }
    if (q.mode === 'sheet') { const d = y - q.y; S.sheetY = null; openSheet(q.grab ? d < 90 : d < -60); return; }
    if (q.mode === 'close') { S.pad = null; paint(); return; }
    if (e.type === 'pointerup' && !q.mode && q.a) { const f = ACT[q.a.dataset.act]; f && f(q.a); return; }
    if (e.type === 'pointerup' && !q.mode && S.sheet && q.y < top) return openSheet(false);
    paint();
  };
  app.addEventListener('pointerup', up); app.addEventListener('pointercancel', up);
  app.addEventListener('keydown', e => {
    if (e.target.closest('#bar')) return; const a = e.target.closest('[data-act]');
    if ((e.key === 'Enter' || e.key === ' ') && a) { e.preventDefault(); const f = ACT[a.dataset.act]; f && f(a); }
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (S.pad) { S.pad = null; paint(); } else if (S.sheet) openSheet(false); }
    if (S.pad && /^[0-9]$/.test(e.key)) key(e.key); if (S.pad && e.key === 'Backspace') key('<'); if (S.pad && e.key === 'Enter' && !(e.target.closest && e.target.closest('[data-act]'))) enter();
  });

  let R = null;
  function rowDown(e, x, y) { const r = e.target.closest('.row'); if (r) R = { id: e.pointerId, r, x, y, on: false, d: 0 }; }
  const lst = D.list;
  lst.addEventListener('pointermove', e => {
    if (!R || e.pointerId !== R.id) return; const [x, y] = loc(e), dx = x - R.x;
    if (!R.on) { if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(y - R.y)) return; R.on = true; try { lst.setPointerCapture(e.pointerId); } catch (_) {} R.r.classList.add('mv'); R.r.children[1].style.transition = 'none'; }
    R.d = dx; const k = clamp(Math.abs(dx) / 92, 0, 1); R.r.children[1].style.transform = `translate3d(${dx}px,0,0)`; const A = R.r.children[0]; A.style.opacity = k; A.children[0].style.opacity = dx > 0 ? 1 : 0; A.children[1].style.opacity = dx < 0 ? 1 : 0;
  });
  const rowUp = e => {
    if (!R || e.pointerId !== R.id) return; const q = R; R = null; if (!q.on) return; const i = q.r.children[1]; i.style.transition = 'transform .32s var(--ios)';
    const o = S.ops.find(z => z.id === +q.r.dataset.id); lst.style.willChange = '';
    if (e.type === 'pointerup' && Math.abs(q.d) > 92 && o) {
      i.style.transform = `translate3d(${Math.sign(q.d) * W}px,0,0)`; buzz(10);
      setTimeout(() => { const s = lst.scrollTop; if (q.d < 0) { S.ops.splice(S.ops.indexOf(o), 1); paint(); list(); lst.scrollTop = s; } else { commit(o.c, o.a, W / 2, top + 200); openSheet(false); } }, 200);
    } else { i.style.transform = ''; q.r.children[0].style.opacity = 0; setTimeout(() => q.r.classList.remove('mv'), 320); }
  };
  lst.addEventListener('pointerup', rowUp); lst.addEventListener('pointercancel', rowUp);

  const I = (p, f) => `<svg viewBox="0 0 24 24" fill="${f ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const drop = '<path d="M12 3.2c3.6 4.2 6.3 7.3 6.3 10.9a6.3 6.3 0 0 1-12.6 0C5.700 10.500 8.400 7.400 12 3.200z"/>', pocket = '<path d="M4 5.500h16v7.300a8 8 0 0 1-16 0z"/>', wave = '<path d="M2.800 12.500h3.400l2.600-7 4.600 13 2.700-6h5.100"/>';
  bar.tabs = [
    { value: 'today', title: 'Сегодня', icon: I(drop, 1), outlineIcon: I(drop), actionIcon: 'plus', actionLabel: 'Записать трату' },
    { value: 'pockets', title: 'Карманы', icon: I(pocket, 1), outlineIcon: I(pocket + '<path d="M4 9.500h16"/>'), actionIcon: I('<path d="M12 4.500v14M6 13l6 6 6-6"/>'), actionLabel: 'Записать гонорар' },
    { value: 'rhythm', title: 'Ритм', icon: I(wave), outlineIcon: I(wave), actionIcon: 'plus', actionLabel: 'Записать трату' }
  ];
  bar.setAttribute('active-tint', '#6ee7d8'); bar.setAttribute('theme', 'dark');
  bar.addEventListener('change', e => goTab(e.detail.value));
  bar.addEventListener('reselect', () => { S.pad = null; if (S.sheet) openSheet(false); else paint(); });
  bar.addEventListener('action', e => { if (S.pad) { S.pad = null; return paint(); } openPad(e.detail.value === 'pockets' ? 'in' : 'out'); });

  const ci = $('#clockIn'), co = $('#clockOut'), showC = () => { const m = S.min == null ? Q.mins(Date.now()) : S.min; co.textContent = (m / 60 | 0) + ':' + String(m % 60).padStart(2, '0'); };
  ci.value = clamp(Q.mins(Date.now()), 360, 1439);
  let cq = 0; ci.addEventListener('input', () => { S.min = +ci.value; S.undo = null; S.checked = false; showC(); if (!cq) cq = requestAnimationFrame(() => { cq = 0; paint(); }); });
  showC(); setInterval(() => { if (S.min == null) { showC(); if (!P) paint(); } }, 3e4);

  const fit = () => { measure(); paint(true); };
  new ResizeObserver(fit).observe(app);
  customElements.whenDefined('glass-tab-bar').then(() => setTimeout(fit, 60));
  document.fonts && document.fonts.ready.then(() => paint());
  fit();
  window.QA = { S, mt, paint, goTab, openPad, money };
})();
