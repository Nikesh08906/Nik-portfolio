/**
 * Renders the social preview image (public/og.png, 1200×630) and the iOS home-screen icon
 * (public/apple-touch-icon.png, 180×180) from the content in src/data/content.ts.
 *
 * Run it again after changing your name, title or hero line:
 *   npx -y playwright@1 install chromium   (once, if Playwright has no browser yet)
 *   node scripts/make-og.mjs
 *
 * Playwright is not a project dependency on purpose: the images are committed, so builds and
 * deploys never need a browser.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(join(root, 'package.json'));

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.error('Playwright is needed for this script: npm i -D playwright, then run it again.');
  process.exit(1);
}

// Read the few strings we need straight out of content.ts (no TS toolchain needed here).
const content = readFileSync(join(root, 'src/data/content.ts'), 'utf8');
const field = (name) => content.match(new RegExp(`${name}: '([^']*)'`))?.[1] ?? '';
const firstName = field('firstName');
const lastName = field('lastName');
const title = field('title');
const pitch = field('heroLine');

const font = (pkg, file) =>
  `data:font/woff2;base64,${readFileSync(join(root, 'node_modules/@fontsource-variable', pkg, 'files', file)).toString('base64')}`;
const fontCss = `
  @font-face { font-family: Display; font-weight: 200 800; src: url(${font('bricolage-grotesque', 'bricolage-grotesque-latin-wght-normal.woff2')}); }
  @font-face { font-family: Body; font-weight: 100 900; src: url(${font('inter', 'inter-latin-wght-normal.woff2')}); }
  @font-face { font-family: Mono; font-weight: 100 800; src: url(${font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2')}); }
`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const og = `<!doctype html><html><head><style>${fontCss}
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #05060a; color: #e8eaf0; font-family: Body; position: relative; }
  .grid { position: absolute; inset: 0;
    background-image: linear-gradient(rgb(255 255 255 / .04) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / .04) 1px, transparent 1px);
    background-size: 30px 30px;
    mask-image: radial-gradient(120% 90% at 75% 45%, #000 30%, transparent 75%); }
  .glow { position: absolute; width: 640px; height: 640px; right: -120px; top: -40px; border-radius: 50%;
    background: radial-gradient(circle, rgb(60 232 255 / .30), rgb(60 232 255 / .08) 45%, transparent 70%); filter: blur(10px); }
  .ring { position: absolute; right: 120px; top: 135px; width: 330px; height: 330px; border-radius: 50%;
    border: 3px solid rgb(60 232 255 / .9); box-shadow: 0 0 60px rgb(60 232 255 / .45), inset 0 0 60px rgb(60 232 255 / .25); }
  .ring::before { content: ''; position: absolute; inset: 44px; border-radius: 50%; border: 1px dashed rgb(60 232 255 / .35); }
  .ring::after { content: ''; position: absolute; left: 50%; top: 50%; width: 34px; height: 34px; margin: -17px; border-radius: 50%;
    background: #3ce8ff; box-shadow: 0 0 40px 8px rgb(60 232 255 / .7); }
  .wrap { position: absolute; inset: 64px 80px 60px; display: flex; flex-direction: column; }
  .eyebrow { font-family: Mono; font-size: 22px; letter-spacing: .18em; text-transform: uppercase; color: #3ce8ff; display: flex; gap: 14px; align-items: center; }
  .eyebrow::before { content: ''; width: 40px; height: 2px; background: #3ce8ff; }
  h1 { font-family: Display; font-weight: 700; font-size: 156px; line-height: .86; letter-spacing: -.055em; margin-top: 40px; }
  h1 .dot { color: #3ce8ff; text-shadow: 0 0 30px rgb(60 232 255 / .7); }
  p { margin-top: 36px; font-size: 30px; line-height: 1.25; max-width: 760px; color: rgb(232 234 240 / .9); }
  .foot { margin-top: auto; font-family: Mono; font-size: 18px; letter-spacing: .12em; text-transform: uppercase; color: #8a90a0; }
  .foot b { color: #e8eaf0; font-weight: 500; }
</style></head><body>
  <div class="grid"></div><div class="glow"></div><div class="ring"></div>
  <div class="wrap">
    <div class="eyebrow">${esc(title)}</div>
    <h1>${esc(firstName)}<br>${esc(lastName)}<span class="dot">.</span></h1>
    <p>${esc(pitch)}</p>
    <div class="foot">Gesture mode · <b>move</b> · <b>pinch</b> · <b>swipe</b></div>
  </div>
</body></html>`;

const icon = `<!doctype html><html><head><style>
  * { margin: 0; } body { width: 180px; height: 180px; background: #05060a; display: grid; place-items: center; }
  .ring { width: 96px; height: 96px; border-radius: 50%; border: 8px solid #3ce8ff; box-shadow: 0 0 24px rgb(60 232 255 / .5); display: grid; place-items: center; }
  .ring::after { content: ''; width: 28px; height: 28px; border-radius: 50%; background: #3ce8ff; }
</style></head><body><div class="ring"></div></body></html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(og);
  await page.evaluate(() => document.fonts.ready);
  writeFileSync(join(root, 'public/og.png'), await page.screenshot({ type: 'png' }));

  await page.setViewportSize({ width: 180, height: 180 });
  await page.setContent(icon);
  writeFileSync(join(root, 'public/apple-touch-icon.png'), await page.screenshot({ type: 'png' }));
  console.log('Wrote public/og.png and public/apple-touch-icon.png');
} finally {
  await browser.close();
}
