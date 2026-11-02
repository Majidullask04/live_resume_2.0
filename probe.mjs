import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
async function probe(width, height) {
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  await page.goto('http://localhost:3005/', { waitUntil: 'networkidle0', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 3500));
  const data = await page.evaluate(() => {
    const out = {};
    const hero = document.querySelector('section#landing');
    const hr = hero.getBoundingClientRect();
    out.hero = { top: hr.top, h: hr.height, bottom: hr.bottom };
    const main = document.querySelector('main');
    out.main = { top: main.getBoundingClientRect().top, h: main.getBoundingClientRect().height, paddingTop: getComputedStyle(main).paddingTop };
    const cs = getComputedStyle(hero);
    out.heroCS = { mt: cs.marginTop, pt: cs.paddingTop, position: cs.position, minH: cs.minHeight, display: cs.display, ai: cs.alignItems };
    out.heroOffsetTop = hero.offsetTop;
    const grid = hero.querySelector('.hallmark-hero__grid');
    const gcs = getComputedStyle(grid);
    out.grid = { rows: gcs.gridTemplateRows, h: grid.getBoundingClientRect().height };
    const copy = hero.querySelector('.hallmark-hero__copy');
    out.copy = { top: copy.getBoundingClientRect().top, h: copy.getBoundingClientRect().height };
    const vis = hero.querySelector('.hallmark-hero__visual');
    out.visual = { top: vis.getBoundingClientRect().top, h: vis.getBoundingClientRect().height };
    const f = hero.querySelector('.hallmark-frame');
    out.frame = { top: f.getBoundingClientRect().top, h: f.getBoundingClientRect().height };
    const h1 = hero.querySelector('h1');
    const h1r = h1.getBoundingClientRect();
    out.h1 = { top: h1r.top, h: h1r.height, bottom: h1r.bottom, fs: getComputedStyle(h1).fontSize, lh: getComputedStyle(h1).lineHeight };
    const lede = hero.querySelector('.hallmark-hero__lede');
    const lr = lede.getBoundingClientRect();
    out.lede = { top: lr.top, bottom: lr.bottom, fs: getComputedStyle(lede).fontSize };
    const cta = hero.querySelector('.hallmark-hero__actions');
    const cr = cta.getBoundingClientRect();
    out.cta = { top: cr.top, bottom: cr.bottom, h: cr.height };
    const sig = hero.querySelector('.hallmark-sig');
    out.sig = { fs: getComputedStyle(sig).fontSize, fw: getComputedStyle(sig).fontWeight, h: sig.getBoundingClientRect().height };
    const fig = hero.querySelector('.hallmark-frame__figure');
    out.fig = { top: fig.getBoundingClientRect().top, h: fig.getBoundingClientRect().height, text: fig.innerText, mark: fig.querySelector('.hallmark-frame__figure-mark')?.innerText };
    const cap = hero.querySelector('.hallmark-frame__cap');
    out.cap = { tag: cap.tagName, top: cap.getBoundingClientRect().top };
    const texts = [...hero.querySelectorAll('h1, h2, p, small, [class*="sub"], [class*="lede"], [class*="eyebrow"], [class*="kicker"], [class*="label"]')]
      .filter((e) => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || parseFloat(s.opacity) === 0) return false; const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; })
      .map((e) => `${e.tagName.toLowerCase()}.${(e.getAttribute('class') || '').split(' ').filter((c) => c.startsWith('hallmark')).join('.') || e.tagName}} :: ${(e.innerText || '').trim().slice(0, 30)}`);
    out.textBlocks = texts;
    const nav = document.querySelector('.hallmark-nav');
    const nr = nav.getBoundingClientRect();
    out.nav = { top: nr.top, h: nr.height, bottom: nr.bottom, actions: [...nav.querySelectorAll('.hallmark-nav__actions, .hallmark-nav__brand, .hallmark-nav__links')].map((el) => { const r = el.getBoundingClientRect(); return { c: el.className, l: r.left, r: r.right, t: r.top, b: r.bottom }; }) };
    out.doc = { scrollH: document.documentElement.scrollHeight, innerW: window.innerWidth, innerH: window.innerHeight, scrollW: document.documentElement.scrollWidth };
    return out;
  });
  console.log(`=== ${width}x${height} ===`);
  console.log(JSON.stringify(data, null, 1));
  await page.close();
}
await probe(1440, 900);
await probe(1920, 1080);
await probe(1280, 800);
const b2 = await browser.newPage();
await b2.setViewport({ width: 375, height: 812 });
await b2.goto('http://localhost:3005/', { waitUntil: 'networkidle0', timeout: 60000 });
await new Promise((r) => setTimeout(r, 3000));
const d2 = await b2.evaluate(() => {
  const nav = document.querySelector('.hallmark-nav');
  const nr = nav.getBoundingClientRect();
  const acts = [...nav.querySelectorAll('.hallmark-nav__actions, .hallmark-nav__brand, .hallmark-nav__links')].map((el) => { const r = el.getBoundingClientRect(); return { c: el.className, l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, h: r.height }; });
  const overflow = [];
  for (const el of document.querySelectorAll('body *')) {
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || parseFloat(s.opacity) === 0) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    if (s.position === 'fixed') continue;
    if (r.right > window.innerWidth + 2 || r.left < -2) overflow.push({ tag: el.tagName, cls: (el.getAttribute('class') || '').slice(0, 60), l: r.left, r: r.right, t: r.top, b: r.bottom });
  }
  return { nav: { l: nr.left, r: nr.right, t: nr.top, b: nr.bottom, w: nr.width, h: nr.height }, acts, overflow: overflow.slice(0, 12) };
});
console.log('=== 375 ===');
console.log(JSON.stringify(d2, null, 1));
await b2.close();
await browser.close();
