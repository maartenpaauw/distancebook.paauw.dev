import { article, faq } from '../layout.mjs';
import { calculatorForm } from './calculator.mjs';

const bars = (rows) => `<dl class="bars">${rows.map(([label, value, share, kind]) => `<div><dt>${label}</dt><dd><i class="${kind}" style="width:${share}%"></i><b>${value}</b></dd></div>`).join('')}</dl>`;

const nl = ctx => {
  const { name, links } = ctx;
  const questions = [
    ['Wat levert de fiscale uitruil op?', 'Je betaalt geen loonbelasting over het bedrag dat je uitruilt. Ruil je € 80 uit en is je belastingtarief 40%, dan hou je netto ongeveer € 32 meer over. Je eigen tarief staat op je loonstrook.'],
    ['Kan iedereen uitruilen?', 'Nee. Je werkgever moet de regeling aanbieden. Vraag ernaar bij HR of de salarisadministratie, of kijk in je cao onder “cafetariaregeling” of “uitruil”.'],
    ['Heeft uitruilen ook nadelen?', 'Je brutoloon wordt lager. Dat kan gevolgen hebben voor bijvoorbeeld een uitkering. Of het ook je pensioen raakt, hangt af van de regeling van je werkgever. Vraag dat na voordat je tekent.'],
    ['Kan ik achteraf nog uitruilen?', 'Je spreekt de uitruil vooraf af, in een aanvulling op je contract. Veel werkgevers verwerken hem aan het eind van het jaar met de eindejaarsuitkering. Let dus op de datum waarop je het moet aanvragen.'],
    ['Welke kilometers tellen mee?', 'Alleen kilometers die je echt hebt gereden. Een overzicht van je ritten per dag helpt je om dat te laten zien.'],
  ];
  return {
    title: 'Fiscale uitruil reiskosten: zo werkt het in 2027',
    description: 'Vergoedt je werkgever niet al je kilometers? Met de fiscale uitruil gebruik je de rest van de € 0,25 per km alsnog. Uitleg, voorbeeld en rekenhulp.',
    heading: 'Fiscale uitruil van reiskosten', article: true, tool: true, questions,
    body: article(ctx, {
      heading: 'Fiscale uitruil van reiskosten',
      lead: 'Vergoedt je werkgever minder dan € 0,25 per kilometer, of niet je hele reis? Dan kun je de rest misschien ruilen tegen een deel van je brutoloon.',
      closing: { heading: 'Weet wat je over hebt', text: `Het jaarrapport van ${name} laat zien wat je reed, wat je kon declareren en wat er overblijft voor de uitruil.` },
      body: `<div class="prose">
<h2>Wat is het?</h2>
<p>Je werkgever mag je € 0,25 per gereden kilometer onbelast betalen. Krijg je minder, dan blijft er ruimte over. Bij de uitruil lever je brutoloon in, vaak een stuk van je eindejaarsuitkering. In ruil daarvoor krijg je hetzelfde bedrag als onbelaste reiskostenvergoeding. Je krijgt dus geen extra geld van je werkgever, maar betaalt minder belasting.</p>
<h2>Een voorbeeld</h2>
<p>Je woont op 70 km van je werk en rijdt acht dagen per maand. Je werkgever vergoedt maximaal 50 km per enkele rit.</p>
${bars([['Gereden', '1.120 km', 100, 'all'], ['Vergoed', '800 km, € 200', 71.4, 'paid'], ['Over voor de uitruil', '320 km, € 80', 28.6, 'left']])}
<h2>Bereken wat er bij jou overblijft</h2>
<p>Vul je maximum in, of het lagere bedrag dat je per kilometer krijgt. Het laatste getal is je ruimte voor de uitruil.</p>
</div>
<div class="wrap">${calculatorForm('nl', { distance: 70, days: 2, limit: 50 })}</div>
<div class="prose">
<h2>Zo regel je het</h2>
<ol><li>Vraag of je werkgever een uitruil- of cafetariaregeling heeft, en wat de uiterste datum is.</li><li>Zoek op hoeveel kilometer je dit jaar naar je werk reed en hoeveel je daarvan vergoed kreeg.</li><li>Teken de aanvulling op je contract. Je loon mag door de ruil niet onder het minimumloon komen.</li></ol>
<p>Weet je niet hoeveel je rijdt? Begin met de <a href="${links.calculator}">kilometervergoeding</a>.</p>
<h2>Veelgestelde vragen</h2>
<div class="faq">${faq(questions)}</div>
<h2>Bronnen</h2>
<ul><li><a href="https://www.awvn.nl/arbeidsvoorwaarden/awvn-werkgeverslijn/vraag-van-de-week/uitruil-van-reiskosten/">AWVN: uitruil van reiskosten</a></li><li><a href="https://www.vo-raad.nl/nieuws/regeling-aanvullende-reiskostenvergoeding-2027">VO-raad: aanvullende reiskostenvergoeding 2027</a>, een voorbeeld van een regeling</li></ul>
<p class="date">Bijgewerkt op 1 januari 2027. Dit is algemene uitleg, geen belastingadvies.</p>
</div>`,
    }),
  };
};

const en = ctx => {
  const { name, links } = ctx;
  const questions = [
    ['What does the exchange get me?', 'You pay no wage tax on the amount you exchange. If you exchange €80 and your tax rate is 40%, you keep about €32 more. Your own rate is on your payslip.'],
    ['Can everybody do this?', 'No. Your employer has to offer the scheme. Ask HR or payroll, or look in your collective agreement (cao) for “cafetariaregeling” or “uitruil”.'],
    ['Are there any downsides?', 'Your gross salary becomes lower. That can affect benefits, for example. Whether it also affects your pension depends on your employer’s scheme. Ask about it before you sign.'],
    ['Can I do it afterwards?', 'You agree on the exchange in advance, in an addition to your contract. Many employers process it at the end of the year, with the year-end bonus. So mind the date by which you have to apply.'],
    ['Which kilometres count?', 'Only kilometres you really drove. An overview of your trips per day helps you to show that.'],
  ];
  return {
    title: 'Tax-free travel cost exchange in the Netherlands',
    description: 'Does your Dutch employer not pay for all your kilometres? With the “fiscale uitruil” you can still use the rest of the €0.25 per km. With a calculator.',
    heading: 'Tax-free exchange of travel costs', article: true, tool: true, questions,
    body: article(ctx, {
      heading: 'Tax-free exchange of travel costs',
      lead: 'Does your employer pay less than €0.25 per kilometre, or not for your whole trip? You may be able to exchange the rest for part of your gross salary. In Dutch: fiscale uitruil.',
      closing: { heading: 'Know what you have left', text: `The yearly report of ${name} shows what you drove, what you could claim and what is left to exchange.` },
      body: `<div class="prose">
<h2>What is it?</h2>
<p>A Dutch employer can pay you €0.25 per kilometre tax-free. If you get less, there is room left. With the exchange you give up gross salary, often part of your year-end bonus. In return you get the same amount as a tax-free travel allowance. So your employer does not pay you more, but you pay less tax.</p>
<h2>An example</h2>
<p>You live 70 km from work and drive there eight days a month. Your employer pays for no more than 50 km per single trip.</p>
${bars([['Driven', '1,120 km', 100, 'all'], ['Paid', '800 km, €200', 71.4, 'paid'], ['Left to exchange', '320 km, €80', 28.6, 'left']])}
<h2>Work out what you have left</h2>
<p>Fill in your maximum, or the lower amount you get per kilometre. The last figure is your room for the exchange.</p>
</div>
<div class="wrap">${calculatorForm('en', { distance: 70, days: 2, limit: 50 })}</div>
<div class="prose">
<h2>How to arrange it</h2>
<ol><li>Ask whether your employer has an exchange scheme (<i lang="nl">uitruil</i> or <i lang="nl">cafetariaregeling</i>), and what the final date is.</li><li>Look up how many kilometres you drove to work this year and how many were paid.</li><li>Sign the addition to your contract. The exchange must not take your pay below the minimum wage.</li></ol>
<p>Not sure how much you drive? Start with the <a href="${links.calculator}">mileage allowance</a>.</p>
<h2>Frequently asked questions</h2>
<div class="faq">${faq(questions)}</div>
<h2>Sources (in Dutch)</h2>
<ul lang="nl"><li><a href="https://www.awvn.nl/arbeidsvoorwaarden/awvn-werkgeverslijn/vraag-van-de-week/uitruil-van-reiskosten/">AWVN: uitruil van reiskosten</a></li><li><a href="https://www.vo-raad.nl/nieuws/regeling-aanvullende-reiskostenvergoeding-2027">VO-raad: aanvullende reiskostenvergoeding 2027</a></li></ul>
<p class="date">Updated on 1 January 2027. This is a general explanation, not tax advice.</p>
</div>`,
    }),
  };
};

export const exchange = { id: 'exchange', path: { nl: 'fiscale-uitruil-reiskosten.html', en: 'en/tax-free-travel-cost-exchange.html' }, nl, en };
