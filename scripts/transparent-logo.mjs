#!/usr/bin/env node
// Convert the JPEG logo's dark background into transparency, output PNG.
// Run: node scripts/transparent-logo.mjs
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(__dirname, "..", "public", "logo.jpeg");
const OUT = path.join(__dirname, "..", "public", "logo.png");

const img = sharp(SRC).ensureAlpha();
const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });

const pixels = new Uint8ClampedArray(data);
// Luminance thresholds — pixels darker than `cutoff` become fully transparent,
// pixels between cutoff and feather fade their alpha for a clean edge.
const cutoff = 28;
const feather = 70;
for (let i = 0; i < pixels.length; i += 4) {
  const r = pixels[i];
  const g = pixels[i + 1];
  const b = pixels[i + 2];
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  if (lum <= cutoff) {
    pixels[i + 3] = 0;
  } else if (lum < feather) {
    pixels[i + 3] = Math.round(((lum - cutoff) / (feather - cutoff)) * 255);
  }
}

await sharp(pixels, {
  raw: {
    width: info.width,
    height: info.height,
    channels: 4,
  },
})
  .png({ compressionLevel: 9 })
  .toFile(OUT);

console.log("✓ Wrote", OUT, "(", info.width, "x", info.height, ")");
