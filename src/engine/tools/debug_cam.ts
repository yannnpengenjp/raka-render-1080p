// Debug: camera position + ray hits (camera -> each subject face) at given times.
import * as THREE from 'three';
import { camAt, charPts } from '../camera/camera';
import { stage, velocities } from '../core/staging';
import { oldF } from '../core/clock';
import { SOLIDS } from '@story/solids';

type Box = [number, number, number, number, number, number, string];
function segHits(a: THREE.Vector3, b: THREE.Vector3, bx: Box, tail = 0.05) {
  const d = b.clone().sub(a), L = d.length();
  let t0 = 0, t1 = 1 - tail / Math.max(L, 1e-6);
  const A = [a.x, a.y, a.z], D = [d.x, d.y, d.z], lo = [bx[0], bx[2], bx[4]], hi = [bx[1], bx[3], bx[5]];
  for (let i = 0; i < 3; i++) {
    if (Math.abs(D[i]) < 1e-9) { if (A[i] < lo[i] || A[i] > hi[i]) return false; continue; }
    let u = (lo[i] - A[i]) / D[i], v = (hi[i] - A[i]) / D[i];
    if (u > v) [u, v] = [v, u];
    t0 = Math.max(t0, u); t1 = Math.min(t1, v);
    if (t0 > t1) return false;
  }
  return true;
}

const times = [2.0, 43.0];
for (const rt of times) {
  const c = camAt(rt), f = oldF(rt), st = stage(f), vel = velocities(f, st);
  console.log(`\nt=${rt} key=${c.key} cam=(${c.p.x.toFixed(2)}, ${c.p.y.toFixed(2)}, ${c.p.z.toFixed(2)}) fov=${c.fov.toFixed(1)}`);
  st.people.forEach((p, i) => {
    const q = charPts(p, f, c.p, vel[i]);
    const hits = (SOLIDS as Box[]).filter((b) => segHits(c.p, q.eyes, b)).map((b) => b[6]);
    // other people as occluders: rough head box
    const others: string[] = [];
    st.people.forEach((o, j) => {
      if (j === i) return;
      const oq = charPts(o, f, c.p, vel[j]);
      const hb: Box = [oq.head.x - 0.25, oq.head.x + 0.25, oq.head.y - 0.3, oq.head.y + 0.3, oq.head.z - 0.25, oq.head.z + 0.25, o.who];
      if (segHits(c.p, q.eyes, hb)) others.push(o.who);
    });
    console.log(`  ${p.who} at (${p.p[0].toFixed(2)}, ${p.p[2].toFixed(2)}) eyes=(${q.eyes.x.toFixed(2)}, ${q.eyes.y.toFixed(2)}, ${q.eyes.z.toFixed(2)}) occlBySolids=[${hits.join(',')}] occlByPeople=[${others.join(',')}]`);
  });
}
