import emA from './em-a.js';
import emB from './em-b.js';
import elec from './elec.js';
import anA from './an-a.js';
import anB from './an-b.js';
import anC from './an-c.js';
import gr from './gr.js';

const ALL = [...emA, ...emB, ...elec, ...anA, ...anB, ...anC, ...gr];
export const scenesFor = (chapterId) => ALL.filter((s) => s.chapters.includes(chapterId));
