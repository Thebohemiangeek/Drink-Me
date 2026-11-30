// Normalise source photos before they go into src/assets.
// Astro generates the responsive AVIF/WebP variants at build time; this script only
// makes sure the committed originals are real JPEGs, sensibly sized and stripped of metadata.
//
// Usage: node scripts/optimise-images.mjs <input-dir> <output-dir> [maxEdge=1600]
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const [input, output, maxEdgeArg] = process.argv.slice(2);
if (!input || !output) {
  console.error('Usage: node scripts/optimise-images.mjs <input-dir> <output-dir> [maxEdge]');
  process.exit(1);
}
const maxEdge = Number(maxEdgeArg ?? 1600);
await mkdir(output, { recursive: true });

for (const file of await readdir(input)) {
  if (!/\.(jpe?g|png|webp|avif)$/i.test(file)) continue;
  const name = path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const dest = path.join(output, `${name}.jpg`);
  const info = await sharp(path.join(input, file))
    .rotate()
    .resize({ width: maxEdge, height: maxEdge, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(dest);
  console.log(`${file} -> ${dest} (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB)`);
}
