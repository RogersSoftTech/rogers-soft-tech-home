// Runs after the production build (npm postbuild). Gives every page its version, and writes version.json so a page
// that is already open can see that the site has changed (docs/website-updates.md in rogers-soft-tech-design).
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const output = join(root, 'dist/rogers-soft-tech-home/browser');

// The commit's own date, so building the same commit again gives the same version.
const version = execFileSync(
  'git',
  ['log', '-1', '--abbrev=7', '--date=format:%Y.%m.%d', '--format=%cd (%h)'],
  { cwd: root, encoding: 'utf8' },
).trim();

const pages = readdirSync(output, { recursive: true }).filter((file) => file.endsWith('.html'));
for (const page of pages) {
  const path = join(output, page);
  const html = readFileSync(path, 'utf8');
  if (!html.includes('</head>')) {
    throw new Error(`${page} has no </head> to put the version in.`);
  }
  writeFileSync(
    path,
    html.replace('</head>', `<meta name="app-version" content="${version}"></head>`),
  );
}
writeFileSync(join(output, 'version.json'), `${JSON.stringify({ version })}\n`);
console.log(`Version ${version} written to ${pages.length} pages and version.json.`);
