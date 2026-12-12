import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const screenshotPath = path.join(root, 'public', 'docs', 'assets', 'inventory.png');
const outputPath = path.join(root, 'public', 'og-card.png');

if (!fs.existsSync(screenshotPath)) {
  throw new Error(`Missing screenshot at ${screenshotPath}. Run 'npm run fetch:docs' first.`);
}

const WIDTH = 1200;
const HEIGHT = 630;
const SHOT_W = 536;
const SHOT_H = 335;
const SHOT_X = 602;
const SHOT_Y = 148;
const SHOT_RADIUS = 12;

const backdropSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="100%" stop-color="#111c33" />
    </linearGradient>
    <linearGradient id="topBar" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#6366f1" />
      <stop offset="100%" stop-color="#4338ca" />
    </linearGradient>
    <linearGradient id="iconBg" x1="0" y1="0" x2="68" y2="68" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#6366f1" />
      <stop offset="100%" stop-color="#4338ca" />
    </linearGradient>
  </defs>

  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bgGrad)" />
  <rect width="${WIDTH}" height="6" fill="url(#topBar)" />

  <!-- itemized cube mark -->
  <g transform="translate(72, 78)">
    <rect width="68" height="68" rx="15" fill="url(#iconBg)" />
    <g transform="scale(0.1328125)">
      <path d="M256 102L386 177L256 252L126 177L256 102Z" fill="#ffffff" stroke="#ffffff" stroke-width="12" stroke-linejoin="round" />
      <path d="M196 142L316 212" stroke="#4f46e5" stroke-width="22" stroke-linecap="round" />
      <path d="M120 198L244 270V408L120 336V198Z" fill="#e0e7ff" fill-opacity="0.88" stroke="#e0e7ff" stroke-opacity="0.88" stroke-width="12" stroke-linejoin="round" />
      <path d="M392 198L268 270V408L392 336V198Z" fill="#c7d2fe" fill-opacity="0.58" stroke="#c7d2fe" stroke-opacity="0.58" stroke-width="12" stroke-linejoin="round" />
    </g>
  </g>

  <text x="158" y="126" fill="#f8fafc" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Helvetica, Arial, sans-serif" font-size="42" font-weight="700" letter-spacing="-0.5">itemized</text>

  <text x="72" y="226" fill="#ffffff" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Helvetica, Arial, sans-serif" font-size="48" font-weight="700" letter-spacing="-1">Self-hosted pantry &amp;</text>
  <text x="72" y="286" fill="#ffffff" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Helvetica, Arial, sans-serif" font-size="48" font-weight="700" letter-spacing="-1">food expiration tracker.</text>

  <text x="72" y="358" fill="#cbd5e1" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Helvetica, Arial, sans-serif" font-size="24" font-weight="400">Synced shopping list, barcode scanning,</text>
  <text x="72" y="394" fill="#cbd5e1" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Helvetica, Arial, sans-serif" font-size="24" font-weight="400">QR label printing, and Home Assistant</text>
  <text x="72" y="430" fill="#cbd5e1" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Helvetica, Arial, sans-serif" font-size="24" font-weight="400">in one Go binary.</text>

  <text x="72" y="544" fill="#818cf8" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Helvetica, Arial, sans-serif" font-size="24" font-weight="600">itemizedapp.com</text>

  <!-- Screenshot frame -->
  <rect x="${SHOT_X - 2}" y="${SHOT_Y - 2}" width="${SHOT_W + 4}" height="${SHOT_H + 4}" rx="${SHOT_RADIUS + 2}" fill="#1e293b" stroke="#334155" stroke-width="2" />
</svg>`);

const maskSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${SHOT_W}" height="${SHOT_H}">
  <rect width="${SHOT_W}" height="${SHOT_H}" rx="${SHOT_RADIUS}" ry="${SHOT_RADIUS}" fill="#ffffff" />
</svg>`);

const roundedShot = await sharp(screenshotPath)
  .resize(SHOT_W, SHOT_H, { fit: 'cover' })
  .composite([{ input: maskSvg, blend: 'dest-in' }])
  .png()
  .toBuffer();

await sharp(backdropSvg)
  .composite([{ input: roundedShot, left: SHOT_X, top: SHOT_Y }])
  .png({ compressionLevel: 9 })
  .toFile(outputPath);

console.log(`Generated ${outputPath} (${WIDTH}x${HEIGHT})`);
