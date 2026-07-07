// Erzeugt eine platzhaltende WEBP-Bildsequenz (abstraktes Reformer-Bewegungsmotiv)
// als Steckplatz für später echtes KI-generiertes Frame-Material.
// Aufruf: node scripts/generate-placeholder-frames.mjs

import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "public", "sequence");
const SIZE = 1200;
const FRAME_COUNT = 60;

const COLORS = {
  canvas: "#161419",
  stone: "#221f26",
  sand: "#332e38",
  line: "#3a3540",
  accent: "#19c9ff",
};

function frameSvg(i, total) {
  const t = i / total;
  const phase = t * Math.PI * 2;
  const centerX = SIZE / 2;
  const railTop = SIZE * 0.22;
  const railBottom = SIZE * 0.78;
  const amplitude = (railBottom - railTop) / 2 - 40;
  const railCenter = (railTop + railBottom) / 2;
  const carriageY = railCenter + amplitude * Math.sin(phase);

  const gridLines = Array.from({ length: 8 })
    .map((_, r) => {
      const y = railTop - 60 + r * 55;
      return `<line x1="${centerX - 260}" y1="${y}" x2="${centerX + 260}" y2="${y}" stroke="${COLORS.line}" stroke-width="1.5" />`;
    })
    .join("");

  return `
<svg width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${COLORS.accent}" stop-opacity="0.38" />
      <stop offset="100%" stop-color="${COLORS.accent}" stop-opacity="0" />
    </radialGradient>
    <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="10" />
    </filter>
  </defs>

  <rect width="${SIZE}" height="${SIZE}" fill="${COLORS.canvas}" />
  <rect x="${centerX - 300}" y="${railTop - 80}" width="600" height="${railBottom - railTop + 160}" fill="${COLORS.stone}" />

  ${gridLines}

  <ellipse cx="${centerX}" cy="${carriageY}" rx="260" ry="220" fill="url(#glow)" />

  <line x1="${centerX}" y1="${railTop}" x2="${centerX}" y2="${railBottom}" stroke="${COLORS.sand}" stroke-width="3" />

  <rect x="${centerX - 70}" y="${carriageY - 22}" width="140" height="44" rx="22" fill="${COLORS.accent}" opacity="0.22" filter="url(#blur)" />
  <rect x="${centerX - 60}" y="${carriageY - 14}" width="120" height="28" rx="14" fill="${COLORS.accent}" opacity="0.9" />
</svg>`;
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  for (let i = 0; i < FRAME_COUNT; i++) {
    const svg = frameSvg(i, FRAME_COUNT);
    const filename = `frame-${String(i + 1).padStart(4, "0")}.webp`;
    await sharp(Buffer.from(svg)).webp({ quality: 78 }).toFile(path.join(OUT_DIR, filename));
    process.stdout.write(`\r${filename} (${i + 1}/${FRAME_COUNT})`);
  }
  console.log("\nFertig:", OUT_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
