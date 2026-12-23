import test from 'node:test';
import assert from 'node:assert/strict';
import { interference, diffraction, aperture, displacement } from '../src/physics/wave.js';

const amp = p => Math.hypot(...p);
const two = phi => [{ x: 0, y: -0.05, A: 1, phi: 0 }, { x: 0, y: 0.05, A: 1, phi }];
const spread = (d, l = 0.04) => {
  const at = y => amp(diffraction(0.4, y, aperture(d, 0, l), l, 1));
  return at(0.2) / at(0);
};

test('เส้นกลาง: เฟสตรงกันเสริม เฟสตรงข้ามหักล้าง', () => {
  assert.ok(Math.abs(amp(interference(0.3, 0, two(0), 0.04)) - 2) < 1e-9);
  assert.ok(amp(interference(0.3, 0, two(Math.PI), 0.04)) < 1e-9);
});
test('phasor ตรงกับผลรวม cos', () => {
  const [c, s] = interference(0.2, 0.03, two(1), 0.04);
  const direct = two(1).reduce((sum, q) => sum + Math.cos(2 * Math.PI / 0.04 * Math.hypot(0.2, 0.03 - q.y) + q.phi - 2 * Math.PI * 5 * 0.13), 0);
  assert.ok(Math.abs(displacement(c, s, 5, 0.13) - direct) < 1e-9);
});
test('ช่องแคบกระจายออกด้านข้างมากกว่าช่องกว้าง', () => {
  assert.ok(spread(0.02) > spread(0.08));
});
test('ช่องกว้างมาก: แอมพลิจูดใกล้คลื่นตกกระทบ', () => {
  const a = amp(diffraction(0.1, 0, aperture(2, 0, 0.04), 0.04, 1));
  assert.ok(Math.abs(a - 1) < 0.15, String(a));
});
test('ผลลัพธ์ลู่เข้าเมื่อเพิ่มจุดย่อย', () => {
  const fine = Array.from({ length: 400 }, (_, i) => ({ y: -0.04 + (i + 0.5) * 0.0002, ds: 0.0002 }));
  const a = amp(diffraction(0.2, 0.05, aperture(0.08, 0, 0.04), 0.04, 1));
  assert.ok(Math.abs(a - amp(diffraction(0.2, 0.05, fine, 0.04, 1))) < 0.01);
});
