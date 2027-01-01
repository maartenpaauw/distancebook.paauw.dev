import { access, readFile, readdir } from 'node:fs/promises';
import { dirname, join, normalize } from 'node:path';

const site = JSON.parse(await readFile('site.json', 'utf8'));
const files = (await readdir('docs', { recursive: true })).filter(file => file.endsWith('.html') && file !== '404.html');
const documents = new Map(await Promise.all(files.map(async file => [file, await readFile(`docs/${file}`, 'utf8')])));
const sitemap = await readFile('docs/sitemap.xml', 'utf8');
const problems = [];
const fail = (file, text) => problems.push(`${file}: ${text}`);
const toFile = url => url.replace(`${site.origin}/`, '').replace(/(^|\/)$/, '$1index.html');
const seen = { title: new Map(), description: new Map() };

for (const [file, html] of documents) {
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  const description = html.match(/name="description" content="(.*?)"/)[1];
  const canonical = html.match(/rel="canonical" href="(.*?)"/)[1];
  if (title.length > 65) fail(file, `title has ${title.length} characters`);
  if (description.length < 110 || description.length > 160) fail(file, `description has ${description.length} characters`);
  for (const [kind, value] of [['title', title], ['description', description]]) {
    if (seen[kind].has(value)) fail(file, `same ${kind} as ${seen[kind].get(value)}`);
    seen[kind].set(value, file);
  }
  if (toFile(canonical) !== file) fail(file, `canonical is ${canonical}`);
  if (!sitemap.includes(`<loc>${canonical}</loc>`)) fail(file, 'not in the sitemap');
  if ((html.match(/<h1/g) ?? []).length !== 1) fail(file, 'needs one h1');
  if (/undefined|\[object|NaN/.test(html)) fail(file, 'has a missing value');
  for (const [, language, url] of html.matchAll(/hreflang="(nl|en)" href="(https[^"]+)"/g)) {
    const other = documents.get(toFile(url));
    if (!other?.includes(`href="${canonical}"`)) fail(file, `${language} translation does not link back`);
  }
  for (const [, target] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(target)) continue;
    const [path, anchor] = target.split('#');
    const resolved = path ? normalize(join(dirname(file), path)) : file;
    await access(`docs/${resolved}`).catch(() => fail(file, `broken link ${target}`));
    if (anchor && !documents.get(resolved)?.includes(`id="${anchor}"`)) fail(file, `missing anchor ${target}`);
  }
  await access(`docs/${html.match(/og:image" content="(.*?)"/)[1].replace(`${site.origin}/`, '')}`).catch(() => fail(file, 'missing share image'));
  JSON.parse(html.match(/application\/ld\+json">(.*?)<\/script>/s)[1]);
}

console.log(problems.length ? problems.join('\n') : `${documents.size} pages checked, no problems`);
process.exitCode = problems.length ? 1 : 0;
