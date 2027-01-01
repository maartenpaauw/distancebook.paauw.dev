const streets = [
  'M0 96q230 60 470 20t520 70 610-30', 'M0 610q260-70 520-10t560-60 520 40', 'M120 0q50 210-10 400t60 360', 'M430 0q-40 180 40 330t-30 430',
  'M760 0q60 160 0 330t70 430', 'M1090 0q-50 230 30 400t-20 360', 'M1420 0q40 190-20 360t50 400', 'M0 300l430 30 380-60 340 90 450-50',
  'M240 470l260-90 300 110 330-70 470 60', 'M600 90l-60 220 180 160-40 290', 'M960 130l80 200-120 190 60 240', 'M1260 160l-90 190 140 170-60 240',
];

const pin = (x, y, label, end) => `<g transform="translate(${x} ${y})"><circle r="17" class="${end ? 'end' : 'start'}"/><g transform="translate(0 -62)"><rect x="-58" y="-24" width="116" height="48" rx="10" class="tag"/><path d="M-9 23h18L0 34z" class="tag"/><text text-anchor="middle" y="9">${label}</text></g></g>`;

export const landscape = signs => `<svg class="land" viewBox="0 0 1600 760" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
<path class="water" d="M0 690q240-90 460-30t400 110H0zM1180 0q-40 90 60 150t210 20 150 40V0z"/>
<path class="park" d="M610 180q90-50 170 0t20 130-170 20-20-150zM1330 430q100-40 150 40t-60 120-130-40 40-120z"/>
<path class="streets" d="${streets.join('')}"/>
<path class="motorway" d="M0 540q300-20 480-150t420-90 380 130 320-10"/>
<path class="streets" d="M1060 640q60 40 180 10t230-120q60-80 20-190q-40-110-170-130T1080 170"/>
<path class="route" pathLength="1" d="M1060 640q60 40 180 10t230-120q60-80 20-190q-40-110-170-130T1080 170"/>
${pin(1060, 640, signs[0])}${pin(1080, 170, signs[1], true)}
</svg>`;

export const map = label => `<svg class="map" viewBox="0 0 360 260" role="img" aria-label="${label}"><rect width="360" height="260" fill="var(--land)"/><path d="M0 190q70-30 120 0t130 10 110-20v80H0z" fill="var(--sea)"/><path d="M220 0h140v70q-70 30-140-10z" fill="var(--park)"/><path d="M0 60l120 30 90-50 150 60M90 0l30 90-40 100-20 70M250 0l-40 40 20 120 60 100M120 90l110 70 130 0" fill="none" stroke="var(--street)" stroke-width="9" stroke-linejoin="round"/><path d="M44 62l76 28 88 54 24 16 62 44" fill="none" stroke="var(--brand)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="44" cy="62" r="10" fill="#fff" stroke="var(--brand)" stroke-width="6"/><circle cx="294" cy="204" r="10" fill="var(--brand)" stroke="#fff" stroke-width="5"/></svg>`;
