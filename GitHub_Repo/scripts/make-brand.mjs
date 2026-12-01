// KomakHamrah (کمک‌همراه) brand kit generator: logo SVGs, Android launcher icons, store icon, banner, lockups.
// Original artwork: heart held by a cradle-arc, with a pulse line. No Red Cross / Red Crescent emblem, no third-party marks.
// Usage: node scripts/make-brand.mjs <BrandDir> <android res dir>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPlaywright } from '../tests/helpers.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const brandDir = path.resolve(process.argv[2] || path.join(ROOT, '..', 'Brand'));
const resDir = path.resolve(process.argv[3] || path.join(ROOT, 'android/apktool-shell/res'));
const FONTS = path.join(ROOT, 'node_modules/vazirmatn/fonts/webfonts');
const NAME_FA = 'کمک‌همراه', NAME_EN = 'KOMAK HAMRAH', FILE = 'komakhamrah';

const C = { c1: '#FF3E6C', c2: '#FF6B4A', c3: '#FFA23D', ink: '#2A0F2E', white: '#FFFFFF' };

// ---------- mark (512 box). Heart = Material "favorite" outline scaled ×12.5 ----------
const HEART = 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';
const HT = 'translate(106 58.5) scale(12.5)';                      // heart spans x 131..381, y 96..325
const PULSE = 'M4.9 12.1 H8.6 L10.2 8.6 L12.6 15.6 L14.3 10.6 L15.3 12.1 H19.1';
const CRADLE = 'M126 316 C146 408 366 408 386 316';

function markInner(kind = 'color', id = 'm', flat = false) {
  const gl = (s) => `${id}${s}`;
  const maskDef = `<mask id="${gl('k')}" maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512"><rect width="512" height="512" fill="#fff"/><path d="${PULSE}" transform="${HT}" fill="none" stroke="#000" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></mask>`;
  if (kind !== 'color') {
    const col = kind === 'white' ? C.white : C.ink;
    return `<defs>${maskDef}</defs><g mask="url(#${gl('k')})"><path d="${HEART}" transform="${HT}" fill="${col}"/></g><path d="${CRADLE}" fill="none" stroke="${col}" stroke-opacity=".6" stroke-width="22" stroke-linecap="round"/>`;
  }
  const defs = `<defs>${maskDef}
<linearGradient id="${gl('h')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#FFD9E2"/></linearGradient>
<clipPath id="${gl('c')}"><path d="${HEART}" transform="${HT}"/></clipPath>
${flat ? '' : `<filter id="${gl('s')}" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur stdDeviation="1.15"/></filter>`}</defs>`;
  const shadow = flat ? '' : `<path d="${HEART}" transform="translate(0 16) ${HT}" fill="#7A0A2E" fill-opacity=".38" filter="url(#${gl('s')})"/>`;
  const gloss = flat ? '' : `<g clip-path="url(#${gl('c')})"><ellipse cx="206" cy="132" rx="58" ry="26" transform="rotate(-28 206 132)" fill="#fff" fill-opacity=".85"/></g>`;
  return `${defs}${shadow}<g mask="url(#${gl('k')})"><path d="${HEART}" transform="${HT}" fill="url(#${gl('h')})"/></g>${gloss}
<path d="${CRADLE}" fill="none" stroke="#fff" stroke-opacity=".30" stroke-width="30" stroke-linecap="round"/>
<path d="${CRADLE}" fill="none" stroke="#fff" stroke-opacity=".92" stroke-width="18" stroke-linecap="round"/>`;
}

function bgDefs(id) {
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.c1}"/><stop offset=".55" stop-color="${C.c2}"/><stop offset="1" stop-color="${C.c3}"/></linearGradient>
<radialGradient id="${id}r" cx=".25" cy=".08" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="${id}v" x1="0" y1=".55" x2="0" y2="1"><stop offset="0" stop-color="#7A0A2E" stop-opacity="0"/><stop offset="1" stop-color="#7A0A2E" stop-opacity=".30"/></linearGradient></defs>`;
}
const wrap = (inner, vb = '0 0 512 512', size = 512) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${size}" height="${size}">${inner}</svg>`;

function iconSVG({ rounded = true, scale = 1, id = 'i', flat = false } = {}) {
  const r = rounded ? ' rx="116"' : '';
  const bg = `<rect width="512" height="512"${r} fill="url(#${id}b)"/><rect width="512" height="512"${r} fill="url(#${id}br)"/><rect width="512" height="512"${r} fill="url(#${id}bv)"/>` +
    (rounded ? `<rect x="1.5" y="1.5" width="509" height="509" rx="114.5" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3"/>` : '');
  const t = `translate(256 256) scale(${scale}) translate(-256 -250)`;
  return wrap(`${bgDefs(id + 'b').replace(`id="${id}br"`, `id="${id}br"`)}${bg}<g transform="${t}">${markInner('color', id + 'm', flat)}</g>`);
}
const bgOnlySVG = () => wrap(`${bgDefs('bg')}<rect width="512" height="512" fill="url(#bgb)"/><rect width="512" height="512" fill="url(#bgbr)"/>`.replace(/url\(#bg\)/g, 'url(#bgb)').replace('id="bg"', 'id="bgb"').replace('id="bgr"', 'id="bgbr"'));
const foregroundSVG = () => wrap(`<g transform="translate(256 256) scale(0.86) translate(-256 -250)">${markInner('color', 'fg')}</g>`);
const markOnlySVG = (kind) => wrap(`<g transform="translate(0 -70)">${markInner(kind, 'mk')}</g>`, '0 0 512 372', 512).replace('width="512" height="512"', 'width="512" height="372"');

// ---------- rendering ----------
const FONT_CSS = ['Black', 'Bold', 'Medium'].map((w, i) => `@font-face{font-family:V;font-weight:${[900, 700, 500][i]};src:url('file://${FONTS}/Vazirmatn-${w}.woff2') format('woff2')}`).join('');
const tmp = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'brand-'));
async function shot(browser, html, w, h, out, { transparent = true, scale = 1 } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const page = await ctx.newPage();
  const file = path.join(tmp, 'p' + Math.random().toString(36).slice(2) + '.html');
  fs.writeFileSync(file, `<!doctype html><meta charset="utf-8"><style>${FONT_CSS}html,body{margin:0;padding:0;background:${transparent ? 'transparent' : '#fff'}}svg{display:block}*{box-sizing:border-box}</style>${html}`);
  await page.goto('file://' + file); await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, omitBackground: transparent, clip: { x: 0, y: 0, width: w, height: h } });
  await ctx.close();
}
const sized = (svg, px) => svg.replace(/width="\d+" height="\d+"/, `width="${px}" height="${px}"`);

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
fs.mkdirSync(brandDir, { recursive: true });
const write = (n, s) => fs.writeFileSync(path.join(brandDir, n), s);

write(`${FILE}-icon.svg`, iconSVG({ rounded: true }));
write(`${FILE}-icon-square.svg`, iconSVG({ rounded: false }));
write(`${FILE}-mark.svg`, markOnlySVG('color'));
write(`${FILE}-mark-white.svg`, markOnlySVG('white'));
write(`${FILE}-mark-dark.svg`, markOnlySVG('ink'));

await shot(browser, sized(iconSVG({ rounded: false, id: 's' }), 512), 512, 512, path.join(brandDir, `${FILE}-icon-512.png`), { transparent: false });
await shot(browser, sized(iconSVG({ rounded: true, id: 'r' }), 512), 512, 512, path.join(brandDir, `${FILE}-icon-512-rounded.png`));
await shot(browser, sized(iconSVG({ rounded: true, id: 'x' }), 1024), 1024, 1024, path.join(brandDir, `${FILE}-icon-1024.png`));

const dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
for (const [name, k] of Object.entries(dens)) {
  const d = path.join(resDir, `mipmap-${name}`); fs.mkdirSync(d, { recursive: true });
  const L = Math.round(48 * k), A = Math.round(108 * k);
  await shot(browser, sized(iconSVG({ rounded: true, id: 'l' }), L), L, L, path.join(d, 'ic_launcher.png'));
  await shot(browser, sized(foregroundSVG(), A), A, A, path.join(d, 'ic_launcher_foreground.png'));
  await shot(browser, sized(bgOnlySVG(), A), A, A, path.join(d, 'ic_launcher_background.png'), { transparent: false });
}
fs.mkdirSync(path.join(resDir, 'mipmap-anydpi-v26'), { recursive: true });
fs.writeFileSync(path.join(resDir, 'mipmap-anydpi-v26/ic_launcher.xml'), `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@mipmap/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
`);

// keep the (uncompiled) Gradle reference project's launcher icons identical to the shipped shell
const gradleRes = path.join(ROOT, 'android/reference-gradle/app/src/main/res');
if (fs.existsSync(gradleRes) && path.resolve(gradleRes) !== resDir) {
  for (const d of fs.readdirSync(resDir).filter((n) => n.startsWith('mipmap-'))) fs.cpSync(path.join(resDir, d), path.join(gradleRes, d), { recursive: true });
}

function lockup(textCol, subCol, id) {
  return `<div style="width:1300px;height:420px;display:flex;align-items:center;justify-content:center;gap:56px;direction:ltr">
  <div style="width:300px;height:300px">${sized(iconSVG({ rounded: true, id }), 300)}</div>
  <div style="direction:rtl;text-align:right;font-family:V;color:${textCol}"><div style="font-weight:900;font-size:150px;line-height:1.1">${NAME_FA}</div>
  <div style="direction:ltr;text-align:left;font-weight:500;font-size:44px;letter-spacing:.34em;color:${subCol};margin-top:4px;padding-left:6px">${NAME_EN}</div></div></div>`;
}
await shot(browser, lockup('#FFFFFF', '#FFC7D3', 'la'), 1300, 420, path.join(brandDir, `${FILE}-lockup-for-dark.png`));
await shot(browser, lockup(C.ink, '#E0405F', 'lb'), 1300, 420, path.join(brandDir, `${FILE}-lockup-for-light.png`));

const chip = (t) => `<span style="display:inline-block;padding:8px 18px;border-radius:999px;background:rgba(255,255,255,.12);border:1.5px solid rgba(255,255,255,.26);font-weight:500;font-size:24px;margin-left:10px">${t}</span>`;
const banner = `<div style="position:relative;width:1024px;height:500px;overflow:hidden;font-family:V;color:#fff;background:linear-gradient(135deg,#1B1038 0%,#3A1456 55%,#6A1B52 100%)">
 <div style="position:absolute;left:-60px;top:-120px;width:640px;height:640px;border-radius:50%;background:radial-gradient(circle,rgba(255,92,110,.50),rgba(255,92,110,0) 68%)"></div>
 <div style="position:absolute;right:-140px;bottom:-200px;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,rgba(255,162,61,.28),rgba(255,162,61,0) 70%)"></div>
 <div style="position:absolute;left:84px;top:92px;width:316px;height:316px;filter:drop-shadow(0 22px 30px rgba(10,0,30,.55))">${sized(iconSVG({ rounded: true, id: 'bn' }), 316)}</div>
 <div style="position:absolute;right:58px;top:78px;width:580px;direction:rtl;text-align:right">
   <div style="font-weight:900;font-size:108px;line-height:1.15">${NAME_FA}</div>
   <div style="font-weight:700;font-size:38px;line-height:1.5;margin-top:4px">راهنمای آفلاین ایمنی و آمادگی</div>
   <div style="margin-top:26px;direction:rtl">${chip('بدون اینترنت')}${chip('بدون مجوز')}${chip('۱۳۴ راهنما')}</div>
   <div style="margin-top:22px;font-weight:500;font-size:22px;opacity:.8;direction:ltr;text-align:right;letter-spacing:.3em">${NAME_EN}</div>
 </div></div>`;
await shot(browser, banner, 1024, 500, path.join(brandDir, `${FILE}-banner-1024x500.png`), { transparent: false });
await browser.close();

// in-app logo module (flat: no blur filters) — full icon incl. gradient squircle
fs.writeFileSync(path.join(ROOT, 'src/brand-mark.js'), `// generated by scripts/make-brand.mjs — do not edit\nexport const MARK_SVG = ${JSON.stringify(iconSVG({ rounded: true, id: 'ky', flat: true }))};\n`);
fs.rmSync(tmp, { recursive: true, force: true });
console.log('brand ok →', brandDir);
