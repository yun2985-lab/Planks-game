// Which hour of the day it is in second t of a game; last: when the first king wave strikes. 0 the afternoon, 0.83 the sun is gone, 1 the great wave under the moon, 2 to 3 the morning; after the night comes a morning, and another day.
import { cl } from './grid.js';
export const hourOf = (t, last) => { if (t < last + 18) return cl(t / last, 0, 1); const u = (t - last - 18) % 372; return u < 104 ? 2 + u / 104 : cl((u - 104) / 248, 0, 1); };
