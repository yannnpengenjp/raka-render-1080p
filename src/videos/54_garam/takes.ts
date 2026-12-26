import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { SUMUR, POMPA, KERAK, EMBER } from './stage';
export const PROPS: Props = {
  sumur: [SUMUR, [0.52, 0.95, 0.52]],
  pompa: [POMPA, [0.42, 0.8, 0.42]],
  kerak: [KERAK, [0.58, 0.72, 0.1]],
  ketel: [KERAK, [0.62, 0.68, 0.1]],
  ember: [EMBER, [0.62, 0.34, 0.3]],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];
// Kamera medium cut bervariasi ala referensi nila: sudut/komposisi beda tiap adegan,
// bukan barisan tokoh sama. MCU hook -> FS wide tiga langkah -> MS kontras -> MS teras hujan
// -> MCU ember -> MS pompa miring -> MCU kerak -> MCU ketel -> MS demo -> MCU CTA.
export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['raka','ibutetangga','prop:sumur'], 'CU', -6, 4, 38, { track: 6, push: 1.16, sy: -0.22 })] },   // gate9: MCU->CU tokoh lebih besar
  { name: 's2', keys: [K(311/30, ['raka','pakrtgaram','prop:sumur','prop:pompa'], 'FS', 2, 5, 36, { track: 6, push: 1.18, sy: -0.08 })] },
  { name: 's3', keys: [K(613/30, ['raka','pakrtgaram','prop:sumur'], 'CU', 6, 4, 38, { track: 6, push: 1.12, sy: -0.26 })] },   // gate9: pompa keluar bbox framing, kamera lebih dekat
  { name: 's4', keys: [K(942/30, ['raka','ibutetangga','pakrtgaram'], 'WS', 12, 7, 36, { track: 6, push: 1.14, sy: -0.06 })] },
  { name: 's5', keys: [K(1217/30, ['raka','pakrtgaram','prop:ember'], 'MCU', -7, 9, 36, { track: 6, push: 1.3, sy: -0.16 })] },
  { name: 's6', keys: [K(1557/30, ['pakrtgaram','prop:pompa'], 'MS', 14, 6, 36, { track: 6, push: 1.3, sy: -0.14 })] },
  { name: 's7', keys: [K(1853/30, ['raka','pakrtgaram','prop:kerak'], 'MCU', -5, 4, 36, { track: 6, push: 1.22, sy: -0.12 })] },
  { name: 's8', keys: [K(2206/30, ['raka','pakrtgaram','prop:ketel'], 'MCU', 9, 4, 36, { track: 6, push: 1.22, sy: -0.12 })] },
  { name: 's9', keys: [K(2518/30, ['raka','pakrtgaram','prop:sumur'], 'MS', -14, 6, 36, { track: 6, push: 1.3, sy: -0.16 })] },
  { name: 's10', keys: [K(3000/30, ['raka','ibutetangga','pakrtgaram'], 'MCU', -6, 5, 38, { track: 6, push: 1.18, sy: -0.2 })] },   // gate9: MS+2prop -> CU 3 tokoh, foreground kosong hilang
];
