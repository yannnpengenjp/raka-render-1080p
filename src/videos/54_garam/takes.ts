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
// Kamera variasi: MS -> WS -> MS -> WS hujan -> MCU ember -> MS pompa -> MS kerak -> MS ketel -> FS demo -> MCU CTA
export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['raka','ibutetangga','prop:sumur'], 'MS', -8, 6, 36, { track: 6, push: 1.22, sy: -0.14 })] },
  { name: 's2', keys: [K(311/30, ['raka','pakrtgaram','prop:sumur','prop:pompa'], 'MS', 0, 5, 36, { track: 6, push: 1.14, sy: -0.1 })] },
  { name: 's3', keys: [K(613/30, ['raka','pakrtgaram'], 'MS', 7, 5, 36, { track: 6, push: 1.2, sy: -0.14 })] },
  { name: 's4', keys: [K(942/30, ['raka','ibutetangga','pakrtgaram'], 'MS', -5, 6, 36, { track: 6, push: 1.14, sy: -0.1 })] },
  { name: 's5', keys: [K(1217/30, ['raka','pakrtgaram','prop:ember'], 'MCU', -6, 6, 36, { track: 6, push: 1.2, sy: -0.16 })] },
  { name: 's6', keys: [K(1557/30, ['pakrtgaram','prop:pompa'], 'MS', 9, 6, 36, { track: 6, push: 1.22, sy: -0.14 })] },
  { name: 's7', keys: [K(1853/30, ['raka','pakrtgaram','prop:kerak'], 'MCU', -4, 4, 36, { track: 6, push: 1.16, sy: -0.12 })] },
  { name: 's8', keys: [K(2206/30, ['raka','pakrtgaram','prop:ketel'], 'MCU', 5, 4, 36, { track: 6, push: 1.14, sy: -0.12 })] },
  { name: 's9', keys: [K(2518/30, ['raka','pakrtgaram','prop:sumur'], 'MS', -3, 5, 36, { track: 6, push: 1.22, sy: -0.16 })] },
  { name: 's10', keys: [K(3000/30, ['raka','ibutetangga','pakrtgaram'], 'MCU', 0, 5, 36, { track: 6, push: 1.12, sy: -0.1 })] },
];
