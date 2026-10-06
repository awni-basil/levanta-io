import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(distDir)) {
  console.error('[sync-dist] dist directory does not exist');
  process.exit(0);
}

// Copy dist files and folders to root so both '.' and './dist' work unconditionally for Cloudflare
const itemsToSync = [
  '_astro', 'assets', 'about', 'services', 'projects', 'blog', 'links', 'privacy', 'terms',
  'index.html', '_redirects', '_headers', 'sitemap.xml', 'robots.txt',
  'favicon.ico', 'favicon.svg', 'favicon.png', 'apple-touch-icon.png', 'og-preview.png', 'og-square.png'
];

for (const item of itemsToSync) {
  const src = path.join(distDir, item);
  const dest = path.join(rootDir, item);
  if (fs.existsSync(src)) {
    if (fs.existsSync(dest) && fs.statSync(dest).isDirectory()) {
      fs.rmSync(dest, { recursive: true, force: true });
    }
    fs.cpSync(src, dest, { recursive: true, force: true });
    console.log(`[sync-dist] Synced ${item} to root`);
  }
}

console.log('[sync-dist] Sync completed successfully.');
