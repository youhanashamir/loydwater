// Checks the palette in src/app/globals.css against WCAG AA: 4.5:1 for text, 3:1 for interface parts (field borders, focus ring).
// Reads the `:root` (light) and `.dark` token blocks, converts OKLCH to sRGB, exits 1 if any pair fails. Run: node scripts/check-contrast.mjs
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/app/globals.css', import.meta.url), 'utf8');
const block = (selector) => css.match(new RegExp(`^${selector.replace('.', '\\.')} \\{([\\s\\S]*?)^\\}`, 'm'))?.[1] ?? '';

/** `oklch(L C H)` to relative luminance (alpha is not allowed here: a translucent colour has no single contrast). */
function luminance(value) {
  const m = value.match(/^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)$/);
  if (!m) throw new Error(`not a plain oklch() colour: ${value}`);
  const [L, C, h] = [Number(m[1]), Number(m[2]), (Number(m[3]) * Math.PI) / 180];
  const [a, b] = [C * Math.cos(h), C * Math.sin(h)];
  const [l, mm, s] = [L + 0.3963377774 * a + 0.2158037573 * b, L - 0.1055613458 * a - 0.0638541728 * b, L - 0.0894841775 * a - 1.291485548 * b].map((v) => v ** 3);
  const lin = [4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s].map((v) => Math.min(Math.max(v, 0), 1));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}
const ratio = (x, y) => {
  const [hi, lo] = [luminance(x), luminance(y)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
};

// self-check of the conversion: white on black is 21:1, and a colour on itself is 1:1
if (Math.abs(ratio('oklch(1 0 0)', 'oklch(0 0 0)') - 21) > 0.05 || ratio('oklch(0.5 0.1 200)', 'oklch(0.5 0.1 200)') !== 1) throw new Error('contrast maths is wrong');

const TEXT = 4.5;
const UI = 3;
const PAIRS = [
  ['foreground', 'background', TEXT], ['foreground', 'card', TEXT], ['foreground', 'muted', TEXT], ['foreground', 'glass-solid', TEXT],
  ['muted-foreground', 'background', TEXT], ['muted-foreground', 'card', TEXT],
  ['primary-foreground', 'primary', TEXT], ['primary', 'primary-foreground', TEXT], ['primary', 'background', TEXT], ['primary', 'card', TEXT],
  ['secondary-foreground', 'secondary', TEXT], ['accent-foreground', 'accent', TEXT], ['destructive', 'background', TEXT], ['destructive', 'card', TEXT],
  ['primary', 'accent', UI], ['input', 'background', UI], ['input', 'card', UI], ['ring', 'background', UI],
];

let failed = 0;
for (const [mode, selector] of [['light', ':root'], ['dark', '.dark']]) {
  const tokens = Object.fromEntries([...block(selector).matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()]));
  for (const [fg, bg, min] of PAIRS) {
    const r = ratio(tokens[fg], tokens[bg]);
    const ok = r >= min;
    if (!ok) failed++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${mode.padEnd(5)} ${fg} on ${bg}: ${r.toFixed(2)} (needs ${min})`);
  }
}
console.log(failed ? `\n${failed} pair(s) below WCAG AA` : '\nall pairs pass WCAG AA');
process.exit(failed ? 1 : 0);
