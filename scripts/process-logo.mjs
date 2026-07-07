// Konvertiert das gelieferte Logo (schwarzer Text auf weißem Grund) in transparente,
// markenfarbige PNGs: volle Lockup (Wortmarke + Motto) und Wortmarke separat.
import sharp from "sharp";
import path from "node:path";

const SRC = "/Users/ruienhadi/Downloads/studio37_style_logo.jpg";
const OUT_DIR = path.join(process.cwd(), "public", "images");
const COLOR = { r: 247, g: 242, b: 232 }; // --color-graphite

async function recolorToRgba(input) {
  const img = sharp(input).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const out = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const r = data[i * channels];
    const g = data[i * channels + 1];
    const b = data[i * channels + 2];
    const luminance = r * 0.299 + g * 0.587 + b * 0.114;
    const alpha = Math.max(0, 255 - luminance);
    out[i * 4] = COLOR.r;
    out[i * 4 + 1] = COLOR.g;
    out[i * 4 + 2] = COLOR.b;
    out[i * 4 + 3] = alpha;
  }
  return { buffer: out, width, height };
}

async function findBands(buffer, width, height) {
  const rowAvgAlpha = new Array(height).fill(0);
  for (let y = 0; y < height; y++) {
    let sum = 0;
    for (let x = 0; x < width; x++) {
      sum += buffer[(y * width + x) * 4 + 3];
    }
    rowAvgAlpha[y] = sum / width;
  }
  const threshold = 6;
  const bands = [];
  let start = null;
  for (let y = 0; y < height; y++) {
    const active = rowAvgAlpha[y] > threshold;
    if (active && start === null) start = y;
    if (!active && start !== null) {
      bands.push([start, y]);
      start = null;
    }
  }
  if (start !== null) bands.push([start, height]);
  return bands;
}

async function main() {
  const { buffer, width, height } = await recolorToRgba(SRC);
  const full = sharp(buffer, { raw: { width, height, channels: 4 } }).png();

  const trimmedFullBuf = await full.clone().trim({ threshold: 10 }).toBuffer();
  await sharp(trimmedFullBuf).toFile(path.join(OUT_DIR, "logo-full.png"));
  const fullMeta = await sharp(trimmedFullBuf).metadata();
  console.log("logo-full.png", fullMeta.width, "x", fullMeta.height);

  const bands = await findBands(buffer, width, height);
  console.log("bands:", bands);

  async function extractBandToFile(band, filename) {
    const [sy, ey] = band;
    const pad = 10;
    const top = Math.max(0, sy - pad);
    const bottom = Math.min(height, ey + pad);
    const extracted = await sharp(buffer, { raw: { width, height, channels: 4 } })
      .extract({ left: 0, top, width, height: bottom - top })
      .png()
      .toBuffer();
    const trimmed = await sharp(extracted).trim({ threshold: 10 }).toBuffer();
    await sharp(trimmed).toFile(path.join(OUT_DIR, filename));
    const meta = await sharp(trimmed).metadata();
    console.log(filename, meta.width, "x", meta.height);
  }

  if (bands.length >= 1) await extractBandToFile(bands[0], "logo-wordmark.png");
  if (bands.length >= 2) await extractBandToFile(bands[1], "logo-motto.png");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
