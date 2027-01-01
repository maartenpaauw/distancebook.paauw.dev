import { article } from '../layout.mjs';

const eula = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';

const nl = ctx => {
  const { name, site, links, yearPrice, monthPrice } = ctx;
  return {
    title: 'Gebruiksvoorwaarden', description: `De voorwaarden van ${name}: wat het abonnement kost, hoe het verlengt, hoe je opzegt en waar je zelf op let bij je kilometers.`,
    heading: 'Gebruiksvoorwaarden',
    body: article(ctx, {
      heading: 'Gebruiksvoorwaarden',
      lead: 'Kort: vastleggen is gratis, rapporten zijn betaald, opzeggen kan altijd en jij controleert je cijfers voordat je ze indient.',
      body: `<div class="prose">
<h2>Deze voorwaarden</h2>
<p>${name} wordt uitgegeven door ${site.publisher}, in Nederland. Voor de app geldt de <a href="${eula}">standaardlicentie van Apple</a>. Deze pagina legt uit hoe het abonnement werkt en wat je van de app mag verwachten.</p>
<h2>Wat gratis is</h2>
<p>Ritten vastleggen en bekijken is gratis, zonder limiet. Je eerste twee maandrapporten zijn ook gratis.</p>
<h2>Het abonnement</h2>
<ul>
<li>Je krijgt maandrapporten en jaarrapporten met bedragen, export als pdf en csv, en de functies voor de auto van de zaak.</li>
<li>Het kost ${yearPrice} per jaar of ${monthPrice} per maand. In de App Store zie je de prijs voor jouw land voordat je koopt.</li>
<li>Apple rekent af via je Apple-account als je de aankoop bevestigt.</li>
<li>Het abonnement verlengt vanzelf met dezelfde periode, tenzij je het minstens 24 uur voor het einde opzegt.</li>
<li>Opzeggen doe je in de iPhone-instellingen: tik op je naam en dan op Abonnementen. Je houdt toegang tot het einde van de betaalde periode.</li>
<li>Stop je, dan blijven je ritten bewaard en kun je ze blijven bekijken.</li>
</ul>
<h2>Terugbetaling</h2>
<p>Apple handelt de betaling af. Een terugbetaling vraag je aan via <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Je wettelijke rechten als consument blijven gelden.</p>
<h2>Controleer je cijfers</h2>
<p>De app meet met de sensoren van je iPhone. Een rit kan ontbreken of een afstand kan iets afwijken, bijvoorbeeld zonder gps-ontvangst of als een toestemming uit staat. Loop je rapport daarom na voordat je het indient bij je werkgever of de Belastingdienst. Jij bent verantwoordelijk voor wat je opgeeft. De app geeft geen belastingadvies.</p>
<h2>Onderweg</h2>
<p>Gebruik de app niet tijdens het rijden. Dat hoeft ook niet.</p>
<h2>Aansprakelijkheid</h2>
<p>We doen ons best om de app goed te laten werken, maar kunnen niet beloven dat hij elke rit vastlegt. Voor schade doordat een rit of bedrag niet klopt, zijn we niet aansprakelijk, behalve bij opzet of bewuste roekeloosheid en waar de wet iets anders bepaalt.</p>
<h2>Je gegevens</h2>
<p>Lees in het <a href="${links.privacy}">privacybeleid</a> wat de app bewaart en waar.</p>
<h2>Wijzigingen en recht</h2>
<p>Veranderen deze voorwaarden, dan staat de nieuwe versie hier met een nieuwe datum. Het Nederlandse recht geldt.</p>
<h2>Contact</h2>
<p>Mail <a href="mailto:${site.email}">${site.email}</a>.</p>
<p class="date">Laatst gewijzigd: 1 januari 2027</p>
</div>`,
    }),
  };
};

const en = ctx => {
  const { name, site, links, yearPrice, monthPrice } = ctx;
  return {
    title: 'Terms of use', description: `The terms of ${name}: what the subscription costs, how it renews, how you cancel and what to check yourself in your mileage.`,
    heading: 'Terms of use',
    body: article(ctx, {
      heading: 'Terms of use',
      lead: 'In short: recording is free, reports are paid, you can always cancel, and you check your figures before you hand them in.',
      body: `<div class="prose">
<h2>These terms</h2>
<p>${name} is published by ${site.publisher}, in the Netherlands. <a href="${eula}">Apple’s standard licence (EULA)</a> applies to the app. This page explains how the subscription works and what you can expect from the app.</p>
<h2>What is free</h2>
<p>Recording and viewing trips is free, without a limit. Your first two monthly reports are free as well.</p>
<h2>The subscription</h2>
<ul>
<li>You get monthly and yearly reports with amounts, export as PDF and CSV, and the features for company cars.</li>
<li>It costs ${yearPrice} a year or ${monthPrice} a month. The App Store shows the price for your country before you buy.</li>
<li>Apple charges your Apple Account when you confirm the purchase.</li>
<li>The subscription renews by itself for the same period, unless you cancel at least 24 hours before it ends.</li>
<li>You cancel in the Settings app: tap your name and then Subscriptions. You keep access until the end of the period you paid for.</li>
<li>If you stop, your trips are kept and you can still view them.</li>
</ul>
<h2>Refunds</h2>
<p>Apple handles the payment. You ask for a refund at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Your legal rights as a consumer still apply.</p>
<h2>Check your figures</h2>
<p>The app measures with the sensors of your iPhone. A trip can be missing or a distance can be slightly off, for example without GPS reception or when a permission is off. So go through your report before you hand it in to your employer or the tax office. You are responsible for what you submit. The app does not give tax advice.</p>
<h2>On the road</h2>
<p>Do not use the app while driving. You do not need to.</p>
<h2>Liability</h2>
<p>We do our best to make the app work well, but we cannot promise that it records every trip. We are not liable for damage because a trip or an amount is wrong, except in case of intent or wilful recklessness, and where the law says otherwise.</p>
<h2>Your data</h2>
<p>Read in the <a href="${links.privacy}">privacy policy</a> what the app keeps and where.</p>
<h2>Changes and law</h2>
<p>If these terms change, the new version appears here with a new date. Dutch law applies.</p>
<h2>Contact</h2>
<p>Mail <a href="mailto:${site.email}">${site.email}</a>.</p>
<p class="date">Last changed: 1 January 2027</p>
</div>`,
    }),
  };
};

export const terms = { id: 'terms', path: { nl: 'voorwaarden.html', en: 'en/terms.html' }, nl, en };
