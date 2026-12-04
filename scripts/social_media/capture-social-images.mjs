#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

// --------- Config ---------
const __filename = new URL(import.meta.url).pathname;
const __dirname = path.dirname(__filename);

const CLOCK_BASE_URL = process.env.CLOCK_BASE_URL || 'http://localhost:5173';

const PAGES_DIR = path.join(__dirname, '../../src/pages');

// Root output
const SOCIAL_ROOT_DIR = path.join(__dirname, '../../src/assets/social_media');

// Wait long enough for clock to render but before footer fades (~2-3s)
const PAGE_WAIT_MS = 800;

// Export sets: EXACT same method as screencaps script
// Instagram feed: 4:5 = 1080x1350
// X/Twitter: 1:1 = 1080x1080
const EXPORT_PRESETS = {
  square_1080: {
    viewport: { width: 1080, height: 1080 },
    deviceScaleFactor: 3,
    fullPage: true,
    format: 'webp',
    size: { w: 1080, h: 1080 },
    quality: 90,
  },
  portrait_1080x1350: {
    viewport: { width: 1080, height: 1350 },  // Instagram 4:5 aspect
    deviceScaleFactor: 3,
    fullPage: true,  // Capture full page like screencaps
    format: 'png',
    size: { w: 1080, h: 1350 },
    quality: 100,
  },
};

const DEFAULT_PRESETS = ['square_1080', 'portrait_1080x1350'];

function getAvailableDates() {
  const dates = [];

  const walk = (dir) => {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir);

    for (const entry of entries) {
      const fullPath = path.join(dir, entry);
      if (!fs.statSync(fullPath).isDirectory()) continue;

      // Matches YY-MM-DD
      if (/^\d{2}-\d{2}-\d{2}$/.test(entry)) dates.push(entry);
      walk(fullPath);
    }
  };

  walk(PAGES_DIR);
  return dates.sort();
}

function parseArgs(argv) {
  const availableDates = getAvailableDates();

  const modeOrDate = argv[0];
  let targetDates = [];

  if (!modeOrDate) return { targetDates: [], presets: DEFAULT_PRESETS };

  if (modeOrDate === 'today') {
    const today = new Date().toISOString().slice(2, 10);
    targetDates = [today];
  } else if (modeOrDate === 'all') {
    targetDates = availableDates;
  } else if (modeOrDate === 'range') {
    const start = argv[1];
    const end = argv[2];
    if (!start || !end) targetDates = [];
    else if (
      !/^\d{2}-\d{2}-\d{2}$/.test(start) ||
      !/^\d{2}-\d{2}-\d{2}$/.test(end)
    )
      targetDates = [];
    else targetDates = availableDates.filter((d) => d >= start && d <= end);
  } else if (/^\d{2}-\d{2}-\d{2}$/.test(modeOrDate)) {
    targetDates = [modeOrDate];
  } else {
    targetDates = [];
  }

  // presets override: --presets square_1080,portrait_1080x1350
  const presetsFlagIdx = argv.findIndex((a) => a === '--presets');
  let presets = DEFAULT_PRESETS;
  if (presetsFlagIdx !== -1) {
    const value = argv[presetsFlagIdx + 1];
    if (value) {
      presets = value
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }

  return { targetDates, presets };
}

function getTargetFolderForPreset(presetKey) {
  if (presetKey === 'portrait_1080x1350') return 'instagram';
  if (presetKey === 'square_1080') return 'x';
  return 'unknown';
}

async function run() {
  if (!fs.existsSync(SOCIAL_ROOT_DIR))
    fs.mkdirSync(SOCIAL_ROOT_DIR, { recursive: true });

  const args = process.argv.slice(2);
  const { targetDates, presets } = parseArgs(args);

  if (!targetDates.length) {
    console.log(
      `\nUsage:\n  node scripts/social_media/capture-social-images.mjs today\n  node scripts/social_media/capture-social-images.mjs all\n  node scripts/social_media/capture-social-images.mjs YY-MM-DD\n  node scripts/social_media/capture-social-images.mjs range YY-MM-DD YY-MM-DD\n\nOptional:\n  --presets square_1080,portrait_1080x1350\n\nEnvironment:\n  CLOCK_BASE_URL=${CLOCK_BASE_URL}\n`,
    );
    process.exit(0);
  }

  console.log(
    `Starting social capture for ${targetDates.length} clock(s) using BASE_URL=${CLOCK_BASE_URL}`,
  );
  console.log(`Presets: ${presets.join(', ')}`);

  const browser = await chromium.launch({
    args: ['--hide-scrollbars', '--disable-web-security'],
  });

  // EXACTLY like screencaps script: ONE context, ONE page, sequential
  // Use Instagram viewport since it's taller (captures more)
  const instagramPreset = EXPORT_PRESETS.portrait_1080x1350;
  const context = await browser.newContext({
    viewport: instagramPreset.viewport,
    deviceScaleFactor: instagramPreset.deviceScaleFactor,
  });
  const page = await context.newPage();

  for (const date of targetDates) {
    const url = `${CLOCK_BASE_URL}/${date}`;
    console.log(`📸 Capturing ${date} -> ${url}`);

    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
      await page.waitForTimeout(PAGE_WAIT_MS);  // 800ms - enough for clock to render, before footer fades

      // NO video wait, NO scroll - capture while footer is still visible
      const tmpPng = `/tmp/raw-${date}-full.png`;
      await page.screenshot({ path: tmpPng, fullPage: true });

      // Process each preset from the single raw image
      for (const presetKey of presets) {
        const preset = EXPORT_PRESETS[presetKey];
        if (!preset) continue;

        const folder = getTargetFolderForPreset(presetKey);
        if (folder === 'unknown') continue;

        const outDirForDate = path.join(SOCIAL_ROOT_DIR, folder);
        if (!fs.existsSync(outDirForDate))
          fs.mkdirSync(outDirForDate, { recursive: true });

        const { w, h } = preset.size;
        const outPath = path.join(outDirForDate, `${date}-${presetKey}.${preset.format}`);

        // EXACT same approach as screencaps: resize with fit cover from center
        await sharp(tmpPng)
          .resize(w, h, { fit: 'cover', position: 'center' })
          .png({ compressionLevel: 9, quality: preset.quality })
          .toFile(outPath);

        console.log(`  ✅ ${date} [${presetKey}] -> ${path.relative(process.cwd(), outPath)}`);
      }

      // Cleanup temp file
      try { fs.unlinkSync(tmpPng); } catch {}
    } catch (err) {
      console.error(`Failed to capture ${date}:`, err);
    }
  }

  await context.close();
  await browser.close();
  console.log('✨ Social capture complete.');
}

run().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});