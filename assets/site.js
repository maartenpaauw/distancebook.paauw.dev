const language = document.documentElement.lang;
const locale = language === 'nl' ? 'nl-NL' : 'en-GB';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const number = (value, digits = 0) => new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
const euro = value => (language === 'nl' ? '€ ' : '€') + number(value, 2);
const taxFreeRate = 0.25;

const matchFooterBelowPage = () => {
  const footer = document.querySelector('footer');
  const under = document.createElement('div');
  under.className = 'under';
  document.body.append(under);
  new IntersectionObserver(([entry]) => {
    document.documentElement.classList.toggle('arrived', entry.isIntersecting && scrollY > 0);
  }, { rootMargin: '0px 0px -30px' }).observe(footer);
};

const startTrip = () => {
  const chip = document.querySelector('.chip');
  if (!chip) return;
  const hero = document.querySelector('.hero');
  const arrival = document.querySelector('.arrive');
  const counters = document.querySelectorAll('[data-km]');
  const wheels = [...document.querySelectorAll('.odometer span')].map(cell => {
    const wheel = document.createElement('i');
    wheel.textContent = [...'0123456789'].join('\n');
    cell.replaceChildren(wheel);
    return wheel;
  });
  let scheduled = false;
  const drive = () => {
    scheduled = false;
    const end = arrival.offsetTop - innerHeight * 0.4;
    const progress = Math.min(1, Math.max(0, scrollY / end));
    const distance = number(4.2 + progress * 65.9, 1);
    const digits = distance.replace(/\D/g, '').padStart(wheels.length, '0');
    wheels.forEach((wheel, index) => wheel.style.setProperty('--digit', digits[index]));
    counters.forEach(counter => { counter.textContent = distance; });
    document.body.style.setProperty('--trip', progress);
    chip.classList.toggle('on', scrollY > hero.offsetHeight * 0.7 && progress < 1);
  };
  addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(drive);
  }, { passive: true });
  addEventListener('resize', drive);
  drive();
};

const startMonth = section => {
  const find = name => section.querySelector(`[data-${name}]`);
  const distance = section.querySelector('#distance');
  const limit = section.querySelector('#limit');
  const days = section.querySelector('.days');
  const rest = section.querySelector('.rest');
  const calculate = () => {
    const trips = days.querySelectorAll('[aria-pressed=true]').length * 2;
    const kilometres = Number(distance.value);
    const claimable = Math.min(kilometres, Number(limit.value) || kilometres);
    find('distance').textContent = `${kilometres} km`;
    find('claim').textContent = euro(trips * claimable * taxFreeRate);
    find('trips').textContent = trips;
    find('driven').textContent = `${number(trips * kilometres)} km`;
    find('rest').textContent = euro(trips * (kilometres - claimable) * taxFreeRate);
    rest.hidden = !trips || kilometres === claimable;
  };
  days.addEventListener('click', event => {
    const day = event.target.closest('button');
    if (!day) return;
    day.setAttribute('aria-pressed', day.getAttribute('aria-pressed') !== 'true');
    calculate();
  });
  distance.addEventListener('input', calculate);
  limit.addEventListener('input', calculate);
  calculate();
};

const startGauge = section => {
  const slider = section.querySelector('#private');
  const limit = 500;
  const show = () => {
    const driven = Number(slider.value);
    const left = limit - driven;
    section.querySelector('[data-private]').textContent = `${driven} km`;
    section.querySelector('[data-remaining]').textContent = left < 0
      ? `${-left} km ${section.dataset.over}`
      : language === 'nl' ? `Nog ${left} km` : `${left} km left`;
    section.querySelector('.fill').style.strokeDasharray = `${driven} 600`;
    section.dataset.level = driven > limit ? 'over' : driven >= 450 ? 'high' : driven >= 350 ? 'raised' : 'fine';
  };
  slider.addEventListener('input', show);
  show();
};

const parse = text => {
  const value = Number(text.trim().replace(',', '.'));
  return Number.isFinite(value) && value >= 0 ? value : 0;
};

const startCalculator = form => {
  const value = id => parse(form.querySelector(`#calc-${id}`).value);
  const write = (name, text) => { form.querySelector(`[data-${name}]`).textContent = text; };
  const calculate = () => {
    const days = Math.round(214 * value('days') / 5);
    const distance = value('distance');
    const claimable = Math.min(distance, value('limit') || distance);
    const paid = days * 2 * claimable * value('rate');
    const driven = days * 2 * distance;
    write('year', euro(paid));
    write('monthly', euro(paid / 12));
    write('total-driven', `${number(driven)} km`);
    write('unused', euro(Math.max(0, driven * taxFreeRate - paid)));
  };
  form.addEventListener('input', calculate);
  form.addEventListener('submit', event => event.preventDefault());
  calculate();
};

document.querySelectorAll('[data-month]').forEach(startMonth);
document.querySelectorAll('[data-gauge]').forEach(startGauge);
document.querySelectorAll('[data-calc]').forEach(startCalculator);
matchFooterBelowPage();
if (!still) startTrip();
