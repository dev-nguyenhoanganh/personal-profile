// Turns pages of the running site into files for Figma, so a UI change can be designed on top of
// the real page and approved there before it is coded.
//
//   npm run dev                       (in another terminal)
//   npm run figma -- --pages home,work --views desktop,mobile --themes light,dark
//   npm run figma -- --file draft.html --views desktop      (a draft: any self-contained HTML file)
//
// Output, in figma-snapshots/ (git-ignored), named <page>-<view>-<theme>:
//   .layers.json  open it with the plugin in /figma-plugin: editable layers
//   .html         the page as one file, no script, every image embedded (for Figma's html_to_figma)
//   .png          what it should look like, to compare the import with
// Needs Playwright with Chromium. It is not a dependency of the site: `npm i -g playwright`,
// or point PLAYWRIGHT_PATH at an installed copy.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { layersOf } from './layers.mjs';

const PAGES = {
  home: '/',
  story: '/story',
  work: '/work',
  photography: '/photography',
  mountains: '/mountains',
  writing: '/writing',
};
const VIEWS = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

const { values: args } = parseArgs({
  options: {
    url: { type: 'string', default: 'http://localhost:9000' },
    out: { type: 'string', default: 'figma-snapshots' },
    pages: { type: 'string', default: Object.keys(PAGES).join(',') },
    views: { type: 'string', default: 'desktop,mobile' },
    themes: { type: 'string', default: 'light' },
    lang: { type: 'string', default: 'vi' },
    file: { type: 'string' },
  },
});

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  const globalRoot = () => path.join(execSync('npm root -g', { encoding: 'utf8' }).trim(), 'playwright');
  for (const find of [() => process.env.PLAYWRIGHT_PATH || 'playwright', globalRoot]) {
    try {
      return require(find());
    } catch {
      // try the next place
    }
  }
  throw new Error('Playwright not found. Run `npm i -g playwright && npx playwright install chromium`.');
}

const pick = (list, from, what) =>
  list.split(',').map((name) => {
    if (!(name in from)) throw new Error(`Unknown ${what} "${name}". Use: ${Object.keys(from).join(', ')}`);
    return name;
  });

const jobs = [];
const draft = args.file && path.basename(args.file).replace(/\.html?$/, '');
for (const page of draft ? [draft] : pick(args.pages, PAGES, 'page'))
  for (const view of pick(args.views, VIEWS, 'view'))
    for (const theme of pick(args.themes, { light: 1, dark: 1 }, 'theme')) jobs.push({ page, view, theme });

// Runs in the page: reveal everything that waits for a scroll, and let lazy photos load.
async function settle() {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = 'eager'));
  for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight / 2) {
    window.scrollTo(0, y);
    await wait(150);
  }
  await Promise.all([...document.images].map((img) => img.complete || new Promise((r) => (img.onload = img.onerror = r))));
  window.scrollTo(0, 0);
  await wait(900);
}

// Runs in the page: make the document stand alone. Figma lays the HTML out in a viewport of its
// own size, so everything that depends on the viewport is resolved to pixels here.
async function freeze({ smoke, width, height }) {
  const cache = new Map();
  const embed = (url) => {
    if (!cache.has(url)) {
      cache.set(
        url,
        fetch(url)
          .then((r) => r.blob())
          .then((blob) => new Promise((done) => {
            const reader = new FileReader();
            reader.onload = () => done(reader.result);
            reader.readAsDataURL(blob);
          })),
      );
    }
    return cache.get(url);
  };

  const px = (css) =>
    css
      .replace(/env\([^()]*\)/g, '0px')
      .replace(/(-?[\d.]+)(?:[lsd]?vw)\b/g, (_, n) => `${(n * width) / 100}px`)
      .replace(/(-?[\d.]+)(?:[lsd]?vh)\b/g, (_, n) => `${(n * height) / 100}px`)
      .replace(/position:\s*fixed/g, 'position: absolute')
      .replace(/position:\s*sticky/g, 'position: relative')
      // Figma knows the family by its Google Fonts name
      .replace(/Nunito Variable/g, 'Nunito');

  // Figma does not know text-wrap: balance, so the line breaks it made are written out.
  for (const el of document.querySelectorAll('h1, h2, h3, h4, p, blockquote')) {
    if (getComputedStyle(el).textWrapStyle !== 'balance') continue;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    const breaks = [];
    let line = null;
    for (const node of texts) {
      for (const word of node.data.matchAll(/\S+/g)) {
        const range = document.createRange();
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        const { bottom } = range.getBoundingClientRect();
        if (line !== null && bottom > line + 4) breaks.push([node, word.index]);
        line = bottom;
      }
    }
    for (const [node, at] of breaks.reverse()) node.splitText(at).before(document.createElement('br'));
  }

  // Fixed parts (the sidebar, the top bar) keep the box they have on the first screen, and
  // scrolled sliders stay where they are: a static file always starts at scroll 0.
  for (const el of document.querySelectorAll('body *')) {
    if (el.scrollLeft && el.firstElementChild) el.firstElementChild.style.marginLeft = `${-el.scrollLeft}px`;
    if (getComputedStyle(el).position !== 'fixed' || el.closest('.fall') || el.matches('.shader-bg')) continue;
    const box = el.getBoundingClientRect();
    el.style.cssText += `;inset:auto;left:${box.left}px;top:${box.top}px;width:${box.width}px;height:${box.height}px;margin:0;transform:none`;
  }

  // keep only the rules that apply at this size, without their @media / @supports wrapper
  const flatten = (rules) =>
    [...rules].flatMap((rule) => {
      if (rule instanceof CSSMediaRule) return window.matchMedia(rule.conditionText).matches ? flatten(rule.cssRules) : [];
      if (rule instanceof CSSSupportsRule) return CSS.supports(rule.conditionText) ? flatten(rule.cssRules) : [];
      if (rule instanceof CSSStyleRule || rule instanceof CSSFontFaceRule) return [rule.cssText];
      return []; // keyframes
    });
  let css = px([...document.styleSheets].flatMap((sheet) => flatten(sheet.cssRules)).join('\n'));
  for (const [whole, url] of css.matchAll(/url\("?((?!data:|#)[^")]+)"?\)/g)) {
    css = css.replace(whole, `url("${await embed(new URL(url, location.href).href)}")`);
  }

  const pageHeight = document.documentElement.scrollHeight;
  const images = [...document.images].filter((img) => img.currentSrc);
  await Promise.all(
    images.map(async (img) => {
      const src = await embed(img.currentSrc);
      img.removeAttribute('srcset');
      img.removeAttribute('sizes');
      img.removeAttribute('loading');
      img.removeAttribute('decoding');
      img.src = src;
    }),
  );
  document.querySelectorAll('source, script, link, style, noscript, .skip, .fall, vite-error-overlay').forEach((el) => el.remove());
  document.querySelectorAll('[style]').forEach((el) => el.setAttribute('style', px(el.getAttribute('style'))));

  // The smoke stays put while the page scrolls. On a long artboard it is repeated down the page,
  // every other copy upside down so the ribbon joins up.
  const canvas = document.querySelector('canvas.shader-bg');
  const start = document.querySelector('.hero')?.getBoundingClientRect().bottom ?? 0;
  const layer = document.createElement('div');
  layer.dataset.name = 'Smoke';
  layer.style.cssText = `position:absolute;left:0;top:${start}px;width:${width}px;height:${pageHeight - start}px;overflow:hidden;z-index:-2`;
  for (let y = 0, i = 0; y < pageHeight - start; y += height, i += 1) {
    const img = document.createElement('img');
    img.src = smoke[i % 2];
    img.style.cssText = `position:absolute;left:0;top:${y}px;width:${width}px;height:${height}px;max-width:none`;
    layer.append(img);
  }
  canvas?.parentElement.replaceWith(layer);

  const style = document.createElement('style');
  style.textContent = `${css}
    *, *::before, *::after { animation: none !important; transition: none !important; }
    html, body { width: ${width}px !important; min-height: ${pageHeight}px; overflow: hidden; }
    body { position: relative; z-index: 0; background: var(--night); }`;
  document.head.append(style);
  return `<!DOCTYPE html>\n${document.documentElement.outerHTML}`;
}

const dataUri = (buffer) => `data:image/jpeg;base64,${buffer.toString('base64')}`;

fs.mkdirSync(args.out, { recursive: true });
const browser = await loadPlaywright().chromium.launch();

// The live page, frozen into one HTML file.
async function snapshot({ page: name, view, theme }) {
  const size = VIEWS[view];
  const context = await browser.newContext({
    viewport: size,
    locale: args.lang === 'vi' ? 'vi-VN' : 'en-US',
    reducedMotion: 'reduce',
    isMobile: view === 'mobile',
    hasTouch: view === 'mobile',
  });
  await context.addInitScript(
    ([t, l]) => {
      localStorage.setItem('theme', t);
      localStorage.setItem('lang-picked', l);
      localStorage.setItem('season', 'off');
    },
    [theme, args.lang],
  );
  const page = await context.newPage();
  await page.goto(args.url + PAGES[name], { waitUntil: 'load' });
  await page.waitForSelector('#main');
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(settle);

  // the smoke alone, photographed below the home hero, where it is not cut off
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(600);
  const solo = await page.addStyleTag({
    content: '#root * { visibility: hidden !important } #root canvas.shader-bg { visibility: visible !important }',
  });
  const shot = await page.screenshot();
  await solo.evaluate((el) => el.remove());
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
  const smoke = [
    dataUri(await sharp(shot).jpeg({ quality: 88 }).toBuffer()),
    dataUri(await sharp(shot).flip().jpeg({ quality: 88 }).toBuffer()),
  ];

  // the title becomes the name of the frame in Figma
  await page.evaluate((title) => (document.title = title), `${name} / ${view} / ${theme}`);
  const html = await page.evaluate(freeze, { smoke, ...size });
  await context.close();
  return html;
}

for (const job of jobs) {
  const file = path.join(args.out, `${job.page}-${job.view}-${job.theme}`);
  const html = draft ? fs.readFileSync(args.file, 'utf8') : await snapshot(job);
  fs.writeFileSync(`${file}.html`, html);

  // open the file by itself: the picture shows whether it really stands alone
  const alone = await browser.newPage({ viewport: { width: VIEWS[job.view].width, height: 700 } });
  await alone.goto(pathToFileURL(path.resolve(`${file}.html`)).href);
  await alone.evaluate(() => document.fonts.ready);
  await alone.screenshot({ path: `${file}.png`, fullPage: true });
  const layers = await layersOf(alone, job.theme);
  if (draft) layers.page.name = `${job.page} / ${job.view} / ${job.theme}`;
  fs.writeFileSync(`${file}.layers.json`, JSON.stringify(layers));
  await alone.close();
  console.log(`${file}  ${(fs.statSync(`${file}.layers.json`).size / 1e6).toFixed(1)} MB`);
}
await browser.close();
