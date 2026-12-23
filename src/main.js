import { interference, diffraction, aperture, displacement, rad } from './physics/wave.js';

const W = 0.6, H = 0.4, NX = 300, NY = 200, XB = 0.15, SX = 0.08;
const $ = id => document.getElementById(id);
const canvas = $('tank'), ctx = canvas.getContext('2d');
const img = ctx.createImageData(NX, NY);
const C = new Float32Array(NX * NY), S = new Float32Array(NX * NY);
const val = id => Number($(id).value);
let t = 0, playing = true, last = null, v = 0.2;

function rebuild() {
  const diff = $('mode').value === 'diff';
  document.querySelectorAll('[data-mode]').forEach(e => e.hidden = e.dataset.mode !== $('mode').value);
  const lambda = val('lambda'), sep = val('sep'), d = val('d'), view = $('view').value;
  let sources = [
    { x: SX, y: H / 2 - sep / 2, A: val('a1'), phi: 0 },
    { x: SX, y: H / 2 + sep / 2, A: val('a2'), phi: rad(val('phase')) }
  ];
  if (view === 's1') sources = [sources[0]];
  if (view === 's2') sources = [sources[1]];
  const pts = aperture(d, H / 2, lambda), A = val('a1');
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const x = (i + 0.5) * W / NX, y = (j + 0.5) * H / NY;
    let p;
    if (!diff) p = interference(x, y, sources, lambda);
    else if (x > XB) p = diffraction(x - XB, y, pts, lambda, A);
    else { const th = 2 * Math.PI * (x - XB) / lambda; p = [A * Math.cos(th), A * Math.sin(th)]; }
    C[j * NX + i] = p[0]; S[j * NX + i] = p[1];
  }
  const f = val('f');
  $('info').textContent = `v = fλ = ${(f * lambda).toFixed(3)} m/s, T = ${(1 / f).toFixed(2)} s` +
    (diff ? `, d/λ = ${(d / lambda).toFixed(2)}` : '');
  for (const id of ['f', 'lambda', 'a1', 'a2', 'sep', 'phase', 'd', 'speed', 'tol'])
    $(id + 'Out').textContent = $(id).value;
  draw();
}

function draw() {
  const diff = $('mode').value === 'diff', map = $('view').value === 'amp';
  const lines = !diff && $('view').value === 'total' && $('lines').checked;
  const max = val('a1') + val('a2'), tol = val('tol'), f = val('f');
  for (let n = 0; n < NX * NY; n++) {
    const amp = Math.hypot(C[n], S[n]);
    const u = map ? amp / 20 : 0.5 + displacement(C[n], S[n], f, t) / 40;
    const q = Math.min(1, Math.max(0, u));
    let rgb = [8 + 222 * q * q, 30 + 215 * q, 55 + 190 * q];
    if (lines && amp <= tol * max) rgb = [200, 60, 110];
    else if (lines && amp >= (1 - tol) * max) rgb = [240, 185, 50];
    img.data.set([...rgb, 255], n * 4);
  }
  ctx.putImageData(img, 0, 0);
  const px = NX / W;
  ctx.fillStyle = '#ff7a59';
  if (diff) {
    const half = val('d') / 2;
    ctx.fillRect(XB * px - 2, 0, 4, (H / 2 - half) * px);
    ctx.fillRect(XB * px - 2, (H / 2 + half) * px, 4, NY);
  } else for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.arc(SX * px, (H / 2 + s * val('sep') / 2) * px, 3, 0, 7); ctx.fill();
  }
  $('clock').textContent = `t = ${t.toFixed(2)} s`;
}

function loop(now) {
  if (playing && last !== null) { t += Math.min(now - last, 100) / 1000 * val('speed'); draw(); }
  last = now;
  requestAnimationFrame(loop);
}

// คงอัตราเร็ว: เปลี่ยน f หรือ λ แล้วคำนวณอีกค่า
function couple(changed) {
  if (!$('fixed').checked) return;
  const other = changed === 'f' ? 'lambda' : 'f';
  $(other).value = v / val(changed);
  $(changed).value = v / val(other); // กรณีอีกค่าถูกจำกัดด้วยช่วงของ slider
}

document.querySelectorAll('input, select').forEach(e => e.addEventListener('input', () => {
  if (e.id === 'fixed') v = val('f') * val('lambda');
  if (e.id === 'f' || e.id === 'lambda') couple(e.id);
  if (e.id === 'speed') { $('speedOut').textContent = e.value; return; }
  rebuild();
}));
document.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => {
  const [id, x] = b.dataset.set.split(':');
  $(id).value = id === 'd' ? Number(x) * val('lambda') : x;
  rebuild();
}));
$('play').onclick = () => { playing = !playing; $('play').textContent = playing ? 'หยุดชั่วคราว' : 'เล่น'; };
$('reset').onclick = () => { t = 0; draw(); };
rebuild();
requestAnimationFrame(loop);
