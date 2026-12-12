// Copies static web assets into ./www for Capacitor Android APK packaging
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'www');

const STATIC_FILES = [
  'index.html',
  'styles.css',
  'app.js',
  'grammar-data.js',
  'daily-data.js',
  'conversation-data.js',
  'lingua-data.js',
  'vocab-extra-data.js',
  'manifest.webmanifest',
  'sw.js'
];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const file of STATIC_FILES) {
  const src = path.join(ROOT, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(OUT, file));
  }
}

const assetsSrc = path.join(ROOT, 'assets');
const assetsDst = path.join(OUT, 'assets');
if (fs.existsSync(assetsSrc)) {
  fs.cpSync(assetsSrc, assetsDst, { recursive: true });
}

// Generate static vocabulary picture manifest for offline APK runtime (no Node server needed)
const imgRoot = path.join(ROOT, 'assets', 'images');
const vocabDir = path.join(imgRoot, 'vocab');
const indexPath = path.join(vocabDir, '_index.json');
let indexMap = {};
try {
  indexMap = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
} catch {}

const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif', '.svg']);
const items = [];
if (fs.existsSync(vocabDir)) {
  for (const fn of fs.readdirSync(vocabDir)) {
    if (fn.startsWith('.') || fn === '_index.json') continue;
    const ext = path.extname(fn).toLowerCase();
    if (!IMAGE_EXTS.has(ext)) continue;
    const words = Array.isArray(indexMap[fn]) ? indexMap[fn] : [path.basename(fn, ext)];
    items.push({ filename: fn, folder: 'vocab', url: `assets/images/vocab/${fn}`, words });
  }
}
if (fs.existsSync(imgRoot)) {
  for (const fn of fs.readdirSync(imgRoot)) {
    if (fn.startsWith('.')) continue;
    const full = path.join(imgRoot, fn);
    if (!fs.statSync(full).isFile()) continue;
    const ext = path.extname(fn).toLowerCase();
    if (!IMAGE_EXTS.has(ext)) continue;
    items.push({ filename: fn, folder: 'builtin', url: `assets/images/${fn}`, words: [path.basename(fn, ext)] });
  }
}
fs.writeFileSync(path.join(OUT, 'vocab-pictures-static.json'), JSON.stringify({ items }));
console.log(`Prepared ./www with ${STATIC_FILES.length} core files and ${items.length} vocabulary images.`);
