# The website of Distancebook

English and Dutch, plain HTML with one stylesheet and one script. Nothing loads from other companies and there are no cookies.

The name, the web address, the email address, the prices and the App Store number are in `site.json`, and nowhere else.

| What | Where |
| --- | --- |
| Name, address, prices | `site.json` |
| Texts | `src/pages/*.mjs`, Dutch and English together in one file |
| Header, footer and structured data | `src/layout.mjs` |
| The map | `src/scene.mjs` |
| Look, with all colours at the top | `src/assets/style.css` |
| Calendar, gauge and calculator | `src/assets/site.js` |
| What goes online | `docs/`, made by the build |

## Change something

```sh
npm link playwright
npm run build
npm run images
npm run build
npm run check
```

`npm run images` draws the share images and the favicons. It is only needed when the name, a heading or the icon changes. `python3 workbooks.py` makes the Excel files and needs `openpyxl` and LibreOffice.

## The addresses the app links to

These stay the same. Dutch first, then English.

| Page | Dutch | English |
| --- | --- | --- |
| Support | `/hulp.html` | `/en/support.html` |
| Privacy policy | `/privacy.html` | `/en/privacy.html` |
| Terms of use | `/voorwaarden.html` | `/en/terms.html` |
| Home | `/` | `/en/` |

In App Store Connect, per language: Support URL, Privacy Policy URL and Marketing URL (home). Put the terms in the app description and on the screen where people subscribe, next to the privacy policy.

## Put it online

1. Set `name`, `origin` and `email` in `site.json`, put the real icon in `src/assets/icon.svg` and build.
2. GitHub Pages: branch `main`, folder `/docs`. `docs/CNAME` follows `origin`.
3. Point the DNS of the domain to GitHub Pages and turn on Enforce HTTPS.
4. Add the site to Google Search Console and Bing Webmaster Tools and submit `sitemap.xml`.

## Before the app is released

- [ ] Read the privacy policy, the support page and the home page against the app that is released
- [ ] Check that the mailbox in `site.json` exists
- [ ] Set `appStoreId`: every button becomes a link, and the Safari banner, the price and the download link go into the pages
- [ ] Have the terms checked if you want certainty

## Every year

The tax amounts are in `src/pages/calculator.mjs`, `exchange.mjs`, `company-car.mjs`, `home.mjs`, `src/assets/site.js` and `workbooks.py`. Update the dates in the texts and `updated` in `site.json`.
