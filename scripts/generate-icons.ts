/**
 * Generate PWA PNG icons from the SVG master using sharp.
 * Run: `bun run scripts/generate-icons.ts`
 * Developer: Mohamed Ragab Abdel Moneim
 */
import sharp from "sharp";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const svgPath = resolve(root, "public/icons/icon-master.svg");
const outDir = resolve(root, "public/icons");

const svg = readFileSync(svgPath);

// Maskable icons need more padding so content isn't clipped by the safe zone.
const maskableSvg = Buffer.from(`
<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
      <stop stop-color="#10b981"/>
      <stop offset="1" stop-color="#8b5cf6"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <g transform="translate(96 96) scale(0.625)">
    <path d="M140 168C140 148.118 156.118 132 176 132H336C355.882 132 372 148.118 372 168V276C372 295.882 355.882 312 336 312H236L172 376V312H176C156.118 312 140 295.882 140 276V168Z" fill="white"/>
    <path d="M306 192L318 224L350 236L318 248L306 280L294 248L262 236L294 224L306 192Z" fill="#10b981"/>
    <circle cx="206" cy="226" r="14" fill="#10b981"/>
    <circle cx="246" cy="226" r="14" fill="#8b5cf6"/>
  </g>
</svg>
`);

const tasks = [
  { input: svg, size: 192, file: "icon-192.png" },
  { input: svg, size: 512, file: "icon-512.png" },
  { input: maskableSvg, size: 512, file: "icon-maskable-512.png" },
  { input: svg, size: 32, file: "favicon-32.png" },
];

for (const t of tasks) {
  await sharp(t.input)
    .resize(t.size, t.size)
    .png()
    .toFile(resolve(outDir, t.file));
  console.log(`✓ generated ${t.file} (${t.size}x${t.size})`);
}

console.log("All PWA icons generated.");
