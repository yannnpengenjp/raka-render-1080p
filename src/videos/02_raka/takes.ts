// RAKA character test camera: one static medium shot per view.
// az 0 = camera on +z looking -z (frontal). az 35 = 3/4 view.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'front', why: 'Raka test: frontal medium shot, neutral, gaze off-lens', keys: [
    K(R.front, 'raka', 'MS', 0, 4, 40, {push: 1.0})]},
  {name: 'side', why: 'Raka test: 3/4 medium shot, surprised', keys: [
    K(R.side, 'raka', 'MS', 55, 4, 40, {push: 1.0})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
