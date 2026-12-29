import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '/GID';

const SOURCE_DIRS = ['app', 'components', 'lib'];
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUT_DIR = path.join(ROOT, 'out');

const EXTENSIONS = new Set([
  '.tsx', '.ts', '.jsx', '.js', '.css', '.scss',
]);

const publicFiles = [];

function walk(dir, callback) {
  if (!fs.existsSync(dir)) return;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      walk(fullPath, callback);
    } else {
      callback(fullPath);
    }
  }
}

walk(PUBLIC_DIR, file => {
  publicFiles.push('/' + path.relative(PUBLIC_DIR, file).split(path.sep).join('/'));
});

const publicSet = new Set(publicFiles);

let changed = 0;
let problems = 0;

console.log('\n========== PUBLIC ASSET AUDIT ==========\n');

for (const dir of SOURCE_DIRS) {
  walk(path.join(ROOT, dir), file => {
    if (!EXTENSIONS.has(path.extname(file))) return;

    let content = fs.readFileSync(file, 'utf8');
    const original = content;

    // Find direct root-relative references to files in public.
    for (const asset of publicFiles) {
      const escaped = asset.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      // JSX string attributes: src="/images/example.svg"
      const directAttribute = new RegExp(
        `(src|href)=(["'])${escaped}\\2`,
        'g'
      );

      content = content.replace(
        directAttribute,
        (_, attr) => `${attr}={publicPath('${asset}')}`
      );
    }

    if (content !== original) {
      fs.writeFileSync(file, content);
      changed++;
      console.log(`[FIXED] ${path.relative(ROOT, file)}`);
    }

    // Report references that are already using publicPath.
    const references = content.match(/publicPath\(['"]\/[^'"]+['"]\)/g) || [];

    for (const reference of references) {
      const match = reference.match(/publicPath\(['"]([^'"]+)['"]\)/);
      if (match && !publicSet.has(match[1])) {
        problems++;
        console.log(`[MISSING PUBLIC FILE] ${path.relative(ROOT, file)}: ${match[1]}`);
      }
    }
  });
}

console.log('\n========== BUILD OUTPUT AUDIT ==========\n');

if (!fs.existsSync(OUT_DIR)) {
  console.log('[INFO] out/ does not exist. Run npm run build first.');
} else {
  for (const asset of publicFiles) {
    const outputFile = path.join(OUT_DIR, asset.slice(1));

    if (!fs.existsSync(outputFile)) {
      problems++;
      console.log(`[MISSING BUILD FILE] ${asset}`);
    } else {
      console.log(`[OK] ${BASE_PATH}${asset}`);
    }
  }
}

console.log('\n========== SUMMARY ==========\n');
console.log(`Source files modified: ${changed}`);
console.log(`Problems found: ${problems}`);

if (problems > 0) {
  process.exitCode = 1;
}
