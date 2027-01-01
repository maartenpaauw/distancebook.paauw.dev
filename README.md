# The Distancebook website

The site for Distancebook, in Dutch and English: plain HTML, one stylesheet and one script. There is no build step, and nothing loads from other companies. What you see in a file is what goes online.

| Dutch | English | What it is |
| --- | --- | --- |
| `index.html` | `en/index.html` | The home page |
| `kilometervergoeding-berekenen.html` | `en/mileage-allowance-calculator.html` | Calculator for the mileage allowance |
| `fiscale-uitruil-reiskosten.html` | `en/tax-free-travel-cost-exchange.html` | The tax-free exchange, with a calculator |
| `rittenregistratie-auto-van-de-zaak.html` | `en/company-car-mileage-log.html` | What the tax office wants for a company car |
| `rittenregistratie-excel.html` | `en/mileage-log-excel.html` | The free Excel template |
| `hulp.html` | `en/support.html` | Help. The app links here |
| `privacy.html` | `en/privacy.html` | The privacy policy. The app links here |
| `voorwaarden.html` | `en/terms.html` | The terms of use. The app links here |

`assets/style.css` is the look, with all colours at the top. `assets/site.js` runs the calendar, the gauge and the calculators.

## Preview

```sh
python3 -m http.server
```

## Change something

- There are no comments in the code. A better name says it.
- Change the Dutch and the English page together. The header and footer are repeated in every page.
- The bar of Safari takes the colour of `body`. `--top` in `assets/style.css` sets it per kind of page and has to match the area at the top. Older versions of Safari read `theme-color` in the page.
- The area below the page in Safari on iPhone takes the colour of the footer. `.under` colours the strip behind the address bar, and the layer behind `.end` the gap when the page is pulled up past its end.
- The prices are in `index.html`, `hulp.html`, `voorwaarden.html` and their English pages.
- A new page also goes in `sitemap.xml`. Change the date there when a page changes.
- Check titles, translations and links afterwards:

```sh
node tools/check.mjs
```

Only when the icon or a main heading changes, with Playwright installed: `node tools/images.mjs` draws the favicons and the share images. `python3 tools/workbooks.py` makes the Excel files and needs openpyxl and LibreOffice.

## Put it online

GitHub Pages serves the `main` branch from the root. `CNAME` holds the domain, and `.nojekyll` makes GitHub serve the files as they are. For another domain, replace `distancebook.paauw.dev` everywhere, including `CNAME`, `robots.txt` and `sitemap.xml`.

## When the app is in the App Store

- [ ] Read the privacy policy, the help page and the home page against the app that is released
- [ ] Turn every "Binnenkort in de App Store" and "Coming to the App Store" into a link to the app
- [ ] Add `<meta name="apple-itunes-app" content="app-id=…">` to every page
- [ ] Add `downloadUrl` and the prices to `MobileApplication` in the structured data
- [ ] In App Store Connect, per language: the help page as Support URL, the privacy policy as Privacy Policy URL and the home page as Marketing URL
- [ ] Add the site to Google Search Console and Bing Webmaster Tools and submit `sitemap.xml`

## Every year

The tax amounts are in the calculator, exchange, company car and home pages, in `assets/site.js` and in `tools/workbooks.py`.
