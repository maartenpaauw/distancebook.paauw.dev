import { article, faq } from '../layout.mjs';

const fields = {
  nl: { distance: 'Afstand enkele reis (km)', days: 'Dagen per week naar je werk', rate: 'Vergoeding per km (€)', limit: 'Maximum per enkele rit (km)', none: 'geen', year: 'Per jaar', month: 'Gemiddeld per maand', driven: 'Gereden', unused: 'Niet vergoed tot € 0,25', basis: 'Gerekend met 214 werkdagen per jaar bij vijf dagen per week, dus vakantie en ziekte zijn er al af.' },
  en: { distance: 'Distance one way (km)', days: 'Days a week to work', rate: 'Allowance per km (€)', limit: 'Maximum per single trip (km)', none: 'none', year: 'Per year', month: 'Average per month', driven: 'Driven', unused: 'Not paid, up to €0.25', basis: 'Based on 214 working days a year for a five-day week, so holidays and sick days are already taken off.' },
};

export const calculatorForm = (language, { distance = 30, days = 3, limit = '' } = {}) => {
  const t = fields[language];
  const dayCount = Math.round(214 * days / 5);
  const driven = dayCount * 2 * distance;
  const paid = dayCount * 2 * Math.min(distance, limit || distance);
  const number = value => new Intl.NumberFormat(language === 'nl' ? 'nl-NL' : 'en-GB').format(value);
  const euro = value => (language === 'nl' ? '€ ' : '€') + new Intl.NumberFormat(language === 'nl' ? 'nl-NL' : 'en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
  return `<form class="calc" data-calc>
  <div class="fields">
    <label for="calc-distance">${t.distance}<input id="calc-distance" inputmode="decimal" autocomplete="off" value="${distance}"></label>
    <label for="calc-days">${t.days}<select id="calc-days">${[1, 2, 3, 4, 5, 6, 7].map(day => `<option${day === days ? ' selected' : ''}>${day}</option>`).join('')}</select></label>
    <label for="calc-rate">${t.rate}<input id="calc-rate" inputmode="decimal" autocomplete="off" value="${language === 'nl' ? '0,25' : '0.25'}"></label>
    <label for="calc-limit">${t.limit}<input id="calc-limit" inputmode="decimal" autocomplete="off" placeholder="${t.none}" value="${limit}"></label>
  </div>
  <div class="answers" role="status">
    <p class="main">${t.year}<b data-year>${euro(paid * .25)}</b></p>
    <p>${t.month}<b data-monthly>${euro(paid * .25 / 12)}</b></p>
    <p>${t.driven}<b data-total-driven>${number(driven)} km</b></p>
    <p>${t.unused}<b data-unused>${euro((driven - paid) * .25)}</b></p>
  </div>
  <p class="small">${t.basis}</p>
</form>`;
};

const nl = ctx => {
  const { name, links } = ctx;
  const questions = [
    ['Hoeveel is de kilometervergoeding in 2027?', 'Je werkgever mag in 2027 maximaal € 0,25 per kilometer onbelast vergoeden. Dat bedrag geldt met terugwerkende kracht ook voor 2026. Daarvoor was het € 0,23.'],
    ['Is mijn werkgever verplicht om reiskosten te vergoeden?', 'Nee, niet volgens de belastingregels. Die zeggen alleen wat onbelast mag. Waar je recht op hebt, staat in je cao, je arbeidscontract of de regeling van je werkgever.'],
    ['Geldt € 0,25 ook voor de fiets of de motor?', 'Ja. Het onbelaste bedrag geldt per kilometer, ongeacht of je met de auto, motor of fiets gaat of loopt. Voor een taxi, boot of vliegtuig gelden de werkelijke kosten.'],
    ['Mag mijn werkgever meer dan € 0,25 per kilometer betalen?', 'Ja, maar over het deel boven € 0,25 wordt in principe belasting betaald, tenzij je werkgever het onderbrengt in de vrije ruimte van de werkkostenregeling.'],
    ['Krijg ik ook kilometervergoeding als ik thuiswerk?', 'Nee, niet voor dezelfde dag. Voor een thuiswerkdag mag je werkgever in 2027 maximaal € 2,50 onbelast vergoeden. Voor één dag krijg je dus de reiskosten of de thuiswerkvergoeding.'],
  ];
  return {
    title: 'Kilometervergoeding berekenen in 2027',
    description: 'Bereken je kilometervergoeding voor woon-werkverkeer in 2027: € 0,25 per km onbelast, ook met een maximum per enkele rit. Per maand en per jaar.',
    heading: 'Kilometervergoeding berekenen', article: true, tool: true, questions,
    body: article(ctx, {
      heading: 'Kilometervergoeding berekenen',
      lead: 'In 2027 mag je werkgever € 0,25 per kilometer onbelast vergoeden. Vul je reis in en zie wat dat is per maand en per jaar.',
      closing: { heading: 'Liever niet zelf rekenen?', text: `${name} legt je ritten vanzelf vast en zet het bedrag elke maand klaar.` },
      body: `<div class="wrap">${calculatorForm('nl')}</div>
<div class="prose">
<h2>Zo reken je het zelf uit</h2>
<p>Vermenigvuldig de afstand van een enkele reis met twee, dan met het aantal dagen dat je reist en dan met het tarief.</p>
<p class="formula">30 km × 2 × 12 dagen × € 0,25 = <b>€ 180,00</b></p>
<h2>Met een maximum per enkele rit</h2>
<p>Veel werkgevers vergoeden maar tot een bepaalde afstand. Dan telt elke enkele rit mee tot dat maximum. Woon je op 70 km en vergoedt je werkgever 50 km, dan krijg je per rit 50 × € 0,25 = € 12,50. De andere 20 km krijg je niet vergoed.</p>
<p>Voor die kilometers is er misschien de <a href="${links.exchange}">fiscale uitruil</a>.</p>
<h2>Vast bedrag per maand of per rit</h2>
<p>Sommige werkgevers betalen elke maand hetzelfde bedrag. Ga je vijf dagen per week, dan rekenen ze met 214 dagen per jaar. Werk je minder dagen op kantoor, dan gaat dat aantal naar verhouding omlaag. Andere werkgevers betalen de ritten die je opgeeft. Dan moet je bijhouden op welke dagen je hebt gereden.</p>
<h2>Veelgestelde vragen</h2>
<div class="faq">${faq(questions)}</div>
<h2>Bronnen</h2>
<ul><li><a href="https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/berichten/nieuws/verhoging-onbelaste-kilometervergoeding-hoe-verwerkt-u-dit-in-de-loonaangifte">Belastingdienst: verhoging onbelaste kilometervergoeding</a></li><li><a href="https://www.salarisvanmorgen.nl/2026/12/15/eerste-kamer-stemt-in-met-pakket-belastingplan-2027-motie-behoud-personeelskorting-aangenomen/">Salaris Vanmorgen: Eerste Kamer stemt in met Belastingplan 2027</a></li><li><a href="https://www.salaris-informatie.nl/loonberekening/reiskostenvergoeding">Salaris-informatie: reiskostenvergoeding 2026 en 2027</a></li></ul>
<p class="date">Bijgewerkt op 1 januari 2027. De uitkomst is een berekening, geen belastingadvies.</p>
</div>`,
    }),
  };
};

const en = ctx => {
  const { name, links } = ctx;
  const questions = [
    ['How much is the Dutch mileage allowance in 2027?', 'In 2027 your employer can pay up to €0.25 per kilometre tax-free. The same amount applies to 2026, with retroactive effect. Before that it was €0.23.'],
    ['Does my employer have to pay travel costs?', 'Not under the tax rules. Those only say what can be paid tax-free. What you are entitled to is in your collective agreement (cao), your contract or your employer’s own scheme.'],
    ['Does the €0.25 also apply to cycling?', 'Yes. The tax-free amount is per kilometre, whether you go by car, motorcycle or bicycle, or walk. For a taxi, boat or plane the actual costs apply.'],
    ['Can my employer pay more than €0.25 per kilometre?', 'Yes, but the part above €0.25 is taxed in principle, unless your employer puts it in the free space of the work-related costs scheme (werkkostenregeling).'],
    ['Do I get a mileage allowance when I work from home?', 'Not for the same day. For a day at home your employer can pay up to €2.50 tax-free in 2027. So for one day you get either travel costs or the home-working allowance.'],
  ];
  return {
    title: 'Dutch mileage allowance calculator 2027',
    description: 'Calculate your Dutch commuting allowance (reiskostenvergoeding) for 2027: €0.25 per km tax-free, also with a maximum per trip. Per month and per year.',
    heading: 'Dutch mileage allowance calculator', article: true, tool: true, questions,
    body: article(ctx, {
      heading: 'Calculate your Dutch mileage allowance',
      lead: 'In 2027 an employer in the Netherlands can pay €0.25 per kilometre tax-free. Fill in your commute and see what that is per month and per year.',
      closing: { heading: 'Rather not do the sums?', text: `${name} records your trips by itself and has the amount ready every month.` },
      body: `<div class="wrap">${calculatorForm('en')}</div>
<div class="prose">
<h2>How to work it out yourself</h2>
<p>Multiply the distance one way by two, then by the number of days you travel, and then by the rate. In Dutch this allowance is called <i lang="nl">reiskostenvergoeding</i> or <i lang="nl">kilometervergoeding</i>.</p>
<p class="formula">30 km × 2 × 12 days × €0.25 = <b>€180.00</b></p>
<h2>With a maximum per single trip</h2>
<p>Many employers pay only up to a certain distance. Each single trip then counts up to that maximum. If you live 70 km away and your employer pays for 50 km, you get 50 × €0.25 = €12.50 per trip. The other 20 km are not paid.</p>
<p>For those kilometres there may be the <a href="${links.exchange}">tax-free exchange</a>.</p>
<h2>A fixed amount, or per trip</h2>
<p>Some employers pay the same amount every month. For a five-day week they count 214 days a year, and fewer if you are in the office on fewer days. Other employers pay for the trips you report. Then you need to keep track of the days you drove.</p>
<h2>Frequently asked questions</h2>
<div class="faq">${faq(questions)}</div>
<h2>Sources (in Dutch)</h2>
<ul lang="nl"><li><a href="https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/berichten/nieuws/verhoging-onbelaste-kilometervergoeding-hoe-verwerkt-u-dit-in-de-loonaangifte">Belastingdienst: verhoging onbelaste kilometervergoeding</a></li><li><a href="https://www.salarisvanmorgen.nl/2026/12/15/eerste-kamer-stemt-in-met-pakket-belastingplan-2027-motie-behoud-personeelskorting-aangenomen/">Salaris Vanmorgen: Eerste Kamer stemt in met Belastingplan 2027</a></li><li><a href="https://www.salaris-informatie.nl/loonberekening/reiskostenvergoeding">Salaris-informatie: reiskostenvergoeding 2026 en 2027</a></li></ul>
<p class="date">Updated on 1 January 2027. The result is a calculation, not tax advice.</p>
</div>`,
    }),
  };
};

export const calculator = { id: 'calculator', path: { nl: 'kilometervergoeding-berekenen.html', en: 'en/mileage-allowance-calculator.html' }, nl, en };
