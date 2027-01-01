import { faq, storeButton } from '../layout.mjs';
import { landscape, map } from '../scene.mjs';

const drivenDays = [5, 7, 12, 14, 19, 21, 26, 28];

const texts = {
  nl: c => ({
    title: 'Automatische kilometerregistratie voor iPhone',
    description: `${c.name} legt je autoritten vanzelf vast op je iPhone. Elke maand staat je kilometervergoeding klaar. Ook voor de auto van de zaak. Zonder account.`,
    features: ['Legt autoritten vanzelf vast', 'Herkent woon-werk, zakelijk en privé', 'Maandrapport en jaarrapport met kilometervergoeding', 'Maximum per enkele rit en fiscale uitruil', 'Rittenregistratie voor de auto van de zaak met 500 km-teller', 'Export als pdf en csv', 'Kopie in je eigen iCloud, zonder account'],
    heading: 'Kilometers declareren zonder&nbsp;bijhouden',
    lead: `Stap in en rij weg. ${c.name} legt elke autorit vanzelf vast op je iPhone, en aan het eind van de maand staat je vergoeding klaar.`,
    free: 'Ritten vastleggen is gratis, zonder limiet.',
    signs: ['Thuis', 'Werk'],
    reportTitle: 'December 2026', reportDays: ['di 1 dec', 'do 3 dec', 'di 8 dec', 'do 10 dec'], share: 'Deel als pdf', driving: 'Onderweg', since: 'sinds 7:31',
    chip: 'Jouw rit over deze pagina',
    how: 'Zo werkt het',
    steps: [
      ['Instappen', 'Je telefoon blijft in je zak. De app merkt zelf dat je gaat rijden, ook als hij niet open is.'],
      ['Rijden', 'De route over de weg en de kilometers komen er vanzelf bij. Lopen en fietsen telt de app niet als autorit.'],
      ['Aankomen', 'Van huis naar werk wordt Woon-werk. Naar een klant wordt Zakelijk. Al het andere is Privé, zodat je nooit te veel declareert.'],
    ],
    map: 'Kaart met de gereden route van thuis naar werk',
    saved: 'Rit vastgelegd', types: ['Woon-werk', 'Zakelijk', 'Privé'],
    monthHeading: 'Eind van de maand, één&nbsp;bedrag',
    monthText: 'Tik op de dagen dat jij naar je werk rijdt en kijk wat het wordt. In de app hoef je ook dat niet te doen.',
    month: 'Januari 2027', weekdays: ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'],
    distance: 'Enkele reis', limit: 'Maximum per enkele rit', none: 'Geen', claim: 'Te declareren', over: 'Over voor de fiscale uitruil',
    trips: 'ritten', more: 'Bereken je kilometervergoeding per jaar',
    carHeading: 'Auto van de zaak? Houd de 500&nbsp;km in de gaten',
    carText: 'Rij je hooguit 500 kilometer per jaar privé, dan betaal je geen bijtelling, als je dat kunt aantonen. De app telt mee, waarschuwt op tijd en maakt een rittenregistratie met alles wat de Belastingdienst per rit wil zien.',
    carMore: 'Wat de Belastingdienst wil zien',
    gauge: 'Privé gereden dit jaar', used: 'over de grens', warning: 'Waarschuwing bij 350 en 450 km',
    privacyHeading: 'Waar je rijdt, gaat niemand iets aan',
    privacyItems: [['Geen account', 'Je installeert de app en rijdt weg.'], ['Geen server van ons', 'Je ritten staan op je iPhone, met een kopie in je eigen iCloud als je dat wilt. Wij kunnen er niet bij.'], ['Geen reclame of tracking', 'Ook niet op deze website.']],
    privacyMore: 'Lees het privacybeleid',
    priceHeading: 'Gratis rijden, betalen voor&nbsp;rapporten',
    freeTitle: 'Ritten', freePrice: 'Gratis', freeItems: ['Elke autorit vanzelf vastgelegd', 'Al je ritten bekijken, zonder limiet', 'Je eerste twee maandrapporten'],
    paidTitle: 'Rapporten', perYear: 'per jaar', orMonth: `of ${c.monthPrice} per maand`, paidItems: ['Maandrapport en jaarrapport met bedragen', 'Delen als pdf of csv', 'Auto van de zaak met 500 km-teller'],
    renew: 'Het abonnement loopt via Apple en verlengt vanzelf. Opzeggen doe je in de App Store.',
    questionsHeading: 'Vragen',
    storyHeading: `Waarom ik ${c.name} maak`,
    story: ['Mijn werkgever vergoedt mijn ritten naar werk, maar dan moet ik wel elke maand invullen wat ik heb gereden. Dat wil ik niet zelf bijhouden.', 'Andere apps wilden van alles van me: een schema, een controlelijst, een tik na elke rit. Ik wilde een app die ik installeer en daarna vergeet.'],
    by: `${c.site.maker}, maker van ${c.name}`,
    arriveHeading: 'Je bent er', arriveText: 'Dit was jouw rit over deze pagina. Je hoefde er niets voor te doen. Zo gaat het in de auto ook.',
    questions: [
      ['Moet ik de app openen als ik ga rijden?', 'Nee. Na het instellen merkt de app zelf dat je rijdt, ook als hij op de achtergrond staat. Je kunt je telefoon in je zak laten.'],
      ['Werkt het met mijn auto?', 'Ja. Je hebt geen kastje, CarPlay of nieuwe auto nodig. De app gebruikt de locatie en de bewegingssensor van je iPhone.'],
      ['Welk tarief gebruikt de app?', `€ 0,25 per kilometer, het bedrag dat je werkgever in 2026 en 2027 onbelast mag vergoeden. Krijg je minder, dan pas je het aan. <a href="${c.links.calculator}">Reken het uit</a>.`],
      ['Mijn werkgever vergoedt maar een deel van de afstand. Kan dat?', `Ja. Stel een maximum per enkele rit in, bijvoorbeeld 50 km. De kilometers daarboven zie je in het jaarrapport, want misschien kun je die nog gebruiken voor de <a href="${c.links.exchange}">fiscale uitruil</a>.`],
      ['Wat gebeurt er met een rit die de app niet kent?', 'Die wordt Privé. Was het toch voor je werk, dan verander je dat in de melding of later in de app.'],
      ['Kost het veel batterij?', 'De app zet nauwkeurige locatiebepaling alleen aan als je beweegt. Sta je stil, dan wacht hij tot iOS hem wekt.'],
      ['Welke iPhone heb ik nodig?', `Een iPhone met iOS ${c.site.minimumIOS} of nieuwer.`],
    ],
  }),
  en: c => ({
    title: 'Automatic mileage tracker for the Netherlands',
    description: `${c.name} records your drives on iPhone by itself and has your Dutch mileage allowance ready every month. For company cars too. No account.`,
    features: ['Records car trips by itself', 'Recognises commuting, business and private trips', 'Monthly and yearly report with your mileage allowance', 'Maximum per single trip and tax-free exchange', 'Mileage log for company cars with a 500 km counter', 'Export as PDF and CSV', 'Copy in your own iCloud, without an account'],
    heading: 'Claim your mileage without keeping&nbsp;track',
    lead: `Get in and drive. ${c.name} records every car trip on your iPhone by itself, and at the end of the month your allowance is ready.`,
    free: 'Recording trips is free, without a limit.',
    signs: ['Home', 'Work'],
    reportTitle: 'December 2026', reportDays: ['Tue 1 Dec', 'Thu 3 Dec', 'Tue 8 Dec', 'Thu 10 Dec'], share: 'Share as PDF', driving: 'Driving', since: 'since 7:31',
    chip: 'Your trip down this page',
    how: 'How it works',
    steps: [
      ['Get in', 'Your phone stays in your pocket. The app notices that you are driving, even when it is not open.'],
      ['Drive', 'The route over the road and the kilometres are added by themselves. Walking and cycling do not count as a car trip.'],
      ['Arrive', 'From home to work becomes Commute. To a client becomes Business. Everything else is Private, so you never claim too much.'],
    ],
    map: 'Map with the route driven from home to work',
    saved: 'Trip recorded', types: ['Commute', 'Business', 'Private'],
    monthHeading: 'End of the month, one&nbsp;amount',
    monthText: 'Tap the days you drive to work and see what it adds up to. In the app you do not even have to do that.',
    month: 'January 2027', weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
    distance: 'One way', limit: 'Maximum per single trip', none: 'None', claim: 'To claim', over: 'Left for the tax-free exchange',
    trips: 'trips', more: 'Calculate your mileage allowance for a year',
    carHeading: 'Company car? Keep an eye on the 500&nbsp;km',
    carText: 'Drive no more than 500 private kilometres a year and you pay no tax on private use, the bijtelling, if you can prove it. The app keeps count, warns you in time and makes a mileage log with everything the Dutch tax office wants to see for each trip.',
    carMore: 'What the Dutch tax office wants to see',
    gauge: 'Private kilometres this year', used: 'over the limit', warning: 'Warnings at 350 and 450 km',
    privacyHeading: 'Where you drive is nobody’s business',
    privacyItems: [['No account', 'Install the app and drive off.'], ['No server of ours', 'Your trips are on your iPhone, with a copy in your own iCloud if you want. We cannot see them.'], ['No ads or tracking', 'Not on this website either.']],
    privacyMore: 'Read the privacy policy',
    priceHeading: 'Driving is free, reports are&nbsp;paid',
    freeTitle: 'Trips', freePrice: 'Free', freeItems: ['Every car trip recorded by itself', 'See all your trips, without a limit', 'Your first two monthly reports'],
    paidTitle: 'Reports', perYear: 'a year', orMonth: `or ${c.monthPrice} a month`, paidItems: ['Monthly and yearly report with amounts', 'Share as PDF or CSV', 'Company car with a 500 km counter'],
    renew: 'The subscription goes through Apple and renews by itself. You cancel it in the App Store.',
    questionsHeading: 'Questions',
    storyHeading: `Why I am making ${c.name}`,
    story: ['My employer pays for my trips to work, but I have to fill in every month what I drove. I do not want to keep track of that myself.', 'Other apps wanted all kinds of things from me: a schedule, a review list, a tap after every trip. I wanted an app that I install and then forget.'],
    by: `${c.site.maker}, maker of ${c.name}`,
    arriveHeading: 'You have arrived', arriveText: 'This was your trip down this page. You did not have to do anything for it. In the car it works the same way.',
    questions: [
      ['Do I have to open the app when I start driving?', 'No. Once it is set up, the app notices by itself that you are driving, also in the background. Your phone can stay in your pocket.'],
      ['Does it work with my car?', 'Yes. You do not need a dongle, CarPlay or a new car. The app uses the location and the motion sensor of your iPhone.'],
      ['Which rate does the app use?', `€0.25 per kilometre, the amount a Dutch employer can pay tax-free in 2026 and 2027. Do you get less? Then you change it. <a href="${c.links.calculator}">Do the sums</a>.`],
      ['My employer pays only part of the distance. Does that work?', `Yes. Set a maximum per single trip, for example 50 km. The kilometres above it are in your yearly report, because you may be able to use them for the <a href="${c.links.exchange}">tax-free exchange</a>.`],
      ['What happens to a trip the app does not know?', 'It becomes Private. Was it for work after all? Change it in the notification, or later in the app.'],
      ['Does it use much battery?', 'The app uses precise location only while you are moving. When you are not, it waits until iOS wakes it.'],
      ['Which iPhone do I need?', `An iPhone with iOS ${c.site.minimumIOS} or later.`],
      ['Is the app in English?', 'Yes. It is in English and in Dutch.'],
    ],
  }),
};

const calendar = t => {
  const blanks = '<span></span>'.repeat(4);
  const days = Array.from({ length: 31 }, (_, index) => {
    const day = index + 1;
    return `<button type="button" aria-pressed="${drivenDays.includes(day)}" aria-label="${day} ${t.month}">${day}</button>`;
  }).join('');
  return `<div class="week" aria-hidden="true">${t.weekdays.map(day => `<span>${day}</span>`).join('')}</div><div class="days" role="group" aria-label="${t.month}">${blanks}${days}</div>`;
};

const render = ctx => {
  const { language, links } = ctx;
  const t = texts[language](ctx);
  const comma = text => language === 'nl' ? text.replace('.', ',') : text;
  const euro = language === 'nl' ? '€ ' : '€';
  const notification = (type, distance) => `<div class="note"><img src="${ctx.root}assets/icon.svg" width="38" height="38" alt=""><p><b>${t.saved}</b><span>${type}, ${distance}</span></p></div>`;
  const body = `
<section class="hero">
  <div class="wrap">
    <div class="pitch">
      <h1>${t.heading}</h1>
      <p class="lead">${t.lead}</p>
      ${storeButton(ctx)}
      <p class="small">${t.free}</p>
    </div>
    <div class="phone" aria-hidden="true">
      <p class="title">${t.reportTitle}</p>
      <div class="result"><p>${t.claim}</p><b>${euro}${comma('128.80')}</b><p>16 ${t.trips}, ${comma('515.2')} km</p></div>
      <ul>${t.reportDays.map(day => `<li><span><b>${day}</b>${t.types[0]}</span><span><b>${euro}${comma('16.10')}</b>${comma('64.4')} km</span></li>`).join('')}</ul>
      <p class="pill">${t.share}</p>
    </div>
  </div>
</section>

<section class="steps" id="how">
  <div class="wrap">
    <h2>${t.how}</h2>
    <ol>
      <li><div class="tile going" aria-hidden="true"><div class="live"><p><span>${t.driving}</span><span>${t.since}</span></p><p class="big"><b>${comma('11.8')}</b> km</p><div class="track"><i></i></div></div></div><h3>${t.steps[0][0]}</h3><p>${t.steps[0][1]}</p></li>
      <li><div class="tile">${map(t.map)}</div><h3>${t.steps[1][0]}</h3><p>${t.steps[1][1]}</p></li>
      <li><div class="tile notes" aria-hidden="true">${notification(t.types[0], comma('32.4 km'))}${notification(t.types[1], comma('18.7 km'))}${notification(t.types[2], comma('3.1 km'))}</div><h3>${t.steps[2][0]}</h3><p>${t.steps[2][1]}</p></li>
    </ol>
  </div>
</section>

<section class="month" data-month>
  <div class="wrap">
    <div class="copy">
      <h2>${t.monthHeading}</h2>
      <p>${t.monthText}</p>
      <label for="distance">${t.distance} <output for="distance" data-distance>32 km</output></label>
      <input type="range" id="distance" min="5" max="120" value="32">
      <label for="limit">${t.limit}</label>
      <select id="limit"><option value="">${t.none}</option><option value="25">25 km</option><option value="30">30 km</option><option value="40">40 km</option><option value="50">50 km</option></select>
      <p><a href="${links.calculator}">${t.more}</a></p>
    </div>
    <div class="report">
      <div class="result" role="status"><p>${t.claim}</p><b data-claim>${euro}${comma('128.00')}</b><p><span data-trips>16</span> ${t.trips}, <span data-driven>512 km</span></p></div>
      <h3>${t.month}</h3>
      ${calendar(t)}
      <p class="rest" hidden>${t.over} <b data-rest></b></p>
    </div>
  </div>
</section>

<section class="lease" data-gauge data-over="${t.used}">
  <div class="wrap">
    <div class="copy">
      <h2>${t.carHeading}</h2>
      <p>${t.carText}</p>
      <p><a href="${links.companyCar}">${t.carMore}</a></p>
    </div>
    <div class="gauge">
      <svg viewBox="0 0 320 180" aria-hidden="true"><path class="rail" d="M30 160a130 130 0 0 1 260 0" pathLength="550"/><path class="fill" d="M30 160a130 130 0 0 1 260 0" pathLength="550"/><path class="ticks" d="M30 160a130 130 0 0 1 260 0" pathLength="550"/></svg>
      <p class="readout"><b data-private>312 km</b><span data-remaining>${language === 'nl' ? 'Nog 188 km' : '188 km left'}</span></p>
      <label for="private">${t.gauge}</label>
      <input type="range" id="private" min="0" max="550" value="312">
      <p class="small">${t.warning}</p>
    </div>
  </div>
</section>

<section class="private">
  <div class="wrap">
    <h2>${t.privacyHeading}</h2>
    <ul>${t.privacyItems.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('')}</ul>
    <p><a href="${links.privacy}">${t.privacyMore}</a></p>
  </div>
</section>

<section class="price" id="price">
  <div class="wrap">
    <h2>${t.priceHeading}</h2>
    <div class="plans">
      <div><h3>${t.freeTitle}</h3><p class="amount">${t.freePrice}</p><ul>${t.freeItems.map(item => `<li>${item}</li>`).join('')}</ul></div>
      <div><h3>${t.paidTitle}</h3><p class="amount">${ctx.yearPrice} <small>${t.perYear}</small></p><p>${t.orMonth}</p><ul>${t.paidItems.map(item => `<li>${item}</li>`).join('')}</ul></div>
    </div>
    <p class="small">${t.renew}</p>
  </div>
</section>

<section class="ask${ctx.site.story ? '' : ' alone'}">
  <div class="wrap">
    <div><h2>${t.questionsHeading}</h2><div class="faq">${faq(t.questions)}</div></div>
    ${ctx.site.story ? `<div class="story"><h2>${t.storyHeading}</h2>${t.story.map(text => `<p>${text}</p>`).join('')}<p class="by">${t.by}</p></div>` : ''}
  </div>
</section>

<section class="arrive">
  <div class="wrap">
    <div>${notification(t.types[0], '<span data-total>70,1 km</span>')}<h2>${t.arriveHeading}</h2><p class="lead">${t.arriveText}</p>${storeButton(ctx)}</div>
  </div>
  ${landscape(t.signs)}
</section>
<div class="chip" aria-hidden="true"><span>${t.chip}</span><b><i data-km>${comma('4.2')}</i> km</b><div class="track"><i></i></div></div>`;
  return { ...t, heading: t.title, body };
};

export const home = { id: 'home', path: { nl: 'index.html', en: 'en/index.html' }, nl: render, en: render };
