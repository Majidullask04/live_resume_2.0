import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://localhost:3005/', { waitUntil: 'networkidle0', timeout: 60000 });
await new Promise((r) => setTimeout(r, 3500));
const d = await page.evaluate(() => {
  const out = {};
  out.scrollY = window.scrollY;
  const hero = document.querySelector('section#landing');
  const cs = getComputedStyle(hero);
  out.hero = {
    top: hero.getBoundingClientRect().top,
    h: hero.getBoundingClientRect().height,
    marginTop: cs.marginTop,
    marginBottom: cs.marginBottom,
    paddingTop: cs.paddingTop,
    paddingBottom: cs.paddingBottom,
    minHeight: cs.minHeight,
    display: cs.display,
    position: cs.position,
  };
  const main = document.querySelector('.hallmark-main');
  out.main = { top: main.getBoundingClientRect().top, h: main.getBoundingClientRect().height, padTop: getComputedStyle(main).paddingTop };
  const about = document.querySelector('#about .hallmark-about__body');
  const acs = getComputedStyle(about);
  out.about = { clientWidth: about.clientWidth, ch: getComputedStyle(about).maxWidth, fontSize: acs.fontSize, gridColumn: acs.gridColumn };
  const stats = document.querySelector('#about .hallmark-stats');
  out.stats = { top: stats.getBoundingClientRect().top, h: stats.getBoundingClientRect().height, gridColumn: getComputedStyle(stats).gridColumn, w: stats.getBoundingClientRect().width };
  const aboutGrid = document.querySelector('#about .hallmark-about__grid');
  out.aboutGrid = { top: aboutGrid.getBoundingClientRect().top, h: aboutGrid.getBoundingClientRect().height, gridTemplate: getComputedStyle(aboutGrid).gridTemplateColumns };
  const sec = document.querySelector('#about .hallmark-section');
  out.aboutSection = { top: sec.getBoundingClientRect().top, h: sec.getBoundingClientRect().height };
  const words = (el) => (el ? el.innerText.trim().split(/\s+/).filter(Boolean).length : null);
  out.aboutWords = words(about);
  return out;
});
console.log(JSON.stringify(d, null, 1));
await browser.close();
