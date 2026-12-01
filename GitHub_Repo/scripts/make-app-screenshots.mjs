#!/usr/bin/env node
// Plain app screenshots (no marketing frame) at a typical phone size: 360x800 CSS px @3x = 1080x2400 px.
// HONEST SCOPE: these are the real app UI (dist/www) rendered in desktop Chromium with a phone viewport and a fake native bridge,
// NOT captured on a physical Android phone. Status bar / navigation bar of Android are therefore absent.
// Usage: node scripts/make-app-screenshots.mjs <outDir>   (run `npm run build:www` first)
import fs from 'node:fs';
import path from 'node:path';
import { loadPlaywright, ORIGIN, WWW, ROOT } from '../tests/helpers.mjs';
import { openApp, ready } from '../tests/helpers.mjs';

const outDir = path.resolve(process.argv[2] || path.join(ROOT, '..', 'Screenshots', 'app'));
fs.mkdirSync(outDir, { recursive: true });
const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const SKIP = "try{localStorage.setItem('ky1:onb','1')}catch(e){}";
const DARK = SKIP + "try{localStorage.setItem('ky1:settings',JSON.stringify({theme:'dark'}))}catch(e){}";
const LOCK = SKIP + "try{localStorage.setItem('ky1:pin',JSON.stringify({s:'00',h:'00'}))}catch(e){}";
const q = encodeURIComponent('خونریزی');

// {file, route, init, scroll, note}
const SHOTS = [
  { file: '01-onboarding', route: '/', init: '' },
  { file: '02-home', route: '/' },
  { file: '03-emergency', route: '/emergency' },
  { file: '04-cpr-guide', route: '/guide/fa-cpr-adult' },
  { file: '05-cpr-guide-steps', route: '/guide/fa-cpr-adult', scroll: 1100 },
  { file: '06-first-aid', route: '/firstaid' },
  { file: '07-search', route: '/search?q=' + q },
  { file: '08-emergency-bag', route: '/bag' },
  { file: '09-family-plan', route: '/plan' },
  { file: '10-phone-numbers', route: '/numbers' },
  { file: '11-tools', route: '/tools' },
  { file: '12-compass', route: '/tool/compass' },
  { file: '13-earthquake-guide', route: '/guide/eq-during' },
  { file: '14-modem-guide', route: '/guide/in-modem-restart' },
  { file: '15-modem-settings-backup', route: '/guide/in-modem-settings-backup' },
  { file: '16-phone-emergency-settings', route: '/guide/in-phone-emergency-settings' },
  { file: '17-checklist-modem', route: '/checklist/cl-modem-home' },
  { file: '18-learn', route: '/learn' },
  { file: '19-quiz', route: '/quiz/q-infra' },
  { file: '20-daily-plan', route: '/daily' },
  { file: '21-war-safety', route: '/cat/war' },
  { file: '22-settings', route: '/settings' },
  { file: '23-more', route: '/more' },
  { file: '24-about', route: '/about' },
  { file: '25-lock-screen', route: '/', init: LOCK },
  { file: '26-home-dark', route: '/', init: DARK },
  { file: '27-emergency-dark', route: '/emergency', init: DARK },
  { file: '28-guide-dark', route: '/guide/fa-cpr-adult', init: DARK },
];
const VIEW = { viewport: { width: 360, height: 800 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true };
let bad = 0;
for (const s of SHOTS) {
  const init = s.init === undefined ? SKIP : s.init;
  const ctx = await browser.newContext({ ...VIEW, locale: 'fa-IR', serviceWorkers: 'block', colorScheme: 'light' });
  const page = await ctx.newPage();
  const ext = [], errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await page.route('**/*', (route) => {
    const u = new URL(route.request().url());
    if (u.origin !== ORIGIN) { ext.push(u.href); return route.abort(); }
    let p = decodeURIComponent(u.pathname); if (p === '/') p = '/index.html';
    const f = path.join(WWW, p);
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return route.fulfill({ status: 404, body: 'nf' });
    const mime = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' }[path.extname(f)] || 'application/octet-stream';
    return route.fulfill({ status: 200, contentType: mime, body: fs.readFileSync(f) });
  });
  await page.addInitScript(() => { window.KYBridge = { dial() {}, share() {}, print() {}, keepOn() {}, exit() {}, torch() { return true; } }; });
  if (init) await page.addInitScript(init);
  await page.goto(ORIGIN + '/index.html#' + s.route, { waitUntil: 'load' });
  await ready(page);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  if (s.scroll) { await page.evaluate((y) => window.scrollTo(0, y), s.scroll); await page.waitForTimeout(250); }
  const sw = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const out = path.join(outDir, s.file + '.png');
  await page.screenshot({ path: out, type: 'png' });
  const flag = ext.length || errs.length || sw > 1 ? '  ⚠ ' + JSON.stringify({ ext, errs, overflowX: sw }) : '';
  if (flag) bad++;
  console.log('✓', s.file, flag);
  await ctx.close();
}
await browser.close();
if (bad) { console.error(bad + ' screenshot(s) had problems'); process.exit(1); }
