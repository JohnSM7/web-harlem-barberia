#!/usr/bin/env node
// Renders public/og-image.svg → public/og-image.png (1200×630) via puppeteer-core.
// WhatsApp, Telegram and most messaging apps require a raster image for link previews.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const SVG = path.join(ROOT, "public", "og-image.svg");
const OUT = path.join(ROOT, "public", "og-image.png");

const candidates = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
];
let browserPath = null;
for (const c of candidates) {
  try {
    await fs.access(c);
    browserPath = c;
    break;
  } catch {}
}
if (!browserPath) {
  console.error("Could not locate Edge or Chrome.");
  process.exit(1);
}

const svgContent = await fs.readFile(SVG, "utf8");
const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@900&family=Bebas+Neue&family=Inter:wght@600&display=swap">
    <style>
      * { margin: 0; padding: 0; }
      body { width: 1200px; height: 630px; overflow: hidden; background: #050505; }
    </style>
  </head>
  <body>${svgContent}</body>
</html>`;

const tmpHtml = path.join(ROOT, ".tmp-og.html");
await fs.writeFile(tmpHtml, html, "utf8");

const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.goto("file:///" + tmpHtml.replaceAll("\\", "/"), {
  waitUntil: "networkidle0",
  timeout: 15000,
});

// Small delay to ensure fonts render
await new Promise((r) => setTimeout(r, 800));
await page.screenshot({ path: OUT, type: "png" });

await browser.close();
await fs.unlink(tmpHtml);

const stat = await fs.stat(OUT);
console.log(`✓ OG image: ${OUT} (${Math.round(stat.size / 1024)} KB)`);
