// Extrahiert ein Video als WEBP-Frame-Sequenz für den Hintergrund-Player.
// Nutzung: node scripts/extract-frames.mjs <video-datei> [fps] [breite]
// Beispiel: node scripts/extract-frames.mjs ~/Downloads/newroom.mp4 25 1280

import ffmpegPath from "ffmpeg-static";
import { execFileSync } from "node:child_process";
import { rm, mkdir, readdir } from "node:fs/promises";
import path from "node:path";

const [, , input, fpsArg, widthArg] = process.argv;

if (!input) {
  console.error("Bitte Video-Datei angeben: node scripts/extract-frames.mjs <video-datei> [fps] [breite]");
  process.exit(1);
}

const fps = fpsArg ? Number(fpsArg) : 25;
const width = widthArg ? Number(widthArg) : 1280;
const outDir = path.join(process.cwd(), "public", "sequence");

async function main() {
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  execFileSync(
    ffmpegPath,
    [
      "-y",
      "-i", input,
      "-vf", `fps=${fps},scale=${width}:-2`,
      "-c:v", "libwebp",
      "-quality", "80",
      "-lossless", "0",
      path.join(outDir, "frame-%04d.webp"),
    ],
    { stdio: "inherit" }
  );

  const frames = (await readdir(outDir)).filter((f) => f.endsWith(".webp"));
  console.log(`\n${frames.length} Frames erzeugt in ${outDir}`);
  console.log(`Bitte lib/sequence-config.ts anpassen: frameCount: ${frames.length}, fps: ${fps}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
