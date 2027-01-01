import { article, faq } from '../layout.mjs';

const nl = ctx => {
  const { name, links, root } = ctx;
  const questions = [
    ['Is een rittenregistratie in Excel geldig voor de Belastingdienst?', `Het mag, als alles erin staat wat de Belastingdienst vraagt en de kilometerstanden op elkaar aansluiten. Bekijk de <a href="${links.companyCar}">eisen voor de auto van de zaak</a>. Bewaar ook regelmatig een kopie.`],
    ['Werkt het bestand ook in Numbers en Google Spreadsheets?', 'Ja. Open het bestand in Numbers, of upload het naar Google Drive en open het met Spreadsheets.'],
    ['Kan ik het gebruiken voor mijn kilometervergoeding?', 'Ja, daarvoor is het tweede tabblad. Je vult per dag je ritten in, met je tarief en het maximum per enkele rit. Het bedrag staat bovenaan.'],
  ];
  return {
    title: 'Rittenregistratie in Excel: gratis voorbeeld 2027',
    description: 'Download een gratis Excel-voorbeeld voor je rittenregistratie in 2027. Met kilometerstanden, privételler tot 500 km en kilometervergoeding.',
    heading: 'Rittenregistratie in Excel', article: true, questions,
    body: article(ctx, {
      heading: 'Rittenregistratie in Excel',
      lead: 'Een gratis voorbeeld voor 2027, met formules die voor je optellen. Je hoeft geen e-mailadres achter te laten.',
      closing: { heading: 'Zat van het invullen?', text: `${name} legt je ritten vanzelf vast op je iPhone.` },
      body: `<div class="prose">
<p class="download"><a class="button" href="${root}assets/rittenregistratie-2027.xlsx" download>Download het Excel-bestand</a> <span>xlsx, voor Excel, Numbers en Google Spreadsheets</span></p>
<h2>Wat zit erin?</h2>
<h3>Tabblad 1: auto van de zaak</h3>
<p>Per rit vul je de datum, de eindstand, de adressen en de soort in. De beginstand en de kilometers komen er vanzelf bij. Bovenaan zie je hoeveel privékilometers je hebt gereden en hoeveel er nog over zijn tot 500.</p>
<h3>Tabblad 2: kilometers declareren</h3>
<p>Per rit vul je de datum en de afstand in. Je zet één keer je tarief en je maximum per enkele rit neer. Het blad rekent uit wat je kunt declareren en wat overblijft voor de <a href="${links.exchange}">fiscale uitruil</a>.</p>
<h2>Veelgestelde vragen</h2>
<div class="faq">${faq(questions)}</div>
<p class="date">Bijgewerkt op 1 januari 2027.</p>
</div>`,
    }),
  };
};

const en = ctx => {
  const { name, links, root } = ctx;
  const questions = [
    ['Does the Dutch tax office accept a mileage log in Excel?', `Yes, if it has everything the tax office asks for and the odometer readings connect. See the <a href="${links.companyCar}">rules for company cars</a>. Keep a copy now and then, too.`],
    ['Does the file work in Numbers and Google Sheets?', 'Yes. Open the file in Numbers, or upload it to Google Drive and open it with Sheets.'],
    ['Can I use it for my mileage allowance?', 'Yes, that is what the second sheet is for. You fill in your trips, your rate and the maximum per single trip. The amount is at the top.'],
  ];
  return {
    title: 'Dutch mileage log in Excel: free template 2027',
    description: 'Download a free Excel mileage log for the Netherlands in 2027. With odometer readings, a 500 km private counter and your mileage allowance.',
    heading: 'Mileage log in Excel', article: true, questions,
    body: article(ctx, {
      heading: 'Mileage log in Excel',
      lead: 'A free template for 2027, with formulas that do the adding up. You do not have to leave an email address.',
      closing: { heading: 'Tired of filling it in?', text: `${name} records your trips on your iPhone by itself.` },
      body: `<div class="prose">
<p class="download"><a class="button" href="${root}assets/mileage-log-2027.xlsx" download>Download the Excel file</a> <span>xlsx, for Excel, Numbers and Google Sheets</span></p>
<h2>What is in it?</h2>
<h3>Sheet 1: company car</h3>
<p>For each trip you fill in the date, the end reading, the addresses and the kind of trip. The start reading and the kilometres follow by themselves. At the top you see how many private kilometres you drove and how many are left until 500.</p>
<h3>Sheet 2: claiming mileage</h3>
<p>For each trip you fill in the date and the distance. You set your rate and your maximum per single trip once. The sheet works out what you can claim and what is left for the <a href="${links.exchange}">tax-free exchange</a>.</p>
<h2>Frequently asked questions</h2>
<div class="faq">${faq(questions)}</div>
<p class="date">Updated on 1 January 2027.</p>
</div>`,
    }),
  };
};

export const template = { id: 'template', path: { nl: 'rittenregistratie-excel.html', en: 'en/mileage-log-excel.html' }, nl, en };
