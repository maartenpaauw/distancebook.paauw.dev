import { mkdir, readFile, readdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const assets = pathToFileURL(`${process.cwd()}/src/assets/`).href;
const style = await readFile('src/assets/style.css', 'utf8');
const site = JSON.parse(await readFile('site.json', 'utf8'));

const browser = await chromium.launch({ executablePath: process.env.CHROME });
const page = await browser.newPage({ reducedMotion: 'reduce', colorScheme: 'light' });
await page.goto(pathToFileURL(`${process.cwd()}/docs/404.html`).href);

for (const [file, size] of [['favicon-32', 32], ['apple-touch-icon', 180], ['icon-512', 512]]) {
  await page.setViewportSize({ width: size, height: size });
  const rounded = await readFile('src/assets/icon.svg', 'utf8');
  const icon = file === 'favicon-32' ? rounded : rounded.replace('rx="229"', '').replace(/<rect class="edge"[^>]*>/, '');
  await page.setContent(`<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>${icon}`);
  await page.screenshot({ path: `src/assets/${file}.png`, omitBackground: true });
}

await mkdir('src/assets/og', { recursive: true });
await page.setViewportSize({ width: 1200, height: 630 });
for (const language of ['nl', 'en']) {
  const folder = language === 'nl' ? 'docs' : 'docs/en';
  for (const file of (await readdir(folder)).filter(name => name.endsWith('.html') && name !== '404.html')) {
    const html = await readFile(`${folder}/${file}`, 'utf8');
    const id = html.match(/og:image" content="[^"]+\/([^/]+)\.png"/)[1];
    const heading = html.match(/<h1>(.*?)<\/h1>/s)[1];
    await page.goto(assets);
    await page.setContent(`<base href="${assets}"><style>${style.replace('url(overpass.woff2)', `url(${assets}overpass.woff2)`)}
body{width:1200px;height:630px;overflow:hidden;background:#fff;color:#171b24}
.card{position:absolute;inset:64px 64px auto;z-index:1}.card .brand{font-size:34px;margin-bottom:22px}.card h1{font-size:${heading.length > 42 ? 74 : 84}px;max-width:1000px}
.meter{position:absolute;right:64px;bottom:64px;width:270px}</style>
<div class="card"><p class="brand">${site.name}</p><h1>${heading}</h1></div><img class="meter" src="icon.svg">`, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `src/assets/og/${id}.png` });
  }
}
await browser.close();
