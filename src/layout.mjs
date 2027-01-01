const words = {
  nl: {
    skip: 'Naar de inhoud', home: 'home', main: 'Hoofdmenu', pages: 'Pagina’s', other: 'English', otherCode: 'en',
    calculator: 'Vergoeding berekenen', short: 'Berekenen', exchange: 'Fiscale uitruil', companyCar: 'Auto van de zaak', template: 'Excel-voorbeeld',
    support: 'Hulp', privacy: 'Privacy', terms: 'Voorwaarden', locale: 'nl_NL', soon: 'Binnenkort in de App Store',
    store: 'Download in de App Store', road: 'Kilometers bijhouden', help: 'Over de app',
  },
  en: {
    skip: 'Skip to the content', home: 'home', main: 'Main', pages: 'Pages', other: 'Nederlands', otherCode: 'nl',
    calculator: 'Calculate your allowance', short: 'Calculate', exchange: 'Tax-free exchange', companyCar: 'Company car', template: 'Excel template',
    support: 'Support', privacy: 'Privacy', terms: 'Terms', locale: 'en_GB', soon: 'Coming to the App Store',
    store: 'Download on the App Store', road: 'Tracking your mileage', help: 'About the app',
  },
};

export const storeUrl = site => `https://apps.apple.com/app/id${site.appStoreId}`;

export const storeButton = ({ site, language }) => site.appStoreId
  ? `<a class="store" href="${storeUrl(site)}">${words[language].store}</a>`
  : `<span class="store">${words[language].soon}</span>`;

export const faq = items => items
  .map(([question, answer]) => `<details><summary>${question}</summary>${answer.startsWith('<') ? answer : `<p>${answer}</p>`}</details>`)
  .join('\n');

const plain = html => html.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

const structuredData = (ctx, content) => {
  const { site, url, language, absolute, page } = ctx;
  const home = absolute(language === 'nl' ? 'index.html' : 'en/index.html');
  const organization = { '@type': 'Organization', '@id': `${site.origin}/#publisher`, name: site.publisher, url: 'https://paauw.dev', email: site.email };
  const app = {
    '@type': 'MobileApplication',
    '@id': `${site.origin}/#app`,
    name: site.name,
    url: home,
    applicationCategory: 'FinanceApplication',
    operatingSystem: `iOS ${site.minimumIOS}`,
    inLanguage: ['nl', 'en'],
    image: ctx.image,
    publisher: { '@id': organization['@id'] },
    ...(content.features && { description: content.description, featureList: content.features }),
    ...(site.appStoreId && {
      downloadUrl: storeUrl(site),
      offers: [
        { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
        { '@type': 'Offer', price: site.yearPrice, priceCurrency: 'EUR' },
      ],
    }),
  };
  const isHome = page.id === 'home';
  const webPage = {
    '@type': content.article ? ['WebPage', 'Article'] : 'WebPage',
    '@id': url, url, name: content.title, headline: plain(content.heading), description: content.description,
    inLanguage: language, dateModified: site.updated, image: ctx.image,
    isPartOf: { '@id': `${site.origin}/#website` }, about: { '@id': app['@id'] },
    author: { '@type': 'Person', name: site.copyright, url: 'https://paauw.dev' }, publisher: { '@id': organization['@id'] },
  };
  const graph = [
    { '@type': 'WebSite', '@id': `${site.origin}/#website`, url: `${site.origin}/`, name: site.name, inLanguage: ['nl', 'en'], publisher: { '@id': organization['@id'] } },
    organization, webPage, app,
  ];
  if (!isHome) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: site.name, item: home },
        { '@type': 'ListItem', position: 2, name: plain(content.heading), item: url },
      ],
    });
  }
  if (content.tool) {
    graph.push({ '@type': 'WebApplication', name: plain(content.heading), url, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: language, offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' } });
  }
  if (content.questions) {
    graph.push({
      '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: language,
      mainEntity: content.questions.map(([question, answer]) => ({ '@type': 'Question', name: plain(question), acceptedAnswer: { '@type': 'Answer', text: plain(answer) } })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
};

export const layout = (ctx, content) => {
  const { site, language, root, links, translation, alternates, url, page, image, name } = ctx;
  const t = words[language];
  const current = id => page.id === id ? ' aria-current="page"' : '';
  const item = id => `<a href="${links[id]}"${current(id)}>${t[id]}</a>`;
  const other = `<a href="${translation}" lang="${t.otherCode}" hreflang="${t.otherCode}">${t.other}</a>`;
  const title = `${content.title} | ${name}`;
  return `<!DOCTYPE html>
<html lang="${language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${content.description}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="nl" href="${alternates.nl}">
<link rel="alternate" hreflang="en" href="${alternates.en}">
<link rel="alternate" hreflang="x-default" href="${alternates.en}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta property="og:type" content="${content.article ? 'article' : 'website'}">
<meta property="og:site_name" content="${name}">
<meta property="og:title" content="${content.title}">
<meta property="og:description" content="${content.description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${content.title}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${words[t.otherCode].locale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${page.id === 'home' ? '#ffffff' : '#173ba8'}">${site.appStoreId ? `\n<meta name="apple-itunes-app" content="app-id=${site.appStoreId}">` : ''}
<link rel="icon" href="${root}assets/icon.svg" type="image/svg+xml">
<link rel="icon" href="${root}assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${root}assets/apple-touch-icon.png">
<link rel="preload" href="${root}assets/overpass.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/style.css">
<script type="application/ld+json">${structuredData(ctx, content)}</script>
</head>
<body class="${page.id === 'home' ? 'home' : 'inner'}">
<a class="skip" href="#main">${t.skip}</a>
<header class="top">
  <div class="wrap">
    <a class="brand" href="${links.home}" aria-label="${name}, ${t.home}"><img src="${root}assets/icon.svg" width="40" height="40" alt="">${name}</a>
    <nav aria-label="${t.main}">
      <a href="${links.calculator}"${current('calculator')}>${t.short}</a>
      ${item('companyCar')}
      ${item('support')}
      ${other}
    </nav>
  </div>
</header>
<main id="main">
${content.body}
</main>
<footer class="end">
  <div class="wrap">
    <nav aria-label="${t.pages}">
      <div><h2>${t.road}</h2>${['calculator', 'exchange', 'companyCar', 'template'].map(item).join('')}</div>
      <div><h2>${t.help}</h2>${['support', 'privacy', 'terms'].map(item).join('')}${other}</div>
    </nav>
    <p>© ${site.updated.slice(0, 4)} ${site.copyright}, <a href="https://paauw.dev">${site.publisher}</a></p>
  </div>
</footer>
<script src="${root}assets/site.js" defer></script>
</body>
</html>
`;
};

export const article = (ctx, { heading, lead, body, closing }) => `<div class="sign-head"><div class="wrap"><div class="sign"><h1>${heading}</h1>${lead ? `<p>${lead}</p>` : ''}</div></div></div>
${body}${closing ? `
<section class="closing"><div class="wrap"><div><h2>${closing.heading}</h2><p>${closing.text}</p></div>${storeButton(ctx)}</div></section>` : ''}`;
