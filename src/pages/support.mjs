import { article, faq } from '../layout.mjs';

const contact = (ctx, heading, text) => `<div class="contact" id="contact"><h2>${heading}</h2><p>${text}</p><p><a class="button" href="mailto:${ctx.site.email}">${ctx.site.email}</a></p></div>`;

const nl = ctx => {
  const { name, links, site, yearPrice, monthPrice } = ctx;
  const groups = [
    ['Ritten vastleggen', [
      ['Mijn rit staat er niet in', `Een rit verschijnt pas als je een paar minuten stilstaat. Staat hij er daarna nog niet? Open de iPhone-instellingen, kies Apps en dan ${name}. Locatie moet op Altijd staan, met Exacte locatie aan. Ook Beweging en fitness moet aanstaan. Heel korte ritten in de buurt kan de app missen.`],
      ['Het begin van mijn rit klopt niet helemaal', 'iOS wekt de app vaak pas als je een paar honderd meter onderweg bent. Het stukje daarvoor berekent de app over de weg.'],
      ['Mag ik de app wegvegen?', 'Liever niet. In onze tests startte iOS de app daarna vanzelf weer bij de volgende rit, maar iOS garandeert dat niet.'],
      ['Ik heb mijn iPhone opnieuw gestart', 'Ontgrendel je iPhone één keer. Daarna kan de app weer ritten vastleggen, ook als je hem niet opent.'],
      ['Ik heb een rit gemist. Kan ik hem toevoegen?', 'Ja. Tik boven de rittenlijst op de drie puntjes en kies voor het toevoegen van een rit.'],
    ]],
    ['Ritsoorten', [
      ['De ritsoort klopt niet', 'Open de rit en kies Woon-werk, Zakelijk of Privé. Je kunt ook de melding na de rit ingedrukt houden.'],
      ['Hoe weet de app welke rit voor mijn werk is?', 'Jij geeft één keer aan waar je woont, werkt en klanten hebt. Een rit tussen thuis en werk wordt Woon-werk, een rit naar een klant wordt Zakelijk. Een plek die de app niet kent, wordt Privé.'],
      ['Ik heb een rit verwijderd die ik toch nodig heb', 'Verwijderde ritten staan 30 dagen bij Recent verwijderd, achter de drie puntjes.'],
    ]],
    ['Abonnement', [
      ['Wat is gratis en wat niet?', `Ritten vastleggen en bekijken is gratis, zonder limiet. Ook je eerste twee maandrapporten zijn gratis. Daarna kosten rapporten, export en de functies voor de auto van de zaak ${yearPrice} per jaar of ${monthPrice} per maand.`],
      ['Hoe zeg ik op?', '<p>Open de iPhone-instellingen, tik op je naam en dan op Abonnementen. Je kunt ook naar <a href="https://apps.apple.com/account/subscriptions">je abonnementen bij Apple</a> gaan. Doe dat minstens 24 uur voor de volgende betaling. Je ritten blijven bewaard.</p>'],
      ['Ik heb een nieuwe iPhone. Is mijn aankoop weg?', 'Nee. Log in met hetzelfde Apple-account en kies in de app Herstel aankopen.'],
      ['Kan ik mijn geld terugkrijgen?', '<p>Apple handelt de betaling af en beslist over terugbetalingen. Vraag het aan via <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.</p>'],
    ]],
    ['Je gegevens', [
      ['Waar staan mijn ritten?', `Op je iPhone. Staat iCloud aan, dan staat er ook een kopie in je eigen iCloud. Wij kunnen er niet bij. Lees het <a href="${links.privacy}">privacybeleid</a>.`],
      ['Ik heb een nieuwe iPhone. Hoe krijg ik mijn ritten terug?', 'Zet op je oude iPhone iCloud aan in de instellingen van de app. Installeer de app daarna op je nieuwe iPhone, met hetzelfde Apple-account, en zet de kopie terug. De app houdt twee iPhones niet met elkaar gelijk.'],
      ['Ziet de app al mijn contacten?', 'Nee. Kies je het adres van Thuis of Werk uit Contacten, dan ziet de app alleen de kaart die je aantikt.'],
      ['Hoe verwijder ik alles?', 'Verwijder de app van je iPhone. Haal daarna de gegevens uit je iCloud: open de iPhone-instellingen, tik op je naam, iCloud, Opslag, en kies de app.'],
    ]],
  ];
  return {
    title: 'Hulp bij de app', description: `Hulp bij ${name}: ritten die ontbreken, ritsoorten aanpassen, je abonnement opzeggen en je gegevens verwijderen. Of mail ons.`,
    heading: 'Hulp', questions: groups.flatMap(([, questions]) => questions),
    body: article(ctx, {
      heading: 'Hulp',
      lead: `Staat je antwoord er niet bij? Mail <a href="mailto:${site.email}">${site.email}</a>.`,
      body: `<div class="prose">${groups.map(([title, questions]) => `<h2>${title}</h2><div class="faq">${faq(questions)}</div>`).join('\n')}
${contact(ctx, 'Kom je er niet uit?', 'Mail ons en noem je iPhone en je iOS-versie. Gaat het over een rit, stuur dan geen adressen mee als dat niet nodig is.')}</div>`,
    }),
  };
};

const en = ctx => {
  const { name, links, site, yearPrice, monthPrice } = ctx;
  const groups = [
    ['Recording trips', [
      ['My trip is missing', `A trip only appears once you have been standing still for a few minutes. Still not there? Open the Settings app, choose Apps and then ${name}. Location must be set to Always, with Precise Location on. Motion & Fitness must be on as well. The app can miss very short trips near home.`],
      ['The start of my trip is not quite right', 'iOS often wakes the app only when you are a few hundred metres on your way. The app works out the part before that over the road.'],
      ['Can I swipe the app away?', 'Better not. In our tests iOS started the app again by itself on the next trip, but iOS does not guarantee that.'],
      ['I restarted my iPhone', 'Unlock your iPhone once. After that the app can record trips again, even if you do not open it.'],
      ['I missed a trip. Can I add it?', 'Yes. Tap the three dots above the list of trips and choose to add a trip.'],
    ]],
    ['Kinds of trips', [
      ['The kind of trip is wrong', 'Open the trip and choose Commute, Business or Private. You can also press and hold the notification after the trip.'],
      ['How does the app know which trip is for work?', 'You tell it once where you live, where you work and where your clients are. A trip between home and work becomes Commute, a trip to a client becomes Business. A place the app does not know becomes Private.'],
      ['I deleted a trip that I need after all', 'Deleted trips stay in Recently Deleted for 30 days, behind the three dots.'],
    ]],
    ['Subscription', [
      ['What is free and what is not?', `Recording and viewing trips is free, without a limit. Your first two monthly reports are free as well. After that, reports, export and the features for company cars cost ${yearPrice} a year or ${monthPrice} a month.`],
      ['How do I cancel?', '<p>Open the Settings app, tap your name and then Subscriptions. You can also go to <a href="https://apps.apple.com/account/subscriptions">your subscriptions at Apple</a>. Do so at least 24 hours before the next payment. Your trips are kept.</p>'],
      ['I have a new iPhone. Is my purchase gone?', 'No. Sign in with the same Apple Account and choose Restore Purchases in the app.'],
      ['Can I get a refund?', '<p>Apple handles the payment and decides on refunds. Ask for one at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.</p>'],
    ]],
    ['Your data', [
      ['Where are my trips?', `On your iPhone. If iCloud is on, there is also a copy in your own iCloud. We cannot see them. Read the <a href="${links.privacy}">privacy policy</a>.`],
      ['I have a new iPhone. How do I get my trips back?', 'On your old iPhone, turn on iCloud in the app’s settings. Then install the app on your new iPhone, with the same Apple Account, and restore the copy. The app does not keep two iPhones in sync.'],
      ['Does the app see all my contacts?', 'No. If you choose the address for Home or Work from Contacts, the app sees only the card you tap.'],
      ['How do I delete everything?', 'Delete the app from your iPhone. Then remove the data from your iCloud: open the Settings app, tap your name, iCloud, Storage, and choose the app.'],
    ]],
  ];
  return {
    title: 'Support for the app', description: `Help with ${name}: missing trips, changing the kind of trip, cancelling your subscription and deleting your data. Or send us an email.`,
    heading: 'Support', questions: groups.flatMap(([, questions]) => questions),
    body: article(ctx, {
      heading: 'Support',
      lead: `Is your answer not here? Mail <a href="mailto:${site.email}">${site.email}</a>.`,
      body: `<div class="prose">${groups.map(([title, questions]) => `<h2>${title}</h2><div class="faq">${faq(questions)}</div>`).join('\n')}
${contact(ctx, 'Still stuck?', 'Send us an email with your iPhone model and iOS version. If it is about a trip, leave out addresses unless they are needed.')}</div>`,
    }),
  };
};

export const support = { id: 'support', path: { nl: 'hulp.html', en: 'en/support.html' }, nl, en };
