(() => {
  const CATS = [
    { id: 'coffee', n: 'Кофе', ic: 'coffee', step: 100, typ: 1200 },
    { id: 'lunch', n: 'Обед', ic: 'fork-knife', step: 100, typ: 2300 },
    { id: 'bus', n: 'Автобус', ic: 'bus', step: 10, typ: 110 },
    { id: 'taxi', n: 'Такси', ic: 'taxi', step: 100, typ: 1400 },
    { id: 'food', n: 'Продукты', ic: 'shopping-cart', step: 500, typ: 6500 },
    { id: 'home', n: 'Дом', ic: 'house-line', step: 500, typ: 5000 },
    { id: 'phone', n: 'Связь', ic: 'device-mobile', step: 10, typ: 3990 },
    { id: 'joy', n: 'Радость', ic: 'hamburger', step: 100, typ: 1800, pocket: 'joy' }
  ];
  const cat = Object.fromEntries(CATS.map(c => [c.id, c]));
  const DAY = 864e5;
  const day0 = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  let seed = 77;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const jit = (m, s) => m + (rnd() + rnd() + rnd() - 1.5) * s;

  const today = day0(new Date());
  const ops = [];
  let id = 1;
  const mk = (t, c, a) => { const d = new Date(t); return { id: id++, t: +t, c, a, m: d.getHours() * 60 + d.getMinutes(), w: d.getDay(), d: +day0(d) }; };
  const push = (d, m, c, a) => { const t = new Date(d); t.setMinutes(Math.round(m)); ops.push(mk(+t, c, a)); };
  for (let k = 60; k >= 0; k--) {
    const d = addDays(today, -k), w = d.getDay(), we = w === 0 || w === 6, now = k === 0;
    if (!we) {
      push(d, jit(500, 22), 'bus', 110);
      if (now || rnd() < .82) push(d, jit(560, 26), 'coffee', rnd() < .75 ? 1200 : 1500);
      if (now || rnd() < .78) push(d, jit(788, 30), 'lunch', [2100, 2300, 2300, 2600][rnd() * 4 | 0]);
      push(d, jit(1062, 30), 'bus', 110);
    } else if (rnd() < .5) push(d, jit(700, 60), 'coffee', 1500);
    if ((w === 2 || w === 6) && !now && rnd() < .75) push(d, jit(1150, 40), 'food', [5500, 6500, 6500, 8000][rnd() * 4 | 0]);
    if ((w === 5 || w === 6) && rnd() < .7) push(d, jit(1350, 30), 'taxi', [1200, 1400, 1400, 1700][rnd() * 4 | 0]);
    if ((w === 5 || w === 6 || w === 3) && !now && rnd() < .6) push(d, jit(1385, 25), 'joy', 1800);
    if (d.getDate() === 4) push(d, 640, 'phone', 3990);
    if (k === 23 || k === 47) push(d, 1010, 'home', 5000);
  }

  const habit = (f, n = 14) => Array.from({ length: n }, (_, i) => f(addDays(today, i - n + 1), i));
  const HABITS = [
    { id: 'gym', n: 'Зал', done: habit((d, i) => i < 13 && [1, 3, 5].includes(d.getDay())) },
    { id: 'water', n: 'Вода', done: habit((d, i) => i < 13 && i % 5 !== 2) },
    { id: 'nojoy', n: 'Без шаурмы', auto: 'joy' },
    { id: 'check', n: 'Сверка', done: habit((d, i) => i < 13 && i !== 4 && i !== 9) }
  ];

  const mins = t => { const d = new Date(t); return d.getHours() * 60 + d.getMinutes(); };
  const we = t => { const w = new Date(t).getDay(); return w === 0 || w === 6; };
  const median = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };

  function predict(all, now) {
    const m = mins(now), wd = new Date(now).getDay(), wk = we(now), d0 = +day0(now), past = [], done = [];
    for (const o of all) if (o.t < d0) past.push(o); else if (o.t <= now) done.push(o);
    const last = done.length ? done.reduce((a, b) => (b.t > a.t ? b : a)) : null, S = {};
    for (const c of CATS) S[c.id] = { c: c.id, s: 0, am: {} };
    for (const o of past) {
      const dm = o.m - m;
      const near = Math.exp(-(dm * dm) / (dm > 0 ? 2 * 70 * 70 : 2 * 40 * 40));
      const w = near * ((o.w % 6 === 0) === wk ? 1 : .2) * (o.w === wd ? 1.5 : 1) * Math.exp(-(d0 - o.t) / DAY / 40);
      const e = S[o.c]; e.s += w; e.am[o.a] = (e.am[o.a] || 0) + w;
    }
    if (last) {
      const next = {}; let n = 0;
      const byT = past.slice().sort((a, b) => a.t - b.t);
      byT.forEach((o, i) => { const q = byT[i + 1]; if (o.c === last.c && q && q.d === o.d) { next[q.c] = (next[q.c] || 0) + 1; n++; } });
      if (n) for (const k in next) S[k].s *= 1 + next[k] / n;
    }
    for (const o of done) { const gap = (now - o.t) / 6e4; S[o.c].s *= gap < 240 ? .08 : .7; }
    return Object.values(S).filter(e => e.s > .02).sort((a, b) => b.s - a.s).slice(0, 3)
      .map(e => ({ c: e.c, a: +Object.entries(e.am).sort((a, b) => b[1] - a[1])[0][0], s: e.s }));
  }

  function guess(all, now, amount) {
    if (!amount) return predict(all, now).map(x => x.c);
    const P = Object.fromEntries(predictAll(all, now).map(x => [x.c, x.s]));
    return CATS.map(c => {
      const am = all.filter(o => o.c === c.id).map(o => o.a), md = median(am) || c.typ, z = Math.log(amount / md) / .3;
      return { c: c.id, s: (.12 + (P[c.id] || 0)) * Math.exp(-z * z / 2) + 1e-6 / (1 + Math.abs(z)) };
    }).sort((a, b) => b.s - a.s).map(x => x.c);
  }
  function predictAll(all, now) {
    const m = mins(now), wk = we(now), S = {};
    for (const o of all) { const dm = o.m - m; S[o.c] = (S[o.c] || 0) + Math.exp(-dm * dm / 9800) * ((o.w % 6 === 0) === wk ? 1 : .3) / 20; }
    return Object.keys(S).map(c => ({ c, s: S[c] }));
  }

  window.Q = { CATS, cat, ops, HABITS, DAY, day0, addDays, today, mins, median, predict, guess, mk };
})();
