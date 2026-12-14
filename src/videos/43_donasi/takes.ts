// "DONASI NENEK KUE" — takes. at = SHOT_START/30.
import type { Take, Props } from '../../engine/camera/takes_api';
import { K } from '../../engine/camera/takes_api';
import { PROP_VIRAL, PROP_KOMENTAR, PROP_TAMPAH, PROP_ZOOM, PROP_AKUN, PROP_ZOOM2, PROP_FOLDER } from './stage';

export const PROPS: Props = {
  viral: [PROP_VIRAL, 0.6],
  komentar: [PROP_KOMENTAR, 0.6],
  tampah: [PROP_TAMPAH, 0.6],
  zoom: [PROP_ZOOM, 0.6],
  akun: [PROP_AKUN, 0.6],
  zoom2: [PROP_ZOOM2, 0.6],
  folder: [PROP_FOLDER, 0.6],
};
export const KICKS: import('../../engine/camera/takes_api').Kick[] = [];
export const WHIPS: import('../../engine/camera/takes_api').Whip[] = [];
export const FLASHES: import('../../engine/camera/takes_api').Flash[] = [];

export const TAKES: Take[] = [
  { name: 's1', keys: [K(0 / 30, ["raka", "prop:viral"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's2', keys: [K(179 / 30, ["raka", "prop:komentar"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's3', keys: [K(404 / 30, ["raka", "nekijah"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's4', keys: [K(545 / 30, ["raka", "prop:zoom"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's5', keys: [K(643 / 30, ["raka", "nekijah"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's6', keys: [K(879 / 30, ["raka", "prop:akun"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's7', keys: [K(1081 / 30, ["raka", "prop:zoom2"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's8', keys: [K(1188 / 30, ["nekijah", "murid"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's9', keys: [K(1429 / 30, ["raka", "prop:folder"], 'MS', -20, 4, 40, { track: 6 })] },
  { name: 's10', keys: [K(1611 / 30, ["nekijah", "raka"], 'MS', -20, 4, 40, { track: 6 })] },
];
