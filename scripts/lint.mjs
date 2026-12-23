import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const errors = [];

// 1. Ensure protected routes/files are never created inside this repo
const protectedPaths = [
  'public/app-ads.txt',
  'public/.well-known',
  'public/dgr',
  'public/gd',
  'public/doku',
  'public/iq',
  'public/crossword',
  'public/gc',
  'src/pages/dgr.astro',
  'src/pages/gd.astro',
  'src/pages/doku.astro',
  'src/pages/iq.astro',
  'src/pages/crossword.astro',
  'src/pages/gc.astro',
  'src/pages/privacy-policy.astro',
  'src/pages/terms.astro',
  'src/pages/support.astro',
];

for (const relPath of protectedPaths) {
  if (fs.existsSync(path.join(rootDir, relPath))) {
    errors.push(`Protected path must not be created in revamp repo: ${relPath}`);
  }
}

// 2. Ensure public/_redirects contains starter comments only
const redirectsPath = path.join(rootDir, 'public', '_redirects');
if (!fs.existsSync(redirectsPath)) {
  errors.push('Missing public/_redirects starter comments file');
} else {
  const lines = fs.readFileSync(redirectsPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed !== '' && !trimmed.startsWith('#')) {
      errors.push(`public/_redirects must contain comments only; found rule: ${trimmed}`);
    }
  }
}

// 3. Ensure all 5 required Truth About the Hobby slugs exist
const postsPath = path.join(rootDir, 'src', 'data', 'truthAboutHobbyPosts.ts');
const postsContent = fs.readFileSync(postsPath, 'utf8');
const requiredSlugs = [
  'who-i-am-and-where-this-series-is-going',
  'first-sparks-in-utah',
  'wax-packs-corner-stores-and-small-town-scarcity',
  'learning-value-the-hard-way',
  'trading-tables-playground-politics-and-leaving-utah',
];

for (const slug of requiredSlugs) {
  if (!postsContent.includes(`'${slug}'`)) {
    errors.push(`Missing required blog slug in truthAboutHobbyPosts.ts: ${slug}`);
  }
}

// 4. Verify all /brand/* asset references in src/ exist in public/brand/
function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

const srcFiles = walk(path.join(rootDir, 'src'));
const brandRefRegex = /\/brand\/[a-zA-Z0-9._-]+/g;
for (const file of srcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(brandRefRegex) || [];
  for (const ref of matches) {
    const assetPath = path.join(rootDir, 'public', ref.replace(/^\//, ''));
    if (!fs.existsSync(assetPath)) {
      errors.push(`Missing brand asset ${ref} referenced in ${path.relative(rootDir, file)}`);
    }
  }
}

// 5. Ensure no secret/keystore files exist in repo root
const forbiddenFiles = ['.env', 'keystore.properties'];
for (const file of forbiddenFiles) {
  if (fs.existsSync(path.join(rootDir, file))) {
    errors.push(`Forbidden secret file present in repo: ${file}`);
  }
}

const rootEntries = fs.readdirSync(rootDir);
for (const entry of rootEntries) {
  if (entry.endsWith('.keystore') || entry.endsWith('.jks')) {
    errors.push(`Forbidden keystore file present in repo: ${entry}`);
  }
}

if (errors.length > 0) {
  console.error('Lint failed with the following issues:');
  for (const err of errors) {
    console.error(` - ${err}`);
  }
  process.exit(1);
}

console.log('Lint passed: guardrails, _redirects comments, 5 blog slugs, brand assets, and secret checks OK.');
