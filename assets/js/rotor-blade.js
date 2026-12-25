/* Interactive rotor blade on the MECH 498 page (_teaching/mech498.md).
   Free-vortex rotor with constant axial velocity. Mean-radius values come from the
   student project shown above it; every other radius follows from r * Vu = constant. */
(() => {
  const root = document.getElementById('rotor-blade');
  if (!root) return;

  const HUB = 0.3133, MEAN = 0.3995, TIP = 0.4857;          // radius, m
  const VZ = 163.76, U_MEAN = 368.82, VU1 = 133.79, VU2 = 235.03; // m/s, mean radius
  const LIMIT = 0.72;                                       // de Haller number

  function flow(r) {
    const U = U_MEAN * r / MEAN;
    const v1 = VU1 * MEAN / r, v2 = VU2 * MEAN / r; // absolute tangential velocity
    const w1 = v1 - U, w2 = v2 - U;                 // relative tangential velocity
    const deg = w => Math.atan2(w, VZ) * 180 / Math.PI;
    return {
      U, v1, v2, w1, w2,
      turning: deg(w2) - deg(w1),
      reaction: 1 - (v1 + v2) / (2 * U),
      rotor: Math.hypot(VZ, w2) / Math.hypot(VZ, w1),
      stator: Math.hypot(VZ, v1) / Math.hypot(VZ, v2)
    };
  }

  // Schematic section with unit axial chord: the camber line leaves the leading edge at
  // the inlet relative flow angle and reaches the trailing edge at the exit one.
  // Returns the two surfaces as [axial, tangential] points, leading to trailing edge.
  function section(r, n) {
    const f = flow(r), a = f.w1 / VZ, b = f.w2 / VZ;
    const chord = Math.hypot(1, (a + b) / 2), upper = [], lower = [];
    for (let i = 0; i <= n; i++) {
      const t = (1 - Math.cos(Math.PI * i / n)) / 2;
      const y = a * t + (b - a) * t * t / 2, slope = a + (b - a) * t;
      const half = 0.09 * chord * 5 * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t ** 3 - 0.1036 * t ** 4);
      const k = half / Math.hypot(1, slope);
      upper.push([t - slope * k, y + k]);
      lower.push([t + slope * k, y - k]);
    }
    return { upper, lower };
  }

  const slider = root.querySelector('input');
  const buttons = [...root.querySelectorAll('button')];
  const svg = root.querySelector('svg');
  const canvas = root.querySelector('canvas');
  const NS = svg.namespaceURI;
  const stops = { hub: HUB, mean: MEAN, tip: TIP };

  /* ---- Velocity triangles ---- */
  const SPEED = 0.36, CHORD = 100, LE = [82, 182];

  function add(tag, attributes, text) {
    const node = document.createElementNS(NS, tag);
    for (const k in attributes) node.setAttribute(k, attributes[k]);
    if (text !== undefined) node.textContent = text;
    svg.append(node);
    return node;
  }

  function arrow(from, to, kind, name, sub, side) {
    const dx = to[0] - from[0], dy = to[1] - from[1], length = Math.hypot(dx, dy);
    const ux = dx / length, uy = dy / length, head = 10;
    const base = [to[0] - ux * head, to[1] - uy * head];
    add('line', { x1: from[0], y1: from[1], x2: base[0], y2: base[1], class: kind });
    add('path', { class: kind + ' head', d: `M${to}L${base[0] - uy * 4.5} ${base[1] + ux * 4.5}L${base[0] + uy * 4.5} ${base[1] - ux * 4.5}Z` });
    const label = add('text', {
      x: (from[0] + to[0]) / 2 + side * uy * 15, y: (from[1] + to[1]) / 2 - side * ux * 15 + 5, 'text-anchor': 'middle'
    }, name);
    if (sub) {
      const s = document.createElementNS(NS, 'tspan');
      s.setAttribute('dy', 4);
      s.setAttribute('font-size', 11);
      s.textContent = sub;
      label.append(s);
    }
  }

  function drawTriangles(r) {
    const f = flow(r), axial = VZ * SPEED;
    svg.replaceChildren();
    const s = section(r, 24);
    const at = p => `${(LE[0] + p[0] * CHORD).toFixed(1)} ${(LE[1] - p[1] * CHORD).toFixed(1)}`;
    add('path', { class: 'section', d: 'M' + [...s.upper, ...s.lower.reverse()].map(at).join('L') + 'Z' });
    // Relative velocity arrives at the leading edge and leaves from the trailing edge
    const TE = [LE[0] + CHORD, LE[1] - (f.w1 + f.w2) / (2 * VZ) * CHORD];
    [[[LE[0] - axial, LE[1] + f.w1 * SPEED], f.w1, f.v1, '1'], [TE, f.w2, f.v2, '2']].forEach(([start, w, v, n]) => {
      const x = start[0] + axial, wEnd = [x, start[1] - w * SPEED], vEnd = [x, start[1] - v * SPEED];
      arrow(wEnd, vEnd, 'blade', 'U', '', -1);
      arrow(start, wEnd, 'relative', 'W', n, -1);
      arrow(start, vEnd, 'absolute', 'V', n, 1);
    });
  }

  /* ---- Turnable blade ---- */
  const SPAN = 26, N = 14, SIZE = 0.062; // SIZE: drawn axial chord, m (schematic)
  const rows = Array.from({ length: SPAN + 1 }, (_, i) => {
    const r = HUB + (TIP - HUB) * i / SPAN;
    return ring(r).map(p => [p[0], p[1], r]);
  });
  let yaw = -0.35;

  // Closed outline, stacked on the middle of the camber line
  function ring(r) {
    const s = section(r, N), f = flow(r);
    const middle = (f.w1 / VZ) / 2 + (f.w2 - f.w1) / VZ / 8;
    return [...s.upper, ...s.lower.reverse().slice(1, -1)].map(p => [(p[0] - 0.5) * SIZE, (p[1] - middle) * SIZE]);
  }

  function mix(a, b, t) {
    const v = [1, 3, 5].map(i => {
      const p = parseInt(a.slice(i, i + 2), 16), q = parseInt(b.slice(i, i + 2), 16);
      return Math.round(p + (q - p) * t);
    });
    return `rgb(${v})`;
  }

  function drawBlade(r) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w) return;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    const c = canvas.getContext('2d');
    c.scale(ratio, ratio);
    const css = getComputedStyle(root);
    const token = name => css.getPropertyValue(name).trim();
    const dark = token('--metal-dark'), light = token('--metal-light');
    const size = w < 150 ? 12 : 14; // label size, px
    const scale = Math.min((h - 60) / (TIP - HUB + 0.045), w / 0.14, (w - 3.6 * size - 13) / 0.09); // leaves room for LE and TE
    const cos = Math.cos(yaw), sin = Math.sin(yaw), tilt = 0.32;
    const project = ([x, y, z]) => {
      const across = x * cos - y * sin, depth = x * sin + y * cos;
      return [w / 2 + across * scale, h / 2 - ((z - MEAN) * Math.cos(tilt) + depth * Math.sin(tilt)) * scale, depth];
    };
    const points = rows.map(row => row.map(project));
    const faces = [];
    const count = points[0].length;
    for (let i = 0; i < SPAN; i++) {
      for (let j = 0; j < count; j++) {
        const k = (j + 1) % count;
        const quad = [points[i][j], points[i][k], points[i + 1][k], points[i + 1][j]];
        const p = rows[i][j], q = rows[i][k];
        const nx = q[1] - p[1], ny = p[0] - q[0], n = Math.hypot(nx, ny) || 1;
        const facing = Math.abs((nx * cos - ny * sin) / n * 0.75 + (nx * sin + ny * cos) / n * 0.35);
        faces.push({ quad, depth: quad.reduce((sum, v) => sum + v[2], 0), shade: Math.min(1, facing) ** 1.6 });
      }
    }
    faces.push({ quad: points[SPAN], depth: -Infinity, shade: 0.9 }); // tip
    faces.sort((a, b) => b.depth - a.depth);
    const trace = list => {
      c.beginPath();
      list.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
      c.closePath();
    };
    c.lineWidth = 0.8;
    faces.forEach(face => {
      trace(face.quad);
      c.fillStyle = c.strokeStyle = mix(dark, light, face.shade);
      c.fill();
      c.stroke();
    });
    trace(ring(r).map(p => project([p[0], p[1], r])));
    c.lineWidth = 3;
    c.lineJoin = 'round';
    c.strokeStyle = token('--marker');
    c.stroke();
    const label = getComputedStyle(root.querySelector('label'));
    c.fillStyle = label.color;
    c.font = size + 'px ' + label.fontFamily;
    c.textAlign = 'center';
    const heights = [...points[0], ...points[SPAN]].map(p => p[1]);
    c.fillText('Tip', w / 2, Math.min(...heights) - 12);
    c.fillText('Hub', w / 2, Math.max(...heights) + 24);
    // Edge names share one height at midspan, just outside the blade, on whichever side each edge is
    const leading = points[SPAN / 2][0], trailing = points[SPAN / 2][N], leadingLeft = leading[0] < trailing[0];
    const middle = (leading[1] + trailing[1]) / 2;
    const beside = points.flat().filter(p => Math.abs(p[1] - middle) < 10).map(p => p[0]);
    [['LE', leadingLeft], ['TE', !leadingLeft]].forEach(([name, left]) => {
      c.textAlign = left ? 'right' : 'left';
      c.fillText(name, left ? Math.min(...beside) - 6 : Math.max(...beside) + 6, middle + 5);
    });
  }

  /* ---- Controls ---- */
  const set = (name, text) => { root.querySelector(`[data-value="${name}"]`).textContent = text; };

  function draw() {
    const r = +slider.value, f = flow(r);
    const place = Object.keys(stops).find(k => Math.abs(stops[k] - r) < 0.00005);
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.name === place)));
    set('radius', r.toFixed(3));
    slider.setAttribute('aria-valuetext', r.toFixed(3) + ' meters' + (place ? ', ' + place : ''));
    set('speed', f.U.toFixed(0));
    set('turning', f.turning.toFixed(1));
    set('reaction', f.reaction.toFixed(2));
    set('rotor', f.rotor.toFixed(3));
    set('stator', f.stator.toFixed(3));
    root.classList.toggle('stator-warning', f.stator < LIMIT);
    drawTriangles(r);
    drawBlade(r);
  }

  slider.addEventListener('input', draw);
  buttons.forEach(b => b.addEventListener('click', () => { slider.value = stops[b.name]; draw(); }));

  let grip = null;
  canvas.addEventListener('pointerdown', e => { grip = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (grip === null) return;
    yaw += (e.clientX - grip) * 0.012;
    grip = e.clientX;
    drawBlade(+slider.value);
  });
  ['pointerup', 'pointercancel'].forEach(type => canvas.addEventListener(type, () => { grip = null; }));

  root.hidden = false;
  draw();
  new ResizeObserver(() => drawBlade(+slider.value)).observe(canvas);
  new MutationObserver(() => drawBlade(+slider.value)).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
