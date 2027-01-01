import { article } from '../layout.mjs';

const nl = ctx => {
  const { name, site } = ctx;
  const mail = `<a href="mailto:${site.email}">${site.email}</a>`;
  return {
    title: 'Privacybeleid', description: `${name} heeft geen server, geen account en geen tracking. Lees wat de app op je iPhone bewaart, wat naar Apple gaat en hoe je alles verwijdert.`,
    heading: 'Privacybeleid',
    body: article(ctx, {
      heading: 'Privacybeleid',
      lead: `Wij krijgen je ritten nooit te zien. ${name} heeft geen server, geen account, geen reclame en geen tracking.`,
      body: `<div class="prose">
<h2>Wat de app gebruikt en waarom</h2>
<ul>
<li><b>Je locatie, ook op de achtergrond.</b> Hiermee ziet de app dat je gaat rijden, waar je rijdt en hoe ver.</li>
<li><b>Je beweging.</b> Hiermee maakt de app onderscheid tussen autorijden, fietsen en lopen.</li>
<li><b>De naam van je autoradio.</b> Is je iPhone via bluetooth met je auto verbonden, dan gebruikt de app die naam om je auto te herkennen.</li>
<li><b>Meldingen.</b> De app laat ermee weten dat een rit is vastgelegd of dat het vastleggen niet lukt.</li>
</ul>
<p>Je geeft voor locatie, beweging en meldingen zelf toestemming. Je trekt die in bij de iPhone-instellingen, onder Apps en dan ${name}. Zonder locatie op Altijd legt de app ritten niet meer vanzelf vast.</p>
<h2>Wat de app bewaart</h2>
<p>Je ritten met route, tijden, adressen en soort, je plekken zoals thuis en werk, je auto’s met kenteken en kilometerstanden, en je tarief. Ook je wijzigingen aan ritten worden bewaard. Dit staat op je iPhone.</p>
<h2>Contacten</h2>
<p>Bij Thuis en Werk kun je het adres uit een contactkaart kiezen, bijvoorbeeld die van jezelf. De app ziet alleen de kaart die je aantikt en vraagt geen toegang tot je andere contacten.</p>
<h2>Je iCloud</h2>
<p>Staat iCloud aan in de instellingen van de app, dan bewaart de app een kopie van deze gegevens in het privégedeelte van je eigen iCloud. Die kopie kun je terugzetten op een nieuwe iPhone. Apple bewaart haar voor je en wij kunnen er niet bij. Zet je iCloud uit, dan maakt de app geen nieuwe kopie.</p>
<h2>Wat naar Apple gaat</h2>
<p>Om van een plek een adres te maken en om een ontbrekend stuk van de route over de weg te berekenen, stuurt de app de coördinaten naar Apple Kaarten. Zoek je zelf een adres, of kies je er een uit Contacten, dan stuurt de app dat adres naar Apple Kaarten om de plek te vinden. Voor Apple Kaarten geldt het <a href="https://www.apple.com/legal/privacy/nl/">privacybeleid van Apple</a>.</p>
<h2>Kopen</h2>
<p>Een abonnement loopt via Apple. De app krijgt te horen of je abonnement actief is, nooit hoe je betaalt. Wij zien in App Store Connect aantallen en bedragen, maar niet wie je bent.</p>
<h2>Delen</h2>
<p>Een rapport verlaat je iPhone alleen als jij het deelt. Wij delen of verkopen niets, want wij hebben je gegevens niet.</p>
<h2>Bewaren en verwijderen</h2>
<p>Je gegevens blijven staan tot jij ze verwijdert. Een verwijderde rit staat eerst nog 30 dagen bij Recent verwijderd. Wil je alles weg, verwijder dan de app en daarna de gegevens in iCloud: open de iPhone-instellingen, tik op je naam, iCloud, Opslag, en kies de app.</p>
<h2>Crashrapporten</h2>
<p>Heb je op je iPhone gekozen om analyses met appontwikkelaars te delen, dan kan Apple ons rapporten over crashes sturen. Daar staan je ritten niet in.</p>
<h2>Deze website</h2>
<p>Deze website heeft geen cookies en geen tracking, en laadt niets van andere bedrijven. Wat je in de rekenhulp invult, blijft in je browser. Het bedrijf dat de site host kan technische gegevens van een bezoek vastleggen, zoals je IP-adres, om de site veilig en in de lucht te houden.</p>
<h2>Als je ons mailt</h2>
<p>We gebruiken je adres en je bericht alleen om je te antwoorden. Wil je dat we je mail verwijderen, laat het weten.</p>
<h2>Je rechten</h2>
<p>Je hebt recht op inzage, verbetering en verwijdering van je gegevens. Voor je ritten regel je dat zelf in de app. Voor een mail die je ons stuurde, mail je ${mail}. Ben je het niet met ons eens, dan kun je een klacht indienen bij de <a href="https://autoriteitpersoonsgegevens.nl">Autoriteit Persoonsgegevens</a>.</p>
<h2>Wie verantwoordelijk is</h2>
<p>${name} wordt uitgegeven door ${site.publisher}, in Nederland. Vragen over je privacy mail je naar ${mail}.</p>
<h2>Wijzigingen</h2>
<p>Verandert dit beleid, dan staat de nieuwe versie hier met een nieuwe datum.</p>
<p class="date">Laatst gewijzigd: 1 januari 2027</p>
</div>`,
    }),
  };
};

const en = ctx => {
  const { name, site } = ctx;
  const mail = `<a href="mailto:${site.email}">${site.email}</a>`;
  return {
    title: 'Privacy policy', description: `${name} has no server, no account and no tracking. Read what the app keeps on your iPhone, what goes to Apple and how to delete everything.`,
    heading: 'Privacy policy',
    body: article(ctx, {
      heading: 'Privacy policy',
      lead: `We never see your trips. ${name} has no server, no account, no ads and no tracking.`,
      body: `<div class="prose">
<h2>What the app uses, and why</h2>
<ul>
<li><b>Your location, also in the background.</b> This is how the app sees that you are driving, where you drive and how far.</li>
<li><b>Your motion.</b> This is how the app tells driving from cycling and walking.</li>
<li><b>The name of your car stereo.</b> If your iPhone is connected to your car over Bluetooth, the app uses that name to recognise your car.</li>
<li><b>Notifications.</b> The app uses them to say that a trip was recorded, or that recording does not work.</li>
</ul>
<p>You give permission for location, motion and notifications yourself. You take it back in the Settings app, under Apps and then ${name}. Without location set to Always, the app no longer records trips by itself.</p>
<h2>What the app keeps</h2>
<p>Your trips with route, times, addresses and kind, your places such as home and work, your cars with licence plate and odometer readings, and your rate. The changes you make to trips are kept too. All of this is on your iPhone.</p>
<h2>Contacts</h2>
<p>For Home and Work you can choose the address from a contact card, such as your own. The app sees only the card you tap and does not ask for access to your other contacts.</p>
<h2>Your iCloud</h2>
<p>If iCloud is on in the app’s settings, the app keeps a copy of this data in the private part of your own iCloud. You can restore that copy on a new iPhone. Apple stores it for you and we cannot see it. If you turn iCloud off, the app makes no new copy.</p>
<h2>What goes to Apple</h2>
<p>To turn a place into an address, and to work out a missing part of the route over the road, the app sends the coordinates to Apple Maps. If you search for an address yourself, or choose one from Contacts, the app sends that address to Apple Maps to find the place. <a href="https://www.apple.com/legal/privacy/">Apple’s privacy policy</a> applies to that.</p>
<h2>Purchases</h2>
<p>A subscription goes through Apple. The app is told whether your subscription is active, never how you pay. In App Store Connect we see numbers and amounts, but not who you are.</p>
<h2>Sharing</h2>
<p>A report only leaves your iPhone when you share it. We do not share or sell anything, because we do not have your data.</p>
<h2>Keeping and deleting</h2>
<p>Your data stays until you delete it. A deleted trip first stays in Recently Deleted for 30 days. To remove everything, delete the app and then the data in iCloud: open the Settings app, tap your name, iCloud, Storage, and choose the app.</p>
<h2>Crash reports</h2>
<p>If you chose on your iPhone to share analytics with app developers, Apple can send us reports about crashes. Your trips are not in them.</p>
<h2>This website</h2>
<p>This website has no cookies and no tracking, and loads nothing from other companies. What you fill in the calculator stays in your browser. The company that hosts the site can record technical details of a visit, such as your IP address, to keep the site safe and running.</p>
<h2>When you mail us</h2>
<p>We use your address and your message only to answer you. If you want us to delete your mail, let us know.</p>
<h2>Your rights</h2>
<p>You have the right to see, correct and delete your data. For your trips you do that yourself in the app. For a mail you sent us, mail ${mail}. If you disagree with us, you can file a complaint with the <a href="https://autoriteitpersoonsgegevens.nl/en">Dutch Data Protection Authority</a>.</p>
<h2>Who is responsible</h2>
<p>${name} is published by ${site.publisher}, in the Netherlands. For questions about your privacy, mail ${mail}.</p>
<h2>Changes</h2>
<p>If this policy changes, the new version appears here with a new date.</p>
<p class="date">Last changed: 1 January 2027</p>
</div>`,
    }),
  };
};

export const privacy = { id: 'privacy', path: { nl: 'privacy.html', en: 'en/privacy.html' }, nl, en };
