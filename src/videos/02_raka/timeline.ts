// RAKA character test (02_raka): two shots, one character, no voice.
// Frames 0-74: frontal medium shot, neutral. Frames 75-149: 3/4 medium shot, surprised.
export const FPS = 30;
export const OLD_TOTAL = 150;
export const WORDS: [string, number, number][] = [];   // no captions on test stills (words would burn placeholder text into the frame)
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {front: 0, side: 75};
export const SHOT_REAL: Record<string, number> = {front: 0, side: 2.5};
export const WORDS_REAL = WORDS;
export const END_REAL = 5.0;
export const VOICE_END = 5.0;
export const WARP: [number, number][] = [[0, 0], [5, 5]];
export const warp = (t: number) => t;
