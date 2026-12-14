import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const files = readdirSync(inputDir);
if (files.length === 0) process.exit(0);
const name = files[0];
const id = name.endsWith('.in') ? name.slice(0, -3) : name;
const buf = readFileSync(join(inputDir, name));
const n = buf.length;

// Words of up to 10 letters are packed into one exact integer key:
// base-27 digits (0..25 per letter); code < 27^10, and
// key = len * 27^10 + code stays far below 2^53, so it is exact and unique.
// Longer words fall back to a string Map (full word compared, never a hash).
const P10 = 205891132094649; // 27^10
const numCounts = new Map();
const strCounts = new Map();
let start = -1;
for (let i = 0; i <= n; i++) {
  const b = i < n ? buf[i] : 0;
  if (b >= 97 && b <= 122) {
    if (start < 0) start = i;
  } else if (start >= 0) {
    const len = i - start;
    if (len <= 10) {
      let code = 0;
      for (let j = start; j < i; j++) code = code * 27 + (buf[j] - 97);
      const key = len * P10 + code;
      numCounts.set(key, (numCounts.get(key) ?? 0) + 1);
    } else {
      const w = buf.toString('latin1', start, i);
      strCounts.set(w, (strCounts.get(w) ?? 0) + 1);
    }
    start = -1;
  }
}

function decodeNum(key) {
  const len = Math.floor(key / P10);
  let code = key % P10;
  const chars = new Array(len);
  for (let k = len - 1; k >= 0; k--) {
    chars[k] = String.fromCharCode(97 + (code % 27));
    code = Math.floor(code / 27);
  }
  return chars.join('');
}

const distinct = numCounts.size + strCounts.size;
let top;
if (distinct <= 10) {
  const all = [];
  for (const [k, c] of numCounts) all.push([decodeNum(k), c]);
  for (const [w, c] of strCounts) all.push([w, c]);
  all.sort((a, b) => (b[1] - a[1]) || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  top = all;
} else {
  // Find the 10th largest count T by bucketing counts, so only words at
  // or above T are ever materialised as strings or sorted.
  let maxCount = 0;
  for (const c of numCounts.values()) if (c > maxCount) maxCount = c;
  for (const c of strCounts.values()) if (c > maxCount) maxCount = c;
  const freq = new Uint32Array(maxCount + 1);
  for (const c of numCounts.values()) freq[c]++;
  for (const c of strCounts.values()) freq[c]++;
  let acc = 0;
  let T = 0;
  for (let c = maxCount; c >= 1; c--) {
    acc += freq[c];
    if (acc >= 10) { T = c; break; }
  }
  const need = 10 - (acc - freq[T]);
  const above = [];
  const equalWords = [];
  for (const [k, c] of numCounts) {
    if (c > T) above.push([decodeNum(k), c]);
    else if (c === T) equalWords.push(decodeNum(k));
  }
  for (const [w, c] of strCounts) {
    if (c > T) above.push([w, c]);
    else if (c === T) equalWords.push(w);
  }
  above.sort((a, b) => (b[1] - a[1]) || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  equalWords.sort();
  top = above.concat(equalWords.slice(0, need).map((w) => [w, T]));
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, id + '.out'), top.length ? top.map(([w, c]) => w + ' ' + c).join('\n') + '\n' : '');
