// หน่วย SI ทั้งหมด: m, s, Hz, rad
export const TAU = 2 * Math.PI;
export const rad = deg => deg * Math.PI / 180;

/** แหล่งกำเนิดจุด แอมพลิจูดคงที่ (ดู docs/physics-model.md) คืน phasor [C, S] */
export function interference(x, y, sources, lambda) {
  const k = TAU / lambda;
  let c = 0, s = 0;
  for (const q of sources) {
    const th = k * Math.hypot(x - q.x, y - q.y) + q.phi;
    c += q.A * Math.cos(th);
    s += q.A * Math.sin(th);
  }
  return [c, s];
}

/** จุดกำเนิดย่อยกลางช่วงย่อย เว้นระยะไม่เกิน lambda/8 */
export function aperture(d, yc, lambda) {
  const n = Math.max(1, Math.ceil(8 * d / lambda));
  const ds = d / n;
  return Array.from({ length: n }, (_, i) => ({ y: yc - d / 2 + (i + 0.5) * ds, ds }));
}

/** Huygens–Fresnel 2 มิติ, dx = ระยะหลังผนัง (> 0) */
export function diffraction(dx, y, points, lambda, A) {
  const k = TAU / lambda;
  let c = 0, s = 0;
  for (const p of points) {
    const r = Math.max(Math.hypot(dx, y - p.y), lambda / 4);
    const w = A * p.ds / Math.sqrt(lambda * r) * Math.min(dx / r, 1);
    const th = k * r - Math.PI / 4;
    c += w * Math.cos(th);
    s += w * Math.sin(th);
  }
  return [c, s];
}

/** eta(t) = sum a cos(theta - wt) = C cos(wt) + S sin(wt) */
export const displacement = (c, s, f, t) => c * Math.cos(TAU * f * t) + s * Math.sin(TAU * f * t);
