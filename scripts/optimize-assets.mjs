import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import sharp from 'sharp';

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, 'assets-raw');
const IMAGES_DIR = path.join(ROOT, 'assets', 'images');
const ICONS_DIR = path.join(ROOT, 'assets', 'icons');
const VIDEO_DIR = path.join(ROOT, 'assets', 'videos');

const ICON_PREFIXES = ['icon-', 'logo', 'decor-'];
const VIDEO_EXTS = new Set(['.mp4', '.mov', '.webm']);
const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg']);

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function hasFfmpeg() {
  try {
    await execFileAsync('ffmpeg', ['-version']);
    return true;
  } catch {
    return false;
  }
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function main() {
  let entries;
  try {
    entries = await fs.readdir(RAW_DIR, { withFileTypes: true });
  } catch {
    console.error(`Missing source directory: ${RAW_DIR}`);
    process.exit(1);
  }

  await ensureDir(IMAGES_DIR);
  await ensureDir(ICONS_DIR);

  const files = entries.filter((entry) => entry.isFile());
  const videos = files.filter((entry) => VIDEO_EXTS.has(path.extname(entry.name).toLowerCase()));
  const images = files.filter((entry) => IMAGE_EXTS.has(path.extname(entry.name).toLowerCase()));

  let totalBefore = 0;
  let totalAfter = 0;

  for (const entry of images) {
    const src = path.join(RAW_DIR, entry.name);
    const isIcon = ICON_PREFIXES.some((prefix) => entry.name.startsWith(prefix));
    const destDir = isIcon ? ICONS_DIR : IMAGES_DIR;
    const ext = path.extname(entry.name).toLowerCase();
    const outName = `${path.basename(entry.name, ext)}.png`;
    const dest = path.join(destDir, outName);

    const beforeStat = await fs.stat(src);
    totalBefore += beforeStat.size;

    const pipeline = sharp(src);
    if (ext === '.png') {
      await pipeline.png({ compressionLevel: 9, palette: true, quality: 90, effort: 10 }).toFile(dest);
    } else {
      await pipeline.png({ compressionLevel: 9, quality: 90 }).toFile(dest);
    }

    const afterStat = await fs.stat(dest);
    let finalPngSize = afterStat.size;
    // Keep original if palette re-encoding happened to be larger
    if (afterStat.size > beforeStat.size) {
      await fs.copyFile(src, dest);
      finalPngSize = beforeStat.size;
      totalAfter += beforeStat.size;
      console.log(`kept   ${entry.name} (${formatKB(beforeStat.size)} -> ${formatKB(beforeStat.size)})`);
    } else {
      totalAfter += afterStat.size;
      const pct = (((beforeStat.size - afterStat.size) / beforeStat.size) * 100).toFixed(1);
      console.log(`opt    ${entry.name} (${formatKB(beforeStat.size)} -> ${formatKB(afterStat.size)}, -${pct}%)`);
    }

    // Generate WebP copy for large illustrations only when smaller than the kept PNG
    if (!isIcon) {
      const webpDest = path.join(destDir, `${path.basename(entry.name, ext)}.webp`);
      await sharp(src).webp({ quality: 86, effort: 6 }).toFile(webpDest);
      const webpStat = await fs.stat(webpDest);
      if (webpStat.size < finalPngSize) {
        console.log(`webp   ${path.basename(webpDest)} (${formatKB(webpStat.size)})`);
      } else {
        await fs.unlink(webpDest);
        console.log(`skip   ${path.basename(webpDest)} (${formatKB(webpStat.size)} >= ${formatKB(finalPngSize)})`);
      }
    }
  }

  if (videos.length > 0) {
    if (await hasFfmpeg()) {
      await ensureDir(VIDEO_DIR);
      for (const entry of videos) {
        const src = path.join(RAW_DIR, entry.name);
        const out = path.join(VIDEO_DIR, `${path.basename(entry.name, path.extname(entry.name))}.mp4`);
        await execFileAsync('ffmpeg', [
          '-y',
          '-i', src,
          '-vcodec', 'libx264',
          '-crf', '26',
          '-preset', 'medium',
          '-movflags', '+faststart',
          '-acodec', 'aac',
          '-b:a', '128k',
          out,
        ]);
        console.log(`video  ${path.basename(out)}`);
      }
    } else {
      console.warn('Videos detected in assets-raw/ but ffmpeg is not installed on PATH.');
    }
  }

  const savings = totalBefore > 0 ? (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1) : '0.0';
  console.log(`Done. PNG total: ${formatKB(totalBefore)} -> ${formatKB(totalAfter)} (-${savings}%)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
