// Debug: replicate check_framing's people-occlusion NDC test for s51 window.
import * as THREE from 'three';
import { camAt, charPts, applyCam } from '../camera/camera';
import { stage, velocities } from '../core/staging';
import { oldF } from '../core/clock';
import { ASPECT } from '../core/clock';

const camA = new THREE.PerspectiveCamera(40, ASPECT, 0.05, 80);
function P(v: THREE.Vector3) { const n = v.clone().project(camA); return n; }
function isIn(n: THREE.Vector3) { return n.z < 1 && Math.abs(n.x) < 1 && Math.abs(n.y) < 1; }

for (const rt of [46.8, 47.0, 47.5, 47.9]) {
  const c = camAt(rt), f = oldF(rt), st = stage(f), vel = velocities(f, st);
  applyCam(camA, c);
  const subj = st.people[1]; // murid
  const q = charPts(subj, f, c.p, vel[1]);
  const ep = P(q.eyes);
  console.log(`\nt=${rt} cam=(${c.p.x.toFixed(2)}, ${c.p.y.toFixed(2)}, ${c.p.z.toFixed(2)}) muridEyesNDC=(${ep.x.toFixed(2)}, ${ep.y.toFixed(2)})`);
  st.people.forEach((o, j) => {
    if (o.who === 'murid') return;
    const r = charPts(o, f, c.p, vel[j]);
    const hc = P(r.head), hl = P(r.cheekL), hr = P(r.cheekR), t = P(r.top), ch = P(r.chin);
    const rxs = Math.abs(hr.x - hl.x) / 2, rys = Math.max(1e-4, (t.y - ch.y) / 2);
    const inHead = hc.z < 1 && ((ep.x - hc.x) / Math.max(rxs, 1e-4)) ** 2 + ((ep.y - (t.y + ch.y) / 2) / rys) ** 2 < 1;
    const sh = P(r.shoulders), hp = P(r.hips), bw = rxs * 0.75;
    const inBody = sh.z < 1 && Math.abs(ep.x - (sh.x + hp.x) / 2) < bw && ep.y < sh.y && ep.y > hp.y - 0.05;
    console.log(`  ${o.who}: headC=(${hc.x.toFixed(2)},${hc.y.toFixed(2)}) rxs=${rxs.toFixed(2)} rys=${rys.toFixed(2)} inHead=${inHead} | bodyC=${((sh.x + hp.x) / 2).toFixed(2)} bw=${bw.toFixed(2)} shY=${sh.y.toFixed(2)} hpY=${hp.y.toFixed(2)} inBody=${inBody}`);
  });
}
