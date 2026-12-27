// Illustration kit: ink-outlined 3D product models drawn from simple solids.
// The robots are our own generic designs of a product type (no copies of a maker's model, no logos).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

export { THREE };
export const style = { ink: '#14122b', w: 0.022, ghost: null } // ghost: { fill, ink } draws everything as a flat line drawing;
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const G = (...kids) => { const g = new THREE.Group(); kids.forEach((k) => k && g.add(k)); return g; };
export const at = (o, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
export const sc = (o, s) => { o.scale.setScalar(s); return o; };

// One solid with an outer contour (inverted hull) and its hard edges drawn as lines.
export function solid(geo, color, o = {}) {
  const g = new THREE.Group();
  const ghost = style.ghost;
  const mat = ghost
    ? new THREE.MeshBasicMaterial({ color: ghost.fill, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })
    : new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.5, metalness: o.metal ?? 0.05, emissive: o.glow ? color : '#000', emissiveIntensity: o.glow ?? 0, transparent: o.alpha != null, opacity: o.alpha ?? 1, depthWrite: o.alpha == null, side: o.double ? THREE.DoubleSide : THREE.FrontSide });
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = !ghost && o.alpha == null && !o.noShadow; m.receiveShadow = !ghost && !o.glow;
  g.add(m);
  const ink = ghost?.ink ?? o.ink ?? style.ink;
  if (o.line !== false) {
    if (o.alpha == null) {
      let h = geo.clone(); for (const k of Object.keys(h.attributes)) if (k !== 'position') h.deleteAttribute(k);
      h = mergeVertices(h, 1e-4); h.computeVertexNormals();
      const p = h.attributes.position, n = h.attributes.normal, w = o.w ?? style.w;
      for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * w, p.getY(i) + n.getY(i) * w, p.getZ(i) + n.getZ(i) * w);
      g.add(new THREE.Mesh(h, new THREE.MeshBasicMaterial({ color: ink, side: THREE.BackSide })));
    }
    g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, o.edge ?? 28), new THREE.LineBasicMaterial({ color: ink, transparent: true, opacity: ghost ? 0.95 : 0.7 })));
  }
  return g;
}
export const box = (w, h, d, c, o = {}) => solid(o.r === 0 ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 4, Math.min(o.r ?? 0.08, w / 2.01, h / 2.01, d / 2.01)), c, o);
export const cyl = (rt, rb, h, c, o = {}) => solid(new THREE.CylinderGeometry(rt, rb, h, o.seg ?? 48), c, o);
export const sph = (r, c, o = {}) => solid(new THREE.SphereGeometry(r, 40, 28), c, { edge: 60, ...o });
export const cap = (r, l, c, o = {}) => solid(new THREE.CapsuleGeometry(r, l, 10, 28), c, { edge: 60, ...o });
export const lathe = (pts, c, o = {}) => solid(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 72), c, o);
export const tor = (R, r, c, o = {}) => solid(new THREE.TorusGeometry(R, r, 16, 90, o.arc ?? Math.PI * 2), c, { edge: 60, ...o });
export const tube = (pts, r, c, o = {}) => solid(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', o.t ?? 0.5), 90, r, 12), c, { edge: 60, ...o });
// Side profile [[z,y],…] extruded to width w, centred on x
export function profile(pts, w, c, o = {}) {
  const s = o.smooth ? new THREE.Shape(new THREE.SplineCurve([...pts, pts[0]].map(([a, b]) => new THREE.Vector2(a, b))).getPoints(90)) : new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
  const b = o.bevel ?? 0.12;
  const geo = new THREE.ExtrudeGeometry(s, { depth: Math.max(w - 2 * b, 0.01), bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 5, curveSegments: 20 });
  geo.translate(0, 0, -(w - 2 * b) / 2); geo.rotateY(-Math.PI / 2);
  return solid(geo, c, { edge: 34, ...o });
}

/* ---------- robots (front = +z, standing on y = 0) ---------- */

export function vacuum({ body = '#f4f5f7', dark = '#262b38', accent = '#7ff0c8', arm = 0, legs = 0 } = {}) {
  const g = G();
  g.add(lathe([[0, 0.16], [1.6, 0.16], [1.72, 0.26], [1.75, 0.5], [1.72, 0.78], [1.62, 0.9], [0, 0.92]], body));
  const bump = solid(new THREE.TorusGeometry(1.74, 0.13, 14, 80, Math.PI * 0.98), dark, { edge: 60 });
  bump.scale.z = 1.9; g.add(at(bump, 0, 0.5, 0, Math.PI / 2, 0, 0.03));
  g.add(at(cyl(1.46, 1.46, 0.03, body, { edge: 40 }), 0, 0.93, 0));
  g.add(at(cyl(0.44, 0.48, 0.26, dark), 0, 1.06, -0.45), at(cyl(0.36, 0.36, 0.05, body), 0, 1.21, -0.45), at(tor(0.46, 0.025, accent, { glow: 0.9, line: false }), 0, 1.06, -0.45, Math.PI / 2));
  g.add(at(box(0.66, 0.04, 0.2, dark, { r: 0.09 }), 0, 0.96, 0.62));
  [-0.18, 0, 0.18].forEach((x) => g.add(at(cyl(0.045, 0.045, 0.03, accent, { glow: 0.8, line: false }), x, 0.99, 0.62)));
  g.add(at(box(1.05, 0.26, 0.16, '#0d1020', { r: 0.1 }), 0, 0.55, 1.78));
  [-0.3, 0.3].forEach((x) => g.add(at(cyl(0.09, 0.09, 0.06, '#5fd0ff', { glow: 0.5 }), x, 0.55, 1.87, Math.PI / 2)));
  g.add(at(tube([V(-1.1, 0.945, -1), V(-1.42, 0.945, 0), V(-1.05, 0.945, 1)], 0.012, dark, { line: false })));
  // side brush
  const b = at(G(), 1.32, 0.1, 1.28);
  for (let i = 0; i < 5; i++) b.add(at(box(0.05, 0.03, 0.62, accent, { r: 0.01 }), Math.sin(i * 1.257) * 0.32, 0, Math.cos(i * 1.257) * 0.32, 0, i * 1.257));
  g.add(b);
  if (arm) { // mop pad on a swing arm
    const a = at(G(), -1.3, 0.16, 0.2, 0, arm, 0);
    a.add(at(box(0.34, 0.14, 1.7, dark), 0, 0.12, -0.75), at(cyl(0.78, 0.8, 0.2, accent), 0, -0.02, -1.7), at(cyl(0.56, 0.64, 0.2, body), 0, 0.16, -1.7), at(cyl(0.16, 0.16, 0.1, dark), 0, 0.3, -1.7));
    g.add(a);
  }
  if (legs) [[-1.1, 0.9], [1.1, 0.9], [-1.1, -0.9], [1.1, -0.9]].forEach(([x, z], i) => {
    const l = i < 2 ? legs * 0.25 : legs;
    g.add(at(box(0.16, l + 0.3, 0.2, dark), x, 0.1 - l / 2, z), at(cyl(0.3, 0.3, 0.24, dark), x, 0 - l, z, 0, 0, Math.PI / 2), at(cyl(0.14, 0.14, 0.28, accent), x, -l, z, 0, 0, Math.PI / 2));
  });
  return g;
}

function wheel(r, w, dark, hub) {
  const g = G(at(cyl(r, r, w, dark), 0, 0, 0, 0, 0, Math.PI / 2), at(cyl(r * 0.6, r * 0.6, w + 0.05, hub), 0, 0, 0, 0, 0, Math.PI / 2), at(cyl(r * 0.2, r * 0.2, w + 0.1, dark), 0, 0, 0, 0, 0, Math.PI / 2));
  const n = 16;
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; g.add(at(box(w * 1.04, 0.09, 0.13, dark, { r: 0.02 }), 0, Math.sin(a) * r, Math.cos(a) * r, -a + Math.PI / 2)); }
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; g.add(at(box(w + 0.08, r * 0.42, 0.07, dark, { r: 0.02 }), 0, Math.cos(a) * r * 0.36, Math.sin(a) * r * 0.36, a)); }
  return g;
}
export function mower({ body = '#f3f4f1', dark = '#23282b', accent = '#ff7a1a', awd = true, lidar = true, trim = 0 } = {}) {
  const g = G();
  g.add(profile([[-2, 0.55], [1.9, 0.5], [2.05, 0.8], [1.6, 1.25], [0.6, 1.62], [-1.1, 1.66], [-1.95, 1.3], [-2.1, 0.9]], 1.9, dark, { bevel: 0.2 }));
  g.add(at(profile([[-1.9, 1.28], [-1.05, 1.74], [0.65, 1.7], [1.65, 1.32], [1.55, 1.12], [-1.9, 1.05]], 2.24, body, { bevel: 0.16 })));
  g.add(at(profile([[-0.9, 1.83], [0.55, 1.81], [0.95, 1.66], [-1.1, 1.66]], 1.1, dark, { bevel: 0.07 })));
  g.add(at(box(0.16, 0.05, 1.25, accent, { glow: 0.3 }), 0.86, 1.86, -0.25), at(box(0.16, 0.05, 1.25, accent, { glow: 0.3 }), -0.86, 1.86, -0.25));
  g.add(at(box(1.3, 0.34, 0.2, '#0c0f16', { r: 0.12 }), 0, 1.02, 1.98, -0.35));
  [-0.4, 0.4].forEach((x) => g.add(at(cyl(0.12, 0.12, 0.08, '#66d4ff', { glow: 0.5 }), x, 1.04, 2.08, Math.PI / 2 - 0.35)));
  g.add(at(box(1.9, 0.2, 0.26, accent), 0, 0.62, 2.06));
  g.add(at(cyl(0.24, 0.27, 0.13, '#e2261c'), 0, 1.98, -0.55));
  if (lidar) g.add(at(cyl(0.34, 0.38, 0.2, dark), 0, 1.96, 0.35), at(cyl(0.3, 0.3, 0.26, '#101623'), 0, 2.14, 0.35), at(cyl(0.34, 0.32, 0.1, body), 0, 2.3, 0.35));
  [[-1.28, -1.2, 0.72], [1.28, -1.2, 0.72], [-1.25, 1.2, awd ? 0.62 : 0.42], [1.25, 1.2, awd ? 0.62 : 0.42]].forEach(([x, z, r]) => g.add(at(wheel(r, 0.42, dark, z < 0 || awd ? accent : body), x, r, z)));
  if (trim) {
    const a = at(G(), 1.25, 0.62, 0.1, 0, trim, 0);
    a.add(at(box(1.5, 0.2, 0.3, accent), 0.75, 0, 0), at(cyl(0.2, 0.2, 0.34, dark), 0, 0, 0), at(cyl(0.5, 0.56, 0.26, dark), 1.6, -0.12, 0), at(cyl(0.24, 0.24, 0.12, accent), 1.6, 0.06, 0), at(cyl(0.78, 0.78, 0.02, '#ffffff', { alpha: 0.35, line: false }), 1.6, -0.3, 0));
    g.add(a);
  }
  return g;
}

export function humanoid(p = {}) {
  const { body = '#eef0f5', dark = '#2a2d3f', accent = '#7ff0c8', lean = 0, twist = 0, look = 0, nod = 0, lS = [0, 0, 0.12], rS = [0, 0, -0.12], lE = -0.25, rE = -0.25, lH = [0, 0], rH = [0, 0], lK = 0, rK = 0, lTool, rTool, drop = 0, wheels = false, skates = false, head = true } = p;
  const g = G(), hip = at(G(), 0, 2.62 - drop, 0); g.add(hip);
  hip.add(box(0.72, 0.36, 0.46, dark, { r: 0.12 }));
  const t = at(G(), 0, 0.1, 0, lean, twist, 0); hip.add(t);
  t.add(at(cyl(0.24, 0.27, 0.34, dark), 0, 0.2, 0));
  const chest = solid(new THREE.CylinderGeometry(0.62, 0.42, 1.12, 40, 1), body); chest.scale.z = 0.66; t.add(at(chest, 0, 0.88, 0));
  const yoke = sph(0.6, body); yoke.scale.set(1.04, 0.32, 0.68); t.add(at(yoke, 0, 1.44, 0));
  t.add(at(box(0.5, 0.42, 0.08, dark, { r: 0.04 }), 0, 1.05, 0.38), at(cyl(0.1, 0.1, 0.05, accent, { glow: 0.9 }), 0, 1.05, 0.44, Math.PI / 2));
  [-0.06, 0.06].forEach((d) => t.add(at(box(0.3, 0.03, 0.03, dark, { line: false }), 0, 0.62 + d, 0.33)));
  t.add(at(cyl(0.13, 0.16, 0.26, dark), 0, 1.68, 0));
  const hd = at(G(), 0, 1.76, 0, nod, look, 0); if (head) t.add(hd);
  const skull = cap(0.29, 0.2, body); skull.scale.z = 1.05; hd.add(at(skull, 0, 0.34, 0));
  const vis = cap(0.262, 0.16, '#0c0f1c', { rough: 0.15 }); hd.add(at(vis, 0, 0.36, 0.075), at(box(0.3, 0.035, 0.03, accent, { glow: 1, line: false, r: 0.01 }), 0, 0.4, 0.345));
  [-1, 1].forEach((s) => hd.add(at(cyl(0.12, 0.12, 0.08, dark), s * 0.29, 0.34, 0, 0, 0, Math.PI / 2)));
  const arm = (s, S, E) => {
    const a = at(G(), s * 0.78, 1.36, 0, ...S); t.add(a);
    a.add(sph(0.24, dark), at(cap(0.165, 0.46, body), 0, -0.44, 0));
    const e = at(G(), 0, -0.88, 0, E); a.add(e);
    e.add(at(cyl(0.17, 0.17, 0.32, dark), 0, 0, 0, 0, 0, Math.PI / 2), at(cap(0.135, 0.42, body), 0, -0.42, 0), at(cyl(0.1, 0.1, 0.12, accent), 0, -0.76, 0));
    e.add(at(box(0.2, 0.24, 0.11, dark, { r: 0.04 }), 0, -0.92, 0));
    const tool = s > 0 ? lTool : rTool; if (tool) e.add(at(tool, 0, -1.05, 0.06));
    for (let i = 0; i < 4; i++) e.add(at(cap(0.026, 0.15, dark, { w: 0.01 }), -0.075 + i * 0.05, -1.13, 0.01, -0.15));
    e.add(at(cap(0.03, 0.12, dark, { w: 0.01 }), s * -0.13, -0.95, 0.05, -0.3, 0, s * -0.4));
  };
  arm(1, lS, lE); arm(-1, rS, rE);
  if (wheels) { g.add(at(cyl(0.2, 0.26, 1.7, dark), 0, 1.65, 0), at(lathe([[0, 0], [0.85, 0], [0.95, 0.12], [0.9, 0.5], [0.45, 0.78], [0, 0.82]], body), 0, 0.12, 0), at(tor(0.93, 0.03, accent, { glow: 0.9, line: false }), 0, 0.36, 0, Math.PI / 2)); return g; }
  const leg = (s, H, K) => {
    const a = at(G(), s * 0.3, -0.12, 0, H[0], 0, H[1]); hip.add(a);
    a.add(sph(0.23, dark), at(cap(0.205, 0.62, body), 0, -0.56, 0));
    const k = at(G(), 0, -1.14, 0, K); a.add(k);
    k.add(at(cyl(0.2, 0.2, 0.38, dark), 0, 0, 0, 0, 0, Math.PI / 2), at(cyl(0.11, 0.11, 0.4, accent), 0, 0, 0, 0, 0, Math.PI / 2), at(cap(0.16, 0.6, body), 0, -0.55, 0.01), at(cyl(0.11, 0.11, 0.2, dark), 0, -1.06, 0));
    k.add(at(profile([[-0.26, 0], [0.5, 0], [0.5, 0.08], [0.12, 0.24], [-0.26, 0.24]], 0.3, dark, { bevel: 0.05 }), 0, -1.36, 0, -H[0] - K));
    if (skates) [-0.2, 0.42].forEach((z) => k.add(at(cyl(0.2, 0.2, 0.36, accent), 0, -1.42, z, 0, 0, Math.PI / 2), at(cyl(0.08, 0.08, 0.4, dark), 0, -1.42, z, 0, 0, Math.PI / 2)));
  };
  leg(1, lH, lK); leg(-1, rH, rK);
  return g;
}

export function dog({ body = '#e9ebf0', dark = '#2a2d3f', accent = '#7ff0c8', pitch = 0, legs = [[0.5, -1], [0.5, -1], [0.5, -1], [0.5, -1]] } = {}) {
  const g = G(), b = at(G(), 0, 1.55, 0, pitch); g.add(b);
  b.add(box(0.95, 0.52, 2.3, body, { r: 0.18 }), at(box(0.7, 0.16, 1.5, dark, { r: 0.06 }), 0, 0.31, -0.1), at(cyl(0.2, 0.22, 0.22, dark), 0, 0.46, 0.62), at(box(0.7, 0.42, 0.42, dark, { r: 0.14 }), 0, 0.06, 1.3), at(box(0.46, 0.05, 0.04, accent, { glow: 1, line: false, r: 0.01 }), 0, 0.12, 1.53));
  [[-0.62, 0.85], [0.62, 0.85], [-0.62, -0.85], [0.62, -0.85]].forEach(([x, z], i) => {
    const [h, k] = legs[i], a = at(G(), x, -0.06, z, h); b.add(a);
    a.add(at(cyl(0.29, 0.29, 0.3, dark), 0, 0, 0, 0, 0, Math.PI / 2), at(cyl(0.13, 0.13, 0.34, accent), 0, 0, 0, 0, 0, Math.PI / 2), at(box(0.2, 0.95, 0.32, body, { r: 0.09 }), 0, -0.45, 0));
    const s = at(G(), 0, -0.86, 0, k); a.add(s);
    s.add(at(cyl(0.14, 0.14, 0.26, dark), 0, 0, 0, 0, 0, Math.PI / 2), at(cap(0.075, 0.72, dark), 0, -0.42, 0), at(sph(0.13, '#111'), 0, -0.84, 0));
  });
  return g;
}

export function arm({ body = '#ff8a2a', dark = '#2a2d3f', accent = '#7ff0c8', a = [0, 0.35, 1.1, 0.7], tool = 'grip' } = {}) {
  const g = G(at(cyl(1, 1.1, 0.35, dark), 0, 0.17, 0));
  const t = at(G(), 0, 0.35, 0, 0, a[0]); g.add(t);
  t.add(at(cyl(0.72, 0.8, 0.6, body), 0, 0.3, 0), at(box(1, 0.9, 0.9, body, { r: 0.2 }), 0, 0.85, 0));
  const s = at(G(), 0, 1.1, 0, a[1]); t.add(s);
  s.add(at(cyl(0.48, 0.48, 1.3, dark), 0, 0, 0, 0, 0, Math.PI / 2), at(profile([[-0.38, 0], [0.38, 0], [0.26, 2.4], [-0.26, 2.4]], 0.6, body, { bevel: 0.12 })));
  const e = at(G(), 0, 2.45, 0, a[2]); s.add(e);
  e.add(at(cyl(0.4, 0.4, 1, dark), 0, 0, 0, 0, 0, Math.PI / 2), at(box(0.62, 0.8, 0.7, body, { r: 0.16 }), 0, 0.2, 0), at(cyl(0.2, 0.3, 1.8, body), 0, 1.35, 0), at(tube([V(0.35, -0.2, -0.1), V(0.55, 0.6, -0.35), V(0.3, 1.7, -0.25)], 0.06, dark)));
  const w = at(G(), 0, 2.3, 0, a[3]); e.add(w);
  w.add(at(cyl(0.22, 0.22, 0.5, dark), 0, 0, 0, 0, 0, Math.PI / 2), at(cyl(0.17, 0.2, 0.4, body), 0, 0.3, 0), at(cyl(0.22, 0.22, 0.1, accent), 0, 0.54, 0));
  if (tool === 'grip') w.add(at(box(0.66, 0.16, 0.3, dark), 0, 0.68, 0), at(box(0.1, 0.5, 0.24, dark, { r: 0.03 }), 0.26, 0.98, 0), at(box(0.1, 0.5, 0.24, dark, { r: 0.03 }), -0.26, 0.98, 0));
  return g;
}

export function amr({ body = '#eef0f5', dark = '#2a2d3f', accent = '#7ff0c8', load = true } = {}) {
  const g = G(at(box(1.9, 0.5, 2.7, body, { r: 0.22 }), 0, 0.5, 0), at(box(1.94, 0.12, 2.74, accent, { glow: 0.6, r: 0.06 }), 0, 0.42, 0), at(box(1.6, 0.1, 2.2, dark), 0, 0.8, 0), at(cyl(0.2, 0.22, 0.2, dark), 0.6, 0.93, 1.15));
  [-0.85, 0.85].forEach((x) => [-0.8, 0.8].forEach((z) => g.add(at(cyl(0.27, 0.27, 0.2, dark), x, 0.27, z, 0, 0, Math.PI / 2))));
  if (load) g.add(at(box(1.1, 0.8, 1, '#d9a066', { r: 0.03 }), 0, 1.25, -0.45), at(box(0.2, 0.82, 1.02, '#f1d3a5', { r: 0.02, line: false }), 0, 1.25, -0.45), at(box(0.8, 0.5, 0.7, '#e3b07a', { r: 0.03 }), 0.1, 1.1, 0.55));
  return g;
}
export function server({ body = '#f4f5f8', dark = '#2a2d3f', accent = '#ffb347' } = {}) { // tray delivery robot
  const g = G(at(lathe([[0, 0], [0.9, 0], [1, 0.1], [0.98, 0.5], [0.85, 0.62], [0, 0.62]], body), 0, 0.12, 0), at(tor(0.99, 0.035, accent, { glow: 0.8, line: false }), 0, 0.42, 0, Math.PI / 2));
  [-0.78, 0.78].forEach((x) => g.add(at(box(0.14, 2.9, 0.5, body, { r: 0.06 }), x, 2.1, -0.2)));
  [1.25, 2.05, 2.85].forEach((y, i) => { const t = cyl(0.84, 0.78, 0.1, dark); t.scale.z = 0.86; g.add(at(t, 0, y, 0.05)); if (i < 3) g.add(at(lathe([[0, 0], [0.18, 0], [0.34, 0.2], [0.31, 0.2], [0.16, 0.05], [0, 0.05]], ['#fff', accent, '#8fd3ff'][i], { double: true }), -0.25 + i * 0.22, y + 0.06, 0.15)); });
  g.add(at(box(1.75, 0.3, 0.72, body, { r: 0.12 }), 0, 3.6, -0.18), at(box(1.35, 0.86, 0.2, body, { r: 0.16 }), 0, 4.12, 0, -0.15), at(box(1.18, 0.68, 0.06, '#0c0f1c', { r: 0.03, rough: 0.2 }), 0, 4.13, 0.1, -0.15));
  [-0.26, 0.26].forEach((x) => g.add(at(cap(0.05, 0.1, accent, { glow: 1, line: false }), x, 4.15, 0.14, -0.15)));
  return g;
}
export function scrubber({ body = '#f4f5f8', dark = '#2a2d3f', accent = '#5ab8ff' } = {}) {
  const g = G(profile([[-1.2, 0.35], [1.15, 0.35], [1.3, 0.8], [1.05, 1.75], [0.55, 2.35], [-0.95, 2.35], [-1.25, 1.9]], 1.7, body, { bevel: 0.22 }), at(box(1.1, 0.62, 0.08, '#0c0f1c', { r: 0.04 }), 0, 2.2, 0.98, -0.69), at(cap(0.05, 0.1, accent, { glow: 1, line: false }), -0.22, 2.24, 1.03, -0.69), at(cap(0.05, 0.1, accent, { glow: 1, line: false }), 0.22, 2.24, 1.03, -0.69), at(box(1.2, 0.7, 0.05, body, { r: 0.02 }), 0, 1.12, 1.45, -0.26), at(box(1.92, 0.26, 0.5, dark), 0, 0.32, 1.2), at(box(1.94, 0.1, 1.7, accent, { glow: 0.5 }), 0, 1.0, -0.05), at(box(2.2, 0.16, 0.2, dark), 0, 0.2, -1.35), at(cyl(0.22, 0.24, 0.2, dark), 0, 2.46, 0.1));
  [-0.55, 0.55].forEach((x) => g.add(at(cyl(0.5, 0.56, 0.2, accent), x, 0.16, 1.1)));
  [-0.86, 0.86].forEach((x) => g.add(at(cyl(0.38, 0.38, 0.24, dark), x, 0.38, -0.6, 0, 0, Math.PI / 2)));
  return g;
}

// Five-finger robot hand. Fingers point to +y, palm faces +z. curl: per finger [base, middle, tip] (index first);
// thumb: [swing across the palm, base, middle, tip]; side: 1 = thumb on +x, -1 = thumb on -x.
export function hand({ body = '#f4f5f8', dark = '#2a2d3f', accent = '#7ff0c8', pad = '#ff9d6b', curl = [], thumb = [0.5, 0.2, 0.2, 0.2], side = 1, fingers = 4, slim = 1, spread = 0.06, motors = false, wrist = 1 } = {}) {
  const g = G(), W = fingers === 4 ? 1.72 : 1.72 - (4 - fingers) * 0.3;
  g.add(at(box(W, 1.75, 0.5, body, { r: 0.2 }), 0, 0.95, 0), at(box(W * 0.74, 1.05, 0.08, dark, { r: 0.04 }), 0, 0.95, 0.25), at(box(W * 0.8, 1.2, 0.08, dark, { r: 0.04 }), 0, 0.95, -0.25));
  for (let i = 0; i < 3; i++) g.add(at(box(W * 0.62, 0.2, 0.05, pad, { r: 0.02 }), 0, 0.6 + i * 0.34, 0.3));
  if (motors) for (let i = 0; i < fingers; i++) g.add(at(cyl(0.12, 0.12, 0.85, accent), (i - (fingers - 1) / 2) * (W * 0.72 / Math.max(fingers - 1, 1)), 0.95, -0.36), at(cyl(0.06, 0.06, 1.15, '#ffd166'), (i - (fingers - 1) / 2) * (W * 0.72 / Math.max(fingers - 1, 1)), 1, -0.36));
  if (wrist) g.add(at(cyl(0.42, 0.46, 0.3, dark), 0, -0.02, 0), at(cyl(0.48, 0.48, 0.09, accent), 0, -0.2, 0), at(cyl(0.44, 0.5, wrist, body), 0, -0.24 - wrist / 2, 0));
  const chain = (c, L, r) => {
    let root = G(), cur = root;
    [0.82, 0.56, 0.46].forEach((l0, i) => {
      const l = l0 * L, j = at(G(), 0, i ? [0.82, 0.56][i - 1] * L : 0, 0, c[i] ?? 0.12); cur.add(j); cur = j;
      j.add(at(cyl(r * 1.05, r * 1.05, r * 2.2, dark), 0, 0, 0, 0, 0, Math.PI / 2), at(cyl(r * 0.5, r * 0.5, r * 2.42, accent), 0, 0, 0, 0, 0, Math.PI / 2));
      if (i < 2) j.add(at(box(r * 1.75, l * 0.72, r * 1.7, body, { r: r * 0.45 }), 0, l * 0.5, 0), at(box(r * 1.1, l * 0.42, 0.05, pad, { r: 0.02 }), 0, l * 0.5, r * 0.88));
      else j.add(at(cap(r * 0.86, l * 0.55, body), 0, l * 0.52, 0), at(cap(r * 0.62, l * 0.4, pad, { w: 0.01 }), 0, l * 0.55, r * 0.38));
    });
    return root;
  };
  const Ls = [0.95, 1.06, 0.98, 0.78];
  for (let i = 0; i < fingers; i++) { const t = (fingers - 1) / 2 - i; g.add(at(chain(curl[i] ?? [0.12, 0.15, 0.1], Ls[i], 0.175 * slim), side * t * 0.43, 1.9 - Math.abs(t) * 0.05, 0, 0, 0, -side * t * spread)); }
  if (thumb) { const b = at(G(), side * (W / 2 - 0.06), 0.55, 0.08, 0, 0, -side * 0.85); const o = at(G(), 0, 0, 0, 0, -side * thumb[0], 0); b.add(sph(0.27, dark), o); o.add(chain(thumb.slice(1), 0.98, 0.19 * slim)); g.add(b); }
  return g;
}
// Turn an object so that its +y points along `up` and its +z towards `front`
export function aim(o, up, front) { const y = V(...up).normalize(), x = new THREE.Vector3().crossVectors(y, V(...front)).normalize(), z = new THREE.Vector3().crossVectors(x, y); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); return o; }

// Six-wheel sidewalk delivery robot; cargo: open lid with groceries, cap: mortarboard
export function rover({ body = '#ffffff', dark = '#22252e', accent = '#ff7a3d', cap: hat = false, cargo = false } = {}) {
  const g = G(at(box(1.7, 0.95, 2.4, body, { r: 0.32 }), 0, 1.05, 0), at(box(1.74, 0.2, 2.44, dark, { r: 0.1 }), 0, 0.82, 0), at(box(1.1, 0.2, 0.1, '#0c0f1c', { r: 0.05 }), 0, 1.2, 1.2), at(tube([V(-0.6, 1.4, -1), V(-0.62, 2.5, -1.05), V(-0.66, 3.5, -1.15)], 0.03, dark, { line: false })), at(box(0.04, 0.42, 0.62, accent, { r: 0.02 }), -0.65, 3.25, -1.42));
  [-0.35, 0.35].forEach((x) => g.add(at(cyl(0.1, 0.1, 0.06, '#ffe9a8', { glow: 0.8 }), x, 0.82, 1.24, Math.PI / 2)));
  [-0.92, 0.92].forEach((x) => [-0.85, 0, 0.85].forEach((z) => g.add(at(cyl(0.36, 0.36, 0.28, dark), x, 0.36, z, 0, 0, Math.PI / 2), at(cyl(0.18, 0.18, 0.32, accent), x, 0.36, z, 0, 0, Math.PI / 2))));
  if (cargo) { g.add(at(box(1.4, 0.1, 1.9, dark), 0, 1.5, 0), at(box(1.6, 0.16, 2.1, body, { r: 0.08 }), 0, 2.2, -1.25, -1.25), at(cap(0.14, 1.1, '#e0a050'), -0.35, 2.1, 0.1, 0.2, 0, 0.25), at(cap(0.14, 1.0, '#d08a3c'), -0.05, 2.1, -0.3, -0.2, 0, -0.1), at(cyl(0.1, 0.1, 1.1, '#f3f7e6'), 0.4, 2, 0.2, 0, 0, -0.25)); for (let i = 0; i < 5; i++) g.add(at(box(0.14, 0.9, 0.04, '#3f9b45', { r: 0.02 }), 0.6 + (i - 2) * 0.09, 2.8, 0.2, 0, i, -0.25 - (i - 2) * 0.16)); [['#e8392f', 0.45, 0.65], ['#ffc72e', 0.02, 0.7], ['#e8392f', -0.42, 0.7], ['#6abf3a', 0.25, -0.5]].forEach(([c, x, z]) => g.add(at(sph(0.24, c), x, 1.72, z))); }
  if (hat) g.add(at(cyl(0.5, 0.56, 0.36, dark), 0, 1.68, 0.1), at(box(1.5, 0.08, 1.5, dark, { r: 0.02 }), 0, 1.9, 0.1, 0, 0.78), at(tube([V(0, 1.96, 0.1), V(0.7, 1.98, 0.5), V(0.85, 1.5, 0.62)], 0.03, accent)), at(cyl(0.05, 0.11, 0.3, accent), 0.85, 1.38, 0.62));
  return g;
}
export function person({ coat = '#ff7a3d', legs = '#2a3350', skin = '#e8b48c', hair = '#4a2c1c', lS = [0, 0, 0.15], rS = [0, 0, -0.15], lE = -0.3, rE = -0.3, sit = false, bun = false } = {}) {
  const g = G(), t = at(G(), 0, sit ? 1.5 : 2.1, 0); g.add(t);
  if (sit) [-0.26, 0.26].forEach((x) => g.add(at(cap(0.24, 0.9, legs), x, 1.45, 0.5, Math.PI / 2), at(cap(0.2, 0.8, legs), x, 0.75, 1.05)));
  else [-0.26, 0.26].forEach((x) => g.add(at(cap(0.22, 1.35, legs), x, 1.1, 0), at(box(0.36, 0.22, 0.62, '#2a1a16'), x, 0.12, 0.1)));
  t.add(at(solid(new THREE.CylinderGeometry(0.46, 0.62, 1.5, 32), coat), 0, 0.7, 0), at(sph(0.47, coat), 0, 1.42, 0), at(cyl(0.16, 0.16, 0.3, skin), 0, 1.86, 0), at(sph(0.42, skin), 0, 2.28, 0));
  const h = solid(new THREE.SphereGeometry(0.46, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.55), hair, { double: true }); t.add(at(h, 0, 2.34, -0.06, -0.45)); if (bun) t.add(at(sph(0.2, hair), 0, 2.72, -0.32));
  [-0.15, 0.15].forEach((x) => t.add(at(sph(0.045, '#1a1020', { line: false }), x, 2.3, 0.4))); t.add(at(sph(0.06, skin), 0, 2.2, 0.43));
  [[1, lS, lE], [-1, rS, rE]].forEach(([s, S, E]) => { const a = at(G(), s * 0.5, 1.4, 0, ...S), e = at(G(), 0, -0.75, 0, E); a.add(at(cap(0.17, 0.55, coat), 0, -0.38, 0), e); e.add(at(cap(0.15, 0.45, coat), 0, -0.32, 0), at(sph(0.16, skin), 0, -0.72, 0)); t.add(a); });
  return g;
}

// Only the head of the humanoid, and a generic car
export function robotHead({ body = '#eef0f5', dark = '#2a2d3f', accent = '#7ff0c8' } = {}) { return G(cap(0.29, 0.2, body), at(cap(0.262, 0.16, '#0c0f1c', { rough: 0.15 }), 0, 0.02, 0.075), at(box(0.3, 0.035, 0.03, accent, { glow: 1, line: false, r: 0.01 }), 0, 0.06, 0.345), ...[-1, 1].map((s) => at(cyl(0.12, 0.12, 0.08, dark), s * 0.29, 0, 0, 0, 0, Math.PI / 2))); }
export function car(c, wheels = true) {
  const g = G(profile([[-2.7, 0.5], [2.6, 0.5], [2.75, 0.95], [2.5, 1.35], [1.35, 1.55], [0.35, 2.25], [-1.35, 2.3], [-2.3, 1.7], [-2.75, 1.5], [-2.8, 0.9]], 2.2, c, { bevel: 0.16 }), at(profile([[1.0, 1.62], [0.22, 2.12], [-1.25, 2.16], [-1.95, 1.65]], 2.42, '#1b2c40', { bevel: 0.05 })));
  if (wheels) [-1.65, 1.7].forEach((z) => [-1, 1].forEach((s) => g.add(at(cyl(0.58, 0.58, 0.24, '#1b2c40'), s * 1.24, 0.62, z, 0, 0, Math.PI / 2), at(cyl(0.3, 0.3, 0.28, '#dfe6ee'), s * 1.24, 0.62, z, 0, 0, Math.PI / 2))));
  return g;
}
// Flat facets from corner points (paper folding): [[a, b, c], …]
export function facets(tris, c, o = {}) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(tris.flat(2), 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.35, roughness: 0.7, side: THREE.DoubleSide, flatShading: true })); m.castShadow = m.receiveShadow = true; return G(m, new THREE.LineSegments(new THREE.EdgesGeometry(g, 1), new THREE.LineBasicMaterial({ color: o.ink ?? style.ink }))); }
export const ext = (pts, d, c, o = {}) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b))), { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return solid(g, c, o); };

/* ---------- scenery ---------- */
export function tower(w, h, d, wall, lit, seed = 1, p = 0.4) { const r = rng(seed * 97 + 3), t = canvasTex(128, 256, (c) => { c.fillStyle = wall; c.fillRect(0, 0, 128, 256); for (let y = 6; y < 250; y += 14) for (let x = 6; x < 120; x += 15) if (r() < p) { c.fillStyle = lit[(r() * lit.length) | 0]; c.fillRect(x, y, 9, 8); } }); const b = box(w, h, d, wall, { r: 0 }); b.children[0].material = new THREE.MeshStandardMaterial({ map: t, emissive: '#fff', emissiveMap: t, emissiveIntensity: 0.6 }); return b; }
export function star(r, c, o = {}) { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.42 : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } const g = new THREE.ExtrudeGeometry(s, { depth: r * 0.25, bevelEnabled: true, bevelSize: r * 0.06, bevelThickness: r * 0.06, bevelSegments: 2 }); g.translate(0, 0, -r * 0.12); return solid(g, c, o); }
export function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
// Real grass: one thin blade per instance. h(x,z) → blade height (0 = none), col(x,z) → [hue, sat, light]
export function grass(x0, x1, z0, z1, n, h, col, bw = 0.05) {
  const geo = new THREE.ConeGeometry(bw, 1, 3); geo.translate(0, 0.5, 0);
  const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.9 }), n), r = rng(7), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
  let k = 0;
  for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0), hh = h(x, z); if (!hh) continue; e.set((r() - 0.5) * 0.7, r() * 6, (r() - 0.5) * 0.7); m.compose(V(x, 0, z), q.setFromEuler(e), V(1, hh * (0.75 + r() * 0.5), 1)); im.setMatrixAt(k, m); const [a, b, l] = col(x, z); c.setHSL(a + (r() - 0.5) * 0.02, b, l + (r() - 0.5) * 0.07); im.setColorAt(k, c); k++; }
  im.count = k; im.receiveShadow = true; im.castShadow = false; return im;
}
export function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
export function panel(w, h, tex, o = {}) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), o.lit ? new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }) : new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: !o.alpha, side: THREE.DoubleSide })); m.receiveShadow = !!o.lit; return m; }
export function glowLine(pts, r, c, op = 1) { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, r, 8), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op })); return m; }
