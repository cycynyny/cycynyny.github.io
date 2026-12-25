/* Interactive ramjet performance chart on the MECH 498 page (_teaching/mech498.md).
   Cycle model: calorically perfect gas, heat added up to Tmax, nozzle expanding to
   ambient pressure, and constant total pressure ratios for inlet, combustor, and nozzle. */
(() => {
  const root = document.getElementById('ramjet-chart');
  if (!root) return;

  const GAMMA = 1.4, R = 287, TA = 220, QR = 45e6; // -, J/(kg K), K, J/kg
  const CP = GAMMA * R / (GAMMA - 1);
  const M_MIN = 1, M_MAX = 8, STEP = 0.01;

  // Specific thrust [kN s/kg] and TSFC [kg/(kN s)], or null where there is no net thrust
  function ramjet(M, Tmax, pressureRatio) {
    const ram = 1 + (GAMMA - 1) / 2 * M * M;
    const T0 = TA * ram;
    const f = (Tmax - T0) / (QR / CP - Tmax);
    const m = ram * Math.pow(pressureRatio, (GAMMA - 1) / GAMMA);
    if (f <= 0 || m <= 1) return null;
    const exit = Math.sqrt(2 * CP * Tmax * (1 - 1 / m));
    const thrust = ((1 + f) * exit - M * Math.sqrt(GAMMA * R * TA)) / 1000;
    return thrust > 0 ? { M, thrust, tsfc: f / thrust } : null;
  }

  function sweep(Tmax, pressureRatio) {
    const points = [];
    for (let i = 0; i <= Math.round((M_MAX - M_MIN) / STEP); i++) {
      const p = ramjet(M_MIN + i * STEP, Tmax, pressureRatio);
      if (p) points.push(p);
    }
    return points;
  }

  const input = name => root.querySelector(`[name="${name}"]`);
  const names = ['mach', 'tmax', 'inlet', 'combustor', 'nozzle'];
  const losses = names.slice(2);
  const show = {
    mach: v => (+v).toFixed(2),
    tmax: v => (+v).toLocaleString('en-US') + ' K',
    inlet: v => v + '%', combustor: v => v + '%', nozzle: v => v + '%'
  };
  const svg = root.querySelector('svg');
  const NS = svg.namespaceURI;
  const PLOTS = [
    { key: 'thrust', title: 'Specific thrust, kN·s/kg', max: 1.4, ticks: [0, 0.4, 0.8, 1.2], top: 30, height: 210, digits: 1,
      best: (a, b) => a.thrust > b.thrust, note: 'Peak' },
    { key: 'tsfc', title: 'Thrust-specific fuel consumption, kg/(kN·s)', max: 0.15, ticks: [0, 0.05, 0.1, 0.15], top: 304, height: 150, digits: 2,
      best: (a, b) => a.tsfc < b.tsfc, note: 'Lowest' }
  ];
  const HEIGHT = 502, LEFT = 42, RIGHT = 12;
  let width = 0;
  const x = M => LEFT + (M - M_MIN) / (M_MAX - M_MIN) * (width - LEFT - RIGHT);

  function add(tag, attributes, text) {
    const node = document.createElementNS(NS, tag);
    for (const k in attributes) node.setAttribute(k, attributes[k]);
    if (text !== undefined) node.textContent = text;
    svg.append(node);
    return node;
  }

  function draw() {
    width = svg.clientWidth;
    if (!width) return;
    const v = {};
    names.forEach(n => {
      v[n] = +input(n).value;
      const text = show[n](input(n).value);
      root.querySelector(`output[for="ramjet-${n}"]`).textContent = text;
      input(n).setAttribute('aria-valuetext', text);
    });
    const ratio = losses.reduce((product, n) => product * v[n] / 100, 1);
    const curve = sweep(v.tmax, ratio);
    const ideal = ratio < 1 ? sweep(v.tmax, 1) : null;
    const now = ramjet(v.mach, v.tmax, ratio);

    svg.replaceChildren();
    svg.setAttribute('viewBox', `0 0 ${width} ${HEIGHT}`);

    PLOTS.forEach(plot => {
      const bottom = plot.top + plot.height;
      const y = value => bottom - value / plot.max * plot.height;
      const line = points => {
        let d = '', open = false;
        points.forEach(p => {
          if (p[plot.key] > plot.max) { open = false; return; }
          d += `${open ? 'L' : 'M'}${x(p.M).toFixed(1)} ${y(p[plot.key]).toFixed(1)}`;
          open = true;
        });
        return d;
      };
      add('text', { x: 0, y: plot.top - 14, class: 'title' }, plot.title);
      plot.ticks.forEach(t => {
        add('line', { x1: LEFT, x2: width - RIGHT, y1: y(t), y2: y(t), class: t ? 'grid' : 'axis' });
        add('text', { x: LEFT - 8, y: y(t) + 4, 'text-anchor': 'end' }, t ? t.toFixed(plot.digits) : '0');
      });
      for (let M = M_MIN; M <= M_MAX; M++) {
        add('text', { x: x(M), y: bottom + 18, 'text-anchor': 'middle' }, M);
      }
      if (ideal) add('path', { d: line(ideal), class: 'ideal' });
      add('line', { x1: x(v.mach), x2: x(v.mach), y1: plot.top, y2: bottom, class: 'cursor' });
      add('path', { d: line(curve), class: plot.key });
      if (curve.length) {
        const best = curve.reduce((a, b) => plot.best(b, a) ? b : a);
        if (best[plot.key] <= plot.max) {
          const thrust = plot.key === 'thrust';
          add('circle', { cx: x(best.M), cy: y(best[plot.key]), r: 5, class: plot.key + ' dot' });
          add('text', { x: x(best.M), y: y(best[plot.key]) + (thrust ? -13 : 23), 'text-anchor': 'middle', class: 'label' },
            `${plot.note} at Mach ${best.M.toFixed(1)}`);
        }
      }
      if (now && now[plot.key] <= plot.max) {
        add('circle', { cx: x(v.mach), cy: y(now[plot.key]), r: 4, class: plot.key + ' ring' });
      }
    });
    add('text', { x: (LEFT + width - RIGHT) / 2, y: HEIGHT - 8, 'text-anchor': 'middle' }, 'Flight Mach number');

    root.querySelector('.ramjet-thrust').textContent = now ? now.thrust.toFixed(2) + ' kN·s/kg' : 'No net thrust';
    root.querySelector('.ramjet-tsfc').textContent = now ? now.tsfc.toFixed(3) + ' kg/(kN·s)' : 'Not defined';
    root.querySelector('.ramjet-key').style.visibility = ideal ? 'visible' : 'hidden';
  }

  // Pointing at (or dragging sideways across) the plots moves the Mach number slider
  function point(event) {
    const box = svg.getBoundingClientRect();
    const M = M_MIN + (event.clientX - box.left - LEFT) / (box.width - LEFT - RIGHT) * (M_MAX - M_MIN);
    input('mach').value = Math.min(M_MAX, Math.max(M_MIN, M));
    draw();
  }
  svg.addEventListener('pointermove', point);
  svg.addEventListener('pointerdown', point);
  root.addEventListener('input', draw);
  root.querySelector('button').addEventListener('click', () => {
    names.forEach(n => { input(n).value = input(n).defaultValue; });
    draw();
  });
  root.hidden = false;
  new ResizeObserver(draw).observe(svg);
  draw();
})();
