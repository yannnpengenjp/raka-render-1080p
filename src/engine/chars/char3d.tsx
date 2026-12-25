// Karakter 3D bervolume ala referensi kolam nila (koreksi Edrian 26 Des 2026):
// kepala bulat sedang, badan kecil, lengan/kaki kurus, shading 3D lembut — BUKAN flat cut-out.
// Pose memakai sudut rig yang sama (computePose): jongkok/pegang/timba/dll terbaca sama, tapi bervolume.
import React from 'react';
import * as THREE from 'three';
import { LOOKS, EXPR } from './charparts';
import type { PersonP, Pose } from './rig';

const MATS = new Map<string, THREE.MeshStandardMaterial>();
const mat = (c: string, rough = 0.9) => {
  const k = c + rough; let m = MATS.get(k);
  if (!m) { m = new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0 }); MATS.set(k, m); }
  return m;
};
const INK = '#241726';
// proporsi referensi: total ~1.35, kepala dia 0.42 (sedang, bukan chibi), kaki kurus panjang
const T3 = 0.23, S3 = 0.23, FH3 = 0.04, UA3 = 0.21, FA3 = 0.2, HEAD_R = 0.24;

const Seg: React.FC<{ len: number; r: number; c: string }> = ({ len, r, c }) => (
  <group>
    <mesh material={mat(c)} position={[0, -len / 2, 0]} castShadow>
      <cylinderGeometry args={[r * 0.88, r, len, 14]} />
    </mesh>
    <mesh material={mat(c)} castShadow><sphereGeometry args={[r, 16, 12]} /></mesh>
    <mesh material={mat(c)} position={[0, -len, 0]} castShadow><sphereGeometry args={[r * 0.88, 16, 12]} /></mesh>
  </group>
);

const Face: React.FC<{ p: Pose; who: string }> = ({ p, who }) => {
  const ex = EXPR[p.expr];
  const eyeK = p.blink && ex.e !== 'closed' && ex.e !== 'happy' ? 'blink' : ex.e;
  const eyeSY = eyeK === 'closed' || eyeK === 'blink' || eyeK === 'happy' ? 0.14 : eyeK === 'wide' ? 1.25 : eyeK === 'half' || eyeK === 'lid' ? 0.62 : 1;
  const browRot = ex.b === 'angry' ? 0.55 : ex.b === 'worried' ? -0.45 : ex.b === 'smirk' ? 0.18 : ex.b === 'high' || ex.b === 'up' ? -0.12 : 0.05;
  const browY = 0.085 + p.brow + (ex.b === 'high' ? 0.02 : 0);
  const mouth = ex.m;
  const talkOpen = p.vis === 'A' ? 1 : p.vis === 'O' ? 0.8 : p.vis === 'E' ? 0.45 : 0;
  return (
    <group position={[p.look * 0.03, p.lookY, 0]}>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.085, 0.01, HEAD_R * 0.88]}>
          <mesh material={mat('#ffffff', 0.35)} scale={[1, eyeSY, 0.45]}>
            <sphereGeometry args={[0.04, 18, 14]} />
          </mesh>
          {eyeSY > 0.3 && (
            <mesh material={mat(INK, 0.3)} position={[p.look * 0.014, 0.0, 0.02]} scale={[1, 1, 0.5]}>
              <sphereGeometry args={[0.027, 14, 10]} />
            </mesh>
          )}
          {eyeSY > 0.3 && (
            <mesh material={mat('#ffffff', 0.2)} position={[p.look * 0.014 + 0.006, 0.009, 0.026]}>
              <sphereGeometry args={[0.0055, 8, 6]} />
            </mesh>
          )}
          {/* alis */}
          <mesh material={mat(who === 'pakrtgaram' ? '#e8e4dc' : '#2a1c14', 0.7)}
            position={[0, browY - 0.018, 0.012]} rotation={[0, 0, Math.PI / 2 + s * browRot]} scale={[1, 1, 0.6]}>
            <capsuleGeometry args={[0.017, 0.062, 4, 10]} />
          </mesh>
          {/* pipi */}
          <mesh material={new THREE.MeshStandardMaterial({ color: '#f2a48e', roughness: 0.8, transparent: true, opacity: 0.55 })}
            position={[s * 0.045, -0.062, -0.018]} scale={[1, 0.62, 0.3]}>
            <sphereGeometry args={[0.032, 14, 10]} />
          </mesh>
        </group>
      ))}
      {/* hidung */}
      <mesh material={mat('#eec39e', 0.6)} position={[0, -0.028, HEAD_R * 0.97]} scale={[0.8, 1, 0.7]}>
        <sphereGeometry args={[0.018, 12, 10]} />
      </mesh>
      {/* mulut per ekspresi / viseme bicara */}
      <group position={[0, -0.098, HEAD_R * 0.9]}>
        {talkOpen > 0 && mouth !== 'grin' && mouth !== 'teeth' ? (
          <mesh material={mat('#7a2a22', 0.5)} scale={[1, talkOpen, 0.4]}>
            <sphereGeometry args={[0.03, 16, 12]} />
          </mesh>
        ) : mouth === 'o' ? (
          <mesh material={mat('#7a2a22', 0.5)} scale={[0.8, 1, 0.4]}>
            <sphereGeometry args={[0.026, 16, 12]} />
          </mesh>
        ) : mouth === 'grin' || mouth === 'teeth' ? (
          <group>
            <mesh material={mat(INK, 0.5)} scale={[1.25, 0.72, 0.35]}><sphereGeometry args={[0.042, 18, 12]} /></mesh>
            <mesh material={mat('#ffffff', 0.35)} position={[0, 0.004, 0.008]} scale={[1.15, 0.58, 0.35]}>
              <sphereGeometry args={[0.04, 18, 12]} />
            </mesh>
          </group>
        ) : (
          <mesh material={mat('#8a4a3a', 0.55)}
            rotation={[0, 0, mouth === 'frown' || mouth === 'wavy' ? 0 : Math.PI]}
            position={[0, mouth === 'smile' || mouth === 'smirk' ? 0.012 : mouth === 'frown' || mouth === 'wavy' ? -0.028 : -0.02, 0.004]} scale={[1, mouth === 'line' ? 0.35 : 0.8, 0.6]}>
            <torusGeometry args={[0.042, 0.0095, 10, 24, Math.PI]} />
          </mesh>
        )}
      </group>
      {who === 'raka' && ( // plester di pipi kanan (patokan Edrian)
        <group position={[-0.145, -0.06, HEAD_R * 0.8]} rotation={[0.15, -0.55, 0.35]}>
          <mesh material={mat('#e8c39a', 0.9)} scale={[1.5, 0.62, 0.28]}>
            <sphereGeometry args={[0.042, 16, 12]} />
          </mesh>
          <mesh material={mat('#f6e3c2', 0.9)} position={[0, 0, 0.012]} scale={[0.62, 0.55, 0.3]}>
            <sphereGeometry args={[0.04, 16, 12]} />
          </mesh>
        </group>
      )}
      {who === 'pakrtgaram' && ( // kumis putih rapi di bawah hidung
        <mesh material={mat('#eceae6', 0.75)} position={[0, -0.062, HEAD_R * 0.93]} scale={[1.7, 0.42, 0.55]}>
          <sphereGeometry args={[0.045, 18, 12]} />
        </mesh>
      )}
    </group>
  );
};

const Hair: React.FC<{ who: string }> = ({ who }) => {
  if (who === 'pakrtgaram') return ( // peci hitam simpel + rambut putih sisi
    <group>
      <mesh material={mat('#eceae6', 0.8)} position={[0, 0.02, -0.02]} rotation={[-0.35, 0, 0]} scale={[1.02, 0.95, 1.02]}>
        <sphereGeometry args={[HEAD_R * 1.01, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.46]} />
      </mesh>
      <group position={[0, HEAD_R * 0.72, -0.015]} rotation={[0.05, 0, 0.03]}>
        <mesh material={mat('#1c1c22', 0.72)} castShadow>
          <cylinderGeometry args={[0.168, 0.185, 0.17, 28]} />
        </mesh>
        <mesh material={mat('#2c2c34', 0.72)} position={[0, 0.088, 0]}>
          <cylinderGeometry args={[0.168, 0.168, 0.014, 28]} />
        </mesh>
      </group>
    </group>
  );
  if (who === 'ibutetangga') return ( // sanggul rapi, dahi bersih tanpa garis hitam
    <group>
      <mesh material={mat('#4a2c1a', 0.68)} position={[0, 0.045, -0.035]} rotation={[-0.44, 0, 0]} castShadow>
        <sphereGeometry args={[HEAD_R * 1.045, 30, 20, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
      </mesh>
      <mesh material={mat('#4a2c1a', 0.68)} position={[0, HEAD_R * 0.82, -HEAD_R * 0.72]} castShadow>
        <sphereGeometry args={[0.088, 22, 16]} />
      </mesh>
      <mesh material={mat('#c8432a', 0.55)} position={[0, HEAD_R * 0.82, -HEAD_R * 0.72]} rotation={[0.5, 0, 0]}>
        <torusGeometry args={[0.082, 0.014, 10, 28]} />
      </mesh>
    </group>
  );
  return ( // Raka: rambut hitam belah samping rapi bervolume (patokan clay), bukan blob/helm
    <group>
      <mesh material={mat('#201612', 0.85)} position={[0, 0.04, -0.04]} rotation={[-0.38, 0, 0]} castShadow>
        <sphereGeometry args={[HEAD_R * 1.06, 32, 22, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
      </mesh>
      {/* sweep utama belah samping: massa besar miring menutup dahi atas kiri */}
      <mesh material={mat('#201612', 0.85)} position={[-0.055, HEAD_R * 0.78, HEAD_R * 0.42]} rotation={[0.42, 0.15, 0.32]} scale={[1.65, 0.62, 1.05]} castShadow>
        <sphereGeometry args={[0.115, 26, 18]} />
      </mesh>
      {/* massa kanan lebih kecil di seberang belahan */}
      <mesh material={mat('#201612', 0.85)} position={[0.115, HEAD_R * 0.8, HEAD_R * 0.3]} rotation={[0.35, -0.3, -0.2]} scale={[1.05, 0.58, 0.95]} castShadow>
        <sphereGeometry args={[0.1, 26, 18]} />
      </mesh>
      {/* sisi belakang menutup tengkuk */}
      <mesh material={mat('#201612', 0.85)} position={[0, HEAD_R * 0.28, -HEAD_R * 0.78]} scale={[1.55, 1.15, 0.62]} castShadow>
        <sphereGeometry args={[0.13, 26, 18]} />
      </mesh>
    </group>
  );
};

export const Character3D: React.FC<{ c: PersonP; p: Pose; cam: THREE.Vector3; dir: number }> = ({ c, p, cam, dir }) => {
  const L = LOOKS[c.who], S = L.scale ?? 1;
  const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]);
  const drop = (l: number[]) => T3 * (1 - l[3]) * Math.cos(l[0]) + S3 * Math.cos(l[0] + l[1]) + FH3;
  const hipY = Math.max(drop(p.lL), drop(p.lR)) + p.y;
  const torsoRot = -p.lean + p.tilt;
  const dress = L.outfit === 'dress';
  const wide = c.who === 'pakrtgaram' ? 1.14 : 1;
  const torsoR = 0.145 * wide;
  const legC = dress ? '#f2cfae' : (L.pants ?? '#26262b');
  const shorts = c.who === 'raka';
  const leg = (l: number[], s: number, x: number) => (
    <group position={[x, 0, 0]} rotation={[0, 0, s * l[0]]}>
      <Seg len={T3 * (1 - l[3])} r={dress ? 0.046 : 0.058} c={shorts ? '#23232a' : legC} />
      {shorts && (
        <mesh material={mat('#23232a', 0.92)} position={[0, -0.055, 0]} castShadow>
          <cylinderGeometry args={[0.082, 0.09, 0.17, 18]} />
        </mesh>
      )}
      <group position={[0, -T3 * (1 - l[3]), 0]} rotation={[0, 0, s * l[1]]}>
        <Seg len={S3} r={0.046} c={shorts ? '#f6c9a0' : legC} />
        <group position={[0, -S3, 0]} rotation={[0, 0, -s * (l[0] + l[1]) + s * l[2]]}>
          {shorts && (
            <mesh material={mat('#ffffff', 0.9)} position={[0, 0.035, 0]}>
              <cylinderGeometry args={[0.052, 0.055, 0.09, 16]} />
            </mesh>
          )}
          <mesh material={mat('#ffffff', 0.9)} position={[0, -FH3 + 0.012, 0.05]} scale={[0.95, 0.32, 1.85]} castShadow>
            <sphereGeometry args={[0.058, 18, 12]} />
          </mesh>
          <mesh material={mat(L.shoe ?? '#2a1d1a', 0.85)} position={[0, -FH3 + 0.038, 0.045]} scale={[0.9, 0.62, 1.75]} castShadow>
            <sphereGeometry args={[0.058, 18, 12]} />
          </mesh>
        </group>
      </group>
    </group>
  );
  const arm = (a: number[], s: number, x: number, st: number, hand: string) => (
    <group position={[x, 0.355 * p.tsy + p.sh, 0.01]} rotation={[0, 0, s * a[0]]}>
      <Seg len={UA3 * st} r={0.054} c={L.main} />
      <group position={[0, -UA3 * st, 0]} rotation={[0, 0, s * a[1]]}>
        <Seg len={FA3 * st} r={0.045} c="#f6c9a0" />
        <group position={[0, -FA3 * st, 0]} rotation={[0, 0, s * a[2]]}>
          <mesh material={mat('#f6c9a0', 0.88)} position={[0, -0.035, 0.008]} scale={[0.9, 1.1, 0.9]} castShadow>
            <sphereGeometry args={[0.06, 18, 14]} />
          </mesh>
          {hand === 'point' && (
            <mesh material={mat('#f2cfae', 0.6)} position={[0, -0.1, 0.01]} rotation={[0, 0, Math.PI]}>
              <capsuleGeometry args={[0.014, 0.055, 4, 10]} />
            </mesh>
          )}
        </group>
      </group>
    </group>
  );
  const drip = ((p as any).f ?? 0) * 0.004 % 0.09;
  return (
    <group position={c.p} rotation={[0, yaw, 0]}>
      <group scale={[dir * S / Math.sqrt(p.sq), S * p.sq, S]}>
        <group position={[0, hipY, 0]}>
          {leg(p.lL, -1, -0.078)}
          {leg(p.lR, 1, 0.078)}
          <group position={[p.x, 0, 0]} rotation={[0, 0, torsoRot]}>
            {/* torso bervolume */}
            <group scale={[1, p.tsy, 1]}>
              <mesh material={mat(L.main)} position={[0, 0.21, 0]} scale={[1, 1, 0.8]} castShadow>
                <cylinderGeometry args={[torsoR * 0.92, torsoR * 1.08, 0.44, 24]} />
              </mesh>
              <mesh material={mat(L.main)} position={[0, 0.42, 0]} scale={[1, 0.62, 0.8]} castShadow>
                <sphereGeometry args={[torsoR * 0.98, 24, 16]} />
              </mesh>
              <mesh material={mat(L.main)} position={[0, 0.0, 0]} scale={[1, 0.6, 0.8]} castShadow>
                <sphereGeometry args={[torsoR * 1.08, 24, 16]} />
              </mesh>
              {c.who === 'raka' && ( // polo kuning: kerah + 3 kancing putih (patokan)
                <group>
                  <mesh material={mat('#eab308', 0.9)} position={[0, 0.435, 0.01]} rotation={[Math.PI / 2 - 0.35, 0, 0]} scale={[1, 0.82, 1]}>
                    <torusGeometry args={[0.085, 0.028, 12, 28]} />
                  </mesh>
                  {[0.36, 0.27, 0.18].map((y) => (
                    <mesh key={y} material={mat('#ffffff', 0.7)} position={[0, y, torsoR * 0.86]} scale={[1, 1, 0.45]}>
                      <sphereGeometry args={[0.021, 14, 10]} />
                    </mesh>
                  ))}
                </group>
              )}
              {c.who === 'pakrtgaram' && ( // kancing batik
                <>{[0.34, 0.24, 0.14].map((y) => (
                  <mesh key={y} material={mat('#d8b040', 0.4)} position={[0, y, torsoR * 0.84]}>
                    <sphereGeometry args={[0.016, 12, 10]} />
                  </mesh>
                ))}</>
              )}
              {dress && ( // rok daster mengembang + sabuk
                <group>
                  <mesh material={mat(L.main)} position={[0, -0.1, 0]} scale={[1, 1, 0.82]} castShadow>
                    <cylinderGeometry args={[torsoR * 1.02, 0.21, 0.34, 26]} />
                  </mesh>
                  <mesh material={mat(L.accent, 0.6)} position={[0, 0.055, 0]} scale={[1, 1, 0.82]}>
                    <cylinderGeometry args={[torsoR * 1.1, torsoR * 1.12, 0.045, 26]} />
                  </mesh>
                  {L.dots && [0.1, 0.16, 0.22, 0.28].map((y, i) => (
                    <mesh key={y} material={mat(L.dots!, 0.7)} position={[(i % 2 ? 0.07 : -0.07), y, torsoR * 0.8]}>
                      <sphereGeometry args={[0.014, 10, 8]} />
                    </mesh>
                  ))}
                </group>
              )}
            </group>
            {arm(p.aL, -1, -(torsoR + 0.015), p.stL, p.hL)}
            {arm(p.aR, 1, torsoR + 0.015, p.stR, p.hR)}
            {/* leher + kepala bulat volume */}
            <group position={[0, 0.44 * p.tsy + p.sh * 0.6 + p.hy, 0.01]} rotation={[0, p.turn * 0.45, p.hd]}>
              <mesh material={mat('#f2cfae', 0.6)} position={[0, 0.01, 0]}>
                <cylinderGeometry args={[0.055, 0.065, 0.12, 16]} />
              </mesh>
              <group position={[0, 0.235, 0]}>
                <mesh material={mat('#f8cf9f', 0.88)} scale={[0.97, 1.04, 0.95]} castShadow>
                  <sphereGeometry args={[HEAD_R, 36, 26]} />
                </mesh>
                {[-1, 1].map((s) => (
                  <mesh key={s} material={mat('#f2cfae', 0.6)} position={[s * HEAD_R * 0.96, -0.01, 0]} scale={[0.35, 0.62, 0.5]}>
                    <sphereGeometry args={[0.045, 14, 10]} />
                  </mesh>
                ))}
                <Hair who={c.who} />
                <Face p={p} who={c.who} />
                {p.sweat > 0.5 && (
                  <mesh material={mat('#7fc4e8', 0.25)} position={[HEAD_R * 0.92, HEAD_R * 0.4 - drip, 0.06]} scale={[0.7, 1.25, 0.7]}>
                    <sphereGeometry args={[0.026, 14, 10]} />
                  </mesh>
                )}
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};
