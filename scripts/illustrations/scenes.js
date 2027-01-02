// One scene per article (key = article file name). Each picture has its own idea, taken from the story.
import { THREE, style, V, G, at, sc, solid, box, cyl, sph, cap, lathe, tor, tube, profile, vacuum, mower, humanoid, dog, arm, amr, server, scrubber, rover, person, robotHead, car, facets, ext, tower, hand, aim, star, rng, grass, canvasTex, panel, glowLine } from './kit.js';

export const scenes = {};
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o });
const plane = (w, d, c, y = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(c)); m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; return m; };

// Chicago: robots have become part of the skyline, and the elevated train runs on mobile robots.
scenes['automate-2026-chicago-record-humanoids'] = (k) => {
  k.bg('#2b1b5e', '#7a2f7d', '#f0626a', '#ffb765');
  k.look([0, 5.6, 34], [0, 6.75, 0], 27); k.sun([-14, 16, 16], 2.6, '#ffd9b0', 26);
  const r = rng(11), disc = new THREE.Mesh(new THREE.CircleGeometry(6.4, 80), new THREE.MeshBasicMaterial({ color: '#ffe0a0' })); at(disc, 5.4, 9.6, -30); k.add(disc);
  const tex = (lit) => canvasTex(128, 256, (c) => { c.fillStyle = '#33245f'; c.fillRect(0, 0, 128, 256); for (let y = 6; y < 250; y += 14) for (let x = 6; x < 120; x += 15) { c.fillStyle = r() < lit ? '#ffd27a' : '#4b3a80'; c.fillRect(x, y, 9, 8); } });
  const tower = (x, z, w, h, steps = 1) => { let y = 0; for (let i = 0; i < steps; i++) { const ww = w * (1 - i * 0.24), hh = h / steps; const b = box(ww, hh, ww, '#fff', { r: 0, w: 0.04 }); const t = tex(0.3); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, hh / 5); b.children[0].material = mat('#fff', { map: t, emissive: '#fff', emissiveMap: t, emissiveIntensity: 0.55 }); k.add(at(b, x, y + hh / 2, z)); y += hh; } k.add(at(cyl(0.05, 0.08, 2, '#33245f'), x, y + 1, z)); };
  [[-17, -8, 3, 9, 2], [-13.6, -6, 2.6, 12, 3], [-5.9, -9, 3, 13.5, 3], [5.2, -8, 2.8, 14, 2], [8.6, -10, 3, 9, 1], [13.6, -6, 2.8, 12.4, 3], [17.4, -8, 3.2, 8, 1], [-9.6, -10, 3, 8, 1], [1.8, -12, 3, 9, 1], [-2.5, -12, 2.6, 8, 1]].forEach((t) => tower(...t));
  k.add(at(sc(arm({ body: '#ff7d3b', a: [0.9, 0.2, 1.15, 0.9] }), 2.15), -9.8, 2, -4), at(sc(arm({ body: '#38c7b4', a: [-0.9, 0.1, 1.05, 1.1] }), 1.9), 9.8, 2, -4));
  k.add(at(sc(humanoid({ rS: [-0.2, 0, -2.5], rE: -0.3, lS: [-0.35, 0, 0.35], lE: -0.9, look: 0.2, nod: 0.1 }), 2.35), 0, 0.6, -3));
  // elevated line
  for (let x = -20; x <= 20; x += 4) k.add(at(box(0.35, 3, 0.35, '#3a2a63', { r: 0 }), x, 1.5, 3.6), at(box(0.35, 3, 0.35, '#3a2a63', { r: 0 }), x, 1.5, 6.4), at(box(0.2, 0.2, 3, '#3a2a63', { r: 0 }), x, 2.7, 5));
  k.add(at(box(44, 0.3, 3.3, '#4d3a80', { r: 0 }), 0, 3.05, 5)); [4.2, 5.8].forEach((z) => k.add(at(box(44, 0.12, 0.14, '#ffcf8a', { r: 0 }), 0, 3.26, z)));
  for (let i = 0; i < 5; i++) k.add(at(sc(amr({ accent: ['#7ff0c8', '#ffd166'][i % 2] }), 0.98), -9.2 + i * 3.4, 3.3, 5, 0, Math.PI / 2));
  // visitors
  for (let i = 0; i < 74; i++) { const x = -19 + r() * 38, z = 8 + r() * 6, c = ['#241a4a', '#33245f', '#1a1238', '#5a2f6e'][(r() * 4) | 0]; k.add(at(G(at(cap(0.26, 0.62, c, { line: false }), 0, 0.6, 0), at(sph(0.2, c, { line: false }), 0, 1.36, 0), r() < 0.3 && at(cap(0.07, 0.6, c, { line: false }), 0.3, 1.3, 0, 0, 0, -0.4)), x, 0, z)); }
  k.add(plane(90, 60, '#4a2a66'));
};

// The robot's map of the home stays under glass: the line to the cloud is cut.
scenes['dji-romo-2-europe-launch-local-data-mode'] = (k) => {
  k.bg('#052a33', '#0a4650', '#0e5b62');
  k.look([1, 13.4, 20.5], [1, 0.35, -0.4], 28); k.sun([-9, 15, 5], 2.7, '#fff3df');
  k.add(plane(120, 120, '#0b4a52'));
  const wall = (x, z, w, d) => k.add(at(box(w, 1.1, d, '#e8f3f0', { r: 0.03 }), x, 0.55, z));
  k.add(at(box(17.4, 0.16, 10.6, '#d7b98c', { r: 0.02 }), -1.2, 0.02, 0)); for (let i = 0; i < 16; i++) k.add(at(box(17.3, 0.012, 0.03, '#b8976a', { line: false, r: 0 }), -1.2, 0.108, -4.9 + i * 0.65));
  wall(-1.2, -5.2, 17.4, 0.3); wall(-9.8, 0, 0.3, 10.6); wall(7.4, -3.2, 0.3, 4.2); wall(7.4, 3.9, 0.3, 2.8); wall(-6.2, 5.2, 7.4, 0.3); wall(5, 5.2, 5, 0.3); wall(-4.4, -3.7, 0.3, 3); wall(-7.9, 1.2, 3.6, 0.3); wall(4, -2.2, 0.3, 1);
  k.add(at(box(3.1, 0.7, 1.4, '#ff9d6b', { r: 0.25 }), -7.6, 0.5, 3.8), at(box(3.1, 1.15, 0.45, '#ff9d6b', { r: 0.2 }), -7.6, 0.7, 4.6)); // sofa
  k.add(at(cyl(1.05, 1.05, 0.12, '#f6efe2'), 5.6, 1.1, -3.4), at(cyl(0.1, 0.35, 1, '#6d5a43'), 5.6, 0.55, -3.4)); // table
  k.add(at(cyl(0.45, 0.35, 0.6, '#e8f3f0'), -9, 0.4, -4.4)); for (let i = 0; i < 9; i++) k.add(at(tube([V(0, 0, 0), V(Math.cos(i) * 0.5, 1.2, Math.sin(i) * 0.5), V(Math.cos(i) * 1.1, 1.2, Math.sin(i) * 1.1)], 0.07, '#2fa36b'), -9, 0.6, -4.4)); // plant
  const rob = at(sc(vacuum({ arm: 1.75, accent: '#58f0c4' }), 1.28), -0.2, 0.12, 0.1, 0, 0.3, 0); k.add(rob); rob.updateMatrixWorld(true);
  // LiDAR points on the walls
  const r = rng(5), pts = []; const put = (x0, z0, x1, z1, n) => { for (let i = 0; i < n; i++) { const t = r(); pts.push(V(x0 + (x1 - x0) * t, 0.2 + r() * 0.95, z0 + (z1 - z0) * t)); } };
  put(-4.2, -5.02, 7.2, -5.02, 260); put(7.22, -5, 7.22, -1.2, 110); put(-9.6, 1.4, -9.6, 5, 90); put(-9.6, 1.38, -6.1, 1.38, 80); put(-4.22, -5, -4.22, -2.2, 70);
  const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 8, 6), new THREE.MeshBasicMaterial({ color: '#19e0a5' }), pts.length); pts.forEach((p, i) => im.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y, p.z))); k.add(im);
  for (let i = 0; i < 26; i++) { const p = pts[(i * 23) % pts.length]; k.add(glowLine([V(-0.8, 1.6, 0), p.clone().lerp(V(-0.8, 1.6, 0), 0.5), p], 0.011, '#58f0c4', 0.5)); }
  // glass dome = data stays home
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#bff5ff', transparent: true, opacity: 0.13, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false })); dome.scale.set(4.95, 3.9, 4.95); at(dome, -0.35, 0.12, 0); k.add(dome, at(tor(4.95, 0.05, '#c9fbff', { glow: 0.5, line: false }), -0.35, 0.18, 0, Math.PI / 2));
  rob.add(at(tor(1.7, 0.03, '#ff7a1a', { arc: 2.147, glow: 0.8, line: false }), -1.3, 0.03, 0.2, Math.PI / 2, 0, 1.95));
  // cloud and cut line
  const cl = G(); [[0, 0, 0.9], [-0.95, -0.2, 0.65], [0.95, -0.15, 0.72], [0.4, 0.45, 0.7]].forEach(([x, y, q]) => cl.add(at(sph(q, '#dfeff0'), x, y, 0))); k.add(at(cl, 10.9, 3, -2.2));
  k.add(glowLine([V(3.7, 1.6, 0.2), V(5.4, 2.3, -0.2), V(6.7, 2.7, -0.6)], 0.05, '#ff7a5c'), glowLine([V(8.3, 3, -1.1), V(9.3, 3.05, -1.4)], 0.05, '#ff7a5c'));
  [0.8, -0.8].forEach((a) => k.add(at(box(1.2, 0.17, 0.17, '#ff5a3c', { glow: 0.4 }), 7.5, 2.85, -0.8, -0.5, 0, a)));
  k.label(rob.localToWorld(V(-3, 0.45, 0.5)), -130, -390, '123° mop arm', 'reaches into corners', '#eafff8');
  k.label(V(1.1, 3.75, 0), 70, -105, 'Local Data Mode', 'maps stay on the robot', '#eafff8');
};

// Everything that enters the EU market from 20 January 2027 passes through the ring of stars.
scenes['eu-machinery-regulation-2027-robots'] = (k) => {
  k.bg('#0a1c6e', '#1539b8', '#2f62e6');
  k.look([5, 7, 25.4], [0.2, 3.75, 0], 27.5); k.sun([7, 16, 12], 2.8, '#fff', 18); k.add(plane(160, 160, '#1539b8'));
  k.add(at(box(34, 0.5, 4.2, '#dfe6ff', { r: 0.1 }), 0, 1.1, 0), at(box(34, 0.12, 3.5, '#263056', { r: 0.02 }), 0, 1.4, 0)); for (let x = -16; x < 17; x += 0.8) k.add(at(box(0.05, 0.02, 3.4, '#5b6aa5', { line: false, r: 0 }), x, 1.47, 0));
  for (let x = -14; x <= 14; x += 4) [-1.6, 1.6].forEach((z) => k.add(at(box(0.3, 1, 0.3, '#93a5e8'), x, 0.45, z)));
  const ring = at(G(), 0, 4.2, 0, 0, Math.PI / 2 - 0.62, 0); ring.add(at(tor(4.05, 0.16, '#0c2184'), 0, 0, 0)); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; ring.add(at(star(0.66, '#ffd21f', { glow: 0.28, rough: 0.3 }), Math.sin(a) * 4.05, Math.cos(a) * 4.05, 0.2)); }
  const film = new THREE.Mesh(new THREE.CircleGeometry(3.9, 80), new THREE.MeshBasicMaterial({ color: '#ffe680', transparent: true, opacity: 0.15, side: THREE.DoubleSide, depthWrite: false })); ring.add(film); k.add(ring);
  style.ghost = { fill: '#2350d8', ink: '#dbe7ff' };
  k.add(at(sc(mower(), 0.98), -4.7, 1.46, 0, 0, Math.PI / 2 - 0.25), at(sc(humanoid({ lH: [-0.4, 0], rH: [0.35, 0], rK: 0.35, lS: [0.4, 0, 0.12], rS: [-0.4, 0, -0.12] }), 1), -9.4, 1.46, 0, 0, Math.PI / 2 - 0.4));
  style.ghost = null;
  k.add(at(sc(amr({ accent: '#ffd21f' }), 1.05), 3.9, 1.46, 0.2, 0, Math.PI / 2 - 0.3), at(sc(arm({ body: '#ff8a2a', accent: '#ffd21f', a: [0.7, 0.2, 1.25, 0.9] }), 0.98), 7.4, 1.46, 0));
  [[3.9, 0.55], [7.4, 0.55]].forEach(([x]) => { k.add(at(cyl(0.62, 0.62, 0.12, '#22c48a'), x, 1.05, 2.25, Math.PI / 2)); k.add(at(tube([V(-0.28, 0, 0), V(-0.07, -0.2, 0), V(0.3, 0.24, 0)], 0.06, '#fff', { line: false, t: 0 }), x, 1.05, 2.35)); });
  const cal = canvasTex(512, 560, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#e63c2f'; c.fillRect(0, 0, w, 140); c.textAlign = 'center'; c.fillStyle = '#fff'; c.font = '700 74px Inter'; c.fillText('JAN 2027', w / 2, 98); c.fillStyle = '#101a4a'; c.font = '800 330px Inter'; c.fillText('20', w / 2, 455); });
  const cg = G(at(box(3.1, 3.4, 0.35, '#fff', { r: 0.06 }), 0, 0, 0), at(panel(3, 3.28, cal), 0, 0, 0.19)); [-0.9, 0.9].forEach((x) => cg.add(at(tor(0.24, 0.06, '#1a2450'), x, 1.72, 0, 0, Math.PI / 2))); k.add(at(cg, 6.6, 7.6, -3.4, -0.04, 0.12, 0.04));
};

// Exploded view: what the 2026 generation of robot vacuums is made of. Steam, roller, climbing legs.
scenes['ifa-2026-robot-vacuums-chinese-brands'] = (k) => {
  k.bg('#ffd9c4', '#ffb79c', '#ff9478'); style.ink = '#2a1230';
  k.look([0.6, 8.8, 27], [0.6, 4.15, 0], 23.5); k.sun([-8, 18, 12], 2.6, '#fff', 15); k.shadowFloor(0.22, -0.3);
  const e = at(sc(G(), 1.08), -2.4, 0, 0, 0.1, 0.55, 0.06); k.add(e); const D = '#2b2540', L = '#fff8f2', A = '#18b8a6', O = '#ff5a36';
  // 1 roller mop and brushes
  const l1 = at(G(), 0, 0.2, 0); l1.add(at(cyl(0.3, 0.3, 3, A), 0, 0, -0.95, 0, 0, Math.PI / 2), at(cyl(0.12, 0.12, 3.4, D), 0, 0, -0.95, 0, 0, Math.PI / 2), at(cyl(0.22, 0.22, 2.1, O), 0, 0, 0.55, 0, 0, Math.PI / 2)); for (let i = 0; i < 9; i++) l1.add(at(tor(0.25, 0.04, D, { line: false }), -0.96 + i * 0.24, 0, 0.55, 0, Math.PI / 2 - 0.4)); e.add(l1);
  // 2 chassis
  const l2 = at(G(), 0, 1.35, 0); l2.add(lathe([[0, 0], [2.05, 0], [2.15, 0.12], [2.15, 0.42], [2.03, 0.42], [2.03, 0.16], [0, 0.16]], L, { double: true })); [-1.6, 1.6].forEach((x) => l2.add(at(cyl(0.42, 0.42, 0.34, D), x, 0.12, -0.1, 0, 0, Math.PI / 2), at(cyl(0.18, 0.18, 0.4, O), x, 0.12, -0.1, 0, 0, Math.PI / 2))); l2.add(at(cyl(0.16, 0.16, 0.5, A), -1.3, 0.1, 1.35), at(box(0.8, 0.12, 0.6, D), 0.1, 0.24, 1.2)); e.add(l2);
  // 3 core: battery, fan, dust box, steam boiler
  const l3 = at(G(), 0, 2.6, 0); l3.add(at(box(1.5, 0.42, 0.8, A), -0.65, 0.2, 0.95)); for (let i = 0; i < 4; i++) l3.add(at(cyl(0.16, 0.16, 0.76, '#e9fffa'), -1.2 + i * 0.36, 0.46, 0.95, Math.PI / 2)); l3.add(at(cyl(0.6, 0.6, 0.5, D), 1.05, 0.25, 0.4), at(cyl(0.42, 0.42, 0.08, L), 1.05, 0.52, 0.4)); for (let i = 0; i < 10; i++) l3.add(at(box(0.05, 0.1, 0.34, O, { r: 0.01 }), 1.05 + Math.sin(i * 0.628) * 0.22, 0.6, 0.4 + Math.cos(i * 0.628) * 0.22, 0, i * 0.628 + 0.5)); l3.add(at(box(2.2, 0.5, 0.9, '#ffd9b0', { r: 0.14 }), 0, 0.25, -1.05), at(cap(0.26, 0.9, O), 0, 0.76, -1.05, 0, 0, Math.PI / 2), at(tube([V(0.6, 0.9, -1.05), V(1.4, 1.1, -0.6), V(1.5, 0.3, -0.5)], 0.06, D))); e.add(l3);
  // 4 circuit board
  const l4 = at(G(), 0, 4.75, 0); l4.add(cyl(1.75, 1.75, 0.07, '#12806f')); [[0, 0, 0.7, 0.7], [-0.9, 0.5, 0.5, 0.34], [0.9, -0.4, 0.4, 0.6], [0.7, 0.8, 0.5, 0.3], [-0.6, -0.8, 0.6, 0.4]].forEach(([x, z, w, d]) => l4.add(at(box(w, 0.13, d, D, { r: 0.02 }), x, 0.1, z))); for (let i = 0; i < 14; i++) l4.add(at(box(0.025, 0.012, 0.9, '#ffd166', { line: false, r: 0 }), Math.sin(i * 0.449) * 1.05, 0.045, Math.cos(i * 0.449) * 1.05, 0, i * 0.449)); e.add(l4);
  // 5 cover, 6 LiDAR turret
  const l5 = at(G(), 0, 5.75, 0); l5.add(lathe([[0.62, 0.32], [1.95, 0.3], [2.12, 0.18], [2.16, -0.1], [2.1, -0.1], [2.04, 0.12], [0.62, 0.22], [0.62, 0.32]], L, { double: true }), at(box(0.8, 0.05, 0.24, D), 0, 0.33, 1.25)); e.add(l5);
  const l6 = at(G(), 0, 6.75, 0); l6.add(cyl(0.56, 0.6, 0.34, D), at(cyl(0.44, 0.44, 0.06, L), 0, 0.2, 0), at(tor(0.59, 0.035, A, { glow: 0.7, line: false }), 0, 0.02, 0, Math.PI / 2)); e.add(l6);
  for (const [x, z] of [[2, 0], [-2, 0], [0, 2]]) for (let y = 0.6; y < 5.4; y += 0.36) e.add(at(box(0.03, 0.18, 0.03, '#7a2a3a', { line: false, r: 0 }), x, y, z));
  // steam
  const r = rng(3); for (let i = 0; i < 34; i++) { const t = r(), m = new THREE.Mesh(new THREE.SphereGeometry(0.2 + t * 0.5, 20, 14), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.2, depthWrite: false })); at(m, -5.1 - t * 2.4 + (r() - 0.5) * 0.7, 0.3 + t * 2.3 + (r() - 0.5) * 0.8, -0.5 + (r() - 0.5)); k.add(m); }
  // climbing robot on steps
  for (let i = 0; i < 4; i++) k.add(at(box(6 - i * 1.4, 0.72, 4.2, ['#ff7f61', '#ff8d70', '#ff9b80', '#ffa990'][i], { r: 0.05 }), 6.6 + i * 0.7, 0.06 + i * 0.72, 0));
  k.add(at(sc(vacuum({ legs: 0.9, body: '#fff8f2', accent: '#18b8a6', dark: D }), 0.92), 5.55, 2.0, 0.1, -0.42, Math.PI / 2 - 0.28, 0, 'YXZ'));
  k.scene.children.at(-1).rotation.order = 'YXZ';
  e.updateMatrixWorld(true); const L_ = (x, y, z) => e.localToWorld(V(x, y, z));
  k.label(L_(-1.7, 0.2, -0.95), -120, 10, 'Roller mop', 'rinsed while it runs', '#3a1230'); k.label(L_(-0.6, 3.5, -1.05), -150, -70, 'Steam boiler', 'up to 180 °C claimed', '#3a1230'); k.label(L_(0.5, 6.8, 0), 130, -30, 'LiDAR turret', '', '#3a1230'); k.label(V(6.4, 3.1, 0.6), 40, -140, 'Lifting chassis', 'climbs thresholds', '#3a1230');
};

// "One brain, multiple embodiments": six robot types wired to one shared core.
scenes['pudu-robotics-europe-partner-summit-neuss'] = (k) => {
  k.bg('#efe9ff', '#d9d0ff', '#bfb2fb'); style.ink = '#221a55';
  k.look([0, 14.5, 25], [0, 1.75, 0.35], 27.2); k.sun([-9, 18, 10], 2.5, '#fff', 17); k.add(plane(160, 160, '#cfc4ff'));
  const core = at(G(), 0, 0, -0.2); core.add(at(cyl(1.9, 2.1, 0.5, '#fff'), 0, 0.25, 0), at(tor(1.92, 0.06, '#6a4bff', { glow: 0.8, line: false }), 0, 0.5, 0, Math.PI / 2), at(cyl(0.8, 1.1, 0.5, '#221a55'), 0, 0.75, 0)); k.add(core);
  const r = rng(21), n = Array.from({ length: 46 }, () => { const u = r() * 2 - 1, a = r() * 6.283, q = Math.sqrt(1 - u * u), R = 1.05 + r() * 0.35; return V(Math.cos(a) * q * R * 1.12, u * R * 0.95 + 2.7, Math.sin(a) * q * R - 0.2); });
  n.forEach((p, i) => { k.add(at(sph(0.07 + r() * 0.07, i % 4 ? '#6a4bff' : '#ff7a59', { glow: 0.35, w: 0.012 }), p.x, p.y, p.z)); n.slice(i + 1).forEach((q) => p.distanceTo(q) < 0.95 && k.add(glowLine([p, q], 0.02, '#6a4bff', 0.75))); });
  k.add(at(sph(1.72, '#fff', { alpha: 0.2, line: false, rough: 0.05 }), 0, 2.7, -0.2));
  const kit = { body: '#ffffff', dark: '#2a2360' };
  const pods = [[server({ ...kit, accent: '#ff9f43' }), 0.82, '#ffe3c2', '#ff9f43'], [scrubber({ ...kit, accent: '#2f9bff' }), 0.98, '#cfe6ff', '#2f9bff'], [dog({ ...kit, accent: '#ffce2e', legs: [[0.75, -1.35], [0.3, -0.9], [0.4, -1], [0.8, -1.4]] }), 0.98, '#fff0b8', '#e5b000'], [humanoid({ ...kit, wheels: true, accent: '#ff6b9a', lS: [-0.6, 0, 0.25], lE: -1.1, rS: [-0.5, 0, -0.25], rE: -1.2 }), 0.8, '#ffd3e1', '#ff6b9a'], [humanoid({ ...kit, accent: '#6a4bff', rS: [0, 0, -2.45], rE: -0.35, lS: [0.1, 0, 0.2] }), 0.8, '#ddd4ff', '#6a4bff'], [mower({ body: '#fff', dark: '#2a2360', accent: '#25b877' }), 0.78, '#c5f2da', '#25b877']];
  const pos = [[-9.4, 1.9], [-5.1, 4.6], [5.1, 4.6], [9.4, 1.9], [5.6, -4.2], [-5.6, -4.2]];
  const order = [0, 1, 5, 3, 4, 2];
  order.forEach((j, i) => { const [m, s, c, w] = pods[j], [x, z] = pos[i]; k.add(at(cyl(2.25, 2.35, 0.36, c), x, 0.18, z), at(tor(2.27, 0.05, w, { glow: 0.5, line: false }), x, 0.37, z, Math.PI / 2), at(sc(m, s), x, 0.36, z, 0, -x * 0.045 + (j === 5 || j === 1 || j === 2 ? (x < 0 ? 0.55 : -0.55) : 0)));
    const d = V(x, 0, z + 0.2).normalize(), a = V(d.x * 2, 0.1, d.z * 2 - 0.2), b = V(x - d.x * 2.3, 0.1, z - d.z * 2.3), mid = a.clone().lerp(b, 0.5).add(V(d.z * 0.5, 0, -d.x * 0.5)); k.add(tube([a, mid, b], 0.1, w, { glow: 0.3 })); for (let t = 0; t < 1; t += 0.25) k.add(at(sph(0.16, '#fff', { w: 0.015 }), ...new THREE.CatmullRomCurve3([a, mid, b]).getPoint(t + 0.1).toArray())); });
};

// Cologne seen from above: a swarm of mowers cuts the cathedral into the lawn.
scenes['spoga-gafa-2026-chinese-robot-mowers'] = (k) => {
  k.bg('#1f7a3a', '#1f7a3a'); style.ink = '#0c2a18';
  k.look([0, 30, 8.5], [0, 0, 0.35], 27); k.sun([-14, 15, -5], 3, '#fff4d2', 18);
  
  // cathedral front elevation, x = width, z = height (top = -z)
  const S = 10.2, mk = canvasTex(1024, 640, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, 1024, 640); c.fillStyle = '#fff'; const X = (x) => 512 + x * 44, Y = (y) => 596 - y * 49; const poly = (p) => { c.beginPath(); p.forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](X(a), Y(b))); c.fill(); };
    [-1, 1].forEach((s) => { poly([[s * 0.95, 0], [s * 4.2, 0], [s * 4.2, 4.4], [s * 3.9, 4.4], [s * 3.8, 6.6], [s * 2.58, 11.4], [s * 1.35, 6.6], [s * 1.25, 4.4], [s * 0.95, 4.4]]); [[4.05, 5.3], [1.1, 5.3]].forEach(([x, y]) => poly([[s * (x - 0.22), 4.3], [s * (x + 0.22), 4.3], [s * x, y + 0.7]])); poly([[s * 4.2, 0], [s * 5.6, 0], [s * 5.6, 2.1], [s * 4.9, 3], [s * 4.2, 2.5]]); }); poly([[-0.95, 0], [0.95, 0], [0.95, 4.2], [0, 6], [-0.95, 4.2]]);
    c.fillStyle = '#000'; const lancet = (x, y, w, h) => { c.beginPath(); c.moveTo(X(x - w / 2), Y(y)); c.lineTo(X(x - w / 2), Y(y + h * 0.65)); c.lineTo(X(x), Y(y + h)); c.lineTo(X(x + w / 2), Y(y + h * 0.65)); c.lineTo(X(x + w / 2), Y(y)); c.fill(); };
    lancet(0, 0, 1.05, 2); lancet(0, 2.5, 0.85, 2.4); [-1, 1].forEach((s) => { lancet(s * 2.58, 0, 0.95, 1.7); [2, 3.2].forEach((x) => { lancet(s * x, 2.2, 0.55, 1.9); lancet(s * x, 4.6, 0.5, 1.8); }); [7.1, 8, 8.8].forEach((y, i) => lancet(s * 2.58, y, 0.62 - i * 0.14, 0.62)); lancet(s * 4.9, 0.4, 0.5, 1.4); }); });
  const d = mk.image.getContext('2d').getImageData(0, 0, 1024, 640).data, cut = (x, z) => { const u = ((x / S + 1) / 2) * 1024 | 0, v = ((z / (S * 0.625) + 1) / 2) * 640 | 0; return u >= 0 && u < 1024 && v >= 0 && v < 640 && d[(v * 1024 + u) * 4] > 128; };
  const trails = [[-12, -4.4, -6.2], [-13, 0.6, -7], [12.2, -2.2, 6], [12.8, 3.6, 7]]; const tr = (x, z) => trails.some(([a, tz, b]) => Math.abs(z - tz) < 0.72 && x > Math.min(a, b) && x < Math.max(a, b));
  const ground = canvasTex(2048, 1152, (c) => { c.fillStyle = '#1c5e2c'; c.fillRect(0, 0, 2048, 1152); for (let i = 0; i < 1024; i++) for (let j = 0; j < 576; j++) { const x = (i / 1024 - 0.5) * 36, z = (j / 576 - 0.5) * 20.25; if (cut(x, z)) c.fillStyle = Math.floor((x + 40) / 0.62) % 2 ? '#c3e26a' : '#a3cf52'; else if (tr(x, z)) c.fillStyle = '#86bd4a'; else continue; c.fillRect(i * 2, j * 2, 2, 2); } });
  k.add(at(panel(36, 20.25, ground, { lit: true }), 0, 0, 0, -Math.PI / 2));
  k.add(grass(-17.5, 17.5, -9.6, 9.6, 330000, (x, z) => (cut(x, z) || tr(x, z) ? 0.09 : 0.42), (x, z) => (cut(x, z) ? [0.235, 0.62, Math.floor((x + 40) / 0.62) % 2 ? 0.6 : 0.5] : tr(x, z) ? [0.25, 0.5, 0.45] : [0.34, 0.55, 0.235]), 0.045));
  const c = ['#ff7a1a', '#ffd21f', '#35b6ff', '#ff5470', '#b78bff', '#7ff0c8'];
  [[-12, -4.4, -Math.PI / 2], [-13, 0.6, -Math.PI / 2], [12.2, -2.2, Math.PI / 2], [12.8, 3.6, Math.PI / 2], [-2.55, -6.0, Math.PI], [0, 5.9, 0.0], [-8.6, 4.9, -1.2], [7.2, -5.6, 2.5]].forEach(([x, z, a], i) => k.add(at(sc(mower({ accent: c[i % 6], lidar: i % 2 === 0 }), i === 5 ? 0.62 : 0.6), x, 0.05, z, 0, a)));
};

// Listing day: the robot dog leaps up the price candles, the humanoid strikes the gong.
scenes['unitree-shanghai-star-market-debut'] = (k) => {
  k.bg('#2a0410', '#7d0b1f', '#d3202a'); style.ink = '#1c0410';
  k.look([-3, 7.8, 30], [0.5, 5.35, 0], 26); k.sun([-10, 18, 14], 2.8, '#ffe9c9', 18); k.add(plane(160, 160, '#8f1022'));
  for (let i = 0; i < 9; i++) k.add(at(box(60, 0.03, 0.03, '#ff8a7a', { line: false, r: 0, glow: 0.2 }), 0, i * 1.6, -7));
  const hs = [1.1, 0.8, 1.6, 2.3, 3.0, 4.2]; hs.forEach((h, i) => { const x = -10.6 + i * 2.75, up = i !== 1, c = up ? '#ff3b3b' : '#1fae7a'; k.add(at(box(1.9, h, 2.6, c, { r: 0.08, rough: 0.35 }), x, h / 2, 0)); if (i < 2 || i === 3) k.add(at(cyl(0.05, 0.05, 1.1, '#ffd9a8'), x, h + 0.5, -0.9)); });
  k.add(at(box(8.2, 5.4, 4.6, '#ff3b3b', { r: 0.1, rough: 0.35 }), 9.1, 2.7, 0), at(box(8.3, 0.16, 4.7, '#ffd166'), 9.1, 5.45, 0));
  const dg = at(sc(dog({ body: '#f3f4f8', accent: '#ffd166', legs: [[-0.75, -0.5], [-0.35, -0.7], [0.95, -0.45], [0.7, -0.35]] }), 1.18), -2.6, 4.0, 0.2, 0, 0, 0); dg.rotation.set(-0.42, Math.PI / 2 - 0.12, 0, 'YXZ'); k.add(dg);
  for (let i = 0; i < 3; i++) k.add(glowLine([V(-10.4 - i * 0.4, 2 + i * 0.9, 0.3), V(-8, 3.2 + i * 0.95, 0.3), V(-5.2, 3.9 + i * 0.75, 0.3)], 0.035, '#ffd9a8', 0.75));
  // gong
  const gg = at(G(), 11, 5.5, -0.5, 0, -0.55, 0); [-2, 2].forEach((x) => gg.add(at(box(0.3, 5.2, 0.3, '#5a1420'), x, 2.6, 0), at(box(0.5, 0.25, 1.4, '#5a1420'), x, 0.12, 0))); gg.add(at(box(5, 0.36, 0.42, '#5a1420'), 0, 5.2, 0)); const disc = lathe([[0, -0.04], [1.5, -0.04], [1.55, -0.2], [1.64, -0.2], [1.62, 0.0], [1.5, 0.1], [1.2, 0.1], [1.17, 0.14], [1.13, 0.1], [0.5, 0.12], [0.42, 0.24], [0, 0.24]], '#f7b92e', { metal: 0.25, rough: 0.35 }); gg.add(at(disc, 0, 2.75, 0, Math.PI / 2)); [-0.8, 0.8].forEach((x) => gg.add(at(cyl(0.03, 0.03, 1.2, '#fff'), x, 4.6, 0))); [2.15, 2.6, 3.05].forEach((R) => [0, Math.PI].forEach((o) => { const t = tor(R, 0.035, '#ffd166', { arc: 0.9, glow: 0.9, line: false }); gg.add(at(t, 0, 2.75, 0.3, 0, 0, o - 0.45)); })); k.add(gg);
  const hm = at(sc(humanoid({ body: '#f3f4f8', accent: '#ffd166', lS: [-1.75, 0, 0.1], lE: -0.35, lTool: at(G(at(cyl(0.05, 0.05, 1.3, '#5a1420'), 0, 0, 0.45, Math.PI / 2), at(cyl(0.26, 0.26, 0.56, '#fff'), 0, 0, 1.1, 0, 0, 0)), 0, 0, 0), rS: [0.4, 0, -0.3], rE: -0.5, twist: -0.3, lH: [-0.35, 0.05], rH: [0.3, -0.05], rK: 0.2, look: 0.2 }), 0.98), 7.2, 5.5, 0.9, 0, Math.PI / 2 - 0.45); k.add(hm);
  k.add(at(box(6.9, 3.9, 0.06, '#c91f2b', { r: 0.02 }), 9.1, 2.65, 2.31), tube([[-3, -1.3], [-2.2, -0.9], [-1.5, -1.2], [-0.6, -0.4], [0.1, -0.6], [1, 0.5], [1.7, 0.3], [2.8, 1.5]].map(([x, y]) => V(9.1 + x, 2.65 + y, 2.42)), 0.07, '#ffd166', { t: 0, glow: 0.4 }));
  k.label(dg.position.clone().add(V(-0.6, 2.3, 0)), -110, -156, 'Over 500% up', 'first trading day', '#ffe9c9');
};

// New foreign-made humanoids stop at a red wall; their radio approval does not get through.
scenes['us-fcc-bans-foreign-humanoid-robots'] = (k) => {
  k.bg('#101c2e', '#22405e', '#5b7f98'); style.ink = '#0a1220';
  k.look([-8.5, 8.2, 25], [-0.6, 3.05, -0.6], 29.5); k.sun([-10, 17, 12], 2.7, '#fff', 20); k.add(plane(160, 160, '#3b5a72'));
  k.add(at(box(40, 0.02, 0.16, '#ffd21f', { line: false, r: 0 }), -2, 0.02, 3.7)); k.add(at(box(40, 0.02, 0.16, '#ffd21f', { line: false, r: 0 }), -2, 0.02, -4.4));
  const crate = (x, z, robot) => { const c = at(G(), x, 0, z), wood = '#d8a566'; c.add(at(box(3, 0.24, 3, wood, { r: 0.02 }), 0, 0.12, 0)); for (let i = 0; i < 4; i++) c.add(at(box(0.66, 5.7, 0.1, wood, { r: 0.02 }), -1.45, 3, -1.12 + i * 0.75, 0, Math.PI / 2), at(box(0.66, 5.7, 0.1, '#c79455', { r: 0.02 }), -1.12 + i * 0.75, 3, -1.45)); [0.7, 5.5].forEach((y) => c.add(at(box(3, 0.3, 0.14, '#b9813f', { r: 0.02 }), 0, y, -1.36), at(box(0.14, 0.3, 3, '#b9813f', { r: 0.02 }), -1.36, y, 0))); c.add(at(box(3.1, 0.18, 3.1, wood, { r: 0.02 }), 0, 5.95, 0)); [[1.4, 1.4], [1.4, -1.4], [-1.4, 1.4]].forEach(([a, b]) => c.add(at(box(0.18, 5.8, 0.18, '#b9813f', { r: 0.02 }), a, 3, b))); c.add(at(robot, 0, 0.24, 0, 0, Math.PI / 2 - 0.2)); return c; };
  k.add(crate(-4.0, -1.4, humanoid({ accent: '#5fd0ff' })), crate(-7.4, -1.4, humanoid({ accent: '#5fd0ff' })), crate(-10.8, -1.4, humanoid({ accent: '#5fd0ff' })));
  k.add(at(humanoid({ accent: '#5fd0ff', lH: [-0.42, 0], rH: [0.32, 0], rK: 0.35, lK: 0.08, lS: [0.25, 0, 0.12], rS: [-1.4, 0, -0.1], rE: -0.2 }), 0.5, 0.05, 1.2, 0, Math.PI / 2 - 0.25), at(sc(dog({ accent: '#5fd0ff', legs: [[0.55, -1.1], [0.55, -1.1], [0.95, -1.7], [0.95, -1.7]], pitch: -0.12 }), 0.85), -3.0, 0.08, 2.9, 0, Math.PI / 2 - 0.35));
  // wall
  const wl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 6.6, 9.4), new THREE.MeshPhysicalMaterial({ color: '#ff2a3a', transparent: true, opacity: 0.42, roughness: 0.1, emissive: '#ff1020', emissiveIntensity: 0.4, depthWrite: false })); at(wl, 2.9, 3.35, -0.4); k.add(wl); wl.add(new THREE.LineSegments(new THREE.EdgesGeometry(wl.geometry), new THREE.LineBasicMaterial({ color: '#ffd0d0' })));
  [-5.2, 4.4].forEach((z) => { k.add(at(box(0.8, 7.2, 0.7, '#e9eef3'), 2.9, 3.6, z), at(sph(0.32, '#ff3b30', { glow: 1 }), 2.9, 7.45, z)); for (let i = 0; i < 5; i++) k.add(at(box(0.82, 0.5, 0.72, '#ff3b30', { r: 0.02, line: false }), 2.9, 0.9 + i * 1.35, z)); });
  // approval tag and radio waves: whole on the left, broken pieces on the right
  [1.1, 1.8, 2.5].forEach((R, i) => { const t = tor(R, 0.06, '#7fe3ff', { arc: 1.5, glow: 0.9, line: false }); k.add(at(t, 0.2, 5.4, 0.2, 0, 0, -0.75)); }); const r = rng(9); for (let i = 0; i < 26; i++) k.add(at(box(0.09 + r() * 0.3, 0.09, 0.09, '#7fe3ff', { glow: 0.6, line: false, r: 0.02 }), 3.3 + r() * 2.6, 5.9 - r() * 3.6 - 0.2 * i / 26, 0.4 + r() * 2, r() * 3, r() * 3, r() * 3));
  // empty shelf spots beyond the wall
  [7.4, 11].forEach((x) => { k.add(at(cyl(1.35, 1.45, 0.3, '#e9eef3'), x, 0.15, -0.9)); style.ghost = { fill: '#4a6b84', ink: '#dcecf7' }; k.add(at(humanoid(), x, 0.3, -0.9, 0, 0.35)); style.ghost = null; });
};

// A turntable carries humanoids from the show stage straight into the factory.
scenes['world-robot-conference-2026-beijing'] = (k) => {
  k.bg('#ffcf70', '#ff9a4a', '#ea4a2e'); style.ink = '#2b0f1c';
  k.look([0, 8.6, 30], [0, 4.0, 0], 26); k.sun([-7, 19, 13], 2.6, '#fff4e0', 19); k.add(plane(160, 160, '#e2552f'));
  // three-tier round hall
  const hall = at(sc(G(), 0.88), 0, 0, -9.5); [[6, 0], [4.5, 3], [3, 5.6]].forEach(([R, y], i) => { hall.add(at(cyl(R * 0.72, R * 0.72, 2, '#c22a22'), 0, y + 1, 0)); for (let j = 0; j < 18; j++) { const a = (j / 18) * 6.283; hall.add(at(cyl(0.12, 0.12, 2, '#ffd166'), Math.cos(a) * R * 0.74, y + 1, Math.sin(a) * R * 0.74)); } hall.add(at(lathe([[R, 0], [R * 0.98, 0.18], [R * 0.7, 0.75], [R * 0.45, 1.3 + (i === 2 ? 0.9 : 0)], [0, 1.35 + (i === 2 ? 1.3 : 0)]], '#1d5fa8', { double: true }), 0, y + 2, 0), at(tor(R, 0.1, '#ffd166'), 0, y + 2, 0, Math.PI / 2)); }); hall.add(at(sph(0.42, '#ffd166', { metal: 0.4 }), 0, 10.4, 0)); k.add(hall);
  k.add(at(cyl(9.6, 9.9, 0.6, '#7a1b2a'), 0, 0.3, 0), at(tor(9.65, 0.09, '#ffd166', { glow: 0.4 }), 0, 0.62, 0, Math.PI / 2));
  const half = (c, a) => { const s = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 9.2, 0.1, 64, 1, false, a, Math.PI), mat(c)); s.position.y = 0.66; s.receiveShadow = true; k.add(s); }; half('#4a1f6b', Math.PI); half('#dfe6ea', 0);
  for (let i = 0; i < 9; i++) k.add(at(box(0.05, 0.02, 17 * Math.sqrt(1 - (i / 9.2) ** 2), '#b3c0c8', { r: 0, line: false }), i + 0.5, 0.72, 0));
  // stage: spotlights and dancers
  [[-7.4, '#ff5ea8'], [-3.4, '#7ff0c8']].forEach(([x, c]) => { const cn = new THREE.Mesh(new THREE.ConeGeometry(1.6, 8.4, 40, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false })); at(cn, x + 0.6, 4.9, 0.9); k.add(cn); k.add(at(cyl(1.5, 1.5, 0.03, c, { glow: 0.5, line: false }), x + 0.6, 0.73, 0.9)); });
  k.add(at(box(8.6, 0.22, 0.22, '#2b0f1c'), -4.8, 9.35, 0.9), at(box(0.22, 9, 0.22, '#2b0f1c'), -9, 4.9, 0.9)); [-6.8, -2.8].forEach((x) => k.add(at(cyl(0.16, 0.42, 0.6, '#2b0f1c'), x, 8.95, 0.9)));
  k.add(at(humanoid({ accent: '#ff5ea8', lS: [0, 0, 2.5], lE: -0.5, rS: [0, 0, -1.4], rE: -1.3, lH: [-1.1, 0.25], lK: 1.5, lean: 0.05, look: 0.4 }), -6.8, 0.72, 0.9, 0, 0.5), at(humanoid({ accent: '#7ff0c8', lS: [0, 0, 1.5], lE: -1.4, rS: [0, 0, -2.6], rE: -0.3, rH: [-0.9, -0.3], rK: 1.3 }), -2.8, 0.72, 0.9, 0, 0.1));
  // factory: carrying a box, cobot at a conveyor
  k.add(at(humanoid({ accent: '#2f9bff', lS: [-0.85, 0, 0.05], lE: -0.75, rS: [-0.85, 0, -0.05], rE: -0.75, lH: [-0.45, 0], rH: [0.3, 0], rK: 0.4 }), 1.7, 0.72, 2, 0, 1.05)); k.add(at(box(1.15, 0.9, 0.95, '#d9a066', { r: 0.03 }), 2.85, 4.05, 2.6, 0, 1.05));
  k.add(at(box(6.6, 0.4, 1.5, '#53606b'), 5.7, 1.9, -1.9, 0, -0.25), at(box(6.5, 0.06, 1.2, '#20262c'), 5.7, 2.13, -1.9, 0, -0.25)); [3.4, 8].forEach((x) => k.add(at(box(0.3, 1.2, 1.2, '#8595a1'), x, 1.25, -1.9 + (x - 5.7) * 0.25, 0, -0.25))); [3.6, 5.4, 7.2].forEach((x, i) => k.add(at(box(0.55, 0.12, 0.95, ['#111827', '#2f9bff', '#111827'][i], { r: 0.06 }), x, 2.24, -1.9 + (x - 5.7) * 0.25, 0, -0.25)));
  k.add(at(humanoid({ accent: '#2f9bff', lS: [-0.9, 0, 0.1], lE: -0.7, rS: [-0.75, 0, -0.1], rE: -0.9, nod: 0.35 }), 5.3, 0.72, -3.6, 0, 0.1), at(sc(arm({ body: '#ffb51f', a: [-1.9, 0.25, 1.35, 1.2] }), 0.92), 7.6, 0.7, 1.2));
};

// Garden cutaway: a mower as the centre of a small ecosystem, above and below ground.
scenes['worx-worxos-landroid-2027'] = (k) => {
  k.bg('#dff3e6', '#c4e8d3', '#9fd6bb'); style.ink = '#17261f';
  k.look([-9.5, 9.8, 23.5], [0.2, -0.35, 0], 27); k.sun([-8, 17, 9], 2.8, '#fff6e0', 16); k.shadowFloor(0.2, -4.4);
  const X = 8.4, Z = 4.4; k.add(at(box(X * 2, 1.0, Z * 2, '#6b4a2e', { r: 0.02 }), 0, -0.55, 0), at(box(X * 2, 1.5, Z * 2, '#8a5f3a', { r: 0.02 }), 0, -1.8, 0), at(box(X * 2, 1.0, Z * 2, '#b58a5b', { r: 0.02 }), 0, -3.05, 0));
  const r = rng(17); for (let i = 0; i < 46; i++) { const f = r() < 0.72, s = 0.1 + r() * 0.22, m = sph(s, ['#d9c4a3', '#a98a66', '#5a3f28'][(r() * 3) | 0], { w: 0.012 }); m.scale.y = 0.7; k.add(at(m, f ? -X + r() * X * 2 : -X, -1.1 - r() * 2.2, f ? Z : -Z + r() * Z * 2)); }
  for (let i = 0; i < 40; i++) { const x = -X + 0.3 + r() * (X * 2 - 0.6), l = 0.5 + r() * 0.9; k.add(tube([V(x, -0.05, Z + 0.02), V(x + (r() - 0.5) * 0.4, -l * 0.5, Z + 0.04), V(x + (r() - 0.5) * 0.7, -l, Z + 0.02)], 0.018, '#e9d3b0', { line: false })); }
  k.add(at(box(X * 2, 0.08, Z * 2, '#2f8f4a', { r: 0.01 }), 0, 0, 0));
  const stone = (x) => x > 4.6; const mown = (x, z) => (x > 0.25 && x < 3 && z < 0) || (x > -2.5 && x <= 0.25);
  k.add(grass(-X, 4.55, -Z, Z, 60000, (x, z) => (mown(x, z) ? 0.13 : 0.5), (x, z) => (mown(x, z) ? [0.27, 0.55, x > 0.25 ? 0.55 : x > -1.1 ? 0.45 : 0.55] : [0.33, 0.52, 0.32]), 0.045));
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) k.add(at(box(1.78, 0.2, 1.64, ['#e9e4d8', '#d8d2c3', '#f1ede3'][(i + j) % 3], { r: 0.06 }), 5.6 + j * 1.88, 0.14, -3.5 + i * 1.75));
  k.add(at(sc(mower({ body: '#ffffff', accent: '#ff7a1a', trim: 0.35 }), 1.16), 1.6, 0.05, 0.1, 0, 0.0));
  // gate with dog
  [-6.9, -4.1].forEach((x) => k.add(at(box(0.3, 2.9, 0.3, '#fff'), x, 1.45, -4))); k.add(at(box(2.5, 0.16, 0.14, '#ff7a1a'), -5.5, 2.75, -4)); for (let i = 0; i < 6; i++) k.add(at(box(0.24, 1.1, 0.1, '#fff'), -6.5 + i * 0.4, 2.1, -4)); for (let i = 0; i < 17; i++) if (-3.7 + i * 0.5 < 4.4) k.add(at(box(0.3, 2.1, 0.12, '#fff', { r: 0.05 }), -3.7 + i * 0.5, 1.05, -4)); k.add(at(box(8.2, 0.14, 0.1, '#e8efe9'), 0.2, 1.5, -4.1), at(box(0.28, 2.1, 0.12, '#fff'), -7.5, 1.05, -4), at(box(0.28, 2.1, 0.12, '#fff'), -8.05, 1.05, -4));
  const pet = at(G(), -5.6, 0.1, -2.9, 0, 0.5), b = '#b9783f'; pet.add(at(cap(0.32, 0.8, b), 0, 0.85, 0, Math.PI / 2), at(sph(0.36, b), 0, 1.35, 0.75), at(cap(0.15, 0.22, '#e8c39a'), 0, 1.25, 1.08, Math.PI / 2), at(sph(0.07, '#111'), 0, 1.3, 1.34), at(tube([V(0, 1, -0.7), V(0, 1.4, -1), V(0, 1.75, -0.9)], 0.07, b))); [-1, 1].forEach((s) => { pet.add(at(cap(0.1, 0.26, '#7a4a22'), s * 0.34, 1.32, 0.7, 0, 0, s * 0.35), at(sph(0.045, '#111', { line: false }), s * 0.15, 1.45, 1.07)); [-0.4, 0.42].forEach((z) => pet.add(at(cap(0.1, 0.5, b), s * 0.2, 0.35, z))); }); k.add(pet);
  // sprinkler
  k.add(at(cyl(0.12, 0.2, 0.9, '#17261f'), -2.4, 0.45, -2.5), at(sph(0.2, '#ff7a1a'), -2.4, 1, -2.5)); for (let i = 0; i < 13; i++) { const a = -0.9 + i * 0.2, R = 2 + (i % 3) * 0.5; k.add(glowLine([V(-2.4, 1.05, -2.5), V(-2.4 + Math.sin(a) * R * 0.5, 2.7, -2.5 + Math.cos(a) * R * 0.25), V(-2.4 + Math.sin(a) * R, 0.4, -2.5 + Math.cos(a) * R * 0.5)], 0.018, '#39a9ff', 0.8)); }
  // soil probe on the cut face
  k.add(at(cyl(0.34, 0.34, 0.24, '#fff'), -4.6, 0.75, Z - 0.1), at(cyl(0.09, 0.05, 2.7, '#ff7a1a'), -4.6, -0.7, Z + 0.08)); [0.45, 0.8, 1.15].forEach((R) => k.add(at(tor(R, 0.025, '#7fd3ff', { glow: 0.8, line: false }), -4.6, -1.8, Z + 0.06)));
  k.label(V(4.5, 0.7, 0.9), 170, -170, 'Edge-trimming arm', 'standard on all models', '#17352a'); k.label(V(-4.5, -1.8, 4.5), 105, -30, 'Soil sensor', '', '#ffffff'); k.label(V(-5.5, 2.75, -3.95), -90, -90, 'Automatic gate', '', '#17352a'); k.label(V(-2.4, 2.4, -2.5), 60, -120, 'Sprinkler', '', '#17352a');
};

// A stream of first-person video frames pours into two robot hands that fold a wonton.
scenes['nature-will-natura-1-robot-hands'] = (k) => {
  k.bg('#fff6cf', '#ffe394', '#ffc845'); style.ink = '#2a1622';
  k.look([0, 9.2, 21], [0, 3.5, 0], 27); k.sun([-7, 16, 10], 2.7, '#fff', 16);
  k.add(at(box(40, 0.6, 13, '#a63a2b', { r: 0.1 }), 0, -0.3, 0.6)); for (let i = 0; i < 6; i++) k.add(at(box(40, 0.012, 0.035, '#7d2519', { line: false, r: 0 }), 0, 0.01, -4.6 + i * 2.1));
  // wonton: filled belly with a ruffled wrapper gathered on top
  const wonton = (q = 1) => { const g = G(), b = sph(0.72, '#ffe9c2'); b.scale.set(1.15, 0.78, 0.9); g.add(at(b, 0, 0.52, 0)); const geo = new THREE.CylinderGeometry(0.95, 0.24, 0.72, 90, 8, true), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), t = (y + 0.36) / 0.72, r = Math.hypot(x, z) * (1 + 0.17 * t * Math.sin(a * 7)); p.setXYZ(i, Math.cos(a) * r, y + 0.13 * t * Math.cos(a * 4), Math.sin(a) * r * 0.62); } geo.computeVertexNormals(); g.add(at(solid(geo, '#fff4dc', { double: true, edge: 80 }), 0, 1.3, 0), at(tor(0.25, 0.05, '#f0cf9a', { line: false }), 0, 0.98, 0, Math.PI / 2)); return sc(g, q); };
  k.add(at(wonton(1.2), 0, 0.06, 1.4)); k.add(at(cyl(2.1, 2.1, 0.1, '#f7f1e4'), 0, 0.05, 1.4));
  // hands
  const pose = { curl: [[0.75, 0.75, 0.35], [0.8, 0.8, 0.4], [0.95, 0.95, 0.5], [1.05, 1.05, 0.6]], thumb: [1.15, 0.1, 0.45, 0.3], accent: '#18b8a6', pad: '#ff7a4a', dark: '#2b2540', body: '#ffffff', motors: true, wrist: 6 };
  const L = aim(at(sc(hand({ ...pose, side: -1 }), 1.25), -3.9, 3.5, 1.1), [0.93, -0.3, 0.12], [0.1, -0.72, 0.62]), R = aim(at(sc(hand({ ...pose, side: 1 }), 1.25), 3.9, 3.5, 1.1), [-0.93, -0.3, 0.12], [-0.1, -0.72, 0.62]); k.add(L, R);
  // tray with finished pieces, wrappers, bowl
  k.add(at(box(4.6, 0.22, 2.7, '#d9a35c', { r: 0.08 }), 7.2, 0.11, 3.2)); for (let i = 0; i < 6; i++) k.add(at(wonton(0.68), 5.8 + (i % 3) * 1.4, 0.24, 2.6 + ((i / 3) | 0) * 1.2, 0, i));
  for (let i = 0; i < 7; i++) k.add(at(box(1.9, 0.07, 1.9, '#fff4dc', { r: 0.02, w: 0.012 }), -7.6 + (i % 3) * 0.05, 0.05 + i * 0.08, 3.4, 0, 0.3 + i * 0.09)); k.add(at(lathe([[0, 0], [0.6, 0], [1.25, 0.85], [1.15, 0.85], [0.55, 0.12], [0, 0.12]], '#2f6fd0', { double: true }), -4.7, 0.02, 4.1)); const fill = sph(0.98, '#e8896a'); fill.scale.y = 0.4; k.add(at(fill, -4.7, 0.7, 4.1));
  // film: every frame shows a pair of human hands at work
  const skin = ['#f2c39b', '#c98d63', '#8a5a3c', '#e5ab82'], tint = ['#bfe3ff', '#d6f5d0', '#ffe0ec', '#e4dcff', '#fff0c2'];
  const frame = (i) => canvasTex(320, 220, (c) => { c.fillStyle = tint[i % 5]; c.fillRect(0, 0, 320, 220); c.fillStyle = ['#a9805a', '#7fa08a', '#8c8fb5', '#c9a06a'][i % 4]; c.fillRect(0, 125, 320, 95); c.lineWidth = 7; c.strokeStyle = '#2a1622'; c.lineJoin = c.lineCap = 'round';
    const sh = (f, col) => { c.beginPath(); f(); c.fillStyle = col; c.fill(); c.stroke(); };
    [() => { sh(() => c.arc(160, 105, 46, 0, 7), '#ff7a4a'); sh(() => c.rect(154, 42, 12, 26), '#3a8f4a'); }, () => { sh(() => c.rect(118, 62, 84, 80), '#fff'); c.beginPath(); c.arc(208, 100, 20, -1.5, 1.5); c.stroke(); }, () => { sh(() => c.rect(100, 78, 120, 76), '#fff'); c.beginPath(); c.moveTo(118, 102); c.lineTo(200, 102); c.moveTo(118, 126); c.lineTo(176, 126); c.stroke(); }, () => { sh(() => c.rect(150, 72, 18, 88), '#a9632f'); sh(() => c.rect(116, 46, 88, 34), '#8b95a5'); }, () => { sh(() => { c.moveTo(105, 140); c.lineTo(125, 70); c.lineTo(195, 70); c.lineTo(215, 140); c.closePath(); }, '#4aa3ff'); }][i % 5]();
    [-1, 1].forEach((s) => { c.save(); c.translate(160 + s * 78, 150); c.scale(s, 1); c.rotate(-0.25); sh(() => { c.moveTo(70, 80); c.lineTo(28, 14); c.quadraticCurveTo(0, -30, -34, -30); c.quadraticCurveTo(-52, -26, -36, -12); c.lineTo(-50, -6); c.quadraticCurveTo(-60, 6, -42, 10); c.quadraticCurveTo(-56, 24, -36, 28); c.lineTo(-6, 46); c.lineTo(20, 90); c.closePath(); }, skin[i % 4]); c.restore(); }); });
  const N = 9; [-1, 1].forEach((s) => { const fly = new THREE.CatmullRomCurve3([V(s * 15.5, 4.6, -9), V(s * 11.5, 6.6, -7.5), V(s * 6.6, 7.0, -5.2), V(s * 2.9, 6.1, -3.2), V(s * 0.8, 4.5, -1.2)]); for (let i = 0; i < N; i++) { const t = i / (N - 1), p = fly.getPointAt(t), q = 1.12 - t * 0.5, f = G(box(2.3, 1.72, 0.1, '#2a1622', { r: 0.05 }), at(panel(1.94, 1.33, frame(i * 2 + (s > 0 ? 7 : 0))), 0, 0, 0.056)); for (let j = 0; j < 7; j++) [-1, 1].forEach((e) => f.add(at(box(0.15, 0.09, 0.02, '#fff6cf', { r: 0.01, line: false }), -0.93 + j * 0.31, e * 0.765, 0.05))); at(sc(f, q), p.x, p.y, p.z, 0.05, 0.12 * Math.sin(i), s * -0.12 * t * 3 + 0.06 * Math.sin(i * 1.3)); k.add(f); } });
  k.label(V(-2.75, 6.75, -3.2), 60, -50, '1 million hours', 'of first-person video', '#2a1622'); R.updateMatrixWorld(true); k.label(R.localToWorld(V(-0.6, 0.35, 0.3)), 90, 95, '20 degrees', 'of freedom per hand', '#fff6cf');
};

// A shop window of robot hands: each counts one finger higher, and so does the price tag.
scenes['dexterous-robot-hands-market-2026'] = (k) => {
  k.bg('#06281f', '#0c4234', '#0f5442'); style.ink = '#071a15';
  k.look([0, 6.4, 30], [0, 4.0, 0], 27.5); k.sun([-6, 15, 15], 2.5, '#fff3d6', 17);
  k.add(at(box(40, 13, 0.4, '#0e4e3e', { r: 0 }), 0, 6, -5)); for (let i = -9; i <= 9; i++) k.add(at(box(0.07, 12.5, 0.06, '#0a3a2e', { r: 0, line: false }), i * 2, 6, -4.75));
  k.add(at(box(27.5, 0.7, 6, '#7b4a28', { r: 0.08 }), 0, -0.35, 0), at(box(27.6, 0.12, 0.12, '#f2b632', { glow: 0.2 }), 0, -0.02, 3));
  // awning
  for (let i = 0; i < 18; i++) k.add(at(box(1.54, 0.12, 2.6, i % 2 ? '#fff6e6' : '#e8472f', { r: 0.03 }), -13.1 + i * 1.54, 10.5, 1.4, 0.45), at(cyl(0.77, 0.77, 0.12, i % 2 ? '#fff6e6' : '#e8472f', { seg: 32 }), -13.1 + i * 1.54, 9.9, 2.58, Math.PI / 2));
  const O = [0.08, 0.1, 0.08], C = [1.5, 1.65, 1.0], T = [1.25, 0.55, 0.9, 0.7], open = [0.25, 0.05, 0.1, 0.1];
  const items = [
    [{ curl: [O, C, C, C], thumb: T, body: '#ffd21f', dark: '#22252e', accent: '#fff', pad: '#22252e' }, '$3,303', '6 active DoF'],
    [{ curl: [O, O, C, C], thumb: T, body: '#5ec8ff', dark: '#13304a', accent: '#fff', pad: '#fff', spread: 0.2, slim: 0.92 }, '$4,999', '10 active DoF'],
    [{ curl: [O, O, O, C], thumb: T, body: '#ffffff', dark: '#22252e', accent: '#ff5a36', pad: '#ff5a36', spread: 0.14 }, '$14,600', '20 active DoF'],
    [{ curl: [O, O, O, O], thumb: [1.35, 0.5, 0.8, 0.6], body: '#2f3550', dark: '#11142a', accent: '#7ff0c8', pad: '#7ff0c8', spread: 0.12, slim: 1.08 }, '$24,768', '16 active DoF'],
    [{ curl: [O, O, O, O], thumb: open, body: '#ff8fb0', dark: '#4a1530', accent: '#ffe08a', pad: '#ffe9f0', spread: 0.2 }, '$55,000', '22 active DoF'],
  ];
  items.forEach(([o, price, dof], i) => {
    const x = -10 + i * 5, h = 0.7 + i * 0.35; k.add(at(cyl(1.35, 1.5, h, '#f7efe0'), x, h / 2, 0), at(cyl(1.4, 1.4, 0.12, '#f2b632'), x, h, 0));
    k.add(at(sc(hand({ ...o, wrist: 0.7 }), 1.22), x, h + 1.25, 0, 0, i < 2 ? 0.16 : i > 2 ? -0.16 : 0));
    const tag = canvasTex(520, 260, (c) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, 520, 260); c.fillStyle = '#071a15'; c.textAlign = 'center'; c.font = '800 122px Inter'; c.fillText(price, 260, 138); c.font = '600 54px Inter'; c.fillStyle = '#c23a22'; c.fillText(dof, 260, 216); });
    k.add(at(G(box(3.1, 1.6, 0.12, '#fffaf0', { r: 0.08 }), at(panel(3, 1.5, tag), 0, 0, 0.065), at(cyl(0.1, 0.1, 0.16, '#f2b632'), 0, 0.68, 0.02, Math.PI / 2)), x, 0.62, 3.15, -0.12, 0, (i % 2 ? 1 : -1) * 0.035));
    const cone = new THREE.Mesh(new THREE.ConeGeometry(2.3, 9.6, 48, 1, true), new THREE.MeshBasicMaterial({ color: '#fff2c0', transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false })); k.add(at(cone, x, 5.2, -0.4));
  });
};

// Evolution of the gripper: from a two-jaw tool to a five-finger hand, walking on fingertips across the Alps.
scenes['schunk-tactilia-robot-hand-munich'] = (k) => {
  k.bg('#8fd0ff', '#cbeaff', '#fff3e0'); style.ink = '#16233f';
  k.look([0, 5.4, 27], [0, 4.0, 0], 25.5); k.sun([-9, 15, 12], 2.7, '#fff8ea', 18);
  const ridge = (z, base, amp, c, snow, seed) => { const r = rng(seed), pts = [[-30, -6]]; for (let i = 0; i <= 20; i++) pts.push([-30 + i * 3, base + (i % 2 ? amp * (0.55 + r() * 0.6) : r() * amp * 0.25)]); pts.push([30, -6]); const s = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b))), g = new THREE.ExtrudeGeometry(s, { depth: 0.6, bevelEnabled: false }); k.add(at(solid(g, c, { edge: 40, noShadow: true }), 0, 0, z)); if (snow) pts.slice(1, -1).forEach(([x, y], i) => { if (i % 2) { const [xa, ya] = pts[i], [xb, yb] = pts[i + 2], t = 0.36, m = new THREE.Shape([[x, y], [x + (xb - x) * t, y + (yb - y) * t], [x + 0.35, y - amp * 0.24], [x, y - amp * 0.36], [x - 0.35, y - amp * 0.22], [x + (xa - x) * t, y + (ya - y) * t]].map(([a, b]) => new THREE.Vector2(a, b))); k.add(at(new THREE.Mesh(new THREE.ShapeGeometry(m), new THREE.MeshBasicMaterial({ color: '#fff' })), 0, 0, z + 0.63)); } }); };
  ridge(-16, 4.4, 5.6, '#8aa7d6', true, 5); ridge(-11, 2.2, 4.0, '#6f93c4', true, 23); ridge(-7, 0.9, 1.8, '#4f9a74', false, 41);
  const path = new THREE.CylinderGeometry(60, 60, 7, 200, 1); k.add(at(solid(path, '#7cc46a', { edge: 60 }), 0, -60, 0, Math.PI / 2)); k.add(at(solid(new THREE.CylinderGeometry(60.06, 60.06, 3.4, 200, 1), '#f4e3bd', { edge: 60, line: false }), 0, -60, 0.6, Math.PI / 2));
  const y0 = (x) => Math.sqrt(3600 - x * x) - 60 + 0.05, D = '#26314f', T = '#1fb5a6', P = '#ff7a3d', B = '#ffffff';
  // 1 two-jaw gripper walking on its jaws
  const g1 = G(at(box(1.7, 1.3, 1.1, '#9aa7bd', { r: 0.12 }), 0, 2.35, 0), at(cyl(0.45, 0.45, 0.35, D), 0, 3.15, 0), at(box(1.9, 0.26, 0.7, D), 0, 1.6, 0)); [-1, 1].forEach((s) => g1.add(at(box(0.32, 1.35, 0.6, '#c3ccdb', { r: 0.05 }), s * 0.62, 0.85, 0, 0, 0, s * 0.12), at(box(0.4, 0.3, 0.66, P, { r: 0.05 }), s * 0.7, 0.18, 0, 0, 0, s * 0.12))); k.add(at(sc(g1, 0.92), -9.8, y0(-9.8), 0.6, 0, 0.5));
  // walking hands: palm on top, fingertips on the path, back of the hand towards the viewer
  const walk = (x, q, o, lift, tilt = 0, ry = 0.35) => { const h = hand({ body: B, dark: D, accent: T, pad: P, wrist: 0.55, motors: true, ...o }), g = G(aim(h, [0.16, -1, 0.16], [0.5, 0.05, -1])); h.position.y = lift; k.add(at(sc(g, q), x, y0(x), 0.6, 0, ry, tilt)); };
  walk(-6.2, 0.86, { fingers: 2, thumb: null, curl: [[-0.35, 0.35, 0.2], [0.45, 0.2, 0.05]], spread: 0.62 }, 3.4);
  walk(-1.8, 0.98, { fingers: 2, curl: [[-0.4, 0.4, 0.2], [0.45, 0.2, 0.05]], thumb: [0.4, 0.1, 0.2, 0.2], spread: 0.62 }, 3.4);
  walk(3.2, 1.1, { fingers: 3, curl: [[-0.4, 0.4, 0.2], [0.45, 0.15, 0.05], [-0.15, 0.3, 0.2]], thumb: [0.4, 0.1, 0.2, 0.2], spread: 0.3 }, 3.55);
  // 5 the full hand stands upright, forearm included
  k.add(at(sc(hand({ body: B, dark: D, accent: T, pad: P, wrist: 2, motors: false, curl: [[0.05, 0.1, 0.05], [0, 0.08, 0.05], [0.02, 0.1, 0.05], [0.1, 0.12, 0.05]], thumb: [0.2, 0, 0.1, 0.1], spread: 0.16, side: -1 }), 1.22), 9.2, y0(9.2) + 2.85, 0.6, 0, -0.3, -0.05)); k.add(at(cyl(1, 1.15, 0.35, D), 9.2, y0(9.2) + 0.15, 0.6));
  // small stones and flowers
  const r = rng(8); for (let i = 0; i < 44; i++) { const x = -13 + r() * 26, z = r() < 0.5 ? 2.75 + r() * 0.6 : -1.6 - r() * 1.4; k.add(at(cyl(0.025, 0.03, 0.4, '#2f7d3f', { line: false }), x, y0(x) + 0.18, z), at(sph(0.11, ['#fff', '#ffd21f', '#ff6b9a'][i % 3], { w: 0.012 }), x, y0(x) + 0.42, z)); }
  k.label(V(-9.8, y0(-9.8) + 3.1, 0.6), 30, -110, 'Gripper', '', '#16233f'); k.label(V(-1.9, y0(-1.9) + 3.9, 0.6), 20, -262, 'Two to five fingers', 'one modular platform', '#16233f');
};

// Robot gym: the humanoid lifts its funding round.
scenes['neura-robotics-series-c-1-4-billion'] = (k) => {
  k.bg('#ff4f86', '#ff86a8', '#ffc2cf'); style.ink = '#2a0f2e';
  k.look([0, 6.2, 27], [0, 4.0, 0], 27); k.sun([-8, 16, 12], 2.7, '#fff', 17); k.add(plane(160, 60, '#5a2a78', -0.02));
  k.add(at(box(40, 0.25, 0.25, '#ffd1dc', { r: 0.02 }), 0, 7.9, -7)); for (let i = -4; i <= 4; i++) k.add(at(box(3.6, 6.6, 0.1, '#ff9db8', { r: 0.05 }), i * 4, 4.4, -7.2));
  k.add(at(box(11.5, 0.5, 6, '#2f1a4d', { r: 0.08 }), 0, 0.25, 0.3), at(box(10.6, 0.06, 5.2, '#ff9f43', { r: 0.02 }), 0, 0.53, 0.3));
  const lift = at(G(), 0, 0.55, 0.3, 0, -0.52, 0); k.add(lift); lift.add(humanoid({ body: '#ffffff', dark: '#33204f', accent: '#ffd21f', lS: [0, 0, 2.72], rS: [0, 0, -2.72], lE: -0.08, rE: -0.08, lH: [-0.1, 0.22], rH: [-0.1, -0.22], lK: 0.15, rK: 0.15, nod: -0.1 }));
  lift.add(at(cyl(0.1, 0.1, 7.5, '#e6e9f2', { metal: 0.4 }), 0, 6.0, 0.35, 0, 0, Math.PI / 2));
  const tex = canvasTex(512, 512, (c) => { c.fillStyle = '#ffd21f'; c.fillRect(0, 0, 512, 512); c.strokeStyle = '#d99a00'; c.lineWidth = 14; c.beginPath(); c.arc(256, 256, 214, 0, 7); c.stroke(); c.fillStyle = '#2a0f2e'; c.textAlign = 'center'; c.font = '700 62px Inter'; c.fillText('UP TO', 256, 178); c.font = '800 138px Inter'; c.fillText('$1.4B', 256, 306); });
  [-1, 1].forEach((s) => { [['#ffd21f', 1.75, 0.42], ['#18c7a8', 1.5, 0.36], ['#3a7bff', 1.25, 0.32]].reverse().forEach(([c, r, w], i) => lift.add(at(cyl(r, r, w, c, { rough: 0.3 }), s * (2.75 + i * 0.44), 6.0, 0.35, 0, 0, Math.PI / 2))); });
  const f = new THREE.Mesh(new THREE.CircleGeometry(1.68, 64), new THREE.MeshBasicMaterial({ map: tex })); lift.add(at(f, 3.87, 6, 0.35, 0, Math.PI / 2, 0));
  // training partners
  k.add(at(sc(arm({ body: '#ffffff', dark: '#33204f', accent: '#ffd21f', a: [0.7, -0.35, 1.5, 1.3] }), 0.95), -10, 0, -1)); const kb = G(at(sph(0.62, '#18c7a8'), 0, 0, 0), at(tor(0.4, 0.12, '#33204f'), 0, 0.72, 0)); k.add(at(kb, -7.7, 1.45, 1.1));
  const tm = at(G(), 9.6, 0, -0.6, 0, -0.65, 0); tm.add(at(box(2.6, 0.45, 5.4, '#33204f', { r: 0.12 }), 0, 0.3, 0), at(box(1.9, 0.08, 4.9, '#1a1028'), 0, 0.55, 0), at(box(0.2, 3.1, 0.2, '#e6e9f2'), -1.1, 1.8, 2.3, 0.15), at(box(0.2, 3.1, 0.2, '#e6e9f2'), 1.1, 1.8, 2.3, 0.15), at(box(2.6, 0.9, 0.2, '#3a7bff'), 0, 3.4, 2.5, -0.3), at(sc(dog({ body: '#fff', dark: '#33204f', accent: '#ffd21f', legs: [[-0.5, -0.5], [0.95, -1.1], [0.9, -0.9], [-0.3, -0.7]] }), 1), 0, 0.55, -0.4)); k.add(tm);
  [[-5.6, 3.6, '#3a7bff'], [5.2, 4.1, '#18c7a8']].forEach(([x, z, c]) => k.add(at(cyl(0.12, 0.12, 1.4, '#e6e9f2'), x, 0.42, z, 0, 0.4, Math.PI / 2), at(cyl(0.45, 0.45, 0.4, c), x - 0.7, 0.45, z + 0.28, 0, 0.4, Math.PI / 2), at(cyl(0.45, 0.45, 0.4, c), x + 0.7, 0.45, z - 0.28, 0, 0.4, Math.PI / 2)));
};

// A shell company, literally: the humanoid walks to the stock exchange like a hermit crab.
scenes['agility-robotics-spac-churchill-digit'] = (k) => {
  k.bg('#38c6d9', '#9be7e4', '#fff0c9'); style.ink = '#17324a';
  k.look([0, 5.6, 27], [0, 3.8, 0], 27); k.sun([-9, 15, 12], 2.7, '#fff6df', 18); k.add(plane(160, 24, '#f6d9a0', -0.02));
  // rising waves = share chart
  [[-9, '#1793b0', 0.9, 0], [-7, '#28b3c4', 0.6, 1.3]].forEach(([z, c, amp, ph]) => { const p = [[-24, -2]]; for (let i = 0; i <= 120; i++) { const x = -24 + i * 0.4; p.push([x, 2.1 + amp * Math.abs(Math.sin(x * 0.55 + ph)) * 1.5 + (x + 12) * 0.11 + (z + 7) * -0.35]); } p.push([24, -2]); const g = new THREE.ExtrudeGeometry(new THREE.Shape(p.map(([a, b]) => new THREE.Vector2(a, b))), { depth: 0.5, bevelEnabled: false }); k.add(at(solid(g, c, { edge: 50, noShadow: true }), 0, 0, z)); k.add(tube(p.slice(1, -1).filter((_, i) => i % 2 === 0).map(([x, y]) => V(x, y, z + 0.5)), 0.11, '#fff', { line: false })); });
  // stock exchange on the shore
  const ex = at(G(), 10.2, 0, -2.6, 0, -0.42, 0); for (let i = 0; i < 3; i++) ex.add(at(box(7.2 - i * 0.6, 0.35, 4.6 - i * 0.5, '#fff7ea', { r: 0.03 }), 0, 0.17 + i * 0.35, 0)); for (let i = 0; i < 5; i++) ex.add(at(cyl(0.27, 0.32, 3.3, '#fff'), -2.3 + i * 1.15, 2.7, 1.2), at(box(0.75, 0.2, 0.75, '#fff'), -2.3 + i * 1.15, 4.4, 1.2)); ex.add(at(box(5.4, 3.3, 1.8, '#f2c98a'), 0, 2.7, -0.5), at(box(6, 0.85, 3.6, '#fff7ea', { r: 0.03 }), 0, 4.9, 0)); const pd = new THREE.ExtrudeGeometry(new THREE.Shape([[-3.2, 0], [3.2, 0], [0, 1.5]].map(([a, b]) => new THREE.Vector2(a, b))), { depth: 3.6, bevelEnabled: false }); ex.add(at(solid(pd, '#ff7a5c'), 0, 5.32, -1.8)); ex.add(at(panel(4.6, 0.7, canvasTex(660, 100, (c) => { c.fillStyle = '#17324a'; c.textAlign = 'center'; c.font = '800 84px Inter'; c.fillText('A G L T', 330, 80); })), 0, 4.9, 1.83)); k.add(ex);
  // hermit robot
  const h = at(G(), -2.6, 0, 1.4, 0, 0, 0); k.add(h);
  h.add(at(humanoid({ body: '#e7f3f4', dark: '#17324a', accent: '#ff7a5c', lean: 0.18, lS: [-1.0, 0, 0.05], rS: [-1.0, 0, -0.05], lE: -0.6, rE: -0.6, lH: [-0.6, 0], lK: 0.35, rH: [0.35, 0], rK: 0.45, drop: 0.08 }), 0, 0, 0, 0, Math.PI / 2 - 0.35, 0));
  h.add(at(box(1.5, 0.85, 1.25, '#3f7cff', { r: 0.08 }), 1.85, 3.55, 0.75, 0, -0.35), at(box(1.62, 0.14, 1.36, '#2456c9', { r: 0.04 }), 1.85, 3.95, 0.75, 0, -0.35));
  const sh = at(G(), -2.75, 4.25, -0.45, 0, 0.12, 0), col = ['#ffb35c', '#fff0d6', '#ff8a5c']; for (let i = 0; i < 46; i++) { const q = Math.pow(0.948, i), a = -0.5 + i * 0.3, R = 1.75 * q; const b = sph(1.38 * q, col[i % 3], { edge: 80, w: 0.018 }); b.scale.z = 1.15 - 0.2 * (1 - q); b.position.set(Math.cos(a) * R, Math.sin(a) * R, (1 - q) * 1.25); sh.add(b); } sc(sh, 1.0); h.add(sh);
  // beach life, footprints
  const r = rng(12); for (let i = 0; i < 9; i++) k.add(at(box(0.42, 0.03, 0.72, '#dcb877', { r: 0.02, line: false }), -11.4 + i * 0.95, 0.01, 1.6 + (i % 2) * 0.75, 0, Math.PI / 2)); k.add(at(star(0.55, '#ff5c7a'), 3.2, 0.12, 4.2, -Math.PI / 2, 0, 0.4), at(star(0.4, '#ffb35c'), -8.6, 0.1, 4.6, -Math.PI / 2, 0, 1)); for (let i = 0; i < 26; i++) k.add(at(sph(0.08 + r() * 0.13, ['#fff', '#e9c48a', '#9bc9cf'][i % 3], { w: 0.01 }), -13 + r() * 27, 0.05, 2.6 + r() * 3.4));
  k.label(V(-6.0, 6.2, 0.6), -70, -75, 'Shell company', 'Churchill Capital Corp XI', '#17324a');
};

// Humanoids on wheels fill a battery pack while car bodies glide overhead.
scenes['bmw-leipzig-hexagon-aeon-humanoids'] = (k) => {
  k.bg('#dbe8ef', '#c2d5e0', '#a9c1cf'); style.ink = '#132334';
  k.look([0, 8.4, 26], [0, 3.75, 0], 27.5); k.sun([-7, 18, 11], 2.6, '#fff', 18); k.add(plane(160, 160, '#8fabbc', -0.02));
  const car = (c) => { const g = G(profile([[-2.7, 0.5], [2.6, 0.5], [2.75, 0.95], [2.5, 1.35], [1.35, 1.55], [0.35, 2.25], [-1.35, 2.3], [-2.3, 1.7], [-2.75, 1.5], [-2.8, 0.9]], 2.2, c, { bevel: 0.16 })); g.add(at(profile([[1.0, 1.62], [0.22, 2.12], [-1.25, 2.16], [-1.95, 1.65]], 2.42, '#1b2c40', { bevel: 0.05 }))); [-1.65, 1.7].forEach((z) => [-1, 1].forEach((s) => g.add(at(cyl(0.58, 0.58, 0.14, '#1b2c40'), s * 1.24, 0.62, z, 0, 0, Math.PI / 2)))); [-1, 1].forEach((s) => g.add(at(box(0.05, 0.05, 0.5, '#1b2c40', { line: false }), s * 1.28, 1.35, -0.2))); return g; };
  k.add(at(box(44, 0.35, 0.5, '#ffb52e', { r: 0.02 }), 0, 9.55, -4.5)); [[-10.4, '#2f7de0'], [-2.6, '#e9eef2'], [5.2, '#2f7de0'], [13, '#e9eef2']].forEach(([x, c]) => { k.add(at(car(c), x, 5.75, -4.5, 0, Math.PI / 2 - 0.1)); [-1.6, 1.6].forEach((d) => k.add(at(box(0.14, 2.1, 0.14, '#4a5f70', { r: 0.02 }), x + d, 8.5, -4.5), at(box(0.3, 0.16, 2.9, '#4a5f70', { r: 0.02 }), x + d, 6.15, -4.5))); });
  // battery pack
  const pk = at(G(), 1.2, 0, 1.3, 0, -0.12, 0); k.add(pk); pk.add(at(box(11.4, 0.95, 5.2, '#3a5063', { r: 0.1 }), 0, 0.55, 0), at(box(10.8, 0.3, 4.6, '#22323f', { r: 0.04 }), 0, 0.98, 0)); for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) if (!(i < 2 && j === 0) && !(i === 5 && j === 1)) { const m = at(G(), -4.45 + i * 1.78, 1.32, -1.1 + j * 2.2); m.add(box(1.55, 0.55, 1.95, ['#6fe0b4', '#5bd0ff'][(i + j) % 2], { r: 0.06 })); for (let q = 0; q < 5; q++) m.add(at(cyl(0.12, 0.12, 0.09, '#fff'), -0.56 + q * 0.28, 0.31, -0.6), at(cyl(0.12, 0.12, 0.09, '#fff'), -0.56 + q * 0.28, 0.31, 0.6)); pk.add(m); } for (let j = 0; j < 2; j++) pk.add(at(tube([V(-5, 1.35, 2.35 * (j ? 1 : -1)), V(0, 1.4, 2.4 * (j ? 1 : -1)), V(5, 1.35, 2.35 * (j ? 1 : -1))], 0.09, '#ff8a1f')));
  const R = { body: '#f5f8fa', dark: '#22323f', accent: '#ff5a36', skates: true };
  k.add(at(humanoid({ ...R, lS: [-0.95, 0, 0.02], rS: [-0.95, 0, -0.02], lE: -0.35, rE: -0.35, lean: 0.22, nod: 0.25, lH: [-0.15, 0.08], rH: [-0.15, -0.08], lK: 0.3, rK: 0.3 }), -3.1, 0.25, -3.0, 0, 0.12)); k.add(at(box(1.55, 0.55, 1.5, '#6fe0b4', { r: 0.06 }), -2.9, 2.62, -0.95, 0, 0.12));
  const roll = at(humanoid({ ...R, lean: 0.2, lS: [0.7, 0, 0.3], rS: [-0.9, 0, -0.15], lE: -0.4, rE: -0.9, lH: [-0.45, 0], lK: 0.55, rH: [0.55, 0], rK: 0.5, drop: 0.12 }), -8.3, 0.25, 2.2, 0, Math.PI / 2 - 0.55); k.add(roll); for (let i = 0; i < 3; i++) k.add(glowLine([V(-13.4 + i * 0.4, 0.5 + i * 1.25, 2.6), V(-11.8, 0.5 + i * 1.25, 2.6), V(-10.3 - i * 0.1, 0.5 + i * 1.25, 2.6)], 0.045, '#ffffff', 0.9));
  k.label(V(-8.6, 0.55, 3.2), 95, 62, 'Wheels, not walking', '', '#132334'); k.label(V(7.2, 1.5, 0.1), 50, -150, 'Battery modules', '', '#132334');
};

// Graduation day: delivery robots leave the campus for the snowy city and its groceries.
scenes['starship-delivery-robots-campus-to-grocery'] = (k) => {
  k.bg('#8e7bd6', '#d9a6d8', '#ffd3c4'); style.ink = '#2b2050';
  k.look([0, 6.8, 27], [0, 3.35, 0], 27); k.sun([-10, 14, 12], 2.5, '#fff1e6', 18); k.add(plane(160, 160, '#f4f1ff', -0.02));
  const path = new THREE.CatmullRomCurve3([V(-9, 0, -2), V(-5, 0, 1.8), V(1, 0, 2.8), V(7.5, 0, 2.4), V(15, 0, 0.5)]); for (let i = 0; i < 74; i++) { const p = path.getPointAt(i / 73); k.add(at(cyl(1.75, 1.75, 0.04, '#d5cbee', { line: false }), p.x, 0.01, p.z)); }
  // campus
  const c = at(G(), -9.6, 0, -4, 0, 0.35, 0); k.add(c); for (let i = 0; i < 3; i++) c.add(at(box(8.6 - i * 0.5, 0.3, 4.6 - i * 0.5, '#fff6ea', { r: 0.03 }), 0, 0.15 + i * 0.3, 0)); c.add(at(box(7, 4.2, 2.4, '#c4553f'), 0, 3, -0.6), at(box(1.4, 2.6, 0.2, '#4a2c5a'), 0, 2.2, 0.65)); for (let i = 0; i < 6; i++) if (i !== 9) c.add(at(cyl(0.24, 0.28, 3.9, '#fff'), -3 + i * 1.2, 2.85, 1.4)); c.add(at(box(7.6, 0.6, 3.6, '#fff6ea', { r: 0.03 }), 0, 5.1, 0.1)); const pd = new THREE.ExtrudeGeometry(new THREE.Shape([[-3.9, 0], [3.9, 0], [0, 1.7]].map(([a, b]) => new THREE.Vector2(a, b))), { depth: 3.6, bevelEnabled: false }); c.add(at(solid(pd, '#fff6ea'), 0, 5.4, -1.7), at(cyl(0.55, 0.55, 0.15, '#ffd166'), 0, 6, 1.95, Math.PI / 2));
  // town
  [[4.6, -6, 2.6, 4.4, '#ff8f6b'], [7.6, -6.6, 2.7, 5.6, '#ffd166'], [10.6, -6, 2.6, 4.8, '#58b8a8'], [13.6, -6.6, 2.8, 5.8, '#e76f8c']].forEach(([x, z, w, h, col], i) => { k.add(at(box(w, h, 2.6, col, { r: 0.03 }), x, h / 2, z)); const rf = new THREE.ExtrudeGeometry(new THREE.Shape([[-w / 2 - 0.25, 0], [w / 2 + 0.25, 0], [0, 1.5]].map(([a, b]) => new THREE.Vector2(a, b))), { depth: 2.9, bevelEnabled: false }); k.add(at(solid(rf, '#ffffff'), x, h, z - 1.45)); for (let a = 0; a < 2; a++) for (let b = 0; b < Math.floor(h / 1.5); b++) k.add(at(box(0.62, 0.8, 0.08, '#fff2b8', { glow: 0.5, r: 0.02 }), x - 0.6 + a * 1.2, 1.5 + b * 1.4, z + 1.32)); });
  [[1.4, -5, 1], [-3.2, -6, 1.2], [15.6, -3.2, 1], [2.9, -7.5, 1.25]].forEach(([x, z, q]) => { const t = at(sc(G(), q), x, 0, z); t.add(at(cyl(0.16, 0.2, 0.8, '#6d4a3a'), 0, 0.4, 0)); [[1.25, 1.5, 1.3], [1, 1.4, 2.2], [0.7, 1.3, 3.1]].forEach(([r, h, y]) => t.add(at(cyl(0.02, r, h, '#2f8f73', { seg: 14 }), 0, y, 0), at(cyl(0.02, r * 0.62, h * 0.6, '#ffffff', { seg: 14, line: false }), 0, y + h * 0.24, 0))); k.add(t); });
  k.add(at(sc(rover({ cap: true, accent: '#ff7a3d' }), 0.95), -7.2, 0, 0.6, 0, 1.0), at(sc(rover({ cap: true, accent: '#ff7a3d' }), 1.12), -2.9, 0, 2.5, 0, 1.25), at(sc(rover({ cargo: true, accent: '#22b8a0' }), 1.42), 4.6, 0, 2.9, 0, 0.95), at(sc(rover({ accent: '#22b8a0' }), 0.8), 10.4, 0, 0.2, 0, 1.7));
  const cp = G(at(cyl(0.5, 0.56, 0.36, '#22252e'), 0, 0, 0), at(box(1.5, 0.08, 1.5, '#22252e', { r: 0.02 }), 0, 0.22, 0, 0, 0.78), at(tube([V(0, 0.28, 0), V(0.7, 0.3, 0.4), V(0.95, 0.75, 0.6)], 0.03, '#ff7a3d')), at(cyl(0.05, 0.11, 0.3, '#ff7a3d'), 0.98, 0.9, 0.62)); k.add(at(sc(cp, 1.1), 2.2, 6.5, 1.6, 0.5, 0, 0.45)); [[1.3, 5.2], [1.75, 5.7]].forEach(([x, y]) => k.add(glowLine([V(x + 0.5, y - 0.9, 1.7), V(x + 0.45, y - 0.5, 1.7), V(x + 0.5, y, 1.7)], 0.035, '#2b2050', 0.7)));
  const r = rng(77); for (let i = 0; i < 130; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05 + r() * 0.05, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff' })); k.add(at(m, -16 + r() * 32, r() * 10, -4 + r() * 8)); }
};

// A flat robot carries a European skyline of parcels; one worker simply tells it where to go.
scenes['amazon-proteus-conversational-warehouse-robot-europe'] = (k) => {
  k.bg('#13b5a4', '#5fd3c3', '#c9f2e6'); style.ink = '#2a1a14';
  k.look([0, 6.0, 27], [0.2, 4.15, 0], 27); k.sun([-9, 15, 13], 2.7, '#fff4e0', 18); k.add(plane(160, 160, '#0f8f84', -0.02)); for (let i = 0; i < 9; i++) k.add(at(box(1.6, 0.02, 0.18, '#ffe08a', { line: false, r: 0 }), -14 + i * 3.6, 0.01, 4.6));
  const K = '#d9a266', K2 = '#c98f52', T = '#f3d6a6', b = (g, w, h, d, x, y, z, c = K, tape = true, ry = 0) => { g.add(at(box(w, h, d, c, { r: 0.02 }), x, y + h / 2, z, 0, ry)); if (tape) g.add(at(box(w * 0.16, h + 0.01, d + 0.015, T, { r: 0, line: false }), x, y + h / 2, z, 0, ry)); };
  // robot + cart
  const A = '#8be04e'; k.add(at(box(5.6, 0.75, 3.7, A, { r: 0.3 }), 2.4, 0.52, 0.4), at(box(5.66, 0.16, 3.76, '#22302c', { r: 0.08 }), 2.4, 0.3, 0.4), at(box(2.4, 0.42, 0.1, '#10201c', { r: 0.1 }), 2.4, 0.56, 2.24)); [-0.55, 0.55].forEach((x) => k.add(at(cyl(0.15, 0.15, 0.06, '#c8ffe6', { glow: 0.9 }), 2.4 + x, 0.58, 2.3, Math.PI / 2)));
  const cart = at(G(), 2.4, 1.0, 0.3); k.add(cart); cart.add(at(box(11.6, 0.22, 3.6, '#41504b', { r: 0.04 }), 0, 0.12, 0)); [-5.6, 5.6].forEach((x) => [-1.5, 1.5].forEach((z) => cart.add(at(box(0.16, 1.0, 0.16, '#41504b', { r: 0.02 }), x, -0.45, z), at(cyl(0.22, 0.22, 0.16, '#22302c'), x, -0.78, z, 0, 0, Math.PI / 2))));
  const y = 0.24;
  // clock tower
  b(cart, 1.7, 1.5, 1.7, -4.6, y, 0); b(cart, 1.5, 1.4, 1.5, -4.6, y + 1.5, 0, K2); b(cart, 1.5, 1.4, 1.5, -4.6, y + 2.9, 0); b(cart, 1.8, 1.5, 1.8, -4.6, y + 4.3, 0, K2, false); cart.add(at(cyl(0.62, 0.62, 0.1, '#fff'), -4.6, y + 5.05, 0.93, Math.PI / 2), at(box(0.07, 0.45, 0.04, '#2a1a14', { line: false }), -4.6, y + 5.24, 1.0), at(box(0.34, 0.07, 0.04, '#2a1a14', { line: false }), -4.45, y + 5.05, 1.0), at(solid(new THREE.ConeGeometry(1.2, 1.6, 4), K), -4.6, y + 6.6, 0, 0, Math.PI / 4));
  // lattice tower
  const L = (x1, y1, x2, y2, w = 0.24) => { const l = Math.hypot(x2 - x1, y2 - y1); cart.add(at(box(w, l, w, K, { r: 0.01 }), (x1 + x2) / 2 - 1.45, y + (y1 + y2) / 2, 0, 0, 0, -Math.atan2(x2 - x1, y2 - y1))); }; [-1, 1].forEach((s) => { L(s * 1.35, 0, s * 0.8, 2, 0.34); L(s * 0.8, 2, s * 0.42, 4, 0.28); L(s * 0.42, 4, 0, 7.3, 0.2); for (let i = 0; i < 4; i++) L(s * (0.8 - i * 0.1), 2 + i * 0.5, -s * (0.72 - i * 0.1), 2.5 + i * 0.5, 0.09); }); [[2, 2.1], [4, 1.2]].forEach(([h, w]) => b(cart, w, 0.28, 0.9, -1.45, y + h - 0.1, 0, K2, false));
  // gate
  for (let i = 0; i < 5; i++) b(cart, 0.4, 2.1, 0.9, 0.95 + i * 0.75, y, 0, i % 2 ? K : K2, false); b(cart, 3.8, 0.7, 1.2, 2.45, y + 2.1, 0); b(cart, 2.2, 0.55, 1, 2.45, y + 2.8, 0, K2); [-0.45, 0, 0.45].forEach((x) => cart.add(at(cap(0.13, 0.3, K), 2.45 + x, y + 3.7, 0)));
  // leaning tower
  const ln = at(G(), 5.0, y, 0, 0, 0, -0.09); cart.add(ln); for (let i = 0; i < 6; i++) ln.add(at(cyl(0.78, 0.78, 0.72, i % 2 ? K : K2), 0, 0.4 + i * 0.8, 0), at(cyl(0.88, 0.88, 0.09, T), 0, 0.8 + i * 0.8, 0)); ln.add(at(cyl(0.5, 0.5, 0.6, K), 0, 5.25, 0));
  // worker and speech bubble (picture instead of words: parcel → dock door)
  k.add(at(person({ coat: '#ff9a1f', legs: '#26364d', lS: [-1.75, 0, 0.35], lE: -0.45, bun: true }), -8.7, 0, 1.6, 0, 0.75)); [0.9, 1.9].forEach((h) => k.add(at(tor(0.6, 0.06, '#eafff0', { line: false }), -8.7, 2.4 + h * 0.45, 1.6, Math.PI / 2)));
  const bub = canvasTex(900, 420, (c) => { c.fillStyle = '#fff'; c.strokeStyle = '#2a1a14'; c.lineWidth = 12; c.beginPath(); c.roundRect(20, 20, 860, 300, 70); c.fill(); c.stroke(); c.beginPath(); c.moveTo(150, 314); c.lineTo(110, 405); c.lineTo(270, 314); c.fill(); c.beginPath(); c.moveTo(150, 320); c.lineTo(110, 405); c.lineTo(270, 320); c.stroke(); c.fillStyle = '#d9a266'; c.fillRect(110, 95, 160, 150); c.strokeRect(110, 95, 160, 150); c.fillStyle = '#f3d6a6'; c.fillRect(176, 101, 28, 138); c.fillStyle = '#2a1a14'; c.beginPath(); c.moveTo(330, 150); c.lineTo(470, 150); c.lineTo(470, 105); c.lineTo(560, 172); c.lineTo(470, 239); c.lineTo(470, 194); c.lineTo(330, 194); c.fill(); c.fillStyle = '#13b5a4'; c.fillRect(620, 75, 190, 185); c.strokeRect(620, 75, 190, 185); c.lineWidth = 7; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(620, 75 + i * 40); c.lineTo(810, 75 + i * 40); c.stroke(); } }); k.add(at(panel(4.9, 2.29, bub), -7.2, 6.75, 1.6, 0, 0.05));
};

// Around the clock: the robot's arms are the hands, battery cells mark the hours.
scenes['galbot-s1-catl-battery-factory-24-7'] = (k) => {
  k.scene.background = canvasTex(1600, 840, (c) => { let g = c.createLinearGradient(0, 0, 0, 840); g.addColorStop(0, '#ffe07a'); g.addColorStop(1, '#ffb84d'); c.fillStyle = g; c.fillRect(0, 0, 800, 840); g = c.createLinearGradient(0, 0, 0, 840); g.addColorStop(0, '#0d1440'); g.addColorStop(1, '#2b2f7a'); c.fillStyle = g; c.fillRect(800, 0, 800, 840); const r = rng(4); c.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { c.beginPath(); c.arc(820 + r() * 770, r() * 560, 1 + r() * 2.2, 0, 7); c.fill(); } });
  style.ink = '#121433'; k.look([0, 5.4, 27], [0, 4.55, 0], 26.5); k.sun([-9, 13, 14], 2.6, '#fff4dc', 18);
  k.add(at(plane(40, 14, '#f0a640', -0.03), -20, -0.03, 1, -Math.PI / 2), at(plane(40, 14, '#1c1f5c', -0.03), 20, -0.03, 1, -Math.PI / 2));
  const cy = 5.35, face = (s, c) => { const m = new THREE.Mesh(new THREE.CircleGeometry(4.7, 80, s, Math.PI), mat(c)); m.receiveShadow = true; k.add(at(m, 0, cy, -2.3)); }; face(Math.PI / 2, '#fff7e0'); face(-Math.PI / 2, '#39418f'); k.add(at(tor(4.78, 0.24, '#e8432e'), 0, cy, -2.3));
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, big = i % 3 === 0, q = at(G(), Math.sin(a) * 3.95, cy + Math.cos(a) * 3.95, -2.0, 0, 0, -a); q.add(box(big ? 0.85 : 0.55, big ? 1.1 : 0.75, 0.34, i % 2 ? '#2fc39a' : '#3a8dff', { r: 0.05 }), at(box(0.14, 0.12, 0.2, '#ffd166', { r: 0.02 }), -0.16, big ? 0.6 : 0.43, 0), at(box(0.14, 0.12, 0.2, '#ffd166', { r: 0.02 }), 0.16, big ? 0.6 : 0.43, 0)); k.add(q); }
  k.add(at(humanoid({ wheels: true, body: '#ffffff', dark: '#23264f', accent: '#ff5a36', lS: [0, 0, 2.25], lE: 0, rS: [0, 0, -1.15], rE: 0 }), 0, 1.0, 0, 0, 0, 0));
  // sun and moon
  k.add(at(sph(1.05, '#ff8a1f', { glow: 0.35 }), -11.2, 8.0, -3)); for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; k.add(at(box(0.2, 0.75, 0.2, '#ff8a1f', { glow: 0.3 }), -11.2 + Math.sin(a) * 1.75, 8.0 + Math.cos(a) * 1.75, -3, 0, 0, -a)); }
  const mo = new THREE.Shape(); mo.absarc(0, 0, 1.4, 0.6, 5.68, false); mo.absarc(0.95, 0, 1.0, 4.95, 1.33, true); const mg = new THREE.ExtrudeGeometry(mo, { depth: 0.3, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, curveSegments: 40 }); k.add(at(solid(mg, '#ffe9a8', { glow: 0.3 }), 11, 8.0, -3, 0, 0, 0.4));
  // conveyor with battery packs, two more robots
  k.add(at(box(40, 0.5, 2.2, '#5a6180', { r: 0.06 }), 0, 0.8, 2.3), at(box(40, 0.08, 1.8, '#23264f', { r: 0.02 }), 0, 1.08, 2.3)); for (let x = -18; x <= 18; x += 3) k.add(at(box(0.25, 0.7, 1.8, '#434a6b'), x, 0.3, 2.3)); [-10.6, -5.2, 0, 5.2, 10.6].forEach((x, i) => { k.add(at(box(2.9, 0.62, 1.45, i % 2 ? '#3a8dff' : '#2fc39a', { r: 0.07 }), x, 1.44, 2.3)); for (let j = 0; j < 6; j++) k.add(at(box(0.06, 0.64, 1.47, '#121433', { line: false, r: 0 }), x - 1.1 + j * 0.44, 1.44, 2.3)); k.add(at(box(0.3, 0.14, 0.3, '#ffd166'), x - 0.8, 1.82, 2.3), at(box(0.3, 0.14, 0.3, '#ffd166'), x + 0.8, 1.82, 2.3)); });
  [[-8, 1], [8, -1]].forEach(([x, s]) => { k.add(at(sc(humanoid({ wheels: true, body: '#ffffff', dark: '#23264f', accent: '#ff5a36', lS: [-0.85, 0, 0.06], rS: [-0.85, 0, -0.06], lE: -0.8, rE: -0.8, lean: 0.1, nod: 0.15 }), 0.95), x, 0, -1.4, 0, s * 0.3)); k.add(at(box(1.35, 0.62, 0.95, s > 0 ? '#3a8dff' : '#2fc39a', { r: 0.06 }), x + s * 0.5, 3.3, 0.15, 0, s * 0.3)); });
};

// Sumo: two robot vacuums push for first place.
scenes['dreame-roborock-number-one-robot-vacuum-idc'] = (k) => {
  k.bg('#3a1470', '#6a2aa6', '#a24bd0'); style.ink = '#210b3d';
  k.look([0, 8.6, 25], [0, 2.75, 0], 27); k.sun([-7, 17, 10], 2.8, '#fff3e0', 16); k.add(plane(160, 160, '#4d1c86', -0.02));
  k.add(at(cyl(8.6, 9.4, 1.1, '#d99a58'), 0, 0.55, 0), at(cyl(8.5, 8.5, 0.05, '#ecbd80', { line: false }), 0, 1.12, 0)); for (let i = 0; i < 40; i++) { const a = (i / 40) * 6.283; k.add(at(cap(0.24, 0.62, '#f4dba0'), Math.cos(a) * 6.5, 1.22, Math.sin(a) * 6.5, 0, -a, 0).rotateX(Math.PI / 2)); } [-1.2, 1.2].forEach((x) => k.add(at(box(0.22, 0.03, 1.8, '#fff', { r: 0, line: false }), x * 2.6, 1.16, 0)));
  const fighter = (s, body, belt, acc) => { const o = at(G(), s * 2.35, 2.35, 0.9), v = vacuum({ body, dark: '#2a1a40', accent: acc }); const lean = G(v); v.position.y = -0.5; lean.rotation.set(-0.62, 0, 0); const turn = G(lean); turn.rotation.y = s * -Math.PI / 2 - s * 0.5; o.add(turn); sc(o, 1.28); v.add(at(tor(1.8, 0.2, belt), 0, 0.42, 0, Math.PI / 2), at(sph(0.3, '#1a1028'), 0, 1.42, -0.45), at(cap(0.12, 0.42, '#1a1028'), 0, 1.72, -0.3, 1.1)); for (let i = 0; i < 5; i++) v.add(at(box(0.16, 0.62, 0.06, belt, { r: 0.02 }), -0.44 + i * 0.22, 0.02, -1.98)); return o; };
  k.add(fighter(-1, '#ffffff', '#ff4a3d', '#ff8a7a'), fighter(1, '#3c4152', '#22c3e6', '#7fe9ff'));
  const r = rng(6); for (let i = 0; i < 30; i++) { const a = r() * 6.283, R = 2.6 + r() * 2.2, m = new THREE.Mesh(new THREE.SphereGeometry(0.2 + r() * 0.42, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff1d8', transparent: true, opacity: 0.32, depthWrite: false })); k.add(at(m, Math.cos(a) * R * 1.3, 1.35 + r() * 0.6, Math.sin(a) * R * 0.7 + 0.6)); }
  // referee
  k.add(at(sc(humanoid({ body: '#ffe08a', dark: '#5a1f8a', accent: '#fff', lS: [0, 0, 2.2], lE: -0.3, rS: [-0.4, 0, -0.5], rE: -0.8, lH: [0, 0.2], rH: [0, -0.2] }), 0.92), 0, 1.1, -4.4)); const fan = cyl(0.85, 0.85, 0.08, '#ff4a3d'); fan.scale.z = 1.15; k.add(at(fan, 2.75, 6.75, -4.3, Math.PI / 2, 0, 0), at(cyl(0.06, 0.06, 1.2, '#ffd166'), 2.35, 5.85, -4.3, 0, 0, -0.4));
  // audience of small robots
  for (let i = 0; i < 17; i++) { const a = Math.PI * (1.04 + (i / 16) * 0.92), R = 11.6 + (i % 2) * 1.5; k.add(at(sc(vacuum({ body: ['#ffd166', '#7ff0c8', '#ff9db8', '#9fc5ff'][i % 4], dark: '#2a1a40', accent: '#fff' }), 0.62), Math.cos(a) * R, 0.35 + (i % 2) * 0.7, Math.sin(a) * R * 0.75, -0.25, -a - Math.PI / 2, 0, 'YXZ')); k.scene.children.at(-1).rotation.order = 'YXZ'; }
  [[-10, '#ff4a3d'], [10, '#22c3e6']].forEach(([x, c], i) => { const t = canvasTex(300, 640, (g) => { g.fillStyle = c; g.fillRect(0, 0, 300, 640); g.strokeStyle = '#fff'; g.lineWidth = 12; g.strokeRect(22, 22, 256, 596); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '800 116px Inter'; g.fillText('No.', 150, 190); g.font = '800 220px Inter'; g.fillText('1', 150, 392); g.font = '700 58px Inter'; g.fillText(i ? 'in 2025' : 'Q1 2026', 150, 540); }); k.add(at(box(2.6, 5.4, 0.14, c, { r: 0.03 }), x, 4.9, -2), at(panel(2.5, 5.3, t), x, 4.9, -1.91), at(cyl(0.12, 0.12, 8.4, '#ffd166'), x + (i ? 1.5 : -1.5), 4, -2), at(sph(0.25, '#ffd166'), x + (i ? 1.5 : -1.5), 8.2, -2)); });
};

// The "robot brain" at the helm: a junk with circuit-board sails brings its robot crew into Hong Kong.
scenes['seer-robotics-hong-kong-ipo-robot-controllers'] = (k) => {
  k.bg('#120a3a', '#4b1a7a', '#ff5fa2'); style.ink = '#150a30';
  k.look([0, 5.6, 28], [0, 4.7, 0], 27); k.sun([-9, 14, 14], 2.6, '#ffe6d0', 18);
  const r = rng(31); for (let i = 0; i < 19; i++) { const h = 4.5 + r() * 6.5, w = 1.5 + r() * 0.8; k.add(at(tower(w, h, 1.6, ['#2a1766', '#3a1d7a', '#241257'][i % 3], ['#ffd166', '#5ff0ff', '#ff8ad0', '#fff'], i + 2, 0.45), -17 + i * 1.95, h / 2, -11 - (i % 3))); if (i % 4 === 1) k.add(at(cyl(0.04, 0.07, 2, '#5ff0ff', { glow: 0.6 }), -17 + i * 1.95, h + 1, -11 - (i % 3))); }
  const hill = new THREE.Shape(new THREE.SplineCurve([[-26, 0], [-15, 7], [-8, 10.5], [-1, 8], [6, 11], [14, 7.5], [26, 0]].map(([a, b]) => new THREE.Vector2(a, b))).getPoints(60)); k.add(at(solid(new THREE.ExtrudeGeometry(hill, { depth: 0.4, bevelEnabled: false }), '#371566', { edge: 60, noShadow: true }), 0, -0.6, -16));
  const wave = (z, c, y, ph) => { const p = [[-24, -4]]; for (let i = 0; i <= 160; i++) { const x = -24 + i * 0.3; p.push([x, y + 0.28 * Math.sin(x * 1.5 + ph)]); } p.push([24, -4]); k.add(at(solid(new THREE.ExtrudeGeometry(new THREE.Shape(p.map(([a, b]) => new THREE.Vector2(a, b))), { depth: 1.4, bevelEnabled: false }), c, { edge: 60 }), 0, 0, z)); }; wave(-8, '#5b2bb0', 0.9, 0); wave(-4.5, '#4a2fc0', 0.75, 1.4); wave(-1.6, '#3a43d0', 0.6, 2.6); wave(2.7, '#2c5fe0', 0.3, 0.7); wave(4.6, '#2a86ea', -0.25, 2.2);
  const s = at(G(), 0, 0.2, 0.7, 0, -0.12, 0.02); k.add(s);
  const hull = new THREE.ExtrudeGeometry(new THREE.Shape([[-7.6, 3.6], [-7.2, 1.6], [-5.6, -0.4], [4.6, -0.4], [6.6, 1.3], [8.4, 2.9], [5.8, 2.2], [3, 1.75], [-3.4, 1.75], [-4.2, 2.9], [-7.6, 3.6]].map(([a, b]) => new THREE.Vector2(a, b))), { depth: 2.9, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.14, bevelSegments: 3 }); s.add(at(solid(hull, '#b4502f'), 0, 0, -1.45)); [0.35, 0.95].forEach((y) => s.add(at(box(11.6, 0.12, 3.3, '#ffd166', { r: 0.02 }), -0.4, y, 0)));
  const circ = (seed) => canvasTex(600, 800, (c) => { const q = rng(seed); c.fillStyle = '#e8322f'; c.fillRect(0, 0, 600, 800); c.lineWidth = 9; c.lineJoin = 'round'; for (let i = 0; i < 26; i++) { c.strokeStyle = c.fillStyle = q() < 0.7 ? '#ffd166' : '#ffeed0'; let x = 30 + q() * 540, y = 30 + q() * 740; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 3; j++) { if (j % 2) x += (q() - 0.5) * 260; else y += (q() - 0.5) * 260; c.lineTo(x, y); } c.stroke(); c.beginPath(); c.arc(x, y, 15, 0, 7); c.fill(); } c.fillStyle = '#150a30'; c.fillRect(215, 330, 170, 150); c.fillStyle = '#ffd166'; for (let i = 0; i < 6; i++) { c.fillRect(226 + i * 26, 312, 12, 18); c.fillRect(226 + i * 26, 480, 12, 18); } });
  const sail = (x, y, q, seed) => { const g = at(sc(G(), q), x, y, -0.2, 0, 0.1, 0), P = [[-1.7, 0], [1.75, 0.15], [2.0, 2], [1.8, 4.2], [0.9, 5.6], [-0.8, 5.15], [-1.5, 3], [-1.7, 0]].map(([a, b]) => new THREE.Vector2(a, b)), sg = new THREE.ExtrudeGeometry(new THREE.Shape(P), { depth: 0.12, bevelEnabled: false }), uv = sg.attributes.uv, po = sg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (po.getX(i) + 1.8) / 3.9, po.getY(i) / 5.7); const m = solid(sg, '#fff'); m.children[0].material = mat('#fff', { map: circ(seed), side: THREE.DoubleSide }); g.add(m); [0.1, 1.2, 2.35, 3.5, 4.6].forEach((yy, i) => g.add(at(cyl(0.055, 0.055, [3.6, 3.8, 3.8, 3.6, 2.6][i], '#5a2418'), 0.08, yy, 0.16, 0, 0, Math.PI / 2 + 0.05))); g.add(at(cyl(0.12, 0.16, 7.4, '#5a2418'), -0.3, 2.6, -0.15)); s.add(g); };
  sail(-4.9, 3.9, 0.72, 5); sail(-0.3, 3.0, 1.14, 9); sail(4.7, 3.3, 0.72, 14);
  // the brain and the crew
  const br = at(G(), -6.0, 4.05, 1.1); br.add(box(1.5, 1.1, 1.1, '#1b2350', { r: 0.12 }), at(box(1.1, 0.5, 0.06, '#5ff0ff', { glow: 0.8, r: 0.03 }), 0, 0.1, 0.57)); for (let i = 0; i < 4; i++) br.add(at(cyl(0.07, 0.07, 0.08, '#ffd166', { glow: 0.5 }), -0.42 + i * 0.28, -0.35, 0.57, Math.PI / 2)); s.add(br);
  const C = { body: '#ffffff', dark: '#1b2350', accent: '#5ff0ff' };
  s.add(at(sc(amr({ ...C }), 0.62), 0.55, 1.85, 1.0, 0, 0.75), at(sc(humanoid({ ...C, lS: [-1.6, 0, 0.2], lE: -0.1, rS: [0.2, 0, -0.5], rE: -1.4 }), 0.5), 6.6, 2.3, 0.6, 0, 0.9), at(sc(arm({ body: '#ffd166', dark: '#1b2350', accent: '#5ff0ff', a: [0.5, -0.1, 0.9, 0.9] }), 0.5), -2.2, 1.85, 1.0), at(sc(dog({ ...C }), 0.55), 3.2, 1.85, 1.0, 0, 0.6));
  [[-2.2, 2.2], [0.55, 2.35], [3.2, 2.9], [6.5, 3.4]].forEach(([x, y]) => s.add(glowLine([V(-5.3, 4.0, 1.7), V((x - 5.3) / 2, 1.95, 1.75), V(x - 0.2, y, 1.65)], 0.035, '#5ff0ff', 0.95)));
  k.label(V(-6.0, 4.6, 2.3), -40, -262, 'Robot controller', '', '#ffffff');
};

// One warm window: an apartment house at night, each person alone, one with a robot at the table.
scenes['ubtech-uworld-u1-companion-robot'] = (k) => {
  k.bg('#0b1238', '#1c2a66', '#33468f'); style.ink = '#0c1030';
  k.look([0, 5.2, 28], [0, 4.7, 0], 26.5); k.sun([-9, 13, 16], 1.5, '#b9c8ff', 18);
  const W = '#5a6bb0', F = '#e9ecff';
  // wall built around the big opening (x −4.2…4.2, y 2…7.4)
  [[-9.6, 4.8, 10.8, 13], [9.6, 4.8, 10.8, 13]].forEach(([x, y, w, h]) => k.add(at(box(w, h, 1, W, { r: 0 }), x, y, 0))); k.add(at(box(8.4, 3.7, 1, W, { r: 0 }), 0, 0.15, 0), at(box(8.4, 4.6, 1, W, { r: 0 }), 0, 9.7, 0));
  const br = rng(9); for (let i = 0; i < 90; i++) { const x = -14.5 + br() * 29, y = -1 + br() * 12; if (Math.abs(x) < 5 && y > 1.4 && y < 8) continue; k.add(at(box(0.7, 0.26, 0.04, '#6c7dc2', { line: false, r: 0.01 }), x, y, 0.51)); }
  const win = (x, y, i) => { const cols = ['#24306e', '#3c4a94', '#ffcf7a', '#24306e', '#8fd0ff'], c0 = cols[i % 5], t = canvasTex(260, 300, (c) => { c.fillStyle = c0; c.fillRect(0, 0, 260, 300); const d = '#0c1030'; c.fillStyle = d; const n = i % 6; if (n < 4) { c.beginPath(); c.arc(130, 140, 34, 0, 7); c.fill(); c.beginPath(); c.roundRect(76, 180, 108, 140, 40); c.fill(); if (n === 0) { c.fillStyle = '#bfe8ff'; c.fillRect(150, 196, 32, 50); } if (n === 1) { c.beginPath(); c.moveTo(205, 300); c.lineTo(205, 235); c.lineTo(214, 222); c.lineTo(222, 236); c.lineTo(236, 236); c.lineTo(243, 222); c.lineTo(250, 236); c.lineTo(250, 300); c.fill(); } } else { c.fillRect(110, 245, 44, 60); for (let j = 0; j < 7; j++) { c.save(); c.translate(132, 245); c.rotate(-1 + j * 0.33); c.fillRect(-6, -80, 12, 80); c.restore(); } } }); k.add(at(box(2.5, 2.9, 0.24, F, { r: 0.04 }), x, y, 0.55), at(panel(2.1, 2.45, t), x, y, 0.69), at(box(0.09, 2.45, 0.06, F, { r: 0.01, line: false }), x, y, 0.72), at(box(2.9, 0.2, 0.6, F, { r: 0.04 }), x, y - 1.5, 0.7)); };
  [-12.3, -8.6, 8.6, 12.3].forEach((x, i) => [1.2, 5.0, 8.8].forEach((y, j) => win(x, y, i * 3 + j * 2 + (i > 1 ? 1 : 0)))); 
  // the warm room
  const rm = (w, h, d, c, x, y, z) => k.add(at(box(w, h, d, c, { r: 0 }), x, y, z)); rm(10, 7, 0.2, '#ffb45e', 0, 4.6, -3.6); rm(0.2, 7, 3.6, '#f59a48', -4.4, 4.6, -1.9); rm(0.2, 7, 3.6, '#f59a48', 4.4, 4.6, -1.9); rm(9, 0.2, 3.8, '#a85a34', 0, 1.95, -1.8);
  const lt = new THREE.PointLight('#ffd9a0', 38, 12, 1.6); lt.position.set(0, 5.9, -0.6); k.add(lt);
  k.add(at(cyl(0.03, 0.03, 1.2, '#3a1c18'), 0, 7.1, -1.4), at(solid(new THREE.ConeGeometry(0.95, 0.75, 40, 1, true), '#e8432e', { double: true }), 0, 6.35, -1.4), at(sph(0.22, '#fff6d0', { glow: 1, line: false }), 0, 6.1, -1.4));
  k.add(at(cyl(1.55, 1.55, 0.14, '#fff3dc'), 0, 3.55, -1.3), at(cyl(0.16, 0.5, 1.5, '#7a3a24'), 0, 2.8, -1.3)); const pot = G(at(sph(0.36, '#2f6fd0'), 0, 0.32, 0), at(tube([V(0.3, 0.3, 0), V(0.55, 0.4, 0), V(0.65, 0.65, 0)], 0.06, '#2f6fd0')), at(sph(0.09, '#fff'), 0, 0.72, 0)); k.add(at(pot, 0, 3.6, -1.2), at(cyl(0.17, 0.12, 0.24, '#fff'), -0.85, 3.74, -0.8), at(cyl(0.17, 0.12, 0.24, '#fff'), 0.85, 3.74, -0.8)); for (let i = 0; i < 3; i++) k.add(glowLine([V(-0.85 + i * 0.85, 4.0 + (i === 1 ? 0.5 : 0), -0.8), V(-0.77 + i * 0.85, 4.3 + (i === 1 ? 0.5 : 0), -0.8), V(-0.87 + i * 0.85, 4.65 + (i === 1 ? 0.5 : 0), -0.8)], 0.025, '#fff', 0.8));
  k.add(at(person({ coat: '#3f9b7a', legs: '#4a3a5a', hair: '#e6e6ee', bun: true, sit: true, lS: [-0.7, 0, 0.1], lE: -0.8, rS: [-0.5, 0, -0.1], rE: -0.9 }), -2.75, 1.95, -1.5, 0, 1.05)); k.add(at(box(1.3, 0.2, 1.2, '#7a3a24'), -2.95, 3.15, -1.6, 0, 1.05));
  const rb = at(sc(humanoid({ body: '#ffffff', dark: '#6a4a8a', accent: '#ff8fb0', lS: [-0.5, 0, 0.1], lE: -1.1, rS: [-0.75, 0, -0.1], rE: -0.8, lH: [-1.5, 0], rH: [-1.5, 0], lK: 1.5, rK: 1.5, drop: 1.05, nod: 0.12 }), 0.9), 2.75, 2.05, -1.5, 0, -1.05); k.add(rb, at(box(1.3, 0.2, 1.2, '#7a3a24'), 2.95, 3.1, -1.6, 0, -1.05));
  k.add(at(box(1.5, 1.1, 0.08, '#fff'), -1.9, 6.1, -3.45), at(box(1.2, 0.8, 0.06, '#7fc7ff'), -1.9, 6.1, -3.4), at(box(1.9, 0.14, 0.5, '#7a3a24'), 2.2, 5.9, -3.3)); [['#e8432e', 0], ['#3f9b7a', 0.24], ['#2f6fd0', 0.46], ['#ffd166', 0.72]].forEach(([c, d]) => k.add(at(box(0.2, 0.75, 0.36, c), 1.55 + d, 6.35, -3.3)));
  // frame, sill, flower box
  [[0, 7.45, 8.9, 0.3], [0, 1.9, 9.4, 0.36]].forEach(([x, y, w, h]) => k.add(at(box(w, h, 0.7, F, { r: 0.04 }), x, y, 0.55))); [-4.3, 4.3].forEach((x) => k.add(at(box(0.3, 5.6, 0.6, F, { r: 0.04 }), x, 4.65, 0.55))); k.add(at(box(7.4, 0.62, 0.7, '#c2553a'), 0, 1.45, 1.05)); const f = rng(3); for (let i = 0; i < 44; i++) { const x = -3.5 + f() * 7, y = 1.85 + f() * 0.35; k.add(at(sph(0.13, ['#ff6b9a', '#ffd166', '#fff', '#5fbf6a', '#5fbf6a'][i % 5], { w: 0.012 }), x, y, 0.85 + f() * 0.45)); }
};

// A mechanical kraken: one company, many underwater instruments, one in each arm.
scenes['kraken-robotics-covelya-subsea-robots'] = (k) => {
  k.bg('#1fa3b8', '#0a5f86', '#062a4d'); style.ink = '#04172e';
  k.look([0, 6.2, 28], [0, 4.7, 0], 29); k.sun([-6, 18, 12], 2.4, '#d8fbff', 18); k.add(plane(160, 60, '#1b5d78', -0.02));
  for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(1.3 + i * 0.2, 22, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#dffcff', transparent: true, opacity: 0.05, side: THREE.DoubleSide, depthWrite: false })); k.add(at(m, -13 + i * 5, 8, -7, 0, 0, 0.22)); }
  const O = '#ff6a4d', D = '#2a1840', b = at(G(), 1.2, 5.4, -1.2); k.add(b); const hd = sph(2.1, O); hd.scale.set(1, 1.18, 0.95); b.add(at(hd, 0, 0.7, 0), at(tor(1.75, 0.18, D), 0, -0.9, 0, Math.PI / 2), at(box(2.5, 0.85, 0.5, D, { r: 0.35 }), 0, 0.1, 1.75)); [-0.6, 0.6].forEach((x) => b.add(at(cyl(0.3, 0.3, 0.2, '#8ff4ff', { glow: 0.8 }), x, 0.1, 2.02, Math.PI / 2))); [[-0.9, 2.1, 1.1], [0.7, 2.4, 1.0], [0, 1.7, 1.65], [1.3, 1.5, 1.2]].forEach(([x, y, z]) => b.add(at(sph(0.16, '#ffd1a8', { line: false }), x, y, z)));
  const arms = [[[-1.2, 4.4, -0.8], [-4.2, 2.2, -0.4], [-6.4, 4.6, 0], [-7.6, 8.2, 0.4]], [[-0.6, 4.2, -0.2], [-3, 1, 1], [-5.4, 1.2, 1.6], [-5.6, 3.6, 1.8]], [[3.6, 4.4, -0.8], [6.4, 2.4, -0.4], [8.6, 4.8, 0], [9.8, 8.0, 0.4]], [[3, 4.2, -0.2], [5.4, 1, 1], [8, 1.2, 1.6], [8.8, 3.8, 1.8]], [[1.8, 4, 0.4], [2.6, 1.2, 1.8], [3.6, 0.5, 2.8], [4.6, 1.8, 3.2]], [[0.6, 4, 0.4], [0, 1.2, 1.8], [-1, 0.35, 2.8], [-2.4, 0.3, 3.4]], [[-1, 4.4, -1.8], [-4, 0.8, -3], [-8, 0.4, -3.6], [-11, 0.5, -3.2]], [[3.4, 4.4, -1.8], [6, 0.8, -3], [10, 0.4, -3.6], [13, 0.5, -3.2]]];
  arms.forEach((a) => { const c = new THREE.CatmullRomCurve3(a.map((q) => V(...q))); for (let i = 0; i < 26; i++) { const t = i / 25, q = c.getPointAt(t); k.add(at(sph(0.5 - t * 0.24, i % 2 ? O : '#ff8a68', { w: 0.018 }), q.x, q.y, q.z)); } });
  k.add(at(cyl(1.0, 0.35, 0.6, '#ffd21f'), -7.6, 8.8, 0.5, 0.9, 0, 0.3), at(cyl(0.16, 0.16, 0.7, D), -7.6, 9.0, 0.8, 0.9)); // sonar dish
  k.add(at(box(1.3, 0.9, 1.1, '#f4f8fb', { r: 0.12 }), -5.6, 4.35, 1.9), at(cyl(0.42, 0.42, 0.4, D), -5.6, 4.35, 2.6, Math.PI / 2), at(cyl(0.28, 0.28, 0.05, '#8ff4ff', { glow: 0.6 }), -5.6, 4.35, 2.82, Math.PI / 2)); // camera
  k.add(at(cyl(0.45, 0.45, 1.5, '#ffd21f'), 9.9, 8.7, 0.5), at(cyl(0.47, 0.47, 0.25, D), 9.9, 8.9, 0.5), at(sph(0.3, '#ff3b30', { glow: 0.6 }), 9.9, 9.6, 0.5)); // beacon
  k.add(at(cyl(0.75, 0.75, 0.28, '#f4f8fb'), 8.9, 4.5, 1.9, Math.PI / 2), at(cyl(0.6, 0.6, 0.05, '#0c2b45'), 8.9, 4.5, 2.07, Math.PI / 2), at(box(0.07, 0.8, 0.04, '#ff3b30', { line: false }), 8.9, 4.5, 2.12, 0, 0, -0.6)); // navigation
  k.add(at(cyl(0.3, 0.3, 1.2, '#7ff0c8'), 4.7, 2.5, 3.2)); // water probe
  // survey vehicle with sonar fan over a cable
  const v = at(G(), -8.9, 6.1, 2.6, 0, 0.25, -0.08); k.add(v); v.add(at(cap(0.62, 3.2, '#ffd21f'), 0, 0, 0, 0, 0, Math.PI / 2), at(cyl(0.64, 0.64, 0.45, D), 0.9, 0, 0, 0, 0, Math.PI / 2), at(cyl(0.64, 0.64, 0.14, '#fff'), -0.6, 0, 0, 0, 0, Math.PI / 2), at(tor(0.55, 0.09, D), -2.55, 0, 0, 0, Math.PI / 2)); [0, 1, 2, 3].forEach((i) => v.add(at(box(0.6, 0.08, 1.7, D, { r: 0.02 }), -2.05, 0, 0, i * Math.PI / 2 * 0.5 * 2)));
  const fan = new THREE.Mesh(new THREE.ConeGeometry(3.0, 5.4, 48, 1, true), new THREE.MeshBasicMaterial({ color: '#7ff0ff', transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false })); fan.scale.z = 0.3; k.add(at(fan, -8.8, 2.75, 2.6)); [2.9, 1.9, 0.9].forEach((h, i) => { const t = tor(3.0 * (5.4 - h) / 5.4 * 0.98, 0.03, '#c8fbff', { glow: 0.8, line: false }); t.scale.y = 0.3; k.add(at(t, -8.8, h, 2.6, Math.PI / 2)); });
  k.add(tube([V(-16, 0.2, 2.4), V(-9, 0.22, 2.9), V(-3, 0.2, 4.2), V(4, 0.2, 4.6), V(16, 0.2, 3.6)], 0.17, '#111a2b'));
  const r = rng(8); for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06 + r() * 0.16, 14, 10), new THREE.MeshBasicMaterial({ color: '#e6feff', transparent: true, opacity: 0.45 })); k.add(at(m, -14 + r() * 28, 1 + r() * 9.5, -3 + r() * 5)); } for (let i = 0; i < 14; i++) k.add(at(sph(0.25 + r() * 0.5, ['#2b7a94', '#174f6b'][i % 2]), -14 + r() * 28, 0.05, -5 + r() * 3));
};

// Table football players that have stepped off their rods.
scenes['robocup-2026-incheon-humanoid-football'] = (k) => {
  k.bg('#ffd23f', '#ffb52e', '#ff8c2e'); style.ink = '#1d1633';
  k.look([0, 13.5, 24], [0, 1.5, 0.3], 27); k.sun([-8, 18, 9], 2.7, '#fff', 17); k.add(plane(160, 160, '#ff9d2e', -2.6));
  k.add(at(box(25, 1.6, 13.4, '#7a3f24', { r: 0.12 }), 0, -0.85, 0), at(box(23.4, 0.1, 11.6, '#2fa84f', { r: 0 }), 0, 0, 0)); for (let i = 0; i < 6; i++) k.add(at(box(1.95, 0.02, 11.5, '#39bd5b', { line: false, r: 0 }), -9.75 + i * 3.9, 0.06, 0));
  k.add(at(box(0.12, 0.02, 11.5, '#fff', { line: false, r: 0 }), 0, 0.08, 0), at(tor(2, 0.05, '#fff', { line: false }), 0, 0.08, 0, Math.PI / 2)); [[0, -6.25, 25, 0.9], [0, 6.25, 25, 0.9]].forEach(([x, z, w, d]) => k.add(at(box(w, 1.3, d, '#a55a32', { r: 0.1 }), x, 0.15, z))); [-12.1, 12.1].forEach((x) => { k.add(at(box(0.9, 1.3, 4, '#a55a32', { r: 0.1 }), x, 0.15, -4.2), at(box(0.9, 1.3, 4, '#a55a32', { r: 0.1 }), x, 0.15, 4.2), at(box(0.3, 0.3, 4.6, '#fff'), x, 2.2, 0), at(box(0.3, 2.2, 0.3, '#fff'), x, 1.1, -2.25), at(box(0.3, 2.2, 0.3, '#fff'), x, 1.1, 2.25)); });
  const B = { body: '#4b8dff', dark: '#16224d', accent: '#ffe08a' }, C = { body: '#ffffff', dark: '#c4213a', accent: '#ff5a6e' }, rod = (x) => k.add(at(cyl(0.13, 0.13, 17, '#dfe5ee', { metal: 0.4 }), x, 2.35, 0.8, Math.PI / 2), at(cyl(0.32, 0.36, 1.7, '#1d1633'), x, 2.35, 9.2, Math.PI / 2));
  [[-9.4, [0]], [-6.3, [-3.4, 0, 3.4]]].forEach(([x, zs]) => { rod(x); zs.forEach((z) => k.add(at(sc(humanoid(B), 0.68), x, 0.05, z, 0, Math.PI / 2))); });
  rod(5.2); [-3.6, 3.6].forEach((z) => k.add(at(sc(humanoid(B), 0.68), 5.2, 0.05, z, 0, -Math.PI / 2)));
  k.add(at(cyl(0.13, 0.13, 9, '#dfe5ee', { metal: 0.4 }), 0.6, 0.2, -4.6, Math.PI / 2, 0, 1.25));
  // free players
  k.add(at(sc(humanoid({ ...C, lean: 0.3, lS: [0.9, 0, 0.25], rS: [-1.0, 0, -0.25], lE: -0.8, rE: -0.9, lH: [0.65, 0], lK: 1.0, rH: [-0.75, 0], rK: 0.35 }), 0.82), -1.9, 0.12, 1.4, 0, Math.PI / 2 - 0.25), at(sc(humanoid({ ...C, lean: 0.1, lS: [0, 0, 1.4], rS: [0, 0, -1.3], lH: [-1.05, 0.05], lK: 0.3, rH: [0.2, 0] }), 0.82), 1.7, 0.1, -1.7, 0, Math.PI / 2 - 0.5), at(sc(humanoid({ ...C, lS: [-0.3, 0, 2.6], rS: [-0.2, 0, -2.4], lE: -0.2, rE: -0.2, lH: [0, 0.18], rH: [0, -0.18] }), 0.82), 8.7, 0.1, 1.9, 0, -0.5));
  const ball = G(sph(0.42, '#fff')); for (let i = 0; i < 9; i++) { const a = i * 2.4, y = 1 - (i / 8) * 2, r = Math.sqrt(1 - y * y); ball.add(at(sph(0.13, '#1d1633', { line: false }), Math.cos(a) * r * 0.34, y * 0.34, Math.sin(a) * r * 0.34)); } k.add(at(ball, 0.9, 0.55, 2.0), glowLine([V(-0.9, 0.3, 2.9), V(-0.2, 0.35, 2.7), V(0.4, 0.45, 2.3)], 0.05, '#fff'));
};

// Pathology slides become a stained-glass window; robots put the panes in place.
scenes['abb-robotics-roche-laboratory-robots'] = (k) => {
  k.bg('#2a1b4f', '#47307d', '#6d4aa8'); style.ink = '#170d30';
  k.look([0, 5.8, 28], [0, 4.85, 0], 26.5); k.sun([-9, 13, 15], 2.2, '#fff', 18); k.add(plane(160, 60, '#3b2768', -0.02));
  const cols = [['#ffd6e8', '#c2388f', '#5a1d8a'], ['#e3d0ff', '#7a3fd0', '#30156e'], ['#ffe3d0', '#ff7a5c', '#a01f55'], ['#d4ecff', '#4a8fe8', '#28308f'], ['#fff0c4', '#f0a22e', '#b03a5a']];
  const slide = (i) => canvasTex(260, 260, (c) => { const r = rng(i * 13 + 7), [bg, m, n] = cols[i % 5]; c.fillStyle = bg; c.fillRect(0, 0, 260, 260); for (let j = 0; j < 34; j++) { const x = r() * 260, y = r() * 260, q = 14 + r() * 26; c.globalAlpha = 0.55; c.fillStyle = m; c.beginPath(); c.ellipse(x, y, q, q * (0.6 + r() * 0.4), r() * 3, 0, 7); c.fill(); c.globalAlpha = 0.95; c.fillStyle = n; c.beginPath(); c.arc(x + r() * 6 - 3, y + r() * 6 - 3, q * 0.34, 0, 7); c.fill(); } c.globalAlpha = 1; });
  const w = at(G(), 0, 0, -4); k.add(w); const S = 1.75; w.add(at(ext([[-5, 0.4], [5, 0.4], [5, 7], [4.4, 8.4], [2.6, 10.1], [0, 11.3], [-2.6, 10.1], [-4.4, 8.4], [-5, 7]], 0.4, '#1d1138'), 0, 0, -0.2)); let n = 0; for (let y = 0; y < 6; y++) for (let x = 0; x < 5; x++) { if ((y === 5 && x !== 2) || (y === 4 && (x === 0 || x === 4)) ) continue; if (y === 2 && x === 3) continue; const px = (x - 2) * (S + 0.1), py = 1.6 + y * (S + 0.1) - 0.1; w.add(at(panel(S, S, slide(n++)), px, py, 0.05), at(box(S + 0.12, 0.1, 0.12, '#1d1138', { r: 0.01, line: false }), px, py + S / 2 + 0.05, 0.08), at(box(0.1, S + 0.12, 0.12, '#1d1138', { r: 0.01, line: false }), px + S / 2 + 0.05, py, 0.08)); }
  // coloured light on the floor
  for (let i = 0; i < 15; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.0), new THREE.MeshBasicMaterial({ color: cols[i % 5][1], transparent: true, opacity: 0.4, depthWrite: false })); k.add(at(m, -3.2 + (i % 5) * 1.55 + ((i / 5) | 0) * 0.3, 0.03, 0.2 + ((i / 5) | 0) * 1.2, -Math.PI / 2)); }
  // columns made of test tubes
  [[-11.4, '#ff5c8a'], [-8.6, '#ffc72e'], [8.6, '#39d0b8'], [11.4, '#5aa2ff']].forEach(([x, c], i) => { const h = 5.6 + (i % 2) * 1.1; k.add(at(cap(0.92, h - 1.2, c), x, h / 2 + 0.25, -4.2), at(cyl(1.05, 1.05, 10.2, '#e9fbff', { alpha: 0.22 }), x, 5.4, -4.2), at(tor(1.08, 0.12, '#f4f6ff'), x, 10.4, -4.2, Math.PI / 2)); for (let j = 0; j < 5; j++) k.add(at(box(0.5, 0.06, 0.04, '#fff', { line: false, r: 0 }), x + 0.35, 2 + j * 1.3, -3.12)); });
  // fixed arm places the missing pane
  const A = { body: '#ffffff', dark: '#33235c', accent: '#ff5c8a' }; k.add(at(sc(arm({ ...A, a: [-2.55, 0.05, 1.25, 0.35] }), 1.12), 6.4, 0, 0.2)); k.add(at(G(box(1.8, 1.8, 0.12, '#f4f6ff', { r: 0.03 }), at(panel(1.62, 1.62, slide(33)), 0, 0, 0.07)), 3.1, 5.0, -2.2, 0, 0.25, 0.1));
  // mobile manipulator with sample tubes
  const m = at(G(), -5.6, 0, 1.6, 0, 0.55); k.add(m); m.add(sc(amr({ ...A, load: false }), 1.0), at(sc(arm({ ...A, a: [0.6, -0.5, 1.75, 1.2] }), 0.62), 0, 0.85, -0.6), at(box(1.5, 0.35, 0.9, '#33235c'), 0, 1.0, 0.85)); for (let i = 0; i < 8; i++) m.add(at(cap(0.1, 0.55, ['#ff5c8a', '#ffc72e', '#39d0b8', '#5aa2ff'][i % 4]), -0.55 + (i % 4) * 0.36, 1.4, 0.65 + ((i / 4) | 0) * 0.38));
};

// Fine robot arms fold a fire-red paper bird.
scenes['medicaroid-hinotori-surgical-robot-europe'] = (k) => {
  k.bg('#fff7ea', '#ffe9cf', '#ffd6b0'); style.ink = '#3a1420';
  k.look([0, 7.4, 26], [0, 4.6, 0], 28.5); k.sun([-8, 17, 11], 2.6, '#fff', 17); k.add(plane(160, 160, '#ffdcb8', -0.02));
  const sun = new THREE.Mesh(new THREE.CircleGeometry(5.2, 90), new THREE.MeshBasicMaterial({ color: '#ffb38a' })); k.add(at(sun, 0, 6.2, -9));
  k.add(at(cyl(4.6, 4.9, 0.7, '#fff'), 0, 0.35, 0), at(cyl(4.4, 4.4, 0.06, '#7fd6cf'), 0, 0.73, 0));
  const b = at(sc(G(), 1.45), 0, 2.45, 0.6, 0, -0.18, 0); k.add(b); const t = (c, ...x) => b.add(facets(x, c));
  const wing = (a, d, tip, cs) => { const m = (p, q, f) => p.map((v, n) => v + (q[n] - v) * f); let lo = [a, d]; [0.4, 0.72, 1].forEach((f, n) => { const hi = [m(a, tip, f), m(d, tip, f)]; t(cs[n], ...(f < 1 ? [[lo[0], lo[1], hi[1]], [lo[0], hi[1], hi[0]]] : [[lo[0], lo[1], tip]])); lo = hi; }); };
  wing([-0.6, 0, -0.45], [1.1, 0, -0.45], [1.5, 2.9, -1.3], ['#b81c28', '#e0482e', '#f59a2e']); t('#d42a2e', [[0.55, 0.05, 0.2], [1.2, -0.15, 0], [2.75, 1.95, 0]], [[0.55, 0.05, -0.2], [1.2, -0.15, 0], [2.75, 1.95, 0]]); t('#ffc23c', [[2.75, 1.95, 0], [2.42, 1.5, 0.12], [3.5, 1.45, 0]], [[2.75, 1.95, 0], [2.42, 1.5, -0.12], [3.5, 1.45, 0]]); t('#ff7a3c', [[-0.55, 0.05, 0.2], [-1.2, -0.15, 0], [-3.1, 1.75, 0]], [[-0.55, 0.05, -0.2], [-1.2, -0.15, 0], [-3.1, 1.75, 0]]);
  t('#e8322f', [[-1.2, 0, 0.5], [0, 0.1, 0.6], [0, -1.15, 0]]); t('#c81f2a', [[0, 0.1, 0.6], [1.2, 0, 0.5], [0, -1.15, 0]]); t('#a8182a', [[-1.2, 0, -0.5], [1.2, 0, -0.5], [0, -1.15, 0]]); wing([-1.1, 0, 0.55], [0.75, 0, 0.55], [-1.35, 3.0, 1.2], ['#ff4a34', '#ff8a3c', '#ffd04a']);
  // four arms with many joints and thin instruments
  const W = '#ffffff', D = '#2f3e55', T = '#1fb5a6', limb = (pts, tip) => { for (let i = 0; i < pts.length - 1; i++) { const a = V(...pts[i]), c = V(...pts[i + 1]), l = a.distanceTo(c), g = cap(0.33 - i * 0.04, Math.max(l - 0.5, 0.1), W); g.position.copy(a).lerp(c, 0.5); g.quaternion.setFromUnitVectors(V(0, 1, 0), c.clone().sub(a).normalize()); k.add(g, at(sph(0.44 - i * 0.04, D), a.x, a.y, a.z), at(tor(0.42 - i * 0.04, 0.06, T, { line: false }), a.x, a.y, a.z)); } const e = V(...pts.at(-1)), q = V(...tip); k.add(at(box(0.55, 0.55, 0.55, D), e.x, e.y, e.z), tube([e, e.clone().lerp(q, 0.5), q], 0.055, '#8fa0b5', { t: 0 })); [-0.09, 0.09].forEach((d) => k.add(tube([q, q.clone().add(V(d * 1.6, -0.12, 0)), q.clone().add(V(d * 0.4, -0.32, 0))], 0.035, D, { t: 0 }))); };
  const wp = (x, y, z) => { b.updateMatrixWorld(true); const v = b.localToWorld(V(x, y, z)); return [v.x, v.y + 0.22, v.z]; };
  limb([[-10.6, 0.8, -1.5], [-10.8, 4.2, -1.6], [-9.2, 7.2, -1.0], [-6.8, 8.6, 0.2], [-5.4, 7.2, 1.2]], wp(-3.1, 1.75, 0)); limb([[-6.8, 0.8, -4], [-7.2, 4.8, -4.2], [-5.6, 8.4, -3.4], [-3.4, 9.8, -2], [-2.0, 8.8, -1.2]], wp(-1.35, 3.0, 1.2)); limb([[10.6, 0.8, -1.5], [10.8, 4.2, -1.6], [9.2, 7.2, -1.0], [7.2, 8.4, 0.2], [5.9, 7.1, 1.2]], wp(2.75, 1.95, 0)); limb([[6.8, 0.8, -4], [7.2, 4.8, -4.2], [5.8, 8.4, -3.2], [3.6, 9.6, -0.6], [1.9, 8.7, 1.8]], wp(1.5, 2.9, -1.3));
  [[-10.6, -1.5], [10.6, -1.5], [-6.8, -4], [6.8, -4]].forEach(([x, z]) => k.add(at(cyl(1.1, 1.3, 0.7, D), x, 0.35, z)));
  // folded birds in the front, squares of paper
  [[-6.6, 3.2, '#ff9a3c'], [6.8, 3.4, '#1fb5a6']].forEach(([x, z, c], i) => k.add(at(facets([[[-1.1, 0, -1.1], [1.1, 0, -1.1], [1.1, 0, 1.1]]], c), x, 0.04, z, 0, i + 0.3), at(facets([[[-1.1, 0, -1.1], [-1.1, 0.0, 1.1], [1.1, 0.0, 1.1]]], '#ffe08a'), x, 0.05, z, 0.16, i + 0.3)));
  k.label(V(-9.3, 7.4, -0.8), -4, -100, 'Eight axes', 'per arm', '#3a1420');
};

// Out of the cabin in the woods, straight to work: a robot on wheels leaves its hiding place by the pond.
scenes['walden-robotics-toyota-spin-out-300-million'] = (k) => {
  k.bg('#ffce8a', '#ffb077', '#f58a6a'); style.ink = '#2b1a24';
  k.look([0, 6.6, 27], [0, 4.0, 0], 27); k.sun([10, 14, 12], 2.6, '#fff0d8', 18); k.add(plane(160, 60, '#8fae4e', -0.02));
  const r = rng(14), tree = (x, z, h, c) => { k.add(at(cyl(0.16, 0.24, h, '#f3ece0'), x, h / 2, z)); for (let j = 0; j < 5; j++) k.add(at(box(0.3, 0.08, 0.3, '#3a2a30', { line: false, r: 0.02 }), x, 0.8 + j * h * 0.15, z)); for (let j = 0; j < 5; j++) { const a = j * 1.3; k.add(at(sph(0.95 + r() * 0.5, c), x + Math.cos(a) * 0.8, h - 0.3 + (j % 3) * 0.7, z + Math.sin(a) * 0.5)); } };
  [[-14, -6, 6.4, '#e8632e'], [-11, -8, 7.6, '#f2a62e'], [-4.2, -8, 7.2, '#d9482e'], [-1.6, -9.5, 8.2, '#f2a62e'], [1.4, -8, 6.8, '#e8632e'], [14.6, -5, 6.4, '#f2a62e']].forEach((t) => tree(...t));
  // cabin
  const c = at(G(), -8.3, 0, -2.6, 0, 0.42, 0); k.add(c); for (let i = 0; i < 8; i++) [[-2.05, 1.7], [2.05, 1.7]].forEach(([x, w]) => c.add(at(cyl(0.27, 0.27, w + 0.5, i % 2 ? '#9a5f38' : '#a86b40'), x * 1.0, 0.3 + i * 0.5, 2, 0, 0, Math.PI / 2))); for (let i = 0; i < 8; i++) [-3, 3].forEach((x) => c.add(at(cyl(0.27, 0.27, 4.4, i % 2 ? '#8b5330' : '#9a5f38'), x, 0.3 + i * 0.5, 0, Math.PI / 2))); c.add(at(box(2.1, 3.7, 0.2, '#2b1a24', { r: 0.02 }), 0, 1.9, 1.7), at(box(1.8, 3.4, 0.05, '#ffd98a', { glow: 0.9, r: 0.01 }), 0, 1.8, 1.82), at(box(0.18, 3.5, 1.7, '#6d3f28'), -1.05, 1.85, 2.8), at(ext([[-3.4, 0], [3.4, 0], [0, 2.4]], 4.0, '#a86b40'), 0, 4.1, 0)); [-1, 1].forEach((s) => c.add(at(box(4.6, 0.22, 5.4, '#4f7d6a', { r: 0.04 }), s * 1.85, 5.4, 0.1, 0, 0, -s * 0.615))); c.add(at(box(0.8, 2, 0.8, '#9c8f8a'), 1.7, 6.3, -1)); [0, 1, 2].forEach((i) => k.add(at(sph(0.35 + i * 0.16, '#fff3e4', { line: false }), -7.0 + i * 0.5, 8.0 + i * 0.75, -3.4)));
  // pond
  const pond = cyl(1, 1, 0.05, '#4aa6c4', { seg: 80 }); pond.scale.set(6.6, 1, 2.0); k.add(at(pond, -5.4, 0.02, 4.8)); [[-8.4, 4.6], [-3.4, 5.4]].forEach(([x, z], i) => k.add(at(cyl(0.6, 0.6, 0.05, '#5fae4e'), x, 0.08, z), at(sph(0.2, '#ff9db8'), x, 0.24, z))); for (let i = 0; i < 9; i++) k.add(at(cyl(0.03, 0.05, 1.7 + r(), '#5d7a34', { line: false }), -11.6 + i * 0.18, 0.9, 4.0 + (i % 3) * 0.3), at(cap(0.09, 0.35, '#6d3f28'), -11.6 + i * 0.18, 1.9 + (i % 3) * 0.2, 4.0 + (i % 3) * 0.3));
  // path and factory
  const path = new THREE.CatmullRomCurve3([V(-7.2, 0, 0.4), V(-3, 0, 1.6), V(3, 0, 2.0), V(9.5, 0, -0.5)]); for (let i = 0; i < 60; i++) { const p = path.getPointAt(i / 59); k.add(at(cyl(1.15, 1.15, 0.03, '#e9cf9c', { line: false }), p.x, 0.02, p.z)); }
  const f = at(G(), 9.4, 0, -4.4, 0, -0.3, 0); k.add(f); f.add(at(box(8.4, 4.2, 4.6, '#f4efe6', { r: 0.03 }), 0, 2.1, 0), at(box(2.6, 2.9, 0.12, '#3c5a80', { r: 0.02 }), -1.4, 1.45, 2.32)); for (let i = 0; i < 4; i++) f.add(at(box(2.5, 0.05, 0.05, '#dfe8f2', { line: false }), -1.4, 0.6 + i * 0.65, 2.42)); for (let i = 0; i < 3; i++) f.add(at(ext([[-1.4, 0], [1.4, 0], [1.4, 1.5]], 4.7, '#d9482e'), -2.8 + i * 2.8, 4.2, 0), at(box(1.4, 1.3, 0.1, '#8fd0ff', { r: 0.02 }), 1.3 + (i - 1) * 1.6 * (i ? 1 : 0), 2.6, 2.33)); f.add(at(cyl(0.4, 0.5, 4, '#d8cfc4'), 3.2, 6.2, -1.2), at(cyl(0.42, 0.44, 0.5, '#d9482e'), 3.2, 7.4, -1.2));
  k.add(at(sc(humanoid({ wheels: true, body: '#ffffff', dark: '#33405c', accent: '#ff7a3d', lS: [-1.05, 0, 0.05], rS: [-1.05, 0, -0.05], lE: -0.45, rE: -0.45, lean: 0.12 }), 1.12), 1.2, 0, 1.6, 0, Math.PI / 2 - 0.5)); k.add(at(box(1.7, 1.0, 1.25, '#3c7fd0', { r: 0.06 }), 3.1, 4.25, 2.7, 0, Math.PI / 2 - 0.5), at(cyl(0.42, 0.42, 0.2, '#cfd8e4'), 3.0, 4.95, 2.7), at(cyl(0.26, 0.26, 0.3, '#ffb52e'), 3.45, 4.95, 2.9));
  [0, 1].forEach((i) => k.add(glowLine([V(-3.6 + i * 0.3, 0.4 + i * 1.6, 2.2), V(-2, 0.4 + i * 1.6, 2.2), V(-0.7, 0.4 + i * 1.6, 2.2)], 0.045, '#fff', 0.9)));
};

// Robots rebuild an Amsterdam canal front, brick by brick.
scenes['monumental-bricklaying-robots-series-b'] = (k) => {
  k.bg('#7fc4e8', '#bfe3f2', '#fdeedd'); style.ink = '#1f2338';
  k.look([0, 6.6, 28], [0, 4.15, 0], 26.5); k.sun([-10, 15, 14], 2.7, '#fff6e6', 18);
  k.add(plane(160, 14, '#3f86a8', -1.2)); k.scene.children.at(-1).position.z = 9; k.add(at(box(44, 1.4, 9.4, '#b9a48c', { r: 0.02 }), 0, -0.72, -2.6)); for (let i = 0; i < 27; i++) k.add(at(box(1.5, 0.42, 0.06, i % 2 ? '#a8937b' : '#c9b59d', { r: 0.01 }), -20 + i * 1.56, -0.3, 2.13));
  const house = (x, w, h, c, type) => { const g = at(G(), x, 0, -4.6); k.add(g); g.add(at(box(w, h, 2.4, c, { r: 0 }), 0, h / 2, 0)); const top = type === 0 ? [[-w / 2, 0], [-w / 2, 0.5], [-w / 3, 0.5], [-w / 3, 1.1], [-w / 6, 1.1], [-w / 6, 1.7], [w / 6, 1.7], [w / 6, 1.1], [w / 3, 1.1], [w / 3, 0.5], [w / 2, 0.5], [w / 2, 0]] : type === 1 ? [[-w / 2, 0], [-w * 0.28, 0.5], [-w * 0.2, 1.7], [w * 0.2, 1.7], [w * 0.28, 0.5], [w / 2, 0]] : [[-w / 2, 0], [0, 1.9], [w / 2, 0]]; g.add(at(ext(top, 2.4, c), 0, h, 0), at(box(w * 0.42, 0.2, 2.6, '#fff'), 0, h + (type === 2 ? 0.1 : 1.75), 0)); for (let a = 0; a < 2; a++) for (let b = 0; b < Math.floor((h - 2.4) / 1.7) + 1; b++) g.add(at(box(0.86, 1.2, 0.12, '#fff', { r: 0.01 }), (a - 0.5) * w * 0.48, 3.1 + b * 1.75, 1.22), at(box(0.66, 1.0, 0.08, '#2c4a66', { r: 0.01 }), (a - 0.5) * w * 0.48, 3.1 + b * 1.75, 1.28)); g.add(at(box(0.9, 1.9, 0.12, '#1f4d3f', { r: 0.02 }), -w * 0.22, 0.95, 1.22), at(box(0.95, 1.2, 0.12, '#fff'), w * 0.22, 1.2, 1.22)); };
  house(-13.4, 3.1, 7.2, '#8c3b3a', 0); house(-10.2, 3.1, 6.4, '#38506b', 1); house(-7, 3.1, 7.6, '#c46a3c', 2); house(7.9, 3.1, 7.0, '#5b3a52', 1); house(11.1, 3.1, 7.8, '#a8483a', 0); house(14.3, 3.1, 6.6, '#3f6b5b', 2);
  // the new wall, still growing
  const r = rng(5), BR = ['#d9643c', '#c9552f', '#e67a4e', '#d06a48']; for (let y = 0; y < 17; y++) { const lim = y < 11 ? 99 : [6.2, 5.2, 3.9, 2.9, 1.6, 0.6][y - 11]; for (let i = -7; i <= 7; i++) { const x = i * 0.84 + (y % 2 ? 0.42 : 0); if (Math.abs(x) > 5.2 || x > -5 + lim * 1.6) continue; if (y < 6 && Math.abs(x + 2.6) < 0.8) continue; if (y > 2 && y < 9 && Math.abs(x - 1.9) < 1.25) continue; k.add(at(box(0.8, 0.37, 0.7, BR[(r() * 4) | 0], { r: 0.03, w: 0.014 }), x + 0.3, 0.2 + y * 0.41, -3.7)); } }
  k.add(at(box(2.9, 0.22, 0.9, '#fff'), 2.2, 3.9, -3.65));
  // bricklaying robots
  const rb = (x, z, h, ry, reach) => { const g = at(G(), x, 0, z, 0, ry); g.add(at(box(2.1, 0.7, 2.6, '#ffffff', { r: 0.14 }), 0, 0.75, 0), at(box(2.14, 0.14, 2.64, '#ff5a2e'), 0, 0.6, 0)); [-1, 1].forEach((s) => g.add(at(cap(0.34, 1.7, '#232838'), s * 1.12, 0.36, 0, Math.PI / 2))); g.add(at(box(0.42, h, 0.42, '#232838', { r: 0.04 }), 0, 1 + h / 2, -0.6), at(box(0.8, 0.8, 0.9, '#ff5a2e'), 0, 1 + h - 0.6, -0.55), at(box(0.32, 0.32, reach, '#fff', { r: 0.05 }), 0, 1 + h - 0.6, -0.9 - reach / 2), at(cyl(0.18, 0.18, 0.6, '#232838'), 0, 1 + h - 0.95, -0.9 - reach), at(box(0.8, 0.37, 0.7, '#e67a4e', { r: 0.03 }), 0, 1 + h - 1.42, -0.9 - reach)); for (let i = 0; i < 6; i++) g.add(at(box(0.74, 0.32, 0.6, BR[i % 4], { r: 0.03 }), -0.5 + (i % 2) * 0.85, 1.28 + ((i / 4) | 0) * 0.34, 0.2 + ((i / 2) | 0) % 2 * 0.65)); [-0.35, 0.35].forEach((d) => g.add(at(cyl(0.1, 0.1, 0.06, '#8ff4ff', { glow: 0.6 }), d, 0.85, 1.32, Math.PI / 2))); k.add(g); };
  rb(-1.2, 0.9, 6.6, 0.85, 2.6); rb(3.4, 0.9, 5.4, -0.8, 2.6);
  for (let i = 0; i < 18; i++) k.add(at(box(0.8, 0.36, 0.6, BR[i % 4], { r: 0.03 }), 7.4 + (i % 3) * 0.85, 0.2 + ((i / 6) | 0) * 0.38, 0.2 + (((i / 3) | 0) % 2) * 0.65));
  // boat
  const bt = at(G(), -8.4, -0.95, 5.6, 0, 0.12, 0); k.add(bt); bt.add(ext([[-3.4, 0.9], [-2.7, -0.2], [2.6, -0.2], [3.7, 1.1], [2.9, 0.85], [-2.9, 0.75]], 1.9, '#1f4d3f'), at(box(2.2, 0.9, 1.5, '#fff6e6'), -0.9, 1.1, 0), at(box(0.6, 0.45, 0.06, '#2c4a66'), -1.3, 1.2, 0.77), at(box(0.6, 0.45, 0.06, '#2c4a66'), -0.4, 1.2, 0.77)); for (let i = 0; i < 16; i++) k.add(at(box(1.1 + r() * 1.6, 0.03, 0.07, '#bfe3f2', { line: false }), -15 + r() * 30, -1.16, 3.6 + r() * 5));
};

// A seesaw in the car plant: workers on one side, humanoids on the other.
scenes['hyundai-boston-dynamics-full-ownership-strike'] = (k) => {
  k.bg('#f4c542', '#f7d774', '#fbe9b0'); style.ink = '#1a2036';
  k.look([0, 6.4, 27], [0, 4.0, 0], 27); k.sun([-9, 16, 12], 2.7, '#fff', 18); k.add(plane(160, 60, '#6f7f96', -0.02));
  k.add(at(box(44, 13, 0.4, '#e9b93a', { r: 0 }), 0, 6.4, -8)); for (let i = 0; i < 9; i++) k.add(at(box(3.6, 3.2, 0.2, '#fff3c4', { r: 0.03 }), -16.4 + i * 4.1, 8.8, -7.7), at(box(0.12, 3.2, 0.1, '#1a2036', { line: false }), -16.4 + i * 4.1, 8.8, -7.5), at(box(3.6, 0.12, 0.1, '#1a2036', { line: false }), -16.4 + i * 4.1, 8.8, -7.5));
  // fulcrum: a gear wheel; plank with hazard stripes
  const gear = G(at(cyl(1.7, 1.7, 1.5, '#d9402e'), 0, 0, 0, Math.PI / 2), at(cyl(0.6, 0.6, 1.6, '#1a2036'), 0, 0, 0, Math.PI / 2)); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; gear.add(at(box(0.55, 0.6, 1.5, '#d9402e', { r: 0.05 }), Math.cos(a) * 1.85, Math.sin(a) * 1.85, 0, 0, 0, a + Math.PI / 2)); } k.add(at(gear, 0, 1.95, 0, 0, 0, 0.13));
  const p = at(G(), 0, 4.15, 0, 0, 0, 0.045); k.add(p); p.add(box(24, 0.42, 3.4, '#33415e', { r: 0.05 })); for (let i = 0; i < 20; i++) p.add(at(box(0.6, 0.3, 0.06, i % 2 ? '#1a2036' : '#ffd21f', { r: 0, line: false }), -11.4 + i * 1.2, 0, 1.73), at(box(0.6, 0.3, 0.06, i % 2 ? '#ffd21f' : '#1a2036', { r: 0, line: false }), -10.8 + i * 1.2, 0, 1.73));
  const hat = (g) => { g.add(at(solid(new THREE.SphereGeometry(0.52, 30, 16, 0, 6.3, 0, Math.PI / 2), '#ffd21f', { double: true }), 0, 4.5, 0), at(cyl(0.6, 0.6, 0.06, '#ffd21f'), 0, 4.5, 0.08)); return g; };
  const wk = [['#2f6fd0', [0, 0, 2.7], [0, 0, -0.2], '#e8b48c'], ['#2f6fd0', [0, 0, 0.2], [0, 0, -2.7], '#d9a078'], ['#3a80e0', [0, 0, 2.6], [0, 0, -0.3], '#f0c09a'], ['#2f6fd0', [-0.3, 0, 0.3], [-0.3, 0, -0.3], '#e8b48c'], ['#3a80e0', [0, 0, 0.3], [0, 0, -2.6], '#d9a078']]; wk.forEach(([c, l, rr, sk], i) => p.add(at(sc(hat(person({ coat: c, legs: '#26365a', skin: sk, lS: l, rS: rr, lE: -0.1, rE: -0.1 })), 0.86), -10.6 + i * 1.75, 0.2, i % 2 ? -0.5 : 0.5, 0, 0.35)));
  [[4.2, -0.4], [7.0, 0.4], [9.9, -0.3]].forEach(([x, z], i) => p.add(at(sc(humanoid({ body: '#ffffff', dark: '#26365a', accent: '#39c6ff', lS: [0, 0, i === 1 ? 1.0 : 0.14], rS: [0, 0, i === 1 ? -1.0 : -0.14], lE: i === 1 ? -1.6 : -0.3, rE: i === 1 ? -1.6 : -0.3 }), 0.84), x, 0.2, z, 0, -0.35)));
  p.add(at(sc(car('#e9eef6'), 0.5), 0.5, 0.2, 0, 0, Math.PI / 2 - 0.35));
  // flag of a protest and tools on the ground
  k.add(at(cyl(0.05, 0.05, 3.6, '#7a4a28'), -12.4, 1.7, 2.8, 0, 0, 0.2), at(box(2.3, 1.5, 0.08, '#fff'), -13, 3.5, 2.8, 0, 0, 0.2), at(tube([V(-13.7, 3.7, 2.9), V(-13, 3.4, 2.9), V(-12.3, 3.8, 2.9)], 0.05, '#d9402e', { line: false })));
};

// One robot model, different programs: the fight takes place in a giant arcade machine.
scenes['engineai-urkl-humanoid-robot-fighting-league'] = (k) => {
  k.bg('#0d0630', '#3a0f6e', '#b01f8a'); style.ink = '#0a0424';
  k.look([0, 6.0, 28], [0, 4.85, 0], 27); k.sun([-6, 14, 16], 2.4, '#fff', 18);
  k.add(plane(160, 60, '#1a0a45', -0.02)); for (let i = -14; i <= 14; i++) k.add(at(box(0.05, 0.02, 40, '#ff4fd0', { glow: 0.8, line: false, r: 0 }), i * 1.6, 0.0, -2)); for (let i = 0; i < 12; i++) k.add(at(box(60, 0.02, 0.05, '#ff4fd0', { glow: 0.8, line: false, r: 0 }), 0, 0.0, -14 + i * 1.8));
  // cabinet
  [-7.4, 7.4].forEach((x) => k.add(at(profile([[-3.4, 0], [3.2, 0], [3.4, 2.6], [1.4, 3.6], [0.9, 9.3], [2.2, 10], [2.0, 11.2], [-3.4, 11.2]], 0.7, '#2bd4e8', { bevel: 0.08 }), x, 0, 0)));
  k.add(at(box(14.4, 11, 0.3, '#22104f', { r: 0 }), 0, 5.6, -3.2), at(box(14.2, 1.5, 3.6, '#ff3d7f', { r: 0.05 }), 0, 10.35, 0.2), at(box(14.2, 2.5, 5.4, '#22104f', { r: 0.05 }), 0, 1.25, 0.2));
  k.add(at(panel(9.6, 1.25, canvasTex(1152, 150, (c) => { c.fillStyle = '#ffe14a'; c.textAlign = 'center'; c.font = '800 132px Inter'; c.fillText('U  R  K  L', 576, 122); })), 0, 10.35, 2.03));
  k.add(at(box(14.1, 0.35, 2.5, '#3d1f7a', { r: 0.05 }), 0, 2.95, 2.2, 0.32));
  // ring
  k.add(at(box(13.6, 0.3, 4.2, '#fff', { r: 0.02 }), 0, 3.2, -1.0), at(box(13.2, 0.05, 4.0, '#4a7dff', { r: 0.01 }), 0, 3.37, -1.0)); [4.4, 5.2, 6.0].forEach((y, i) => k.add(at(cyl(0.06, 0.06, 13.4, ['#ff3d7f', '#fff', '#2bd4e8'][i], { glow: 0.4, line: false }), 0, y, -2.8, 0, 0, Math.PI / 2))); [-6.5, 6.5].forEach((x) => k.add(at(cyl(0.16, 0.16, 3.2, '#ffe14a'), x, 4.9, -2.7)));
  const A = { body: '#f4f6ff', dark: '#26305a', accent: '#2bd4e8' }, B = { body: '#33384f', dark: '#11142a', accent: '#ff3d7f' };
  const f1 = at(sc(humanoid({ ...A, lean: -0.5, lS: [-0.7, 0, 0.6], rS: [-0.4, 0, -0.9], lE: -1.4, rE: -1.0, lH: [-2.0, 0.05], lK: 0.1, rH: [0.42, 0], rK: 0.1 }), 1.0), -2.3, 3.35, -0.9, 0, Math.PI / 2 - 0.35); k.add(f1);
  k.add(at(sc(humanoid({ ...B, head: false, lean: -0.22, lS: [-0.9, 0, 0.9], rS: [-0.8, 0, -0.9], lE: -0.7, rE: -0.6, lH: [-0.35, 0.1], rH: [0.25, -0.1], rK: 0.35 }), 1.0), 2.3, 3.35, -1.0, 0, -Math.PI / 2 + 0.35)); k.add(at(sc(robotHead(B), 1.15), 4.3, 8.5, -0.4, 0.4, -0.8, 0.7));
  const bo = new THREE.Shape(); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, q = i % 2 ? 0.75 : 1.5; bo[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } k.add(at(solid(new THREE.ExtrudeGeometry(bo, { depth: 0.08, bevelEnabled: false }), '#ffe14a', { glow: 0.3 }), 1.2, 7.6, -1.7)); k.add(glowLine([V(2.0, 7.6, -0.8), V(3.1, 8.1, -0.6), V(3.8, 8.4, -0.5)], 0.05, '#fff'));
  // energy bars
  [[-3.7, '#2bd4e8', 5.2], [3.7, '#ff3d7f', 1.4]].forEach(([x, c, w]) => k.add(at(box(5.6, 0.42, 0.1, '#fff', { r: 0.03 }), x, 9.15, 0.6), at(box(w, 0.28, 0.1, c, { glow: 0.6, r: 0.02 }), x < 0 ? -6.35 + w / 2 : 6.35 - w / 2, 9.15, 0.67)));
  // controls
  [[-4.4, '#2bd4e8'], [1.7, '#ff3d7f']].forEach(([x, c]) => { k.add(at(cyl(0.5, 0.6, 0.2, '#11142a'), x, 3.25, 2.3, 0.32), at(cyl(0.09, 0.09, 1.1, '#dfe5ff'), x + 0.12, 3.8, 2.35, 0.25, 0, -0.25), at(sph(0.36, c), x + 0.28, 4.35, 2.45)); for (let i = 0; i < 6; i++) k.add(at(cyl(0.27, 0.3, 0.2, ['#ffe14a', '#ff3d7f', '#2bd4e8', '#7ff0a0', '#fff', '#ff9d3c'][i]), x + 1.3 + (i % 3) * 0.75, 3.28 - ((i / 3) | 0) * 0.2, 2.0 + ((i / 3) | 0) * 0.65, 0.32)); });
  [[-10.8, '#ff3d7f'], [10.8, '#ffe14a']].forEach(([x, c], i) => k.add(at(cyl(1.0, 1.0, 0.3, c), x, 2.2, 2.0), at(cyl(0.14, 0.14, 2.2, '#dfe5ff'), x, 1.1, 2.0), at(cyl(0.8, 0.95, 0.2, '#11142a'), x, 0.1, 2.0)));
  k.add(at(box(1.2, 1.5, 0.1, '#11142a', { r: 0.03 }), 0, 1.3, 2.95), at(box(0.12, 0.6, 0.06, '#ffe14a', { glow: 0.8 }), 0, 1.4, 3.03));
};

// An old Shanghai lane with robots as neighbours, and a rideable giant walking through it.
scenes['waic-2026-shanghai-unitree-gd01-agibot-a3'] = (k) => {
  k.bg('#8fdcd6', '#d3f1e4', '#ffeccb'); style.ink = '#24202f';
  k.look([0, 5.8, 28], [0, 4.7, 0], 26.5); k.sun([-9, 15, 14], 2.7, '#fff4e2', 18); k.add(plane(160, 60, '#cdbfae', -0.02)); for (let i = 0; i < 60; i++) k.add(at(box(1.9, 0.02, 0.9, i % 3 ? '#c2b3a1' : '#d8cbbb', { r: 0.01, line: false }), -14.5 + (i % 15) * 2.05 + ((i / 15) | 0) % 2, 0.0, 0.6 + ((i / 15) | 0) * 1.05));
  // skyline
  k.add(at(cyl(0.3, 0.55, 11, '#e58aa0'), -2.6, 5.5, -14), at(sph(1.3, '#d95a80'), -2.6, 4.6, -14), at(sph(0.85, '#d95a80'), -2.6, 9.0, -14), at(cyl(0.05, 0.1, 3, '#e58aa0'), -2.6, 12.0, -14)); [[1.8, 9, 1.7, '#9bb8d8'], [4.4, 11.5, 1.9, '#b3c9e2'], [-6, 7.5, 1.8, '#a9c2dc']].forEach(([x, h, w, c]) => k.add(at(box(w, h, 1.6, c, { r: 0.02 }), x, h / 2, -15)));
  // lane houses with stone gates
  const lane = (x, flip) => { const g = at(G(), x, 0, -5); k.add(g); for (let j = 0; j < 2; j++) { const hx = (j - 0.5) * 5.0; g.add(at(box(4.9, 6.6, 3, j ? '#a8483a' : '#b5543f', { r: 0 }), hx, 3.3, 0)); for (let q = 0; q < 26; q++) g.add(at(box(0.6, 0.18, 0.03, '#c96c54', { r: 0, line: false }), hx - 2 + ((q * 1.37) % 4), 0.5 + ((q * 0.83) % 5.8), 1.52)); g.add(at(ext([[-2.6, 0], [2.6, 0], [0, 1.9]], 3.1, '#a8483a'), hx, 6.6, 0)); [-1, 1].forEach((s) => g.add(at(box(3.3, 0.2, 3.5, '#4b4a5a', { r: 0.02 }), hx + s * 1.4, 7.55, 0, 0, 0, -s * 0.63))); g.add(at(box(2.9, 0.4, 0.5, '#efe3cf'), hx, 4.05, 1.6), at(box(0.45, 3.9, 0.5, '#efe3cf'), hx - 1.15, 1.95, 1.6), at(box(0.45, 3.9, 0.5, '#efe3cf'), hx + 1.15, 1.95, 1.6), at(cyl(1.25, 1.25, 0.4, '#efe3cf'), hx, 4.2, 1.55, Math.PI / 2), at(box(0.92, 3.3, 0.15, '#2a2430'), hx - 0.47, 1.65, 1.62), at(box(0.92, 3.3, 0.15, '#2a2430'), hx + 0.47, 1.65, 1.62), at(tor(0.14, 0.035, '#ffd166'), hx - 0.18, 1.8, 1.74), at(tor(0.14, 0.035, '#ffd166'), hx + 0.18, 1.8, 1.74), at(box(1.3, 1.2, 0.12, '#efe3cf'), hx, 6.2, 1.55), at(box(1.0, 0.95, 0.1, '#3d6a7c'), hx, 6.2, 1.6)); } }; lane(-9.8); lane(9.8);
  k.add(at(cyl(0.05, 0.05, 9.6, '#c9a46a'), -9.6, 7.0, -1.6, 0, 0, Math.PI / 2)); [['#ff6b6b', -13], ['#ffd21f', -11.6], ['#5ab8ff', -10.2], ['#fff', -8.8], ['#7ff0a0', -7.4]].forEach(([c, x], i) => k.add(at(box(0.95, 1.25, 0.08, c, { r: 0.05 }), x, 6.3, -1.6, 0, 0, i % 2 ? 0.05 : -0.04), at(box(1.45, 0.35, 0.08, c, { r: 0.05 }), x, 6.72, -1.6)));
  // rideable giant
  const D = '#2d3142', W = '#f3f5f8', A = '#ff5a2e', m = at(sc(G(), 1.06), 0.3, 0, -0.6, 0, -0.32, 0); k.add(m); m.add(at(box(3.1, 1.3, 2.0, D, { r: 0.25 }), 0, 4.75, 0), at(box(3.7, 2.3, 2.4, W, { r: 0.4 }), 0, 6.45, 0), at(box(2.2, 1.7, 0.5, D, { r: 0.2 }), 0, 6.6, 1.15), at(sph(0.98, '#bff0ff', { alpha: 0.35, line: false }), 0, 6.7, 1.45), at(sc(person({ coat: A, lS: [-0.8, 0, 0.2], rS: [-0.8, 0, -0.2], sit: true }), 0.46), 0, 5.35, 1.2), at(box(1.3, 0.5, 1.1, D, { r: 0.15 }), 0, 7.85, 0), at(box(0.95, 0.12, 0.05, '#8ff4ff', { glow: 0.9 }), 0, 7.88, 0.57));
  [-1, 1].forEach((s) => { m.add(at(cyl(0.72, 0.72, 0.9, D), s * 2.2, 7.0, 0, 0, 0, Math.PI / 2), at(cyl(0.35, 0.35, 0.96, A), s * 2.2, 7.0, 0, 0, 0, Math.PI / 2), at(box(0.8, 1.9, 0.85, W, { r: 0.2 }), s * 2.35, 5.8, 0.1, -0.15), at(cyl(0.42, 0.42, 0.95, D), s * 2.35, 4.7, 0.25, 0, 0, Math.PI / 2), at(box(0.72, 1.9, 0.75, W, { r: 0.18 }), s * 2.35, 3.95, 0.8, -0.75), at(box(0.8, 0.6, 0.8, D, { r: 0.12 }), s * 2.35, 3.2, 1.5, -0.75)); const f = s > 0 ? -0.35 : 0.3; m.add(at(cyl(0.62, 0.62, 1.0, D), s * 1.15, 4.35, 0, 0, 0, Math.PI / 2), at(box(1.0, 1.9, 1.1, W, { r: 0.22 }), s * 1.2, 3.4, -Math.sin(f) * 1.0, f), at(cyl(0.5, 0.5, 1.12, D), s * 1.2, 2.4, -Math.sin(f) * 1.95, 0, 0, Math.PI / 2), at(cyl(0.26, 0.26, 1.18, A), s * 1.2, 2.4, -Math.sin(f) * 1.95, 0, 0, Math.PI / 2), at(box(0.82, 1.9, 0.9, W, { r: 0.2 }), s * 1.2, 1.35, -Math.sin(f) * 1.6, -f * 0.3), at(box(1.2, 0.45, 1.9, D, { r: 0.12 }), s * 1.2, 0.24, -Math.sin(f) * 1.3 + 0.2)); });
  // neighbours: cook, parcel carrier, visitors
  const H = { body: '#ffffff', dark: '#2d3142' }; k.add(at(sc(humanoid({ ...H, accent: '#ffb52e', lS: [-0.95, 0, 0.1], lE: -0.6, rS: [-0.8, 0, -0.2], rE: -0.9, nod: 0.25 }), 0.72), -9.2, 0, -0.6, 0, 0.35), at(box(3.4, 1.6, 1.3, '#d9402e', { r: 0.05 }), -8.7, 0.8, 1.0, 0, 0.12), at(lathe([[0, 0], [0.5, 0], [0.85, 0.5], [0.78, 0.5], [0.45, 0.08], [0, 0.08]], '#2a2430', { double: true }), -8.9, 1.62, 1.0), at(cyl(0.45, 0.32, 0.34, '#fff'), -7.6, 1.78, 1.1)); [0, 1, 2].forEach((i) => k.add(glowLine([V(-9.1 + i * 0.25, 2.3, 1.0), V(-9.0 + i * 0.25, 2.7, 1.0), V(-9.15 + i * 0.25, 3.2, 1.0)], 0.03, '#fff', 0.85))); [-10.2, -7.2].forEach((x) => k.add(at(cyl(0.05, 0.05, 2.9, '#c9a46a'), x, 2.9, 1.3))); k.add(at(box(3.8, 0.14, 1.9, '#ffe08a'), -8.7, 4.3, 1.2, 0.22));
  k.add(at(sc(dog({ ...H, accent: '#39c6ff' }), 0.85), 7.4, 0, 1.6, 0, -0.9), at(box(0.95, 0.65, 0.95, '#d9a066', { r: 0.03 }), 7.4, 2.05, 1.6, 0, -0.9), at(sc(humanoid({ ...H, accent: '#7ff0c8', lS: [0, 0, 2.5], lE: -0.4, rS: [0, 0, -0.2] }), 0.72), 11.3, 0, -0.4, 0, -0.4)); [[-4.6, 2.8, '#ffd21f', 0.9], [4.9, 3.2, '#e86a9a', -0.8]].forEach(([x, z, c, ry], i) => k.add(at(sc(person({ coat: c, lS: [0, 0, i ? 0.2 : 2.5], rS: [0, 0, i ? -2.5 : -0.2], bun: !!i }), 0.62), x, 0, z, 0, Math.PI + ry)));
};

// School instead of cars: the assembly line leaves, the robots take their seats.
scenes['tesla-optimus-fremont-model-s-x-line'] = (k) => {
  k.bg('#f0e6cf', '#e8dcc0', '#dccdaa'); style.ink = '#22242e';
  k.look([0, 7.6, 26], [0, 4.0, 0], 27.5); k.sun([-8, 17, 13], 2.6, '#fff', 18); k.add(plane(160, 60, '#b98f5e', -0.02)); for (let i = 0; i < 12; i++) k.add(at(box(60, 0.012, 0.04, '#a37b4c', { line: false, r: 0 }), 0, 0.0, -6 + i * 1.3));
  k.add(at(box(44, 13, 0.3, '#cfe0d4', { r: 0 }), 0, 6.5, -7), at(box(44, 2.2, 0.36, '#9fc0ae', { r: 0 }), 0, 1.1, -6.95));
  const bb = canvasTex(1200, 560, (c) => { c.fillStyle = '#1f5a48'; c.fillRect(0, 0, 1200, 560); c.strokeStyle = c.fillStyle = '#f6f7ee'; c.lineWidth = 9; c.lineCap = c.lineJoin = 'round'; const L = (...p) => { c.beginPath(); p.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.stroke(); };
    c.font = '700 74px Inter'; c.fillText('Lesson 1', 60, 100); c.fillRect(60, 122, 310, 6); L([90, 420], [210, 420], [210, 300], [90, 300], [90, 420]); L([90, 300], [130, 262], [250, 262], [210, 300]); L([210, 420], [250, 382], [250, 262]); L([300, 345], [420, 345]); L([390, 318], [420, 345], [390, 372]);
    L([480, 440], [480, 250], [530, 200], [560, 250], [560, 330], [570, 330], [570, 180], [612, 180], [612, 330], [622, 330], [622, 168], [664, 168], [664, 330], [674, 330], [674, 188], [714, 188], [714, 440], [480, 440]); L([770, 345], [890, 345]); L([860, 318], [890, 345], [860, 372]); L([950, 430], [950, 300], [910, 340], [880, 300], [960, 215], [1000, 240], [1040, 240], [1080, 215], [1160, 300], [1130, 340], [1090, 300], [1090, 430], [950, 430]); c.setLineDash([14, 14]); L([1020, 245], [1020, 430]); });
  k.add(at(box(12.6, 6.0, 0.25, '#8a5a34', { r: 0.05 }), -1.4, 6.1, -6.7), at(panel(12, 5.5, bb), -1.4, 6.1, -6.55), at(box(12, 0.16, 0.5, '#8a5a34'), -1.4, 3.05, -6.4));
  // the car leaves on a crane
  k.add(at(box(44, 0.4, 0.5, '#ffb52e', { r: 0.02 }), 0, 11.0, -2.6), at(box(1.4, 0.7, 1.0, '#33384a'), 9.7, 10.5, -2.6), at(cyl(0.05, 0.05, 2.4, '#33384a'), 9.7, 9.1, -2.6)); [-1.6, 1.6].forEach((d) => k.add(tube([V(9.7, 8.0, -2.6), V(9.7 + d * 0.5, 7.4, -2.6), V(9.7 + d, 6.9, -2.6)], 0.045, '#33384a', { t: 0 }))); k.add(at(sc(car('#c4283a', false), 1.0), 9.7, 4.8, -2.6, 0, Math.PI / 2 - 0.35, 0.06)); [[12.2, 0.3, 0.5], [7.2, 0.3, -4.2]].forEach(([x, y, z]) => k.add(at(cyl(0.6, 0.6, 0.34, '#22242e'), x, 0.18, z), at(cyl(0.3, 0.3, 0.38, '#dfe6ee'), x, 0.2, z), at(cyl(0.6, 0.6, 0.34, '#22242e'), x + 0.15, 0.53, z), at(cyl(0.3, 0.3, 0.38, '#dfe6ee'), x + 0.15, 0.55, z)));
  // class
  const seat = (x, z, o = {}) => { k.add(at(sc(humanoid({ body: '#f6f7fa', dark: '#2c3040', accent: '#e8432e', lH: [-1.5, 0], rH: [-1.5, 0], lK: 1.5, rK: 1.5, drop: 1.05, lS: [-0.7, 0, 0.1], rS: [-0.7, 0, -0.1], lE: -0.95, rE: -0.95, ...o }), 0.78), x, 0.05, z, 0, Math.PI - 0.45)); k.add(at(box(1.1, 0.14, 1.0, '#d98a4a'), x, 1.0, z, 0, -0.45), at(box(2.1, 0.14, 1.15, '#f2c078'), x - 0.62, 1.95, z - 1.3, 0, -0.45), at(box(0.12, 1.9, 0.12, '#4a5263'), x - 1.5, 0.95, z - 0.9), at(box(0.12, 1.9, 0.12, '#4a5263'), x + 0.35, 0.95, z - 1.75), at(box(0.7, 0.1, 0.5, ['#5ab8ff', '#7ff0a0', '#ffd21f'][Math.abs(Math.round(x)) % 3]), x - 0.75, 2.07, z - 1.3, 0, -0.45)); };
  seat(-8.6, 0.2); seat(-4.6, 0.2, { rS: [0, 0, -2.85], rE: 0 }); seat(-0.6, 0.2); seat(3.4, 0.2, { look: 0.9 }); seat(-10.0, 3.7); seat(-5.6, 3.7); seat(-1.2, 3.7, { nod: 0.35 }); seat(3.2, 3.7);
  k.add(at(person({ coat: '#3a6fb0', legs: '#33384a', lS: [0, 0, 0.2], rS: [0, 0, -2.0], rE: -0.1 }), 6.0, 0, -4.4, 0, -0.35), at(box(3.0, 0.16, 1.2, '#8a5a34'), -11.6, 2.2, -4.6), at(box(0.14, 2.2, 0.14, '#8a5a34'), -12.9, 1.1, -4.6), at(box(0.14, 2.2, 0.14, '#8a5a34'), -10.3, 1.1, -4.6), at(sph(0.32, '#e8432e'), -11, 2.6, -4.5), at(sph(0.6, '#5ab8ff'), -12.1, 3.1, -4.6));
};

// Year in review 2026: twelve months as the twelve cabins of a big wheel on New Year's Eve.
scenes['robotics-2026-year-in-review'] = (k) => {
  k.bg('#0b1038', '#2a1a63', '#7a2f86'); style.ink = '#0a0a26';
  k.look([0, 6.0, 34], [0, 6.0, 0], 26); k.sun([-8, 14, 18], 2.3, '#fff2dd', 20);
  k.add(plane(160, 60, '#dfe6ff', -0.02)); const r = rng(5);
  for (let i = 0; i < 22; i++) k.add(at(tower(1.6 + r() * 1.4, 2.5 + r() * 4.2, 1.5, '#1d1a52', ['#ffd27a', '#ff9d6b', '#8fd3ff'], i + 2, 0.45), -21 + i * 2, 2, -12 - r() * 3));
  const burst = (x, y, z, R, c, n = 18) => { for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, q = R * (0.8 + r() * 0.3); k.add(glowLine([V(x + Math.cos(a) * q * 0.25, y + Math.sin(a) * q * 0.25, z), V(x + Math.cos(a) * q * 0.7, y + Math.sin(a) * q * 0.68, z), V(x + Math.cos(a) * q, y + Math.sin(a) * q - 0.25, z)], 0.05, c, 0.95)); k.add(at(sph(0.1, c, { glow: 1, line: false }), x + Math.cos(a) * q, y + Math.sin(a) * q - 0.25, z)); } };
  burst(-10.8, 9.2, -6, 2.6, '#ffd21f'); burst(10.9, 9.6, -6, 2.4, '#7ff0c8'); burst(-13.6, 5.8, -7, 1.6, '#ff6b9d', 14); burst(13.4, 5.9, -7, 1.7, '#8fd3ff', 14);
  const cx = 0, cy = 6.75, R = 4.6, col = ['#ff5a4d', '#ffb52e', '#2fc6a4', '#4a8dff', '#c65cff', '#ff7fb0'];
  [-0.75, 0.75].forEach((z) => { k.add(at(tor(R, 0.09, '#f4f5ff'), cx, cy, z), at(tor(R * 0.55, 0.06, '#ffd27a', { glow: 0.7, line: false }), cx, cy, z)); for (let i = 0; i < 12; i++) k.add(at(cyl(0.045, 0.045, R, '#f4f5ff', { w: 0.008 }), cx + Math.cos(i * 0.5236) * R / 2, cy + Math.sin(i * 0.5236) * R / 2, z, 0, 0, i * 0.5236 - Math.PI / 2)); for (let i = 0; i < 48; i++) k.add(at(sph(0.075, i % 2 ? '#ffd27a' : '#fff', { glow: 1, line: false }), cx + Math.cos(i * 0.1309) * R, cy + Math.sin(i * 0.1309) * R, z + 0.12)); });
  [-1.25, 0.5].forEach((z) => [-1, 1].forEach((s) => { const a = Math.atan2(3.6, 6.75); k.add(at(cyl(0.16, 0.22, 7.65, '#4a55a8'), cx + s * 1.8, cy / 2, z, 0, 0, s * a)); }));
  k.add(at(cyl(1.35, 1.35, 0.4, '#ff5a4d'), cx, cy, 1.3, Math.PI / 2), at(panel(2.3, 1.0, canvasTex(460, 200, (c) => { c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 170px Inter'; c.fillText('2026', 230, 160); })), cx, cy, 1.54));
  const bot = (o) => at(sc(humanoid(o), 0.25), 0, 0.05, 0), B = { body: '#f6f7fb', dark: '#2a2d4f' };
  const load = [
    () => bot({ ...B, accent: '#5ab8ff', rS: [0, 0, -2.7], rE: 0 }), () => G(at(sph(0.36, '#e8322f', { glow: 0.35 }), 0, 0.65, 0), at(cyl(0.18, 0.18, 0.1, '#ffd21f'), 0, 1.02, 0), at(cyl(0.18, 0.18, 0.1, '#ffd21f'), 0, 0.28, 0)), () => G(...[-0.32, 0, 0.32].map((x) => at(sc(robotHead(B), 0.62), x, 0.36, 0.1)), ...[-0.16, 0.16].map((x) => at(sc(robotHead(B), 0.62), x, 0.82, -0.05))),
    () => at(sc(humanoid({ ...B, accent: '#ff5a4d', lean: 0.25, lS: [-0.9, 0, 0.1], rS: [0.8, 0, -0.1], lE: -1.4, rE: -1.4, lH: [0.6, 0], rH: [-0.8, 0], lK: 0.6, rK: 0.7 }), 0.25), 0, 0.1, 0, 0, 0.9), () => G(at(box(0.95, 0.62, 0.08, '#fff', { r: 0.05 }), 0, 0.6, 0), at(sc(robotHead(B), 0.6), -0.24, 0.6, 0.12), ...[0.75, 0.6, 0.45].map((y) => at(box(0.36, 0.06, 0.03, '#4a55a8', { line: false }), 0.24, y, 0.06))), () => at(sc(arm({ body: '#ffb52e', a: [0.5, 0.35, 1.1, 0.7] }), 0.24), -0.15, 0, 0),
    () => G(at(cyl(0.44, 0.44, 0.1, '#e8322f'), 0, 0.65, 0, Math.PI / 2), at(box(0.6, 0.16, 0.05, '#fff', { r: 0.01 }), 0, 0.65, 0.07)), () => G(at(lathe([[0, 0.1], [0.42, 0.1], [0.36, 0.25], [0.27, 0.6], [0.12, 0.8], [0, 0.82]], '#ffd21f'), 0, 0.1, 0), at(sph(0.1, '#c98a10'), 0, 0.18, 0)), () => G(...[-0.3, 0, 0.3].map((x, i) => at(box(0.2, 0.35 + i * 0.27, 0.2, ['#4a8dff', '#2fc6a4', '#ff5a4d'][i], { r: 0.02 }), x, 0.2 + i * 0.135, 0))),
    () => at(sc(car('#c4283a'), 0.2), 0, 0.02, 0, 0, Math.PI / 2 - 0.4), () => G(...[0, 1, 2, 3, 4].map((i) => at(cyl(0.3, 0.3, 0.1, '#ffd21f'), (i % 2) * 0.05, 0.1 + i * 0.12, 0))), () => G(at(box(0.7, 0.5, 0.5, '#fff', { r: 0.02 }), 0, 0.3, 0), at(ext([[-0.5, 0], [0.5, 0], [0, 0.42]], 0.6, '#e8322f'), 0, 0.55, 0), at(box(0.18, 0.3, 0.05, '#ffb52e', { glow: 0.5 }), 0, 0.2, 0.27))];
  'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ').forEach((m, i) => {
    const a = Math.PI / 2 - i * 0.5236, g = at(G(), cx + Math.cos(a) * R, cy + Math.sin(a) * R - 1.3, 0.95), c = col[i % 6]; k.add(g);
    g.add(at(box(1.62, 0.1, 1.3, c, { r: 0.04 }), 0, 0, 0), at(box(1.62, 0.42, 0.08, c, { r: 0.03 }), 0, -0.2, 0.66), at(box(1.62, 0.12, 1.3, c, { r: 0.05 }), 0, 1.36, 0)); [-0.74, 0.74].forEach((x) => g.add(at(cyl(0.035, 0.035, 1.3, '#f4f5ff', { w: 0.008 }), x, 0.68, 0.58)));
    g.add(at(panel(1.0, 0.36, canvasTex(280, 100, (q) => { q.fillStyle = '#fff'; q.textAlign = 'center'; q.font = '800 88px Inter'; q.fillText(m, 140, 82); })), 0, -0.2, 0.72), at(load[i](), 0, 0.07, 0));
  });
  [[-7.6, 1.4, 0.5], [-9.5, 0.4, 0.3], [7.7, 1.2, -0.5], [9.7, 0.2, -0.3]].forEach(([x, z, ry], i) => k.add(at(sc(i % 2 ? person({ coat: ['', '#2fc6a4', '', '#ffb52e'][i], lS: [0, 0, 2.6], rS: [0, 0, -2.6], lE: 0, rE: 0 }) : humanoid({ ...B, accent: '#ffd21f', lS: [0, 0, 2.7], rS: [0, 0, -2.7], lE: 0, rE: 0, nod: -0.25 }), i % 2 ? 0.62 : 0.58), x, 0, z, 0, ry)));
};

// Money: a champagne tower where gold only reaches the glasses at the top.
scenes['robotics-funding-2026-record-year'] = (k) => {
  k.bg('#0d3b36', '#12544a', '#1c6d5c'); style.ink = '#08211e';
  k.look([0, 6.3, 28], [0, 5.0, 0], 27.5); k.sun([-8, 15, 15], 2.6, '#fff0cf', 18);
  k.add(plane(160, 60, '#0b2c29', -0.02)); for (let i = 0; i < 17; i++) k.add(at(cyl(0.85, 0.95, 15, i % 2 ? '#175c50' : '#1d7363', { line: false }), -14.5 + i * 1.8, 6.5, -7));
  for (let j = 0; j < 2; j++) { const p = []; for (let i = 0; i <= 20; i++) { const x = -14 + i * 1.4, s = Math.abs(Math.sin((i / 20) * Math.PI * 3)); p.push(V(x, 11.0 - j * 0.7 - s * 1.0, -5.6)); k.add(at(sph(0.14, '#ffe08a', { glow: 1, line: false }), x, 10.85 - j * 0.7 - s * 1.0, -5.5)); } k.add(tube(p, 0.03, '#0a2623', { line: false })); }
  k.add(at(cyl(5.9, 5.9, 0.3, '#fffaf0', { seg: 90 }), -1.2, 1.55, 0), at(lathe([[5.85, 1.5], [6.0, 0.8], [6.25, 0]], '#f3ead6', { double: true, edge: 80 }), -1.2, 0, 0));
  const glass = (full) => { const g = G(lathe([[0, 0], [0.42, 0], [0.42, 0.05], [0.07, 0.12], [0.06, 0.75], [0.3, 0.86], [0.72, 1.12], [0.8, 1.42]], '#e9fbff', { alpha: 0.42, double: true, w: 0.014 })); if (full) g.add(at(cyl(0.77, 0.3, 0.42, '#ffc21f', { glow: 0.35, line: false }), 0, 1.13, 0)); return g; };
  [5, 4, 3, 2, 1].forEach((n, j) => { for (let i = 0; i < n; i++) for (let d = 0; d < Math.min(n, 2); d++) k.add(at(glass(j >= 3), -1.2 + (i - (n - 1) / 2) * 1.72, 1.72 + j * 1.42, (d ? -1.5 : 0.1) + (n === 1 ? -0.4 : 0))); });
  // coins spill over at the top and stay there
  const r = rng(9); for (let i = 0; i < 34; i++) { const t = r(), row = i < 14 ? 4 : 3; k.add(at(cyl(0.24, 0.24, 0.07, '#ffd23f', { w: 0.01 }), -1.2 + (r() - 0.5) * (row === 4 ? 1.3 : 3.0), 1.72 + row * 1.42 + 1.42 + t * (row === 4 ? 0.7 : 0.15), -0.3 + (r() - 0.5) * 1.1, r() * 3, r() * 3, r())); }
  // waiter robot on a ladder
  const lx = 4.35; [-0.7, 0.7].forEach((z) => { k.add(at(box(0.16, 6.2, 0.2, '#b87a3c'), lx + 0.4, 3.0, z - 0.2, 0, 0, 0.12), at(box(0.16, 6.2, 0.2, '#8a5a2c'), lx + 2.2, 3.0, z - 0.2, 0, 0, -0.18)); }); for (let i = 0; i < 6; i++) k.add(at(box(0.3, 0.1, 1.5, '#d79a55'), lx + 0.95 - i * 0.12, 0.8 + i * 0.95, -0.2));
  k.add(at(box(1.9, 0.14, 1.7, '#d79a55'), lx + 1.0, 5.55, -0.2));
  const bottle = at(G(lathe([[0, 0], [0.34, 0], [0.36, 0.15], [0.36, 1.0], [0.14, 1.5], [0.13, 2.0], [0, 2.0]], '#1f8a4c'), at(cyl(0.37, 0.37, 0.45, '#fff6da'), 0, 0.6, 0), at(cyl(0.16, 0.16, 0.3, '#ffc21f'), 0, 1.75, 0)), 0, 0, 0);
  k.add(at(sc(humanoid({ body: '#f8f9fc', dark: '#1a2236', accent: '#ffc21f', lean: 0.22, nod: 0.3, lS: [-1.75, 0, 0.0], rS: [-1.8, 0, 0.05], lE: -0.1, rE: -0.1 }), 0.86), lx + 1.0, 5.62, -0.2, 0, -Math.PI / 2 + 0.12));
  k.add(at(bottle, 3.25, 9.4, -0.2, 0, 0, 1.95)); k.add(glowLine([V(1.45, 8.85, -0.2), V(0.6, 9.2, -0.25), V(-0.3, 9.1, -0.3), V(-0.95, 8.4, -0.35)], 0.11, '#ffc21f'));
  // small robots wait below with empty glasses
  const s = (x, z, ry, o, c) => { k.add(at(sc(humanoid({ body: c, dark: '#26324a', accent: '#ff7a3d', nod: -0.45, ...o }), 0.5), x, 0, z, 0, ry)); };
  s(-9.6, 2.0, 0.9, { rS: [-2.5, 0, -0.1], rE: -0.1 }, '#ffb59a'); s(-11.6, 0.4, 0.8, { lS: [-2.5, 0, 0.1], lE: -0.1 }, '#9fd8ff'); s(-7.9, 4.0, 0.7, { lS: [-2.4, 0, 0.1], lE: -0.1 }, '#c8f0b0'); s(9.4, 3.2, -0.9, { rS: [-2.5, 0, -0.1], rE: -0.1 }, '#ffe08a'); s(11.3, 1.0, -0.9, { lS: [-2.5, 0, 0.1], lE: -0.1 }, '#e3c1ff');
  [[-9.65, 2.6, 2.3], [-10.6, 2.6, 0.9], [-6.9, 2.6, 4.6], [8.6, 2.6, 3.5], [11.2, 2.6, 1.4]].forEach(([x, y, z]) => k.add(at(sc(glass(false), 0.55), x, y, z)));
};

// Promises and reality: an ordinary robot with a small box casts the shadow of a superhero.
scenes['humanoid-robots-2026-promises-reality'] = (k) => {
  k.bg('#ffcf4a', '#ffc02e', '#ffb01c'); style.ink = '#1d1a3a';
  k.look([0, 5.6, 28], [0, 5.0, 0], 27); k.sun([-9, 9, 18], 2.7, '#fff', 14);
  k.add(plane(160, 60, '#e8702e', -0.02), at(box(50, 16, 0.3, '#ffc93f', { r: 0 }), 0, 8, -5)); k.add(at(box(50, 0.5, 0.4, '#fff3cf', { r: 0.02 }), 0, 0.25, -4.75));
  const hero = canvasTex(1100, 1100, (c) => {
    c.fillStyle = '#5b3a8c'; const P = (p) => { c.beginPath(); p.forEach((q, i) => (q.length === 2 ? c[i ? 'lineTo' : 'moveTo'](...q) : c.quadraticCurveTo(...q))); c.closePath(); c.fill(); };
    c.globalAlpha = 0.55; P([[430, 300], [250, 520, 60, 960], [170, 920, 250, 1000], [330, 930, 420, 1010], [560, 930, 700, 1010], [800, 930, 890, 990], [980, 900, 1060, 940], [890, 560, 680, 300]]); c.globalAlpha = 1;
    P([[555, 90], [640, 90, 640, 180], [636, 255, 555, 270], [474, 255, 470, 180], [470, 90, 555, 90]]); c.fillRect(515, 250, 80, 60);
    P([[500, 285], [380, 290, 330, 350], [250, 470, 235, 520], [250, 600, 380, 660], [430, 650, 420, 600], [340, 545, 350, 520], [390, 480, 405, 460], [430, 560, 450, 660], [430, 860, 400, 1085], [510, 1085], [540, 900, 555, 760], [572, 900, 600, 1085], [710, 1085], [680, 860, 660, 660], [680, 560, 705, 460], [720, 480, 760, 520], [770, 545, 690, 600], [680, 650, 730, 660], [860, 600, 875, 520], [860, 470, 780, 350], [730, 290, 610, 285]]);
    c.fillStyle = '#ffc93f'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * 0.6283, q = i % 2 ? 26 : 60; c[i ? 'lineTo' : 'moveTo'](555 + Math.cos(a) * q, 420 + Math.sin(a) * q); } c.fill();
  });
  k.add(at(panel(11.4, 11.4, hero), 2.6, 6.0, -4.8));
  const sh = ext([[-1.0, 0], [1.0, 0], [4.6, 5.4], [0.4, 5.4]], 0.01, '#8c3a2e', { line: false }); k.add(at(sh, -1.0, 0.02, 0.9, -Math.PI / 2));
  // the real robot: small box, plaster on the knee, person with a spanner
  k.add(at(sc(humanoid({ body: '#f6f8fc', dark: '#2b3050', accent: '#2fb5a0', lean: 0.1, nod: 0.18, look: -0.2, lS: [-0.75, 0, 0.0], rS: [-0.75, 0, 0.0], lE: -0.85, rE: -0.85, lH: [-0.12, 0.03], rH: [0.1, -0.03], lK: 0.12, rK: 0.1 }), 0.92), -1.6, 0, 1.4, 0, 0.3));
  k.add(at(box(1.35, 0.95, 1.0, '#d79a5e', { r: 0.03 }), -1.2, 3.1, 2.75, 0, 0.3), at(box(0.26, 0.97, 1.02, '#f4d7a8', { r: 0.02, line: false }), -1.2, 3.1, 2.75, 0, 0.3));
  k.add(at(sc(person({ coat: '#2f6fd0', legs: '#26304a', hair: '#3a2418', lS: [-1.1, 0, 0.25], lE: -0.6, rS: [0, 0, -0.25] }), 0.98), -4.7, 0, 1.6, 0, 1.0));
  k.add(at(G(at(box(0.16, 1.1, 0.1, '#aab3c6'), 0, 0, 0), at(tor(0.24, 0.09, '#aab3c6', { arc: 4.6 }), 0, 0.72, 0, 0, 0, 2.4)), -3.55, 3.0, 2.45, 0, 0.5, -0.8), at(box(1.3, 0.75, 0.7, '#e8322f', { r: 0.06 }), -5.9, 0.4, 3.2, 0, 0.3), at(tube([V(-6.3, 0.75, 3.3), V(-5.9, 1.15, 3.2), V(-5.5, 0.75, 3.1)], 0.06, '#1d1a3a')));
  // theatre lamp
  k.add(at(cyl(0.09, 0.09, 4.6, '#2b3050'), -10.0, 2.3, 3.2), at(cyl(0.9, 1.1, 0.2, '#2b3050'), -10.0, 0.1, 3.2)); k.add(at(G(at(cyl(0.95, 0.62, 1.7, '#2b3050'), 0, 0, 0), at(cyl(0.9, 0.9, 0.12, '#fff7d0', { glow: 1 }), 0, 0.86, 0)), -9.7, 4.9, 3.0, 0, 0.25, -1.45));
  k.add(at(G(at(cyl(0.75, 0.75, 0.24, '#fff'), 0, 0, 0, Math.PI / 2), at(tor(0.75, 0.1, '#1d1a3a'), 0, 0, 0.05), at(box(0.07, 0.55, 0.06, '#e8322f'), 0, 0.22, 0.16), at(box(0.36, 0.07, 0.06, '#1d1a3a'), 0.15, 0, 0.16), at(cyl(0.14, 0.14, 0.3, '#1d1a3a'), 0, 0.95, 0)), 10.4, 1.75, 2.6, 0, -0.3), at(cyl(0.6, 0.7, 0.8, '#c65cff'), 10.4, 0.4, 2.6));
};

// Homes and gardens: a lawn mower waits for spring in a snow globe while the vacuum clears the party.
scenes['home-garden-robots-2026-review'] = (k) => {
  k.bg('#26305e', '#39457d', '#5a6aa8'); style.ink = '#1a1a34';
  k.look([0, 6.4, 27], [0, 3.95, 0], 27); k.sun([-9, 13, 15], 2.5, '#ffe9c8', 18);
  k.add(plane(160, 60, '#b9774a', -0.02)); for (let i = 0; i < 16; i++) k.add(at(box(60, 0.012, 0.05, '#9a5f38', { line: false, r: 0 }), 0, 0.0, -6 + i * 1.1));
  k.add(at(box(46, 14, 0.3, '#33416f', { r: 0 }), 0, 7, -6), at(box(46, 0.6, 0.4, '#e9ecf8', { r: 0.02 }), 0, 0.3, -5.8));
  // window with fireworks
  const win = canvasTex(900, 640, (c) => { const g = c.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#070b2a'); g.addColorStop(1, '#3a2470'); c.fillStyle = g; c.fillRect(0, 0, 900, 640); const f = (x, y, R, col) => { c.strokeStyle = c.fillStyle = col; c.lineWidth = 6; for (let i = 0; i < 18; i++) { const a = i * 0.349; c.beginPath(); c.moveTo(x + Math.cos(a) * R * 0.3, y + Math.sin(a) * R * 0.3); c.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); c.stroke(); c.beginPath(); c.arc(x + Math.cos(a) * R * 1.12, y + Math.sin(a) * R * 1.12, 6, 0, 7); c.fill(); } }; f(230, 210, 140, '#ffd21f'); f(620, 170, 115, '#ff7fb0'); f(740, 380, 90, '#7ff0c8'); f(420, 390, 80, '#8fd3ff'); c.fillStyle = '#0a0d26'; for (let i = 0; i < 12; i++) c.fillRect(i * 78, 540 - (i * 37) % 60, 66, 200); });
  k.add(at(box(9.4, 6.9, 0.3, '#f3e9d8', { r: 0.05 }), -6.6, 7.0, -5.7), at(panel(8.7, 6.2, win), -6.6, 7.0, -5.5), at(box(0.2, 6.3, 0.16, '#f3e9d8'), -6.6, 7.0, -5.4), at(box(8.7, 0.2, 0.16, '#f3e9d8'), -6.6, 7.6, -5.4), at(box(10, 0.3, 1.0, '#f3e9d8'), -6.6, 3.45, -5.4));
  // snow globe
  const gx = 4.6, r = rng(4); k.add(at(lathe([[0, 0], [4.0, 0], [4.05, 0.3], [3.6, 0.75], [3.35, 1.35], [0, 1.35]], '#8a3b2a'), gx, 0, -0.4), at(tor(3.5, 0.1, '#ffd21f'), gx, 1.1, -0.4, Math.PI / 2));
  k.add(at(cyl(3.3, 3.3, 0.2, '#5cb346', { seg: 80 }), gx, 1.45, -0.4)); const gr = grass(-3.1, 3.1, -3.1, 3.1, 9000, (x, z) => (x * x + z * z < 9.4 && !(Math.abs(x + 0.6) < 0.95 && z > -0.5) ? 0.34 : 0), () => [0.29, 0.6, 0.42], 0.05); k.add(at(gr, gx, 1.54, -0.4));
  k.add(at(sc(mower({ accent: '#ff7a1a' }), 0.82), gx - 0.75, 1.54, 0.3, 0, 0.45)); k.add(at(box(1.5, 1.25, 1.2, '#fff4de', { r: 0.03 }), gx + 1.7, 2.15, -1.7), at(ext([[-1, 0], [1, 0], [0, 0.95]], 1.4, '#d9432f'), gx + 1.7, 2.77, -1.7), at(box(0.4, 0.7, 0.06, '#33416f'), gx + 1.7, 1.9, -1.08)); [[-1.9, -1.9, 1.2], [0.1, -2.5, 1.0]].forEach(([x, z, s]) => [0, 1, 2].forEach((i) => k.add(at(cyl(0.02, (0.75 - i * 0.16) * s, 0.95 * s, '#2f8a56'), gx + x, 2.0 + i * 0.6 * s, z - 0.4))));
  for (let i = 0; i < 90; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 3.1, y = r() * 5.2; if (q * q + (y - 2.2) ** 2 < 11.5) k.add(at(sph(0.05 + r() * 0.04, '#ffffff', { glow: 0.5, line: false }), gx + Math.cos(a) * q, 1.7 + y, -0.4 + Math.sin(a) * q)); }
  k.add(at(sph(3.75, '#dff4ff', { alpha: 0.17, line: false }), gx, 3.95, -0.4)); k.add(at(tor(3.75, 0.05, '#e8f7ff'), gx, 3.95, -0.4)); k.add(glowLine([V(gx - 2.9, 5.0, 2.0), V(gx - 2.35, 6.1, 1.9), V(gx - 1.5, 6.85, 1.8)], 0.09, '#ffffff', 0.8));
  // vacuum and its clean lane through the confetti
  const cf = ['#ffd21f', '#ff5a7d', '#7ff0c8', '#8fd3ff', '#fff', '#c98bff']; for (let i = 0; i < 520; i++) { const x = -13 + r() * 26, z = -4 + r() * 10; if ((z > 1.3 && z < 5.0 && x < -5.2) || (Math.hypot(x - gx, z + 0.4) < 4.3)) continue; k.add(at(box(0.2, 0.02, 0.11, cf[i % 6], { r: 0, line: false }), x, 0.03 + r() * 0.05, z, 0, r() * 3)); }
  k.add(at(sc(vacuum({ accent: '#7ff0c8' }), 1.05), -4.6, 0, 3.1, 0, Math.PI / 2 - 0.05)); [[-9.6, -2.2, '#ffd21f'], [-1.2, -3.4, '#ff5a7d']].forEach(([x, z, c]) => k.add(at(solid(new THREE.ConeGeometry(0.75, 1.9, 40), c), x, 0.95, z), at(sph(0.2, '#fff'), x, 1.95, z)));
  const st = (x, z, c) => { const p = []; for (let i = 0; i < 40; i++) p.push(V(x + i * 0.09, 0.28 + Math.sin(i * 0.8) * 0.22, z + Math.cos(i * 0.8) * 0.28)); k.add(tube(p, 0.045, c, { line: false })); }; st(-2.0, 1.4, '#ff5a7d'); st(-12.4, -0.6, '#7ff0c8'); st(8.8, 3.2, '#ffd21f');
};

// Outlook 2027: a robot with a suitcase reads the departures board.
scenes['robotics-2027-calendar-outlook'] = (k) => {
  k.bg('#bfe3ea', '#dff1ee', '#fbeedb'); style.ink = '#20263a';
  k.look([0, 5.4, 28], [0, 4.95, 0], 28.5); k.sun([-8, 15, 15], 2.6, '#fff4e2', 18);
  k.add(plane(160, 60, '#d9cdb8', -0.02), at(box(60, 0.03, 0.6, '#ffc83a', { r: 0, line: false }), 0, 0.01, 4.2)); for (let i = 0; i < 20; i++) k.add(at(box(0.04, 0.012, 14, '#c4b69d', { r: 0, line: false }), -19 + i * 2, 0, -2));
  // hall with glass arch
  k.add(at(box(46, 3.2, 0.3, '#e9d9bd', { r: 0 }), 0, 1.6, -7)); for (let i = 0; i < 5; i++) { const x = -14.4 + i * 7.2; k.add(at(tor(3.4, 0.16, '#2f6d78', { arc: Math.PI }), x, 6.6, -6.9), at(cyl(0.16, 0.16, 3.6, '#2f6d78'), x - 3.4, 4.9, -6.9), at(cyl(0.16, 0.16, 3.6, '#2f6d78'), x + 3.4, 4.9, -6.9)); [-1.7, 0, 1.7].forEach((d) => k.add(at(cyl(0.06, 0.06, 3.4 + Math.sqrt(11.5 - d * d), '#2f6d78', { line: false }), x + d, 3.2 + (3.4 + Math.sqrt(11.5 - d * d)) / 2, -6.95))); }
  // departures board
  const rows = [['06 JAN', 'CES', 'LAS VEGAS'], ['20 JAN', 'EU MACHINERY RULES', 'IN FORCE'], ['16 MAR', 'LOGIMAT', 'STUTTGART'], ['05 APR', 'HANNOVER MESSE', 'HANNOVER'], ['10 MAY', 'AUTOMATE', 'LAS VEGAS'], ['JUNE', 'ROBOCUP', 'NUREMBERG'], ['22 JUN', 'AUTOMATICA', 'MUNICH'], ['DEC', 'OPTIMUS DELIVERIES', 'TARGET']];
  const bd = canvasTex(1720, 940, (c) => { c.fillStyle = '#151a2b'; c.fillRect(0, 0, 1720, 940); c.fillStyle = '#ffd23f'; c.font = '800 78px Inter'; c.fillText('Departures 2027', 44, 92); rows.forEach((q, j) => { const y = 132 + j * 98; c.fillStyle = '#242b43'; [[40, 290], [350, 810], [1180, 500]].forEach(([x, w]) => c.fillRect(x, y, w, 82)); c.fillStyle = j === 7 ? '#ff8a5a' : '#f4f6ff'; c.font = '700 60px Inter'; c.fillText(q[0], 60, y + 63); c.fillText(q[1], 372, y + 63); c.fillText(q[2], 1202, y + 63); }); });
  k.add(at(box(14.6, 8.2, 0.6, '#2f6d78', { r: 0.12 }), -2.4, 6.5, -2.6), at(panel(14.0, 7.65, bd), -2.4, 6.5, -2.28)); [-7.4, 2.6].forEach((x) => k.add(at(cyl(0.1, 0.1, 3, '#2f6d78'), x, 11.8, -2.6)));
  // clock just before twelve
  k.add(at(cyl(0.1, 0.1, 3, '#2f6d78'), 9.2, 11.3, -1.8), at(cyl(1.5, 1.5, 0.5, '#2f6d78'), 9.2, 8.9, -1.8, Math.PI / 2), at(cyl(1.3, 1.3, 0.54, '#fff'), 9.2, 8.9, -1.78, Math.PI / 2)); for (let i = 0; i < 12; i++) k.add(at(box(0.08, 0.24, 0.04, '#20263a', { line: false, r: 0 }), 9.2 + Math.sin(i * 0.5236) * 1.08, 8.9 + Math.cos(i * 0.5236) * 1.08, -1.48, 0, 0, -i * 0.5236)); k.add(at(box(0.14, 0.75, 0.05, '#20263a', { r: 0.01 }), 9.17, 9.2, -1.44, 0, 0, 0.06), at(box(0.09, 1.0, 0.05, '#e8432e', { r: 0.01 }), 8.96, 9.34, -1.4, 0, 0, 0.5));
  // travellers
  const suit = (c, x, z, ry = 0, s = 1) => k.add(at(sc(G(at(box(1.25, 1.6, 0.6, c, { r: 0.14 }), 0, 1.0, 0), at(box(0.1, 1.62, 0.64, '#fff', { r: 0.02 }), -0.3, 1.0, 0), at(box(0.1, 1.62, 0.64, '#fff', { r: 0.02 }), 0.3, 1.0, 0), at(tube([V(-0.3, 1.8, 0), V(-0.3, 2.5, 0), V(0.3, 2.5, 0), V(0.3, 1.8, 0)], 0.05, '#20263a', { t: 0 })), at(sph(0.14, '#20263a'), -0.4, 0.14, 0), at(sph(0.14, '#20263a'), 0.4, 0.14, 0)), s), x, 0, z, 0, ry));
  k.add(at(sc(humanoid({ body: '#fbfcff', dark: '#2b3350', accent: '#ff7a3d', nod: -0.25, look: 0.15, rS: [-0.25, 0, -0.35], rE: -0.1, lS: [-1.3, 0, 0.5], lE: -1.75 }), 0.95), 6.9, 0, 2.6, 0, Math.PI + 0.75)); k.add(at(tor(0.4, 0.15, '#e8432e'), 6.9, 4.18, 2.6, Math.PI / 2), at(box(0.32, 1.2, 0.12, '#e8432e', { r: 0.04 }), 7.2, 3.6, 2.95, 0.1, 0.5)); suit('#2fb5a0', 8.6, 3.1, 0.5);
  k.add(at(sc(dog({ body: '#ffd9a0', dark: '#3a3350', accent: '#2fb5a0', pitch: -0.12 }), 0.6), 10.0, 0, 3.4, 0, Math.PI + 0.9)); suit('#c65cff', -10.6, 2.4, -0.3, 0.9); k.add(at(sc(vacuum({ accent: '#ffc83a' }), 0.62), -8.6, 0, 3.2, 0, 0.6));
};

// Small robots as types, not as copies of a product: a two-wheeled camera robot and a duck-like biped (both about 2 units tall).
const wheelbot = ({ body = '#fdfdfb', dark = '#232a3c', accent = '#ffb52e', lean = 0 } = {}) => {
  const b = at(G(at(box(1.5, 1.15, 1.0, body, { r: 0.34 }), 0, 0.5, 0), at(box(1.14, 0.72, 0.1, dark, { r: 0.2 }), 0, 0.56, 0.5), at(cyl(0.25, 0.25, 0.16, '#0c0f1c'), 0, 0.56, 0.58, Math.PI / 2), at(cyl(0.13, 0.13, 0.05, '#6fd0ff', { glow: 0.6 }), 0, 0.56, 0.68, Math.PI / 2), ...[-0.38, 0.38].map((x) => at(sph(0.08, '#fff', { glow: 1, line: false }), x, 0.66, 0.55)), at(box(0.7, 0.12, 0.6, accent, { r: 0.05 }), 0, 1.1, 0)), 0, 0.55, 0, lean);
  return G(b, ...[-1, 1].map((s) => G(at(box(0.16, 0.62, 0.26, dark, { r: 0.07 }), s * 0.82, 0.78, 0, lean), at(cyl(0.52, 0.52, 0.34, dark), s * 1.02, 0.52, 0, 0, 0, Math.PI / 2), at(cyl(0.3, 0.3, 0.37, accent), s * 1.02, 0.52, 0, 0, 0, Math.PI / 2), at(cyl(0.1, 0.1, 0.4, '#fff'), s * 1.02, 0.52, 0, 0, 0, Math.PI / 2))));
};
const duckbot = ({ body = '#ffd95a', dark = '#2c3350', beak = '#ff7a2e', legs = true, look = 0 } = {}) => G(
  at(sph(0.62, body), 0, 1.25, 0), at(solid(new THREE.ConeGeometry(0.28, 0.6, 30), body), 0, 1.45, -0.62, -1.0), at(cyl(0.17, 0.2, 0.55, dark), 0, 1.9, 0.22, 0.15),
  at(G(at(box(0.84, 0.66, 0.74, body, { r: 0.28 }), 0, 0, 0), at(box(0.66, 0.3, 0.1, '#0c0f1c', { r: 0.13 }), 0, 0.08, 0.36), ...[-0.17, 0.17].map((x) => at(sph(0.075, '#8ff5ff', { glow: 1, line: false }), x, 0.08, 0.41)), at(box(0.42, 0.11, 0.46, beak, { r: 0.05 }), 0, -0.17, 0.55), at(box(0.36, 0.08, 0.36, '#d95a16', { r: 0.04 }), 0, -0.27, 0.48, 0.2)), 0, 2.35, 0.3, 0, look),
  ...(legs ? [-1, 1].map((s) => G(at(sph(0.17, dark), s * 0.34, 0.92, 0), at(box(0.17, 0.5, 0.2, dark, { r: 0.06 }), s * 0.36, 0.66, 0.1, -0.45), at(box(0.15, 0.48, 0.18, body, { r: 0.06 }), s * 0.36, 0.32, 0.05, 0.5), at(box(0.42, 0.12, 0.72, beak, { r: 0.05 }), s * 0.37, 0.07, 0.16))) : []));
const shoe = (c, sole = '#ffffff') => G(at(ext([[-1.9, 0], [1.9, 0], [2.25, 0.3], [2.1, 0.75], [1.2, 1.15], [0.35, 1.75], [-0.2, 2.35], [-1.5, 2.35], [-1.85, 1.7]], 1.35, c), 0, 0.35, 0), at(box(4.3, 0.5, 1.5, sole, { r: 0.2 }), 0.15, 0.25, 0), ...[0, 1, 2].map((i) => at(box(0.12, 0.62, 1.42, '#fff', { r: 0.04 }), 0.35 + i * 0.32, 1.9 - i * 0.24, 0, 0, 0, -0.8)), at(ext([[-1.2, 0], [0.5, 0.9], [0.75, 0.65], [-0.9, -0.3]], 1.4, '#fff'), -0.1, 1.05, 0));

// Mondo Robotics: a camera robot leaps over the kerb right behind a runner's giant shoe; its film unrolls behind it.
scenes['mondo-robotics-beni-camera-robot'] = (k) => {
  k.bg('#ff9a76', '#ffb98a', '#ffe0b0'); style.ink = '#2a1838';
  k.look([0, 4.6, 27], [0, 4.5, 0], 27); k.sun([-8, 14, 14], 2.7, '#fff3df', 18);
  k.add(at(sph(3.6, '#fff0c4', { glow: 0.8, line: false }), -5.4, 6.6, -16)); const r = rng(8);
  for (let i = 0; i < 15; i++) { const h = 2.2 + r() * 3.4; k.add(at(box(2.2, h, 1.2, ['#e8705f', '#f08468', '#d95f63'][i % 3], { r: 0.02, line: false }), -17 + i * 2.5, h / 2, -12)); }
  k.add(at(box(26, 1.3, 14, '#8f88b8', { r: 0.03 }), 12.4, 0.65, -1), at(box(0.8, 1.36, 14, '#f4efe6', { r: 0.05 }), -0.5, 0.66, -1), at(box(40, 0.1, 40, '#5b5688', { r: 0 }), -10, -0.05, 0)); for (let i = 0; i < 5; i++) k.add(at(box(0.03, 0.02, 14, '#6f6899', { r: 0, line: false }), 2.4 + i * 2.6, 1.31, -1)); for (let i = 0; i < 4; i++) k.add(at(box(2.0, 0.02, 0.4, '#ffe9b8', { r: 0, line: false }), -12.6 + i * 3.1, 0.02, 4.4));
  // runner: two legs, cut off by the picture
  k.add(at(G(sc(shoe('#1fa7a0'), 1.12), at(cyl(0.72, 0.95, 2.0, '#ffffff'), -0.95, 3.4, 0), at(cyl(1.25, 0.72, 8, '#d99a72'), -0.55, 8.2, 0, 0, 0, -0.1)), 8.0, 1.3, 0.2, 0, -0.1, 0.0));
  k.add(at(G(sc(shoe('#1fa7a0'), 1.12), at(cyl(0.72, 0.95, 2.0, '#ffffff'), -0.95, 3.4, 0), at(cyl(1.25, 0.72, 8, '#c98a64'), -0.55, 8.2, 0, 0, 0, -0.1)), 3.4, 4.7, -2.6, 0, -0.1, -0.85));
  // film strip
  const film = (pts) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), n = 150, w = 0.72, pos = [], uv = [], idx = []; for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n); [-1, 1].forEach((s) => { pos.push(p.x, p.y + 0.0, p.z + s * w); uv.push((i / n) * 16, s < 0 ? 0 : 1); }); if (i < n) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const t = canvasTex(160, 160, (q) => { q.fillStyle = '#2a1838'; q.fillRect(0, 0, 160, 160); q.fillStyle = '#fff6e6'; for (let i = 0; i < 4; i++) { q.fillRect(10 + i * 40, 8, 20, 16); q.fillRect(10 + i * 40, 136, 20, 16); } q.fillStyle = '#7fe0d4'; q.fillRect(10, 34, 140, 92); q.fillStyle = '#ffcf5a'; q.beginPath(); q.arc(112, 62, 15, 0, 7); q.fill(); q.fillStyle = '#ff7a5c'; q.beginPath(); q.moveTo(10, 126); q.lineTo(60, 66); q.lineTo(110, 126); q.fill(); }); t.wrapS = THREE.RepeatWrapping; return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide })); };
  k.add(film([[-3.9, 4.3, 1.5], [-6.0, 3.0, 1.7], [-8.3, 2.3, 1.6], [-10.2, 3.8, 1.0], [-9.2, 6.2, 0.4], [-7.2, 6.0, 0.8], [-7.6, 3.7, 1.6], [-10.4, 1.4, 2.0], [-15, 0.9, 2.0]]));
  k.add(at(sc(wheelbot({ accent: '#1fa7a0', lean: -0.1 }), 1.45), -2.2, 2.85, 1.7, -0.28, 0.95, 0.1)); [[-4.3, 1.1, -0.5], [-3.4, 0.75, -0.3], [-2.3, 0.65, 0]].forEach(([x, y, a]) => k.add(at(cap(0.06, 0.7, '#fff', { glow: 1, line: false }), x, y, 2.4, 0, 0, a)));
};

// Tiny robots: a robot duckling hatches from a breakfast egg while the others explore the table.
scenes['tiny-robots-microduck-beni-reachy-mini'] = (k) => {
  k.bg('#a8d8f0', '#c6e6f4', '#e9f5f6'); style.ink = '#232848';
  k.look([0, 7.4, 26], [0, 3.9, 0], 27); k.sun([-8, 15, 12], 2.7, '#fff6e4', 18);
  const cloth = canvasTex(512, 512, (c) => { c.fillStyle = '#fffdf7'; c.fillRect(0, 0, 512, 512); c.fillStyle = 'rgba(240,90,90,.35)'; for (let i = 0; i < 8; i += 2) { c.fillRect(i * 64, 0, 64, 512); c.fillRect(0, i * 64, 512, 64); } }); cloth.wrapS = cloth.wrapT = THREE.RepeatWrapping; cloth.repeat.set(7, 4);
  const t = new THREE.Mesh(new THREE.PlaneGeometry(48, 24), new THREE.MeshStandardMaterial({ map: cloth, roughness: 0.9 })); t.rotation.x = -Math.PI / 2; t.position.set(0, 0, 1); t.receiveShadow = true; k.add(t);
  // egg cup and shell
  k.add(at(lathe([[0, 0], [1.35, 0], [1.3, 0.2], [0.45, 0.6], [0.4, 1.1], [1.1, 1.7], [1.55, 2.6], [1.45, 2.65], [0, 1.7]], '#3b6fd6'), 0, 0, 0)); const z = []; const top = (a) => 3.95 + (Math.round(a * 3.5) % 2 ? 0.42 : 0);
  const shell = new THREE.SphereGeometry(1.62, 64, 40, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58); k.add(at((() => { const g = solid(shell, '#fff3e2', { double: true, edge: 70 }); g.scale.y = 1.25; return g; })(), 0, 3.35, 0)); for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; k.add(at(solid(new THREE.ConeGeometry(0.38, 0.62, 3), '#fff3e2'), Math.cos(a) * 1.53, 4.12, Math.sin(a) * 1.53, 0, -a)); }
  k.add(at(sc(duckbot({ legs: false, look: 0.15 }), 1.55), 0, 2.15, 0.15)); const lid = new THREE.SphereGeometry(1.62, 64, 24, 0, Math.PI * 2, 0, Math.PI * 0.36); k.add(at((() => { const g = solid(lid, '#fff3e2', { double: true, edge: 70 }); g.scale.y = 1.2; return g; })(), 2.6, -0.15, 2.7, 2.75, 0, 0.35));
  // cup with a desk robot
  k.add(at(lathe([[0, 0], [2.6, 0.12], [2.75, 0.3], [0, 0.22]], '#ffffff'), -7.3, 0, -0.5), at(lathe([[0, 0.25], [1.0, 0.25], [1.75, 1.4], [1.9, 2.7], [1.8, 2.7], [1.6, 1.4], [0, 0.5]], '#ff8f6b'), -7.3, 0, -0.5), at(tor(0.72, 0.16, '#ff8f6b', { arc: Math.PI * 1.1 }), -9.0, 1.65, -0.5, 0, 0, 1.45), at(cyl(1.78, 1.7, 0.1, '#7a4a2c', { line: false }), -7.3, 2.35, -0.5));
  k.add(at(G(at(cyl(0.95, 1.05, 1.3, '#ffffff'), 0, 0.4, 0), at(box(2.0, 1.25, 1.35, '#ffffff', { r: 0.4 }), 0, 1.75, 0), ...[-0.45, 0.45].map((x) => G(at(cyl(0.34, 0.34, 0.2, '#232848'), x, 1.8, 0.68, Math.PI / 2), at(cyl(0.15, 0.15, 0.1, '#8ff5ff', { glow: 0.7 }), x, 1.8, 0.8, Math.PI / 2))), ...[-1, 1].map((s) => at(cyl(0.05, 0.05, 1.1, '#232848'), s * 0.6, 2.8, 0, 0, 0, -s * 0.3))), -7.3, 2.3, -0.5, 0, 0.35));
  // camera robot jumps over the toast
  k.add(at(box(3.6, 0.6, 2.7, '#d9985a', { r: 0.28 }), 6.6, 0.32, 0.6, 0, 0.15), at(box(3.1, 0.1, 2.2, '#ffe2a8', { r: 0.05 }), 6.6, 0.63, 0.6, 0, 0.15), at(box(0.9, 0.22, 0.75, '#ffd94a', { r: 0.06 }), 7.3, 0.78, 0.2, 0, 0.5)); k.add(at(sc(wheelbot({ accent: '#ff5a7d' }), 1.15), 5.9, 1.95, 1.0, -0.15, -0.5, 0.12)); [[4.1, 1.3, 0.5], [7.9, 1.25, -0.5]].forEach(([x, y, a]) => k.add(at(cap(0.05, 0.55, '#fff', { glow: 1, line: false }), x, y, 1.9, 0, 0, a)));
  // spoon, sugar, walking duck in the background, flowers
  k.add(at(G(at((() => { const g = sph(0.85, '#c9d2e4'); g.scale.set(1.25, 0.28, 0.85); return g; })(), 0, 0.2, 0), at(box(4.2, 0.14, 0.24, '#c9d2e4', { r: 0.06 }), 2.9, 0.2, 0)), -5.4, 0, 4.2, 0, 0.16)); [[-2.9, 0, 3.0, 0.3], [-3.5, 0, 2.2, 0.8], [-3.1, 0.8, 2.6, 0.5]].forEach(([x, y, q, a]) => k.add(at(box(0.78, 0.78, 0.78, '#ffffff', { r: 0.07 }), x, y + 0.4, q, 0, a)));
  k.add(at(sc(duckbot({ body: '#c9b8ff', look: -0.3 }), 0.95), 10.7, 0, 0.6, 0, -0.55)); k.add(at(lathe([[0, 0], [0.8, 0], [1.0, 0.9], [0.6, 2.0], [0.7, 2.5], [0.6, 2.5], [0, 0.4]], '#57c2a3'), -11.6, 0, -2.4)); [[-0.5, 4.5, '#ff5a7d'], [0.35, 5.2, '#ffd21f'], [0.8, 4.2, '#fff']].forEach(([x, y, c]) => { k.add(tube([V(-11.6, 2.2, -2.4), V(-11.6 + x * 0.5, 3.4, -2.4), V(-11.6 + x, y, -2.4)], 0.06, '#2f8a56')); for (let i = 0; i < 6; i++) k.add(at(sph(0.27, c), -11.6 + x + Math.cos(i * 1.047) * 0.34, y + Math.sin(i * 1.047) * 0.34, -2.2)); k.add(at(sph(0.2, '#ffb52e'), -11.6 + x, y, -2.05)); });
  k.label(V(0.75, 6.2, 0), 75, -60, 'Walking duck', '25 cm', '#232848'); k.label(V(6.5, 3.9, 1.0), 55, -95, 'Camera robot', '22 cm', '#232848'); k.label(V(-7.6, 5.05, -0.5), -40, -190, 'Desk robot', '28 cm', '#232848');
};

// Filming in public: what the small robot sees. Its owner is sharp, the strangers have pixel heads.
scenes['camera-robots-filming-in-public-europe-law'] = (k) => {
  k.bg('#7cc4c0', '#a5d8cd', '#e2efd6'); style.ink = '#1d2440';
  k.look([0, 4.2, 28], [0, 4.45, 0], 27); k.sun([-9, 15, 13], 2.6, '#fff6e2', 20);
  k.add(plane(160, 60, '#cfc8b8', -0.02)); for (let i = 0; i < 16; i++) k.add(at(box(0.04, 0.012, 18, '#b5ad9b', { r: 0, line: false }), -19 + i * 2.5, 0, -2)); for (let i = 0; i < 6; i++) k.add(at(box(60, 0.012, 0.04, '#b5ad9b', { r: 0, line: false }), 0, 0, -6 + i * 2.5));
  const shop = (x, w, h, c, aw, n) => { k.add(at(box(w, h, 1, c, { r: 0.03 }), x, h / 2, -8), at(box(w * 0.72, 2.3, 0.1, '#24506a'), x, 1.5, -7.45)); for (let i = 0; i < 6; i++) k.add(at(box(w * 0.14, 0.16, 1.3, i % 2 ? '#fff' : aw, { r: 0.02, line: false }), x - w * 0.35 + i * w * 0.14, 3.05, -6.9, 0.45)); for (let j = 0; j < n; j++) for (let i = -1; i < 2; i++) k.add(at(box(0.95, 1.35, 0.1, '#fff3cf'), x + i * w * 0.28, 4.9 + j * 2.4, -7.45)); };
  shop(-12.2, 6.6, 9.4, '#f2a65a', '#d9432f', 2); shop(-5.5, 6.4, 11, '#f6e3c0', '#2f8a7a', 3); shop(1.1, 6.4, 8.8, '#e8705f', '#33416f', 2); shop(7.8, 6.6, 11, '#8fb7d9', '#d9432f', 3); shop(14.6, 6.6, 9, '#f2cf6a', '#2f8a7a', 2);
  const pix = (seed, pal) => { const r = rng(seed), g = G(); for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) g.add(at(box(0.33, 0.33, 0.9, pal[(r() * pal.length) | 0], { r: 0, line: false }), (x - 2) * 0.33, (y - 2) * 0.33, 0)); return g; };
  const ppl = [[-9.4, -1.6, 0.5, '#5a7bd6', 3], [-6.0, -3.2, 0.1, '#c65cff', 7], [4.6, -3.2, -0.2, '#2fb5a0', 11], [8.2, -1.4, -0.5, '#ff8f4a', 15], [11.3, -3.4, -0.5, '#e8527a', 19]];
  ppl.forEach(([x, z, ry, c, s], i) => { const g = G(person({ coat: c, legs: i % 2 ? '#3b3350' : '#26405a', bun: i % 2 === 0 })); k.add(at(g, x, 0, z, 0, ry)); const bb = new THREE.Box3().setFromObject(g); k.add(at(pix(s, [['#e8b48c', '#4a2c1c', '#c98a64', '#f4d2b0'], ['#8a5a3c', '#2a1a14', '#a9744e', '#5c3a26']][i % 2]), x, bb.max.y - 0.62, z + 0.35, 0, ry)); });
  // owner jogging, in focus
  k.add(at(sc(person({ coat: '#ffd21f', legs: '#1d2440', hair: '#2a1a14', lS: [-1.1, 0, 0.2], rS: [0.8, 0, -0.2], lE: -1.3, rE: -1.2 }), 1.18), -0.9, 0, 1.4, 0, 0.35));
  k.add(at(sc(wheelbot({ accent: '#ff5a4a' }), 1.0), 5.0, 0, 4.6, 0, Math.PI + 0.95));
  // viewfinder
  const c = '#ffffff', br = (x, y, sx, sy) => k.add(at(box(1.9, 0.16, 0.05, c, { glow: 1, line: false, r: 0.02 }), x + sx * 0.95, y, 6), at(box(0.16, 1.5, 0.05, c, { glow: 1, line: false, r: 0.02 }), x, y + sy * 0.75, 6)); br(-9.3, 8.5, 1, -1); br(9.3, 8.5, -1, -1); br(-9.3, 0.75, 1, 1); br(9.3, 0.75, -1, 1);
  k.add(at(panel(2.5, 0.8, canvasTex(500, 160, (q) => { q.fillStyle = '#e8322f'; q.beginPath(); q.arc(80, 80, 46, 0, 7); q.fill(); q.fillStyle = '#fff'; q.font = '800 118px Inter'; q.fillText('REC', 160, 122); })), -7.5, 7.75, 6.05));
  const fx = -0.9, fy = 3.1; [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([a, b]) => k.add(at(box(0.6, 0.1, 0.04, '#ffd21f', { glow: 1, line: false, r: 0.01 }), fx + a * 1.5, fy + b * 3.1, 3.4), at(box(0.1, 0.6, 0.04, '#ffd21f', { glow: 1, line: false, r: 0.01 }), fx + a * 1.8, fy + b * 2.85, 3.4)));
};
