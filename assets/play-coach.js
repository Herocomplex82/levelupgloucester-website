// Shared by every Play Coach page. Each page defines its game in <script id="coach-data">.
// Text is either one string for everyone or a list of three, one per age group.
const GAME = JSON.parse(document.getElementById('coach-data').textContent);
const VIEWS = ['setup', 'play', 'wrap'];

const byId = id => document.getElementById(id);
const currentAge = () => Number(document.querySelector('input[name=age]:checked').value);
const forAge = text => Array.isArray(text) ? text[currentAge()] : text;
const make = (tag, props) => Object.assign(document.createElement(tag), props);
const currentMoment = () => GAME.moments.find(m => '#' + m.id === location.hash);

function renderAgeText() {
  byId('setup-lead').textContent = forAge(GAME.setup.lead);
  byId('setup-steps').replaceChildren(...GAME.setup.steps[currentAge()].map(textContent => make('li', { textContent })));
  for (const key of ['do', 'say', 'ask', 'next']) byId('wrap-' + key).textContent = forAge(GAME.wrap[key]);
  const moment = currentMoment();
  if (!moment) return;
  byId('moment-title').textContent = moment.title;
  byId('moment-do').textContent = forAge(moment.do);
  byId('moment-say').textContent = forAge(moment.say);
  byId('moment-next-label').textContent = moment.nextLabel;
  byId('moment-next').textContent = forAge(moment.next);
}

function showView(moveFocus) {
  const hash = location.hash.slice(1);
  const view = currentMoment() ? 'moment' : VIEWS.includes(hash) ? hash : 'setup';
  const tab = view === 'moment' ? 'play' : view;
  for (const name of [...VIEWS, 'moment']) byId('view-' + name).hidden = name !== view;
  for (const link of document.querySelectorAll('.tabs a')) {
    if (link.hash === '#' + tab) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  renderAgeText();
  if (!moveFocus) return;
  byId('view-' + view).querySelector('h2').focus({ preventScroll: true });
  window.scrollTo(0, document.querySelector('main').offsetTop);
}

function showLookup(button, [name, rule, ask]) {
  for (const other of byId('cards').children) other.setAttribute('aria-pressed', String(other === button));
  const ruleLine = make('p', {});
  ruleLine.append(make('strong', { textContent: name + ': ' }), rule);
  byId('card-help').replaceChildren(ruleLine, make('p', { textContent: 'Ask: "' + ask + '"' }));
}

byId('moments').append(...GAME.moments.map(m => make('a', { href: '#' + m.id, textContent: m.title, className: m.urgent ? 'urgent' : '' })));
for (const item of GAME.lookup.items) {
  const button = make('button', { type: 'button', textContent: item[0] });
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => showLookup(button, item));
  byId('cards').append(button);
}
document.querySelector('.ages').addEventListener('change', renderAgeText);
addEventListener('hashchange', () => showView(true));
addEventListener('pageshow', renderAgeText); // browsers may restore the age choice after load
showView(false);

// Count visits on the live site only, so drafts and previews don't add to the total.
if (/(^|\.)levelupgloucester\.org$/.test(location.hostname)) {
  fetch('/api/visit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ page: GAME.slug + '-play-coach' })
  }).catch(() => {}); // a missed count should never interrupt a game
}
