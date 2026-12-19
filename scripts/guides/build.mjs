// Builds every Play Coach page, web guide and print layout from content/*.mjs.
//
//   node scripts/guides/build.mjs <folder with the print sources>
//
// Games marked `published: true` are written to the site root, which deploys.
// Everything else goes to docs/drafts/, which never deploys.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { SOURCES } from './sources.mjs';
import { PRAISE_NOTE } from './common.mjs';

const PRINT_DIR = process.argv[2];
if (!PRINT_DIR) throw new Error('Pass the folder that holds the print sources.');
const DRAFTS = 'docs/drafts';
mkdirSync(DRAFTS, { recursive: true });

const FONTS = 'https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,700;1,400;1,700&family=Space+Grotesk:wght@500;600;700&display=swap';
const COPYRIGHT = '© 2026 Level Up Gloucester. Free for families and educators to print and share. Not for resale. Please don\'t remove our name.';
// These guides have less text than Clue, so they can use larger type.
const ROOMY = `
  .hero h1 { font-size: 31pt; } .skill p { font-size: 10.8pt; } .rung { gap: 8px; } .rung h3 { font-size: 16pt; }
  .rung ul { font-size: 11.4pt; line-height: 1.36; } .rung li { margin-bottom: 7px; } .watch p, .say { font-size: 11pt; }
  .steps-list li { font-size: 11pt; margin-bottom: 9px; } .reflect .mean { font-size: 10.4pt; } .note { font-size: 10pt; }
  .swap { font-size: 10.8pt; } .swap td { padding: 6px; } .ex { font-size: 10.4pt; margin-bottom: 8px; } .honest p { font-size: 10.6pt; }
`;
const read = path => readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
const esc = text => text.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const each = (list, fn) => list.map(fn).join('\n');
const between = (text, start, end) => text.slice(text.indexOf(start) + start.length, text.indexOf(end));

// ---------- Play Coach ----------
function coachPage(game, base, isDraft) {
  const { coach } = game;
  const name = game.short ?? game.name;
  const data = JSON.stringify({ slug: game.slug, ...coach }).replace(/</g, '\\u003c');
  const guideUrl = `${isDraft ? '' : 'https://www.levelupgloucester.org/'}${game.slug}-game-guide.html`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">${isDraft ? '\n<meta name="robots" content="noindex">' : ''}
<title>${esc(name)} Play Coach | Level Up Gloucester</title>
<meta name="description" content="Playing ${esc(game.name)} with a kid? Tap what just happened and get one thing to do and one thing to say.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}assets/play-coach.css">
</head>
<body>
<header class="top">
  <div class="wrap">
    <p class="org">Level Up Gloucester</p>
    <h1>${esc(name)} Play Coach</h1>
    <p>Keep this open while you play together.</p>
    <fieldset class="ages">
      <legend>How old is your player?</legend>
${each(coach.ages, (age, i) => `      <label><input type="radio" name="age" value="${i}"${i === 1 ? ' checked' : ''}><span>${age}</span></label>`)}
    </fieldset>
    <p class="mix">More than one kid? Go with the youngest.</p>
  </div>
</header>

<main class="wrap">
  <noscript><p>This page needs JavaScript. You can read our <a href="${guideUrl}">${esc(name)} game guide</a> instead.</p></noscript>

  <section id="view-setup" hidden>
    <h2 tabindex="-1">Set up</h2>
    <p class="lead" id="setup-lead"></p>
    <ol id="setup-steps"></ol>
    <h3>${coach.rulesTitle ?? 'The rules in one minute'}</h3>
    <ul>
${each(coach.rules, rule => `      <li>${esc(rule)}</li>`)}
    </ul>
    <p class="lead" style="margin-top:.8rem">${esc(coach.rulesNote ?? 'These are the classic rules. Some editions are different, so if your box disagrees, go with your box.')}</p>
    <a class="done" href="#play">Start playing</a>
  </section>

  <section id="view-play" hidden>
    <h2 tabindex="-1">What just happened?</h2>
    <p class="lead">Tap one for something to do and something to say.</p>
    <nav class="moments" id="moments" aria-label="Game moments"></nav>
    <h3>${esc(coach.lookup.title)}</h3>
    <div class="cards${coach.lookup.words ? ' words' : ''}" id="cards"></div>
    <div class="card-help" id="card-help" aria-live="polite"><p class="lead">${esc(coach.lookup.prompt)}</p></div>
  </section>

  <section id="view-moment" hidden>
    <a class="back" href="#play">Back to all moments</a>
    <h2 tabindex="-1" id="moment-title"></h2>
    <dl class="coach">
      <dt>Do this</dt><dd id="moment-do"></dd>
      <dt>Say this</dt><dd class="say" id="moment-say"></dd>
      <dt id="moment-next-label"></dt><dd id="moment-next"></dd>
    </dl>
    <a class="done" href="#play">Back to the game</a>
  </section>

  <section id="view-wrap" hidden>
    <h2 tabindex="-1">Wrap up</h2>
    <p class="lead">Two minutes, then you're done.</p>
    <dl class="coach">
      <dt>Do this</dt><dd id="wrap-do"></dd>
      <dt>Say this</dt><dd class="say" id="wrap-say"></dd>
      <dt>Ask one question</dt><dd id="wrap-ask"></dd>
      <dt>Next time</dt><dd id="wrap-next"></dd>
    </dl>
  </section>

  <footer class="foot">
    <p>Want the why behind this? Read the <a href="${guideUrl}">full ${esc(name)} game guide</a>, with sources.</p>
    <p>We count visits to see if this page helps. A cookie remembers only the date you last opened it.</p>
    <p>${game.legal.startsWith('Level Up') ? 'Free from Level Up Gloucester.' : 'Free from Level Up Gloucester, a 501(c)(3) nonprofit.'} ${esc(game.legal)}</p>
  </footer>
</main>

<nav class="tabs" aria-label="Play Coach"><div>
  <a href="#setup">Set up</a><a href="#play">Play</a><a href="#wrap">Wrap up</a>
</div></nav>

<script type="application/json" id="coach-data">${data}</script>
<script src="${base}assets/play-coach.js"></script>
</body>
</html>
`;
}

// ---------- Print layout ----------
function printPage(game, styles) {
  const { guide } = game;
  const name = esc(game.short ?? game.name);
  const order = []; // sources are numbered in the order the text first uses them
  const cite = html => html.replace(/(?:\{\w+\})+/g, keys => {
    const numbers = [...keys.matchAll(/\{(\w+)\}/g)].map(([, key]) => {
      if (!order.includes(key)) order.push(key);
      return order.indexOf(key) + 1;
    });
    return `<span class="src">${numbers.join(',')}</span>`;
  });
  const steps = list => `<ol class="steps-list">\n${each(list, s => `<li>${cite(s)}</li>`)}\n</ol>`;
  const bars = [['16', 'var(--aqua)'], ['26', '#5FD0C4'], ['36', '#fff']];
  const top = label => `<div class="top">\n<img src="logo.svg" alt="Level Up Gloucester">\n<div class="series">${label}</div>\n</div>`;

  const pageOne = `<section class="page">
${top(`Game Guide · No. ${game.no}`)}
<div class="hero">
<h1>${name}<span> ·</span> Behind the Game</h1>
<p>${guide.hero}</p>${guide.theme ? `\n<p class="theme">${guide.theme}</p>` : ''}
<div class="steps" aria-hidden="true">${bars.map(([h, c]) => `<i style="height:${h}px;background:${c}"></i>`).join('')}</div>
</div>
<div class="label">Three skills hiding in every game</div>
<div class="skills">
${each(guide.skills, ([title, text]) => `<div class="skill">\n<h3>${title}</h3>\n<p>${cite(text)}</p>\n</div>`)}
</div>
<div class="label">The ladder: same game, new lessons as they grow</div>
<div class="ladder">
${each(guide.rungs, ([age, title, tries, works, say], i) => `<div class="rung r${i + 1}">
<span class="age">${age}</span>
<h3>${title}</h3>
<div>
<div class="k">Try this</div>
<ul>
${each(tries, t => `<li>${cite(t)}</li>`)}
</ul>
</div>
<div class="watch"><div class="k">You'll know it's working when…</div><p>${works}</p></div>
<div class="k say-k">Say this</div>
<div class="say">"${say}"</div>
</div>`)}
</div>
<div class="foot">
<span>Little numbers like this<span class="src" style="vertical-align:baseline">⁴</span> point to a source listed on the back.</span>
<span>levelupgloucester.org</span>
</div>
</section>`;

  const [panelTitle, panelSteps] = guide.panel;
  const [reflectTitle, looksLike, reflectSteps] = guide.reflect;
  const [exampleTitle, chips, examples] = guide.example;
  const body = `<div class="two" style="margin-top:0.2in">
<div class="panel">
<span class="tag">At the table</span>
<h2>${panelTitle}</h2>
${steps(panelSteps)}
</div>
<div class="panel reflect">
<span class="tag">At the table</span>
<h2>${reflectTitle}</h2>
<div class="mean"><b>What it looks like:</b> ${looksLike}</div>
${steps(reflectSteps)}
</div>
</div>
<div class="row2">
<div class="panel">
<h2>Praise that helps</h2>
<table class="swap">
<tr><th class="no">Instead of…</th><th class="yes">Try…</th></tr>
${each(guide.praise, ([no, yes]) => `<tr><td>${no}</td><td>${yes}</td></tr>`)}
</table>
<p class="note">${cite(PRAISE_NOTE)}</p>
</div>
<div class="panel">
<h2>${exampleTitle}</h2>
<div class="ask">${chips.map(c => `<div class="ccard">${c}</div>`).join('')}</div>
${each(examples, ([lead, text]) => `<div class="ex"><b>${lead}</b> ${text}</div>`)}
</div>
</div>
<div class="honest">
<div class="boards" aria-hidden="true">
<svg width="60" height="46" viewBox="0 0 60 46"><rect x="4" y="28" width="13" height="16" rx="4" fill="#2BB6A8"/><rect x="23" y="17" width="13" height="27" rx="4" fill="#1C7F98"/><rect x="42" y="4" width="13" height="40" rx="4" fill="#103A5A"/></svg>
<small>${guide.caption ?? 'The research is on<br>the skills, not the box'}</small>
</div>
<div>
<h2>What the research does (and doesn't) say</h2>
<p>${cite(guide.honest)}</p>
</div>
</div>`;

  const sources = `<div class="sources">
<h3>Sources</h3>
<ol>
${each(order, key => { const [title, journal, doi] = SOURCES[key]; return `<li>${title} <em>${journal}</em>. doi.org/${doi}</li>`; })}
</ol>
</div>`;
  const legal = `<div class="legal">\n<span>${COPYRIGHT}</span>\n<span>${esc(game.legal)}</span>\n</div>`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${esc(game.name)} Game Guide | Level Up Gloucester</title>
<link href="${FONTS}" rel="stylesheet">
<style>${styles}${ROOMY}${guide.css ?? ''}</style>
</head>
<body>
${pageOne}
<section class="page">
${top(`${name} · Page 2`)}
${body}
${sources}
${legal}
</section>
</body>
</html>
`;
}

// ---------- Web guide, converted from the print layout so the two always match ----------
const CLASS_MAP = {
  hero: 'g-hero', theme: 'g-theme', steps: 'g-steps', skills: 'g-skills', ladder: 'g-ladder', rung: 'g-rung', age: 'g-age', k: 'g-k', watch: 'g-watch',
  say: 'g-say', tag: 'g-tag', two: 'g-two', row2: 'g-two', panel: 'g-panel', reflect: 'g-reflect', 'steps-list': 'g-steps-list', mean: 'g-mean', ex: 'g-ex',
  swap: 'g-swap', note: 'g-note', ask: 'g-roll', ccard: 'g-chip', honest: 'g-honest', boards: 'g-boards', sources: 'g-sources',
};
function webMain(game, printHtml, base) {
  let html = between(printHtml, '<body>', '</body>')
    .replace(/<!--.*?-->/gs, '')
    .replace(/<div class="top">.*?<\/div>\s*<\/div>/gs, '')
    .replace(/<div class="foot">.*?<\/div>/gs, '')
    .replace(/<section class="page">|<\/section>/g, '')
    .replace(/<div class="label">(.*?)<\/div>/g, '<h2 class="g-label">$1</h2>')
    .replace(/<div class="legal">\s*<span>(.*?)<\/span>\s*<span>(.*?)<\/span>\s*<\/div>/s, '<p class="g-legal">$1 $2</p>')
    .replace(/<span class="src">([\d,]+)<\/span>/g, (_, nums) => nums.split(',').map(n => `<a class="g-src" href="#src${n}">${n}</a>`).join(''))
    .replace(/<h3>Sources<\/h3>/, '<h2>Sources</h2>')
    .replace(/ style="[^"]*"/g, '');
  let count = 0;
  html = html.replace(/(<div class="skill)">/g, () => `<div class="g-skill s${++count}">`);
  html = html.replace(/class="([^"]+)"/g, (_, names) => `class="${names.split(' ').map(n => CLASS_MAP[n] ?? n).join(' ')}"`);
  const [head, list] = html.split('<h2>Sources</h2>');
  let source = 0;
  const linked = list.replace(/<li>/g, () => `<li id="src${++source}">`)
    .replace(/doi\.org\/([^<\s]+)/g, '<a href="https://doi.org/$1" target="_blank" rel="noopener noreferrer">doi.org/$1</a>');
  // The legal line belongs inside the sources block on the web page.
  const closed = linked.replace(/<\/div>\s*(<p class="g-legal">.*?<\/p>)/s, '$1\n</div>');
  html = head + '<h2>Sources</h2>' + closed;
  const button = `<a class="g-btn" href="${base ? '' : 'assets/guides/'}${game.slug}-game-guide.pdf" download><i class="fa-solid fa-print" aria-hidden="true"></i> Download the printable PDF</a>
<p class="g-coach"><a href="${game.slug}-play-coach.html">Playing right now? Open the Play Coach</a></p>
`;
  html = html.replace(/<div class="g-steps"/, button + '<div class="g-steps"');
  return `<main class="guide">
      <div class="g-wrap">
        <p class="g-series"><a href="${base}game-guides.html" class="g-back">&larr; All Game Guides</a> &nbsp;·&nbsp; Game Guide · No. ${game.no}</p>
${html.replace(/\n\s*\n+/g, '\n')}
      </div>
    </main>`;
}
const COACH_CSS = `
        .guide .g-hero .g-coach { font-size: 1.05rem; margin: 1rem 0 0; }
        .guide .g-coach a { color: #fff; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
        .guide .g-coach a:hover { color: #5FD0C4; }
`;
function webPage(game, printHtml, shell, base, isDraft) {
  const name = esc(game.name);
  const description = esc(game.description ?? `A free Level Up Gloucester game guide for grown-ups: what kids practice when they play ${game.name}, and how to teach it at home.`);
  let html = shell
    .replace(/<title>.*?<\/title>/, () => `<title>${name} Game Guide | Level Up Gloucester</title>${isDraft ? '\n    <meta name="robots" content="noindex">' : ''}`)
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${description}">`);
  const start = html.indexOf('<main'), end = html.indexOf('</main>') + 7;
  html = html.slice(0, start) + webMain(game, printHtml, base) + html.slice(end);
  if (!html.includes('.guide .g-coach a')) html = html.replace('</style>', () => COACH_CSS + '    </style>');
  if (!base) return html;
  return html.replace(/(href|src)="(images\/|assets\/|index\.html|board-of-directors\.html)/g, `$1="${base}$2`);
}

// ---------- Run ----------
const shell = read('dnd-game-guide.html');
const printStyles = between(read(`${PRINT_DIR}/clue-game-guide.html`), '<style>', '</style>');
for (const file of readdirSync('scripts/guides/content')) {
  const game = (await import(`./content/${file}`)).default;
  const isDraft = !game.published;
  const dir = isDraft ? `${DRAFTS}/` : '';
  const base = isDraft ? '../../' : '';
  writeFileSync(`${dir}${game.slug}-play-coach.html`, coachPage(game, base, isDraft));
  if (game.guide === 'existing') continue; // written by hand before this script existed
  const printFile = `${PRINT_DIR}/${game.slug}-game-guide.html`;
  if (game.guide !== 'print-source') writeFileSync(printFile, printPage(game, printStyles));
  writeFileSync(`${dir}${game.slug}-game-guide.html`, webPage(game, read(printFile), shell, base, isDraft));
}
const drafts = [];
for (const file of readdirSync('scripts/guides/content')) {
  const game = (await import(`./content/${file}`)).default;
  if (!game.published) drafts.push(game);
}
const row = g => `<li><strong>${esc(g.name)}</strong>: ${g.guide === 'existing' ? '' : `<a href="${g.slug}-game-guide.html">guide</a> · <a href="${g.slug}-game-guide.pdf">printable PDF</a> · `}<a href="${g.slug}-play-coach.html">Play Coach</a></li>`;
if (drafts.length) writeFileSync(`${DRAFTS}/index.html`, `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Drafts to review</title><link href="${FONTS}" rel="stylesheet"><link rel="stylesheet" href="../../assets/play-coach.css"></head><body><main class="wrap"><h1 style="margin-bottom:1rem">Drafts to review</h1><ul>${each(drafts.sort((a, b) => a.no - b.no), row)}</ul></main></body></html>`);
console.log('Built all guides and coaches.');
