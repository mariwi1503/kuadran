/**
 * The 3D hero, ported from build(T) in design/pages/Main.dc.html. Only the timing of the opening differs:
 * the closed logo rests for HOLD ms, and pointing at it or choosing an app opens it at once, and faster.
 * Written for Three.js 0.160.0. Do not upgrade without comparing the result with the design.
 * Quadrants: 0 Mobile Apps, 1 Web Apps, 2 Desktop Apps, 3 Custom Apps.
 */
import * as T from 'three';

const D = '#3b3b3b', R = '#be3826';
const HOLD = 1500; // rest before the logo opens by itself, in ms
const HURRY = 1.6; // speed of the opening once the visitor asks for it

/**
 * @param {HTMLCanvasElement} cv
 * @param {HTMLElement} stage
 * @param {{ active: number, hurry: boolean, onChoose: (i: number) => void, onLost: () => void }} options
 */
export function buildHero(cv, stage, { active, hurry, onChoose, onLost }) {
  let act = active, dead = false;
  const gl = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap;
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.1, 100);
  // studio reflections: a dark room with softboxes, so the gloss matches the other 3D pictures
  const room = new T.Scene(), pm = new T.PMREMGenerator(gl);
  room.add(new T.Mesh(new T.BoxGeometry(20, 20, 20), new T.MeshBasicMaterial({ color: 0x1c1b1a, side: T.BackSide })));
  const soft = document.createElement('canvas'); soft.width = soft.height = 128; const p2 = soft.getContext('2d'), im = p2.createImageData(128, 128);
  for (let i = 0; i < 16384; i++) { const u = (i % 128 + 0.5) / 128, v = ((i >> 7) + 0.5) / 128, e = (t) => { t = Math.min(1, Math.min(t, 1 - t) / 0.42); return t * t * (3 - 2 * t); }; im.data.fill(255 * e(u) * e(v), i * 4, i * 4 + 3); im.data[i * 4 + 3] = 255; }
  p2.putImageData(im, 0, 0); const glow = new T.CanvasTexture(soft);
  // x, y, z, width, height, brightness, turn. The first three sit where the camera sees them mirrored in the tops
  [[2.35, 6.2, -7.4, 0.95, 13, 4.2, 0.95], [3.75, 6.3, -6.7, 0.42, 13, 3, 0.95], [0.9, 9.7, -0.6, 1.1, 12, 2.2, 0.9], [-9, 2.4, 5, 5, 8, 4.5, 0.2], [2, 1.6, 9.5, 10, 2.6, 4, 0], [9, 3, 3, 3, 9, 7, 0]].forEach(([x, y, z, w, h, k, a]) => {
    const b = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: glow, color: new T.Color(k, k * 0.985, k * 0.96), side: T.DoubleSide, blending: T.AdditiveBlending, depthWrite: false })); b.position.set(x, y, z); b.lookAt(0, 0, 0); b.rotateZ(a); room.add(b);
  });
  const env = pm.fromScene(room, 0); sc.environment = env.texture; pm.dispose();
  sc.add(new T.HemisphereLight(0xffffff, 0x8a8580, 0.6));
  const sun = new T.DirectionalLight(0xffffff, 1.95);
  sun.position.set(-4.5, 8, 3.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: 1, far: 20 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sun.shadow.radius = 5; sc.add(sun);
  const fl = new T.Mesh(new T.PlaneGeometry(30, 30), new T.ShadowMaterial({ opacity: 0.55 }));
  fl.rotation.x = -Math.PI / 2; fl.position.y = -0.02; fl.receiveShadow = true; sc.add(fl);

  const L = 2.25, H = 0.17, S = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  const cDark = new T.Color(D), cRed = new T.Color(R), cW = new T.Color('#f6f6f3');
  const std = (c, r, m) => new T.MeshPhysicalMaterial({ color: c, roughness: r || 0.3, metalness: m || 0, clearcoat: 1, clearcoatRoughness: 0.05 });
  const white = std('#f6f6f3'), grey = std('#c4c4bf', 0.3, 0.6);
  const hit = [];
  const Q = S.map(([sx, sz], q) => {
    const g = new T.Group(); sc.add(g);
    const sh = new T.Shape(); const b = 0.022;
    sh.moveTo(sx * b, -sz * b); sh.lineTo(sx * (L - b * 2.4), -sz * b); sh.lineTo(sx * b, -sz * (L - b * 2.4)); sh.closePath();
    const geo = new T.ExtrudeGeometry(sh, { depth: H - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3 });
    geo.rotateX(-Math.PI / 2); geo.translate(0, b, 0);
    const skin = std(D, 0.4, 0.12), acc = std(R, 0.4);
    const slabs = [skin, white, skin].map((m) => { const o = new T.Mesh(geo, m); o.castShadow = o.receiveShadow = true; o.userData.q = q; g.add(o); hit.push(o); return o; });
    const top = new T.Group(); g.add(top);
    const put = (geom, m, u, v, y) => { const o = new T.Mesh(geom, m); o.position.set(sx * u, y, sz * v); o.castShadow = o.receiveShadow = true; o.userData.q = q; top.add(o); hit.push(o); return o; };
    const box = (u, v, w, d, h, m, y) => put(new T.BoxGeometry(w, h, d), m || white, u, v, (y || 0) + h / 2);
    const flat = (u, v, w, d, m) => box(u, v, w, d, 0.012, m || grey);
    // ---- app models. Screens face the camera; every UI piece is a real raised part
    const ink = std('#141414', 0.3), hot = std(R, 0.36), pale = std('#d9d9d4', 0.4), mid = std('#85857f', 0.4), lit = std('#f6f6f3', 0.3), AZ = -0.42;
    lit.emissive = new T.Color('#f6f6f3'); lit.emissiveIntensity = 0.3; hot.emissive = new T.Color(R); hot.emissiveIntensity = 0.22; // screens glow a little
    const rr = (w, h, r, d) => {
      r = Math.min(r, w / 2 - 0.001, h / 2 - 0.001); const s = new T.Shape(), x = w / 2, y = h / 2, bv = Math.min(0.006, d / 3);
      s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2);
      s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
      const e = new T.ExtrudeGeometry(s, { depth: d - bv * 2, bevelEnabled: true, bevelSize: bv, bevelOffset: -bv, bevelThickness: bv, bevelSegments: 2, curveSegments: 6 }); e.translate(0, 0, bv); return e;
    };
    const stand = (u, v, y, turn, lean, k) => {
      const h = new T.Group(); h.position.set(sx * u, y, sz * v); h.rotation.order = 'YXZ'; h.rotation.set(lean || 0, turn, 0); h.scale.setScalar(k || 1); top.add(h);
      const add = (geom, m, x, yy, z, spin) => { const o = new T.Mesh(geom, m); o.position.set(x, yy, z || 0); if (spin) o.rotation.z = spin; o.castShadow = o.receiveShadow = true; o.userData.q = q; h.add(o); hit.push(o); return o; };
      // x, y = lower left corner
      add.t = (x, y2, w, hh, m, z, d, r) => add(rr(w, hh, r === undefined ? 0.014 : r, d || 0.02), m, x + w / 2, y2 + hh / 2, z);
      add.b = (w, hh, d, m, x, yy, z) => add(new T.BoxGeometry(w, hh, d), m, x, yy, z);
      add.code = (x, yy, s, m, z) => { const l = s * 0.62, c = (px, py, a) => add(rr(l, s * 0.17, s * 0.05, 0.03), m, px, py, z, a); c(x - s, yy + s * 0.2, 0.72); c(x - s, yy - s * 0.2, -0.72); c(x + s, yy + s * 0.2, -0.72); c(x + s, yy - s * 0.2, 0.72); add(rr(s * 1.15, s * 0.17, s * 0.05, 0.03), m, x, yy, z, 1.2); };
      return add;
    };
    const phone = (u, v, y, k, turn, kind) => {
      const a = stand(u, v, y, turn, -0.1, k), z = 0.052;
      a.t(-0.35, 0, 0.7, 1.4, grey, -0.045, 0.08, 0.11); a.t(-0.33, 0.02, 0.66, 1.36, ink, 0.025, 0.02, 0.095); a.t(-0.295, 0.055, 0.59, 1.29, lit, 0.042, 0.01, 0.07);
      if (kind) {
        a.t(-0.295, 0.055, 0.59, 1.29, hot, 0.046, 0.01, 0.07);
        for (let i = 0; i < 9; i++) a.t(-0.23 + (i % 3) * 0.165, 1.08 - ((i / 3) | 0) * 0.2, 0.13, 0.13, i === 4 ? ink : lit, z, 0.035, 0.035);
        a.t(-0.23, 0.13, 0.46, 0.17, white, z, 0.025, 0.05); a.t(-0.18, 0.2, 0.2, 0.035, mid, z + 0.02, 0.012);
      } else {
        a.t(-0.295, 0.98, 0.59, 0.365, hot, z, 0.014, 0.07); a.t(-0.23, 1.2, 0.2, 0.04, white, z + 0.01, 0.014); a.t(-0.23, 1.06, 0.34, 0.085, white, z + 0.01, 0.016);
        [0.16, 0.24, 0.2, 0.33, 0.28].forEach((h2, i) => a.t(-0.235 + i * 0.1, 0.62, 0.065, h2, i === 3 ? hot : ink, z, 0.05));
        [0.47, 0.32].forEach((yy, i) => { a.t(-0.24, yy, 0.48, 0.115, pale, z, 0.018, 0.02); add45(a, -0.18, yy + 0.058, 0.055, i ? ink : hot, z + 0.016); a.t(-0.11, yy + 0.064, 0.24, 0.022, mid, z + 0.016, 0.01); a.t(-0.11, yy + 0.026, 0.15, 0.022, mid, z + 0.016, 0.01); });
        [-0.2, -0.067, 0.067, 0.2].forEach((x, i) => a.t(x - 0.035, 0.12, 0.07, 0.07, i === 1 ? hot : mid, z, 0.02, 0.035));
      }
      a.t(-0.08, 1.29, 0.16, 0.03, ink, z + 0.012, 0.01, 0.015);
    };
    const add45 = (a, x, y, s, m, z) => a(rr(s, s, 0.004, 0.02), m, x, y, z, Math.PI / 4);
    const home = (u, v, s, m) => { box(u, v, 0.27 * s, 0.21 * s, 0.15 * s); const r = new T.Shape(); r.moveTo(-0.13 * s, 0); r.lineTo(0.13 * s, 0); r.lineTo(0, 0.12 * s); r.closePath(); const rg = new T.ExtrudeGeometry(r, { depth: 0.31 * s, bevelEnabled: false }); rg.translate(0, 0, -0.155 * s); rg.rotateY(Math.PI / 2); put(rg, m, u, v, 0.15 * s); };
    if (q === 0) { // mobile apps, with a pinch of housing
      phone(0.52, 0.62, 0, 1.12, AZ + 0.08); phone(1.17, 0.42, 0, 0.8, AZ - 0.14, 1);
      home(1.62, 0.2, 0.95, acc); home(1.9, 0.14, 0.7, grey); home(0.24, 0.2, 0.8, acc);
      const pin = stand(0.72, 0.17, 0, AZ); pin(new T.ConeGeometry(0.06, 0.16, 24).rotateX(Math.PI), hot, 0, 0.08, 0); pin(new T.SphereGeometry(0.085, 28, 18), hot, 0, 0.2, 0); pin(new T.SphereGeometry(0.036, 18, 12), white, 0, 0.205, 0.062);
    } else if (q === 1) { // web apps, with a pinch of logistics
      const a = stand(0.74, 0.98, 0.05, AZ + 0.06, -0.08, 1.1), z = 0.032;
      a.b(0.5, 0.05, 0.26, grey, 0, -0.025, 0);
      a.t(-0.75, 0, 1.5, 1.08, grey, -0.035, 0.05, 0.05); a.t(-0.73, 0.02, 1.46, 1.04, lit, 0.012, 0.02, 0.04); a.t(-0.73, 0.9, 1.46, 0.16, ink, z - 0.004, 0.016, 0.03);
      [hot, pale, pale].forEach((m, i) => a.t(-0.68 + i * 0.075, 0.955, 0.05, 0.05, m, z + 0.01, 0.016, 0.025)); a.t(-0.4, 0.945, 0.86, 0.07, white, z + 0.01, 0.012, 0.035); a.t(-0.36, 0.97, 0.3, 0.02, mid, z + 0.02, 0.008);
      a.t(-0.7, 0.05, 0.27, 0.82, pale, z, 0.012); [0.75, 0.64, 0.53, 0.42].forEach((y, i) => a.t(-0.67, y, 0.21, 0.065, i ? white : hot, z + 0.01, 0.014));
      [-0.38, -0.02, 0.34].forEach((x, i) => { a.t(x, 0.66, 0.33, 0.2, i === 1 ? hot : ink, z, 0.03, 0.02); a.t(x + 0.04, 0.78, 0.13, 0.025, white, z + 0.028, 0.008); a.t(x + 0.04, 0.7, 0.2, 0.05, white, z + 0.028, 0.008); });
      a.t(-0.38, 0.06, 0.69, 0.55, pale, z, 0.01); [0.14, 0.26, 0.2, 0.34, 0.28, 0.44].forEach((h, i) => a.t(-0.34 + i * 0.108, 0.09, 0.07, h, i === 5 ? hot : ink, z + 0.008, 0.07));
      a.t(0.34, 0.06, 0.33, 0.55, pale, z, 0.01); a(new T.TorusGeometry(0.095, 0.034, 14, 40), ink, 0.505, 0.42, z + 0.03); a(new T.TorusGeometry(0.095, 0.036, 14, 28, 2.3), hot, 0.505, 0.42, z + 0.034); [0.2, 0.13].forEach((y) => a.t(0.39, y, 0.23, 0.03, mid, z + 0.01, 0.01));
      box(0.32, 0.24, 0.36, 0.15, 0.19, white, 0.045); box(0.58, 0.24, 0.12, 0.14, 0.15, acc, 0.045); [0.22, 0.42, 0.58].forEach((u) => box(u, 0.24, 0.06, 0.17, 0.06, ink));
      box(1.72, 0.17, 0.28, 0.13, 0.13, acc); box(1.7, 0.17, 0.28, 0.13, 0.13, white, 0.135); box(1.42, 0.2, 0.2, 0.13, 0.13, grey);
    } else if (q === 2) { // desktop apps, with a pinch of public service
      const a = stand(0.8, 0.52, 0, AZ, 0, 1.04), z = 0.032;
      a.b(0.46, 0.03, 0.26, grey, 0, 0.015, -0.02); a.b(0.12, 0.2, 0.05, grey, 0, 0.12, -0.05);
      a.t(-0.66, 0.2, 1.32, 0.86, grey, -0.05, 0.06, 0.04); a.t(-0.645, 0.215, 1.29, 0.83, ink, 0.005, 0.016, 0.03); a.t(-0.61, 0.25, 1.22, 0.76, lit, 0.018, 0.014, 0.012);
      a.t(-0.61, 0.93, 1.22, 0.08, hot, z, 0.012, 0.008); [0.4, 0.48, 0.56].forEach((x) => a.t(x - 0.02, 0.952, 0.036, 0.036, white, z + 0.01, 0.01, 0.006)); a.t(-0.57, 0.958, 0.26, 0.026, white, z + 0.01, 0.01);
      for (let i = 0; i < 6; i++) a.t(-0.57 + i * 0.1, 0.83, 0.065, 0.065, i === 0 ? hot : pale, z, 0.02, 0.012);
      for (let r = 0; r < 5; r++) { a.t(-0.57, 0.71 - r * 0.092, 0.66, 0.07, r === 0 ? ink : r === 2 ? hot : pale, z, 0.012, 0.006); [0, 1, 2].forEach((c) => a.t(-0.54 + c * 0.22, 0.735 - r * 0.092, c ? 0.12 : 0.16, 0.02, r === 0 || r === 2 ? white : mid, z + 0.01, 0.008)); }
      a.t(0.15, 0.3, 0.42, 0.48, pale, z, 0.01); [0.18, 0.3, 0.24, 0.38].forEach((h, i) => a.t(0.185 + i * 0.09, 0.325, 0.06, h, i === 3 ? hot : ink, z + 0.008, 0.06));
      const k = stand(0.86, 0.9, 0.012, AZ, -Math.PI / 2 + 0.05); k.t(-0.36, -0.12, 0.72, 0.25, grey, 0, 0.03, 0.03);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) k.t(-0.335 + c * 0.068, 0.055 - r * 0.065, 0.054, 0.05, r === 1 && c === 9 ? hot : white, 0.028, 0.02, 0.008); k.t(-0.15, -0.105, 0.3, 0.035, white, 0.028, 0.018, 0.008);
      const m2 = stand(0.42, 1.12, 0, AZ); m2(new T.SphereGeometry(0.075, 28, 18).scale(0.8, 0.5, 1.25), white, 0, 0.02, 0); m2.b(0.012, 0.03, 0.05, hot, 0, 0.05, 0.04);
      box(0.25, 1.62, 0.36, 0.24, 0.03); for (let i = 0; i < 4; i++) put(new T.CylinderGeometry(0.018, 0.021, 0.18, 14), white, 0.13 + i * 0.08, 1.7, 0.12); box(0.25, 1.58, 0.26, 0.12, 0.18, grey, 0.03); box(0.25, 1.62, 0.34, 0.22, 0.03, white, 0.21);
      const r = new T.Shape(); r.moveTo(-0.18, 0); r.lineTo(0.18, 0); r.lineTo(0, 0.09); r.closePath(); const rg = new T.ExtrudeGeometry(r, { depth: 0.23, bevelEnabled: false }); rg.translate(0, 0, -0.115); put(rg, acc, 0.25, 1.62, 0.24);
      [0.12, 0.2, 0.3].forEach((h, i) => box(1.92 - i * 0.14, 0.14, 0.09, 0.09, h, i === 2 ? acc : white));
    } else { // custom apps: an app being assembled from modules
      const a = stand(0.74, 0.62, 0.035, AZ, -0.08, 0.86), z = 0.026, W = 0.36, Hh = 0.29;
      a.b(0.4, 0.04, 0.24, grey, 0, -0.02, 0);
      a.t(-0.62, 0, 1.24, 1.0, grey, -0.035, 0.05, 0.05); a.t(-0.6, 0.02, 1.2, 0.96, ink, 0.012, 0.016, 0.04);
      const cell = (c, r, m, d) => { a.t(-0.565 + c * 0.385, 0.055 + r * 0.31, W, Hh, m, z, d, 0.03); return [-0.565 + c * 0.385, 0.055 + r * 0.31, z + d]; };
      let p = cell(0, 2, hot, 0.07); a.code(p[0] + W / 2, p[1] + Hh / 2, 0.085, white, p[2] - 0.004);
      p = cell(1, 2, lit, 0.05); [0.19, 0.12, 0.06].forEach((y, i) => a.t(p[0] + 0.05, p[1] + y, 0.25 - i * 0.06, 0.03, i ? mid : ink, p[2] - 0.002, 0.012));
      p = cell(2, 2, grey, 0.06); a(new T.TorusGeometry(0.075, 0.026, 14, 36), hot, p[0] + W / 2, p[1] + Hh / 2, p[2] + 0.008);
      p = cell(0, 1, lit, 0.05); [0.07, 0.13, 0.1, 0.18].forEach((h, i) => a.t(p[0] + 0.05 + i * 0.07, p[1] + 0.05, 0.05, h, i === 3 ? hot : ink, p[2] - 0.002, 0.03));
      a.t(-0.565 + 0.385, 0.365, W, Hh, mid, 0.024, 0.006, 0.03); // the empty socket
      p = cell(2, 1, lit, 0.05); add45(a, p[0] + 0.11, p[1] + Hh / 2, 0.1, hot, p[2] - 0.002); [0.17, 0.09].forEach((y) => a.t(p[0] + 0.2, p[1] + y, 0.12, 0.03, mid, p[2] - 0.002, 0.012));
      p = cell(0, 0, grey, 0.06); a.t(p[0] + 0.05, p[1] + 0.17, 0.26, 0.05, white, p[2] - 0.002, 0.014, 0.02); a.t(p[0] + 0.05, p[1] + 0.07, 0.26, 0.06, ink, p[2] - 0.002, 0.02, 0.02);
      a.t(-0.18, 0.055, 0.745, Hh, lit, z, 0.05, 0.03); a.t(-0.13, 0.22, 0.4, 0.035, ink, z + 0.048, 0.012); a.t(-0.13, 0.15, 0.3, 0.03, mid, z + 0.048, 0.012); a.t(0.3, 0.1, 0.2, 0.09, hot, z + 0.048, 0.025, 0.04);
      const f = stand(0.72, 1.0, 0.12, AZ, -0.35, 0.86); f.t(-0.18, 0, W, Hh, hot, 0, 0.07, 0.03); f.t(-0.13, 0.17, 0.2, 0.035, white, 0.068, 0.012); f.t(-0.13, 0.08, 0.26, 0.05, white, 0.068, 0.012); // the module on its way in
      const g2 = stand(0.24, 1.22, 0.17, AZ, 0); g2(new T.CylinderGeometry(0.12, 0.12, 0.06, 36).rotateX(Math.PI / 2), grey, 0, 0, 0); for (let i = 0; i < 9; i++) { const t = i * Math.PI * 2 / 9; g2(rr(0.055, 0.055, 0.008, 0.06), grey, Math.cos(t) * 0.135, Math.sin(t) * 0.135, -0.03, t); } g2(new T.CylinderGeometry(0.05, 0.05, 0.075, 24).rotateX(Math.PI / 2), hot, 0, 0, 0);
      const s = 0.2; box(1.58, 0.2, s, s, s); box(1.58, 0.2, s, s, s, acc, 0.21); box(1.82, 0.18, s * 0.8, s * 0.8, s * 0.8, grey); box(0.22, 1.58, s, s, s, acc); box(0.2, 1.8, s * 0.7, s * 0.7, s * 0.7);
    }
    return { sx, sz, g, slabs, top, skin, acc, a: q === 3 ? 1 : 0 };
  });

  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let still = mq.matches, t = 0.45, rate = 1, held = true, timer = 0, last = null, raf = 0, px = 0, py = 0, cx = 0, cy = 0, asp = 1, vis = true;
  const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const mix = (a, b, t) => a + (b - a) * t;
  const frame = (now) => {
    raf = 0; if (dead) return;
    if (last === null) { last = now; if (held) timer = window.setTimeout(release, HOLD); }
    const gone = (now - last) / 1000, dt = Math.min(0.05, gone); last = now;
    if (still) t = 9; else if (!held) t += Math.min(0.1, gone) * rate;
    const open = ease((t - 0.45) / 1.5), grow = (i) => ease((t - 1.3 - i * 0.12) / 0.9);
    const f = still ? 1 : 1 - Math.exp(-dt * 7);
    let busy = !held && t < 3.2;
    cx = mix(cx, px, f); cy = mix(cy, py, f);
    if (Math.abs(cx - px) + Math.abs(cy - py) > 0.002) busy = true;
    Q.forEach((q, i) => {
      const to = act === i ? 1 : 0; q.a = mix(q.a, to, f);
      if (Math.abs(q.a - to) > 0.002) busy = true; else q.a = to;
      const shut = i === 3 ? 0.06 : 0, o = mix(shut, 0.13 + q.a * 0.13, open);
      q.g.position.set(q.sx * o, q.a * 0.12 * open, q.sz * o);
      const gap = (0.012 + q.a * 0.17) * open;
      q.slabs.forEach((s, n) => { s.position.y = n * (H + gap); });
      q.top.position.y = 3 * H + 2 * gap;
      const s = Math.max(0.001, grow(i)); q.top.scale.set(1, s, 1); q.top.visible = s > 0.002;
      q.skin.color.copy(cDark).lerp(cRed, q.a); q.acc.color.copy(cRed).lerp(cDark, q.a);
    });
    const el = mix(1.5, 0.66 + cy * 0.07, open), az = mix(0, -0.42 + cx * 0.16, open);
    const dist = mix(11.6, 12.2, open) * Math.max(1, 1.22 / asp), ty = 0.2 * open;
    cam.position.set(Math.sin(az) * Math.cos(el) * dist, ty + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
    cam.lookAt(0, ty, 0);
    gl.render(sc, cam);
    if (busy && vis) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf && vis && !dead) { if (last !== null) last = performance.now(); raf = requestAnimationFrame(frame); } };
  const release = () => { if (!held) return; held = false; clearTimeout(timer); wake(); };
  const openNow = () => { rate = HURRY; release(); };
  if (still) held = false; else if (hurry) openNow();
  const size = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; asp = w / h; gl.setSize(w, h, false); cam.aspect = asp; cam.updateProjectionMatrix(); wake(); };
  const lost = (e) => { e.preventDefault(); dead = true; cancelAnimationFrame(raf); onLost(); };
  cv.addEventListener('webglcontextlost', lost);
  const ro = new ResizeObserver(size); ro.observe(stage); size();
  const io = new IntersectionObserver((e) => { vis = e[0].isIntersecting; wake(); }); io.observe(cv);
  const ray = new T.Raycaster(), m = new T.Vector2();
  const move = (e) => {
    const r = cv.getBoundingClientRect(); m.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    if (e.pointerType === 'mouse' && !still) { px = m.x; py = -m.y; }
    ray.setFromCamera(m, cam); const h = ray.intersectObjects(hit)[0];
    cv.style.cursor = h ? 'pointer' : 'default';
    if (h) { openNow(); onChoose(h.object.userData.q); } wake();
  };
  const leave = () => { px = py = 0; wake(); };
  const rm = () => { still = mq.matches; px = py = 0; if (still) release(); wake(); };
  cv.addEventListener('pointermove', move); cv.addEventListener('pointerdown', move); cv.addEventListener('pointerleave', leave); mq.addEventListener('change', rm);
  const destroy = () => { dead = true; clearTimeout(timer); cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mq.removeEventListener('change', rm); cv.removeEventListener('webglcontextlost', lost); cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerdown', move); cv.removeEventListener('pointerleave', leave); env.dispose(); gl.dispose(); };

  return { choose: (/** @type {number} */ i) => { act = i; openNow(); wake(); }, destroy };
}
