/**
 * Takes the screenshots for the RigWrench click-through guide, and notes where to click in each one.
 * It runs the app's built page against a pretend server, so nothing is installed and every value is made up.
 *
 *   node tools/rigwrench-guide.mjs <folder of a rig-wrench checkout>
 *
 * Needs Playwright with Chromium. Run it again when the app's screens change, then look at the pictures.
 */
import { createReadStream, existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const app = process.argv[2];
if (!app || !existsSync(path.join(app, 'ui/dist/index.html'))) {
  throw new Error('Give the folder of a rig-wrench checkout.');
}

const readJson = async (file) => JSON.parse(await readFile(path.join(app, 'config', file), 'utf8'));
const { applications, vscodeExtensions } = await readJson('applications.json');
const { profiles } = await readJson('profiles.json');
const keys = (optional) =>
  applications.filter((item) => !!item.optional === optional).map((item) => item.key);

const catalog = {
  company: null,
  defaultProfile: 'full',
  vscodeExtensions,
  profiles: [
    {
      name: 'full',
      label: '',
      required: [],
      description: profiles.full.description,
      dockerServices: profiles.full.dockerServices,
      applications: keys(false),
      optional: keys(true),
    },
  ],
  applications: applications.map((item) => ({
    service: '',
    notes: '',
    requiresSignIn: false,
    dependsOn: [],
    extensions: [],
    ...item,
  })),
};

const START = Date.now();
const at = (minutes) => new Date(START + minutes * 60_000).toISOString();
const LEFT_OUT = 'zoom';
const FOUND = ['wsl', 'git', 'windows-terminal', 'onedrive', 'chrome', 'teams'];
const winget = applications.filter(
  (item) => item.installer === 'winget' && ![...FOUND, LEFT_OUT].includes(item.key),
);
const HALF = winget.findIndex((item) => item.key === 'docker-desktop');

const passed = (names) =>
  names.map((name) => ({ name, status: 'Pass', detail: 'Passed', action: '' }));
const run = (action, minutes, changes = {}) => ({
  id: action,
  action,
  profile: 'full',
  skip: [],
  include: [],
  startedAt: at(minutes),
  status: 'Succeeded',
  exitCode: 0,
  results: [],
  sessionId: action,
  ...changes,
});

const RUNS = {
  prerequisites: run('prerequisites', -90, {
    results: passed([
      'Windows',
      'Windows 11 Pro or higher',
      'Architecture',
      'System drive free space',
      'Memory',
      'Virtualization',
      'Pending restart',
      'WinGet',
    ]),
  }),
  apps: run('apps', -80),
  configure: run('configure', -12),
  services: run('services', -8),
  verify: run('verify', -2, {
    status: 'NeedsAttention',
    results: [
      ...passed(Array.from({ length: 44 }, (_, index) => `Check ${index + 1}`)),
      ...[
        ['GitHub CLI', 'gh auth login --web'],
        ['Azure CLI', 'az login'],
        ['Azure Developer CLI', 'azd auth login'],
      ].map(([name, command]) => ({
        name: `${name} sign-in`,
        status: 'RequiresAuthentication',
        detail: '',
        action: `Run: ${command}`,
      })),
    ],
  }),
};

const detections = applications.map(({ key, name }) => ({
  key,
  name,
  status: FOUND.includes(key) ? 'Installed' : 'NotInstalled',
  detail: FOUND.includes(key) ? '' : 'Not on this PC yet.',
  timestamp: at(-89),
  runId: 'prerequisites',
}));
const installed = (count) =>
  winget.slice(0, count).map(({ key, name }, index) => ({
    key: `app:${key}`,
    name,
    status: 'Completed',
    phase: 'Apps',
    sessionId: 'apps',
    durationMs: 60_000,
    attempts: 1,
    detail: '',
    timestamp: at(-79 + index * 2),
  }));
const extensions = applications
  .flatMap((item) => (item.optional ? [] : (item.extensions ?? [])))
  .map((extension) => ({
    ...installed(1)[0],
    key: `vscode:${extension}`,
    name: extension,
    timestamp: at(-10),
  }));

function state(actions, { steps = [], current } = {}) {
  const latestRuns = actions.map((action) => RUNS[action]);
  if (current) {
    latestRuns.push(current);
  }
  return {
    machine: {
      name: 'SAMPLE-PC',
      os: 'Windows 11 Pro',
      ramGB: 32,
      freeDiskGB: 640,
      bootedAt: at(-600),
    },
    run: latestRuns.at(-1) ?? null,
    latestRuns,
    steps,
    detections: actions.length ? detections : [],
  };
}

const button = '.body:not([hidden]) > .button';
const zoom = async (page) => page.locator('.tile', { hasText: 'Zoom' }).click();
/** In order. `target` is where the visitor clicks to go on. The words are in src/app/rigwrench-guide.ts. */
const SHOTS = [
  { name: 'start', state: state([]), target: button },
  { name: 'checked', state: state(['prerequisites']), target: '.tile:has-text("Zoom")' },
  { name: 'details', state: state(['prerequisites']), target: '.details .button', before: zoom },
  { name: 'ready', state: state(['prerequisites']), target: button, leaveOut: true },
  {
    name: 'installing',
    leaveOut: true,
    state: state(['prerequisites'], {
      steps: installed(HALF),
      current: run('apps', -34, {
        status: 'Running',
        exitCode: null,
        currentStep: 'Docker Desktop',
      }),
    }),
    target: 'app-run-progress',
  },
  {
    name: 'installed',
    leaveOut: true,
    state: state(['prerequisites', 'apps'], { steps: installed() }),
    target: button,
  },
  {
    name: 'configured',
    leaveOut: true,
    state: state(['prerequisites', 'apps', 'configure'], {
      steps: [...installed(), ...extensions],
    }),
    target: button,
  },
  {
    name: 'databases',
    leaveOut: true,
    state: state(['prerequisites', 'apps', 'configure', 'services'], {
      steps: [...installed(), ...extensions],
    }),
    target: button,
  },
  {
    name: 'verified',
    leaveOut: true,
    state: state(['prerequisites', 'apps', 'configure', 'services', 'verify'], {
      steps: [...installed(), ...extensions],
    }),
    target: '.results',
  },
];
const SIZES = {
  wide: { viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1.5 },
  phone: { viewport: { width: 400, height: 620 }, deviceScaleFactor: 2 },
};

let current;
const TYPES = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};
const server = createServer((request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost');
  if (pathname.startsWith('/api/')) {
    response.setHeader('content-type', 'application/json');
    response.end(JSON.stringify(pathname === '/api/catalog' ? catalog : current.state));
    return;
  }
  const file = path.join(app, 'ui/dist', pathname === '/' ? 'index.html' : pathname);
  if (!existsSync(file)) {
    response.writeHead(404).end();
    return;
  }
  response.setHeader('content-type', TYPES[path.extname(file)] ?? 'application/octet-stream');
  createReadStream(file).pipe(response);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const address = `http://127.0.0.1:${server.address().port}/`;

const site = path.join(import.meta.dirname, '..');
const pictures = path.join(site, 'public/rigwrench/guide');
await mkdir(pictures, { recursive: true });
const browser = await chromium.launch();
const converter = await browser.newPage();
const spots = {};

for (const shot of SHOTS) {
  current = shot;
  spots[shot.name] = {};
  for (const [size, options] of Object.entries(SIZES)) {
    for (const colorScheme of ['light', 'dark']) {
      const page = await browser.newPage({ ...options, colorScheme, reducedMotion: 'reduce' });
      page.on('pageerror', (error) => console.error(shot.name, error.message));
      await page.addInitScript(
        (leaveOut) => {
          localStorage.setItem(
            'provisioning-selection',
            JSON.stringify({ profile: 'full', skip: leaveOut, include: [] }),
          );
        },
        shot.leaveOut ? [LEFT_OUT] : [],
      );
      await page.goto(address, { waitUntil: 'load' });
      const target = page.locator(shot.target).first();
      await shot.before?.(page);
      await page.mouse.move(0, 0);
      await target.waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => document.activeElement?.blur());
      // Keeps the top of the page in view unless the target is below it.
      await target.evaluate((element) => {
        const { bottom, height } = element.getBoundingClientRect();
        const room = Math.max(24, (innerHeight - height) / 4);
        scrollTo(0, Math.max(0, bottom + scrollY - innerHeight + room));
      });
      const box = await target.boundingBox();
      const png = (await page.screenshot({ animations: 'disabled' })).toString('base64');
      const webp = await converter.evaluate(async (data) => {
        const picture = new Image();
        picture.src = `data:image/png;base64,${data}`;
        await picture.decode();
        const canvas = Object.assign(document.createElement('canvas'), {
          width: picture.width,
          height: picture.height,
        });
        canvas.getContext('2d').drawImage(picture, 0, 0);
        return canvas.toDataURL('image/webp', 0.86).split(',')[1];
      }, png);
      await writeFile(
        path.join(pictures, `${shot.name}-${size}-${colorScheme}.webp`),
        Buffer.from(webp, 'base64'),
      );
      const percent = (value, whole) => Math.round((value / whole) * 1000) / 10;
      const { width, height } = options.viewport;
      spots[shot.name][size] = [
        percent(box.x, width),
        percent(box.y, height),
        percent(box.width, width),
        percent(box.height, height),
      ];
      await page.close();
    }
  }
}
await browser.close();
server.close();

const lines = Object.entries(spots).map(
  ([name, { wide, phone }]) =>
    `  ${name}: { wide: [${wide.join(', ')}], phone: [${phone.join(', ')}] },`,
);
await writeFile(
  path.join(site, 'src/app/rigwrench-guide-spots.ts'),
  `// Written by tools/rigwrench-guide.mjs. Don't edit it by hand.\n` +
    `/** Where to click in each picture: left, top, width and height, in percent. */\n` +
    `export const GUIDE_SPOTS = {\n${lines.join('\n')}\n} as const;\n`,
);
console.log(`Took ${SHOTS.length} screens.`);
