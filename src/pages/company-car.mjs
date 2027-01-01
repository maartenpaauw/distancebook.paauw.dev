import { article, faq } from '../layout.mjs';

const official = 'https://www.belastingdienst.nl/wps/wcm/connect/nl/auto-van-de-werkgever/content/hoe-houd-ik-een-sluitende-rittenregistratie-bij';
const proof = 'https://www.belastingdienst.nl/wps/wcm/connect/nl/auto-van-de-werkgever/content/hoe-bewijs-ik-dat-ik-op-kalenderjaarbasis-niet-meer-dan-500-privekilometers-rijd';
const declaration = 'https://www.belastingdienst.nl/wps/wcm/connect/nl/auto-en-vervoer/content/verklaring-geen-privegebruik-auto-aanvragen-wijzigen-intrekken';

const log = ([date, start, end, from, to, kind], rows) => `<div class="scroll" tabindex="0" role="region" aria-label="${date}"><table><thead><tr><th>${date}</th><th class="n">${start}</th><th class="n">${end}</th><th>${from}</th><th>${to}</th><th>${kind}</th></tr></thead><tbody>${rows.map(row => `<tr>${row.map((cell, index) => `<td${index === 1 || index === 2 ? ' class="n"' : ''}>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const nl = ctx => {
  const { name, links } = ctx;
  const questions = [
    ['Telt woon-werkverkeer als privé?', 'Nee. Bij een auto van je werkgever is een rit van huis naar je werk een zakelijke rit. Die telt dus niet mee voor de 500 kilometer.'],
    ['Ik heb de auto pas halverwege het jaar. Mag ik dan 500 km privé rijden?', 'Nee, minder. De grens geldt omgerekend naar een heel kalenderjaar. Heb je de auto een half jaar, dan is het ongeveer 250 kilometer.'],
    ['Wat is de Verklaring geen privégebruik auto?', 'Daarmee laat je werkgever de bijtelling weg van je loon. Je vraagt haar aan bij de Belastingdienst. Je moet daarna nog steeds kunnen bewijzen dat je hooguit 500 kilometer privé reed.'],
    ['Hoe lang moet ik mijn rittenregistratie bewaren?', 'De Belastingdienst kan tot vijf jaar na afloop van het kalenderjaar controleren. De registratie van 2027 bewaar je dus tot en met 31 december 2032, ook als je van werkgever wisselt.'],
    [`Heeft ${name} het Keurmerk RitRegistratieSystemen?`, 'Nee. Het keurmerk is niet verplicht. Je blijft zelf verantwoordelijk voor een registratie die klopt, dus loop hem af en toe na.'],
  ];
  return {
    title: 'Rittenregistratie auto van de zaak (max. 500 km)',
    description: 'Hooguit 500 km privé met de auto van de zaak? Dit moet volgens de Belastingdienst in een sluitende rittenregistratie staan, met een voorbeeld.',
    heading: 'Rittenregistratie voor de auto van de zaak', article: true, questions,
    body: article(ctx, {
      heading: 'Rittenregistratie voor de auto van de zaak',
      lead: 'Rij je per kalenderjaar hooguit 500 kilometer privé, dan heb je geen bijtelling. Je moet dat wel kunnen bewijzen. Dit hoort erin.',
      closing: { heading: 'Laat de app het bijhouden', text: `${name} legt elke rit vanzelf vast. Jij vult alleen één keer per maand je kilometerstand in.` },
      body: `<div class="prose">
<h2>Wat staat er in een sluitende rittenregistratie?</h2>
<p>Sluitend betekent dat de kilometerstanden op elkaar aansluiten: de eindstand van een rit is de beginstand van de volgende.</p>
<div class="lists"><div><h3>Over de auto</h3><ul><li>Merk, model of type</li><li>Kenteken</li><li>Vanaf wanneer je hem hebt en, als je dat weet, tot wanneer</li></ul></div>
<div><h3>Per zakelijke rit</h3><ul><li>Datum</li><li>Beginstand en eindstand</li><li>Vertrekadres en aankomstadres</li><li>Soort rit: zakelijk</li><li>De route, als je niet de gebruikelijke rijdt</li><li>Privé-omrijkilometers, als je onderweg omrijdt</li></ul></div>
<div><h3>Per privérit</h3><ul><li>Beginstand en eindstand</li><li>Soort rit: privé</li><li>Ritten achter elkaar mag je samenvoegen</li></ul></div></div>
<h2>Een voorbeeld</h2>
${log(['Datum', 'Begin', 'Eind', 'Van', 'Naar', 'Soort'], [['4 jan', '41.200', '41.232', 'Lindelaan 12, Utrecht', 'Havenstraat 8, Ede', 'Zakelijk'], ['4 jan', '41.232', '41.264', 'Havenstraat 8, Ede', 'Lindelaan 12, Utrecht', 'Zakelijk'], ['5 jan', '41.264', '41.270', '', '', 'Privé'], ['6 jan', '41.270', '41.318', 'Lindelaan 12, Utrecht', 'Marktplein 3, Gouda', 'Zakelijk']])}
<p class="small">De adressen zijn verzonnen. Elke eindstand is de volgende beginstand.</p>
<h2>Zelf bijhouden of een app</h2>
<p>Je mag het op papier doen of in een spreadsheet. We hebben een <a href="${links.template}">gratis Excel-voorbeeld</a> dat de kilometers optelt en je privéstand laat zien. Het lastige is volhouden: één vergeten rit en je standen sluiten niet meer.</p>
<p>${name} legt de ritten vanzelf vast en rekent de standen per rit uit. Eén keer per maand vul je de echte kilometerstand in, zodat alles blijft kloppen. Wijzigingen blijven zichtbaar en de app waarschuwt bij 350 en 450 privékilometers.</p>
<h2>Veelgestelde vragen</h2>
<div class="faq">${faq(questions)}</div>
<h2>Bronnen</h2>
<ul><li><a href="${official}">Belastingdienst: sluitende rittenregistratie</a></li><li><a href="${proof}">Belastingdienst: bewijzen dat je niet meer dan 500 km privé rijdt</a></li><li><a href="${declaration}">Belastingdienst: Verklaring geen privégebruik auto</a></li></ul>
<p class="date">Bijgewerkt op 1 januari 2027. Dit is algemene uitleg, geen belastingadvies.</p>
</div>`,
    }),
  };
};

const en = ctx => {
  const { name, links } = ctx;
  const questions = [
    ['Does commuting count as private?', 'No. With a car from your employer, a trip from home to work is a business trip. It does not count towards the 500 kilometres.'],
    ['I got the car halfway through the year. Can I drive 500 private km?', 'No, fewer. The limit is converted to a full calendar year. If you have the car for half a year, it is about 250 kilometres.'],
    ['What is the “Verklaring geen privégebruik auto”?', 'With this declaration your employer does not add the private-use amount to your salary. You request it from the Dutch tax office. You still have to be able to prove that you drove no more than 500 private kilometres.'],
    ['How long do I have to keep my mileage log?', 'The tax office can check up to five years after the end of the calendar year. So you keep the log of 2027 up to and including 31 December 2032, also when you change employers.'],
    [`Does ${name} have the Dutch quality mark for mileage logs?`, 'No, it does not have the Keurmerk RitRegistratieSystemen. The mark is not mandatory. You remain responsible for a log that is correct, so go through it now and then.'],
  ];
  return {
    title: 'Company car mileage log in the Netherlands: 500 km',
    description: 'Driving no more than 500 private km in a Dutch company car? This is what the Belastingdienst wants in your mileage log (rittenregistratie).',
    heading: 'Mileage log for a Dutch company car', article: true, questions,
    body: article(ctx, {
      heading: 'Mileage log for a Dutch company car',
      lead: 'Drive no more than 500 private kilometres in a calendar year and there is no bijtelling, the tax on private use. You do have to prove it. This is what goes in the log.',
      closing: { heading: 'Let the app keep track', text: `${name} records every trip by itself. You only fill in your odometer once a month.` },
      body: `<div class="prose">
<h2>What goes in a complete mileage log?</h2>
<p>The Dutch tax office asks for a <i lang="nl">sluitende rittenregistratie</i>. That means the odometer readings connect: the end of one trip is the start of the next.</p>
<div class="lists"><div><h3>About the car</h3><ul><li>Make, model or type</li><li>Licence plate</li><li>From when you have it and, once you know, until when</li></ul></div>
<div><h3>For each business trip</h3><ul><li>Date</li><li>Odometer at the start and at the end</li><li>Address of departure and of arrival</li><li>Kind of trip: business</li><li>The route, if it is not the usual one</li><li>Private detour kilometres, if there are any</li></ul></div>
<div><h3>For each private trip</h3><ul><li>Odometer at the start and at the end</li><li>Kind of trip: private</li><li>You can combine trips in a row</li></ul></div></div>
<h2>An example</h2>
${log(['Date', 'Start', 'End', 'From', 'To', 'Kind'], [['4 Jan', '41,200', '41,232', 'Lindelaan 12, Utrecht', 'Havenstraat 8, Ede', 'Business'], ['4 Jan', '41,232', '41,264', 'Havenstraat 8, Ede', 'Lindelaan 12, Utrecht', 'Business'], ['5 Jan', '41,264', '41,270', '', '', 'Private'], ['6 Jan', '41,270', '41,318', 'Lindelaan 12, Utrecht', 'Marktplein 3, Gouda', 'Business']])}
<p class="small">The addresses are made up. Each end reading is the next start reading.</p>
<h2>By hand or with an app</h2>
<p>You can do it on paper or in a spreadsheet. We have a <a href="${links.template}">free Excel template</a> that adds up the kilometres and shows your private total. The hard part is keeping it up: forget one trip and the readings no longer connect.</p>
<p>${name} records the trips by itself and works out the readings for each trip. Once a month you fill in the real odometer, so that everything stays correct. Changes remain visible and the app warns you at 350 and 450 private kilometres.</p>
<h2>Frequently asked questions</h2>
<div class="faq">${faq(questions)}</div>
<h2>Sources (in Dutch)</h2>
<ul lang="nl"><li><a href="${official}">Belastingdienst: sluitende rittenregistratie</a></li><li><a href="${proof}">Belastingdienst: bewijzen dat je niet meer dan 500 km privé rijdt</a></li><li><a href="${declaration}">Belastingdienst: Verklaring geen privégebruik auto</a></li></ul>
<p class="date">Updated on 1 January 2027. This is a general explanation, not tax advice.</p>
</div>`,
    }),
  };
};

export const companyCar = { id: 'companyCar', path: { nl: 'rittenregistratie-auto-van-de-zaak.html', en: 'en/company-car-mileage-log.html' }, nl, en };
