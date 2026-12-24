import { ncaAiioLabs } from './nca-aiio.js';
import { ncpAiiLabs } from './ncp-aii.js';
import { ncpAinLabs } from './ncp-ain.js';

// To add a new lab on your server:
// 1. Append an object to nca-aiio.js, ncp-aii.js, or ncp-ain.js (and drop any raw YAML/sbatch into public/labs/)
// 2. Commit & git push — Vercel rebuilds automatically.
export const allLabs = [...ncaAiioLabs, ...ncpAiiLabs, ...ncpAinLabs];
