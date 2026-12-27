import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { NAMPAN, POT, KERANJANG, CARD } from './stage';
export const PROPS: Props = {
  nampan: [NAMPAN, [1.25, 0.76, 0.2]],
  pot: [POT, [0.95, 0.9, 0.3]],
  keranjang: [KERANJANG, [0.7, 0.6, 0.3]],
  card: [CARD, [1.15, 1.15, 0.1]],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];
// Kamera bervariasi tokoh besar: CU tangga subuh -> FS dua rumah -> MS kontras siram -> WS gazebo hujan
// -> MCU panen -> MS pot frustrasi -> MCU kartu tanah -> MCU kartu sepatu -> MS solusi -> MCU CTA senja.
export const TAKES: Take[] = [
  { name: 's1', keys: [K(0, ['raka','ibutetangga'], 'CU', -6, 6, 38, { track: 6, push: 1.2, sy: -0.1 })] },
  { name: 's2', keys: [K(316/30, ['raka','pakrtgaram','prop:pot'], 'MS', 2, 5, 36, { track: 6, push: 1.35, sy: -0.08 })] },
  { name: 's3', keys: [K(597/30, ['raka','pakrtgaram','prop:pot','prop:nampan'], 'MS', 7, 5, 37, { track: 6, push: 1.22, sy: -0.08 })] },
  { name: 's4', keys: [K(983/30, ['raka','pakrtgaram','prop:pot'], 'MS', -18, 3, 36, { track: 6, push: 1.45, sy: -0.2 })] },
  { name: 's5', keys: [K(1346/30, ['raka','ibutetangga','pakrtgaram','prop:keranjang'], 'MS', -7, 6, 37, { track: 6, push: 1.18, sy: -0.1 })] },
  { name: 's6', keys: [K(1661/30, ['pakrtgaram','prop:pot'], 'MS', 12, 5, 36, { track: 6, push: 1.22, sy: -0.1 })] },
  { name: 's7', keys: [K(1979/30, ['raka','pakrtgaram','prop:card'], 'MCU', -5, 4, 36, { track: 6, push: 1.18, sy: -0.12 })] },
  { name: 's8', keys: [K(2322/30, ['raka','pakrtgaram','prop:card'], 'MCU', 9, 4, 36, { track: 6, push: 1.18, sy: -0.12 })] },
  { name: 's9', keys: [K(2651/30, ['raka','pakrtgaram','prop:nampan'], 'MS', -12, 6, 36, { track: 6, push: 1.32, sy: -0.08 })] },
  { name: 's10', keys: [K(2983/30, ['raka','ibutetangga','pakrtgaram'], 'MCU', -6, 5, 38, { track: 6, push: 1.16, sy: -0.18 })] },
];
