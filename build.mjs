import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { layout } from './src/layout.mjs';
import { notFound } from './src/not-found.mjs';
import { home } from './src/pages/home.mjs';
import { calculator } from './src/pages/calculator.mjs';
import { exchange } from './src/pages/exchange.mjs';
import { companyCar } from './src/pages/company-car.mjs';
import { template } from './src/pages/template.mjs';
import { support } from './src/pages/support.mjs';
import { privacy } from './src/pages/privacy.mjs';
import { terms } from './src/pages/terms.mjs';

const site = JSON.parse(await readFile('site.json', 'utf8'));
const pages = [home, calculator, exchange, companyCar, template, support, privacy, terms];
const languages = ['nl', 'en'];
const output = 'docs';

const absolute = path => `${site.origin}/${path.replace(/(^|\/)index\.html$/, '$1')}`;

const money = (amount, language) => language === 'nl'
  ? `€ ${amount.toFixed(2).replace('.', ',')}`
  : `€${amount.toFixed(2)}`;

const context = (page, language) => {
  const root = language === 'nl' ? '' : '../';
  const link = target => root + target.path[language];
  return {
    site, language, root,
    name: site.name,
    yearPrice: money(site.yearPrice, language),
    monthPrice: money(site.monthPrice, language),
    url: absolute(page.path[language]),
    absolute,
    page,
    image: `${site.origin}/assets/og/${page.id}-${language}.png`,
    links: Object.fromEntries(pages.map(target => [target.id, link(target)])),
    translation: root + page.path[language === 'nl' ? 'en' : 'nl'],
    alternates: Object.fromEntries(languages.map(other => [other, absolute(page.path[other])])),
  };
};

const sitemapEntry = (page, language) => `  <url>
    <loc>${absolute(page.path[language])}</loc>
    <lastmod>${site.updated}</lastmod>
${languages.map(other => `    <xhtml:link rel="alternate" hreflang="${other}" href="${absolute(page.path[other])}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(page.path.en)}"/>
  </url>`;

const write = (path, text) => writeFile(`${output}/${path}`, text);

await rm(output, { recursive: true, force: true });
await mkdir(`${output}/en`, { recursive: true });
await cp('src/assets', `${output}/assets`, { recursive: true });

for (const page of pages) {
  for (const language of languages) {
    const ctx = context(page, language);
    await write(page.path[language], layout(ctx, page[language](ctx)));
  }
}

await write('404.html', notFound(site));
await write('CNAME', `${new URL(site.origin).hostname}\n`);
await write('.nojekyll', '');
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`);
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.flatMap(page => languages.map(language => sitemapEntry(page, language))).join('\n')}
</urlset>
`);
