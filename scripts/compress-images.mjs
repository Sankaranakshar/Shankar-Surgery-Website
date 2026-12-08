// Astro build step: re-compresses every image in the finished site (dist/images) in place.
// File names and formats stay the same, so the pages and stylesheet need no changes.
// A file is only replaced when the compressed version is smaller.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const MAX_WIDTH = 2000; // no image on the site is shown wider than this

export default function compressImages() {
  return {
    name: 'compress-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const imgDir = path.join(fileURLToPath(dir), 'images');
        let before = 0, after = 0;
        for (const name of await readdir(imgDir)) {
          const file = path.join(imgDir, name);
          const ext = path.extname(name).toLowerCase();
          const input = await readFile(file);
          before += input.length;
          let pipeline = sharp(input).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true });
          if (ext === '.png') pipeline = pipeline.png({ compressionLevel: 9, palette: true, quality: 85, effort: 10 });
          else if (ext === '.jpg' || ext === '.jpeg') pipeline = pipeline.jpeg({ quality: 78, mozjpeg: true });
          else { after += input.length; continue; }
          const output = await pipeline.toBuffer();
          const best = output.length < input.length ? output : input;
          if (best === output) await writeFile(file, output);
          after += best.length;
        }
        const mb = (n) => (n / 1024 / 1024).toFixed(1) + ' MB';
        logger.info(`images: ${mb(before)} -> ${mb(after)}`);
      },
    },
  };
}
