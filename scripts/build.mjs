#!/usr/bin/env node
// The Fintech Roster: blog + trends builder. No dependencies, Node 18+.
//   node scripts/build.mjs          validate content, then write pages into public/
//   node scripts/build.mjs --check  validate only (exit 1 on any error)
//
// Content lives in content/blog/*.md (daily guides) and content/trends/*.md (weekly
// trend issues). Each file starts with a JSON front-matter block between two "---"
// lines, then the Markdown body. Posts dated after today, or with "draft": true,
// are skipped, so articles can be queued ahead of time.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { markdown, slugify } from './md.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const SITE = 'https://fintechroster.com';
const BRAND = 'The Fintech Roster';
const CHECK = process.argv.includes('--check');
const TODAY = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
const SECTORS = { Fintech: '/directory/fintech/', Paytech: '/directory/paytech/', Regtech: '/directory/regtech/', Insurtech: '/directory/insurtech/' };
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap">\n';

const errors = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmtDate = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const isUrl = u => typeof u === 'string' && /^https?:\/\/[^\s]+$/.test(u);
const isNum = n => typeof n === 'number' && Number.isFinite(n);
const pct = (v, lo, hi) => ((v - lo) / (hi - lo)) * 100;

// ---------- content loading ----------
function load(dir) {
  const d = path.join(ROOT, 'content', dir);
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d).filter(f => f.endsWith('.md')).sort().map(f => {
    const file = `content/${dir}/${f}`;
    const raw = fs.readFileSync(path.join(d, f), 'utf8');
    const m = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
    if (!m) { err(file, 'missing JSON front matter between --- lines'); return null; }
    let fm;
    try { fm = JSON.parse(m[1]); } catch (e) { err(file, 'front matter is not valid JSON: ' + e.message); return null; }
    return { ...fm, slug: f.replace(/\.md$/, ''), body: m[2].trim(), file };
  }).filter(Boolean);
}

function common(p) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) err(p.file, 'file name must be a kebab-case slug');
  for (const k of ['title', 'description', 'date']) if (!p[k] || typeof p[k] !== 'string') err(p.file, `"${k}" is required`);
  if (p.date && !/^\d{4}-\d{2}-\d{2}$/.test(p.date)) err(p.file, '"date" must be YYYY-MM-DD');
  if (p.description && (p.description.length < 70 || p.description.length > 170)) err(p.file, `"description" should be 70-170 characters (is ${p.description.length})`);
  if (p.title && p.title.length > 110) err(p.file, '"title" is too long (max 110)');
  if (p.sector && !SECTORS[p.sector]) err(p.file, `"sector" must be one of ${Object.keys(SECTORS).join(', ')}`);
  if (!Array.isArray(p.sources) || !p.sources.length) err(p.file, '"sources" must list at least one {title,url}');
  else p.sources.forEach((s, i) => { if (!s.title || !isUrl(s.url)) err(p.file, `sources[${i}] needs a title and an http(s) url`); });
  if (!p.body || p.body.split(/\s+/).length < 150) err(p.file, 'body is too short (min 150 words)');
}

function checkGuide(p) {
  common(p);
  if (p.answer && typeof p.answer !== 'string') err(p.file, '"answer" must be a string');
  if (!p.answer) err(p.file, '"answer" (the short answer shown at the top) is required');
  if (!Array.isArray(p.faq) || p.faq.length < 3) err(p.file, '"faq" needs at least 3 {q,a} items');
  else p.faq.forEach((f, i) => { if (!f.q || !f.a) err(p.file, `faq[${i}] needs q and a`); });
}

function checkTrend(p) {
  common(p);
  if (!Number.isInteger(p.issue) || p.issue < 1) err(p.file, '"issue" must be a positive integer');
  for (const k of ['kicker', 'headline', 'headlineLabel', 'snapshot', 'disclosure']) if (!p[k]) err(p.file, `"${k}" is required`);
  if (!Array.isArray(p.summary) || !p.summary.length) err(p.file, '"summary" needs at least one group');
  else p.summary.forEach((g, gi) => {
    if (!g.label || !Array.isArray(g.items) || !g.items.length) err(p.file, `summary[${gi}] needs label and items`);
    else g.items.forEach((it, ii) => { for (const k of ['name', 'role', 'stat']) if (!it[k]) err(p.file, `summary[${gi}].items[${ii}].${k} missing`); if (!isUrl(it.url)) err(p.file, `summary[${gi}].items[${ii}].url must be a real source url`); });
  });
  const c = p.chart;
  if (!c || !['bars', 'quadrant'].includes(c.type)) { err(p.file, '"chart.type" must be "bars" or "quadrant"'); return; }
  for (const k of ['title', 'sub', 'source']) if (!c[k]) err(p.file, `chart.${k} is required`);
  if (!Array.isArray(c.views) || !c.views.length) { err(p.file, 'chart.views needs at least one {id,label}'); return; }
  const ids = c.views.map(v => v.id);
  if (ids.some(id => !/^[a-z][a-z0-9]*$/.test(id || ''))) err(p.file, 'chart.views ids must be short lowercase words like "y1"');
  if (c.type === 'bars') {
    if (!Array.isArray(c.rows) || c.rows.length < 3) err(p.file, 'chart.rows needs at least 3 bars');
    else c.rows.forEach((r, i) => { if (!r.label) err(p.file, `chart.rows[${i}].label missing`); ids.forEach(id => { if (!isNum(r.values?.[id])) err(p.file, `chart.rows[${i}].values.${id} must be a number`); }); });
    if (c.average) ids.forEach(id => { if (!isNum(c.average.values?.[id])) err(p.file, `chart.average.values.${id} must be a number`); });
    if (!isNum(c.max)) err(p.file, 'chart.max (the scale maximum, e.g. 100) is required');
  } else {
    for (const ax of ['x', 'y']) { const a = c[ax]; if (!a || !a.label || !isNum(a.min) || !isNum(a.max) || a.max <= a.min || !Array.isArray(a.ticks)) err(p.file, `chart.${ax} needs label, min, max, ticks`); }
    if (!c.labels || !['tl', 'tr', 'bl', 'br'].every(k => c.labels[k])) err(p.file, 'chart.labels needs tl, tr, bl, br');
    if (!Array.isArray(c.points) || c.points.length < 4) err(p.file, 'chart.points needs at least 4 points');
    else c.points.forEach((pt, i) => {
      if (!pt.code || !pt.name || !isNum(pt.x)) err(p.file, `chart.points[${i}] needs code, name, x`);
      ids.forEach(id => { if (!isNum(pt.y?.[id])) err(p.file, `chart.points[${i}].y.${id} must be a number`); else if (c.y && (pt.y[id] < c.y.min || pt.y[id] > c.y.max)) err(p.file, `chart.points[${i}].y.${id} is outside y.min..y.max`); });
      if (c.x && (pt.x < c.x.min || pt.x > c.x.max)) err(p.file, `chart.points[${i}].x is outside x.min..x.max`);
    });
  }
}

const now = p => !p.draft && p.date <= TODAY;
const guides = load('blog'); guides.forEach(checkGuide);
const trends = load('trends'); trends.forEach(checkTrend);
const seen = new Set();
[...guides.map(g => 'blog/' + g.slug), ...trends.map(t => 'trends/' + t.slug)].forEach(s => { if (seen.has(s)) err(s, 'duplicate slug'); seen.add(s); });
const nums = trends.map(t => t.issue); if (new Set(nums).size !== nums.length) err('content/trends', 'two trend issues share an issue number');

if (errors.length) { console.error('Content errors:\n  ' + errors.join('\n  ')); process.exit(1); }
if (CHECK) { console.log(`check ok: ${guides.length} guides, ${trends.length} trend issues`); process.exit(0); }

const G = guides.filter(now).sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
const T = trends.filter(now).sort((a, b) => b.issue - a.issue);

// ---------- page shell ----------
const TPL = fs.readFileSync(path.join(ROOT, 'templates', 'shell.html'), 'utf8');
function page(rel, { title, desc, canon, body, active, ld = [], scripts = '', article = false }) {
  let h = TPL.split('%%TITLE%%').join(esc(title)).split('%%DESC%%').join(esc(desc)).split('%%CANON%%').join(canon)
    .replace('%%ROBOTS%%', 'index, follow').replace('%%FONTS%%', FONTS).replace('%%ACTIVE%%', '')
    .replace('%%SCRIPTS%%', scripts).replace('%%BODY%%', () => body);
  if (article) h = h.replace('<meta property="og:type" content="website">', '<meta property="og:type" content="article">');
  h = h.replace('</head>', ld.map(x => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('') + '\n</head>');
  h = h.replace(`<a href="/${active}/">`, `<a href="/${active}/" aria-current="page">`);
  const out = path.join(PUB, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, h);
}
const crumbs = items => `<p class="crumbs"><a href="/">Home</a>${items.map(([l, h]) => ` / ${h ? `<a href="${h}">${esc(l)}</a>` : esc(l)}`).join('')}</p>`;
const words = s => s.split(/\s+/).filter(Boolean).length;
const crumbLd = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...items].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) });
const org = { '@type': 'Organization', name: BRAND, url: SITE + '/' };
const sources = list => `<ul>${list.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a></li>`).join('')}</ul>`;

function card(g) {
  return `<a class="pcard" href="/blog/${g.slug}/" data-sector="${esc(g.sector || '')}">
  <div class="pm" style="margin-top:0">${g.sector ? `<span class="atag">${esc(g.sector)}</span>` : ''}<time datetime="${g.date}">${fmtDate(g.date)}</time></div>
  <h3>${esc(g.title)}</h3><p>${esc(g.description)}</p>
  <div class="pm">${Math.max(1, Math.round(words(g.body) / 220))} min read</div></a>`;
}
function tcard(t) {
  return `<a class="pcard trend" href="/trends/${t.slug}/">
  <div class="pm" style="margin-top:0"><span class="atag">Trends No. ${t.issue}</span><time datetime="${t.date}">${fmtDate(t.date)}</time></div>
  <span class="big">${esc(t.headline)}</span><h3>${esc(t.title)}</h3><p>${esc(t.headlineLabel)}</p></a>`;
}
const CTA = (sector) => `<section class="acta"><div class="box"><div><h2>Need a regulated partner?</h2><p>Tell us what you need and we'll point you to checked ${sector ? sector.toLowerCase() + ' ' : ''}companies.</p></div><a class="btn" href="/#brief">Get matched</a></div></section>`;

// ---------- guides ----------
G.forEach((g, i) => {
  const url = `/blog/${g.slug}/`;
  const html = markdown(g.body, SITE);
  const related = [...G.filter(x => x !== g && x.sector && x.sector === g.sector), ...G.filter(x => x !== g && (!x.sector || x.sector !== g.sector))].slice(0, 3);
  const faq = g.faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
  const body = `<main class="art">
<header class="ahead">${crumbs([['Blog', '/blog/'], [g.title]])}
  <div class="ameta">${g.sector ? `<a class="atag" href="${SECTORS[g.sector]}">${esc(g.sector)}</a>` : ''}<time datetime="${g.date}">${fmtDate(g.date)}</time><span>${Math.max(1, Math.round(words(g.body) / 220))} min read</span></div>
  <h1>${esc(g.title)}</h1><p class="lede">${esc(g.description)}</p></header>
<div class="answer"><p class="k">Short answer</p><p>${esc(g.answer)}</p></div>
<article class="prose">${html}</article>
<section class="afaq"><h2>Frequently asked questions</h2><div class="faq">${faq}</div></section>
<section class="asrc"><div class="box"><h2>Sources</h2>${sources(g.sources)}<p class="note" style="margin:12px 0 0">Checked against the sources above on ${fmtDate(g.date)}. Not financial or legal advice.</p></div></section>
${CTA(g.sector)}
${related.length ? `<section class="related"><h2>Keep reading</h2><div class="pgrid">${related.map(card).join('')}</div></section>` : ''}
</main>`;
  page(`blog/${g.slug}/index.html`, {
    title: `${g.title} | ${BRAND}`, desc: g.description, canon: url.slice(1), body, active: 'blog', article: true,
    ld: [
      { '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description, datePublished: g.date, dateModified: g.updated || g.date, author: org, publisher: org, mainEntityOfPage: SITE + url },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      crumbLd([['Blog', '/blog/'], [g.title, url]]),
    ],
  });
});

const FILTER_JS = `<script>{const b=document.querySelectorAll('[data-f]');b.forEach(x=>x.addEventListener('click',()=>{const s=x.dataset.f;b.forEach(y=>y.setAttribute('aria-pressed',String(y===x)));document.querySelectorAll('.pgrid [data-sector]').forEach(c=>c.hidden=!!s&&c.dataset.sector!==s)}))}</script>`;
page('blog/index.html', {
  title: `Blog: fintech, paytech, regtech and insurtech guides | ${BRAND}`,
  desc: 'Practical guides to choosing and checking fintech, payments, compliance and insurance technology partners: licences, certificates and what to ask.',
  canon: 'blog/', active: 'blog', scripts: FILTER_JS,
  ld: [crumbLd([['Blog', '/blog/']]), { '@context': 'https://schema.org', '@type': 'Blog', name: `${BRAND} blog`, url: SITE + '/blog/', blogPost: G.slice(0, 20).map(g => ({ '@type': 'BlogPosting', headline: g.title, datePublished: g.date, url: `${SITE}/blog/${g.slug}/` })) }],
  body: `<main class="art"><header class="lhead">${crumbs([['Blog']])}<h1>The Fintech Roster blog</h1><p class="lede">How-tos and shortlists for anyone choosing a fintech, payments, compliance or insurance technology partner. Every claim is linked to its source.</p></header>
<div class="lbody"><div class="chips2" role="group" aria-label="Filter by sector"><button type="button" data-f="" aria-pressed="true">All</button>${Object.keys(SECTORS).map(s => `<button type="button" data-f="${s}" aria-pressed="false">${s}</button>`).join('')}</div>
${G.length ? `<div class="pgrid">${G.map(card).join('')}</div>` : '<p class="mute">The first articles are on their way.</p>'}</div>
${T[0] ? `<section class="related" style="margin-top:24px"><h2>Latest Fintech Trends issue</h2><div class="pgrid">${tcard(T[0])}</div></section>` : ''}
${CTA()}</main>`,
});

// ---------- trends ----------
const ICON_MAIL = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
const ICON_LINK = '<svg class="i-link" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg><svg class="i-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
const fmtN = (v, unit = '') => `${Number.isInteger(v) ? v : v.toFixed(1)}${unit}`;
const fmtD = (v, unit = '') => `${v > 0 ? '+' : ''}${v.toFixed(1)}${unit}`;

function chartHtml(t) {
  const c = t.chart, v0 = c.views[0].id;
  const sw = c.views.length > 1 ? `<div class="tr-switch" role="group" aria-label="${esc(c.switchLabel || 'Period')}">${c.views.map((v, i) => `<button type="button" data-view="${v.id}" aria-pressed="${i === 0}">${esc(v.label)}</button>`).join('')}</div>` : '';
  let plot, legend;
  if (c.type === 'bars') {
    const unit = c.unit ?? '%', pre = c.prefix || '';
    const F = v => pre + fmtN(v, unit);
    const w = v => Math.max(0, Math.min(100, (v / c.max) * 100));
    const data = (vals, f) => c.views.map(v => `data-${v.id}="${f(vals[v.id])}"`).join(' ');
    const avg = c.average ? `<span class="tr-avg" data-avg ${data(c.average.values, w)} style="left:${w(c.average.values[v0])}%"></span>` : '';
    plot = `<ol class="tr-bars">${c.rows.map(r => `<li data-row tabindex="0"><span class="tr-blab">${esc(r.label)}</span><span class="tr-track"><span class="tr-fill" ${data(r.values, w)} style="width:${w(r.values[v0])}%"></span>${avg}</span><span class="tr-val" ${data(r.values, F)}>${F(r.values[v0])}</span></li>`).join('')}</ol>`;
    legend = `<span><span class="tr-key"></span>${esc(c.seriesLabel || 'Value')}</span>${c.average ? `<span><span class="tr-key avg"></span><span data-avglab ${c.views.map(v => `data-${v.id}="${esc(c.average.label)}: ${F(c.average.values[v.id])}"`).join(' ')}>${esc(c.average.label)}: ${F(c.average.values[v0])}</span></span>` : ''}`;
  } else {
    const { x, y } = c, xu = x.unit ?? '', yu = y.unit ?? '';
    const X = v => pct(v, x.min, x.max), Y = v => 100 - pct(v, y.min, y.max);
    const xl = isNum(c.xline) ? `<div class="tr-vl" style="left:${X(c.xline)}%"></div>` : '';
    const yl = isNum(c.yline) ? `<div class="tr-hl" style="top:${Y(c.yline)}%"></div>` : '';
    const yt = y.ticks.map(v => `<span class="tr-yt" style="top:${Y(v)}%">${y.delta ? fmtD(v, yu) : fmtN(v, yu)}</span>`).join('');
    const pts = c.points.map(p => `<div class="tr-pt" tabindex="0" data-pt style="left:${X(p.x)}%;top:${Y(p.y[v0])}%" ${c.views.map(v => `data-${v.id}="${p.y[v.id]}"`).join(' ')}><span class="tr-pd"></span><span class="tr-pl${p.pos ? ' ' + p.pos : ''}">${esc(p.code)}</span><span class="tr-tip"><b>${esc(p.name)}</b><br>${esc(x.short || x.label)}: ${fmtN(p.x, xu)}<br>${esc(y.short || y.label)}: <span data-chg>${y.delta ? fmtD(p.y[v0], yu) : fmtN(p.y[v0], yu)}</span></span></div>`).join('');
    plot = `<div class="tr-ylab">${esc(y.label)} ↑</div>
<div class="tr-q" data-quad data-xmin="${x.min}" data-xmax="${x.max}" data-ymin="${y.min}" data-ymax="${y.max}" data-xunit="${esc(xu)}" data-yunit="${esc(yu)}" data-delta="${y.delta ? 1 : ''}">${xl}${yl}
<div class="tr-ql tl">${esc(c.labels.tl)}</div><div class="tr-ql tr">${esc(c.labels.tr)}</div><div class="tr-ql bl">${esc(c.labels.bl)}</div><div class="tr-ql br">${esc(c.labels.br)}</div>${yt}${pts}
<div class="tr-you" data-you hidden><span class="tr-yd"></span><span class="tr-yl">YOU</span></div></div>
<div class="tr-xa">${x.ticks.map(v => `<span style="left:${X(v)}%">${fmtN(v, xu)}</span>`).join('')}</div><div class="tr-xlab">${esc(x.label)} →</div>`;
    legend = `<span><span class="tr-key"></span>${esc(c.seriesLabel || 'Market')}</span>${isNum(c.xline) ? `<span><span class="tr-key avg"></span>${esc(c.xlineLabel || 'Average')}</span>` : ''}<span class="tr-read" data-you-read hidden></span><button type="button" class="tr-clear" data-clear hidden>Clear your point</button>`;
  }
  const hint = c.type === 'quadrant' ? `<span class="tr-hint">+ Click the chart to plot your own ${esc(c.plotNoun || 'market')}</span>` : '';
  return `<section class="tr-card tr-chart" aria-labelledby="tr-ct"><span class="tr-badge">The data</span>
<div class="tr-headline"><span class="tr-big">${esc(t.headline)}</span><span class="tr-biglab">${esc(t.headlineLabel)}</span></div>
<h2 id="tr-ct" class="tr-ctitle">${esc(c.title)}</h2><p class="tr-sub">${esc(c.sub)}</p>${sw}${hint}
${plot}
<div class="tr-legend">${legend}<span>Source: ${esc(c.source)}</span></div>
<div class="tr-snap">${esc(t.snapshot)}</div></section>`;
}

function summaryHtml(t) {
  let first = true;
  return `<section class="tr-card tr-summary" aria-labelledby="tr-sum"><h2 id="tr-sum">Editor’s summary</h2>${t.summary.map(g => `<div class="tr-group"><div class="tr-glabel">${esc(g.label)} (${g.items.length})</div>${g.items.map(it => { const o = first; first = false; return `<details${o ? ' open' : ''}><summary><span class="tr-dot" aria-hidden="true"></span>${esc(it.name)}</summary><div class="tr-b"><div class="tr-role">${esc(it.role)}</div><div class="tr-stat">${esc(it.stat)}</div>${it.note ? `<div class="tr-note">${esc(it.note)}</div>` : ''}<a class="tr-src" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">Source ↗</a></div></details>`; }).join('')}</div>`).join('')}<div class="tr-foot">Fintech Trends is published by ${BRAND}.</div></section>`;
}

const TREND_JS = `<script>document.querySelectorAll('[data-trend]').forEach(e=>{const m=e.querySelector('[data-mail]');m&&m.addEventListener('click',x=>{x.preventDefault();location.href='mailto:?subject='+encodeURIComponent(m.dataset.mail)+'&body='+encodeURIComponent(location.href)});const c=e.querySelector('[data-copy]');c&&c.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href)}catch(_){}c.classList.add('done');setTimeout(()=>c.classList.remove('done'),1600)});
const q=e.querySelector('[data-quad]');let lo,hi,ylo,yhi;if(q){lo=+q.dataset.xmin;hi=+q.dataset.xmax;ylo=+q.dataset.ymin;yhi=+q.dataset.ymax;const y=e.querySelector('[data-you]'),r=e.querySelector('[data-you-read]'),cl=e.querySelector('[data-clear]');q.addEventListener('click',ev=>{if(ev.target.closest('[data-pt]'))return;const b=q.getBoundingClientRect(),nx=Math.max(.02,Math.min(.98,(ev.clientX-b.left)/b.width)),ny=Math.max(.02,Math.min(.98,(ev.clientY-b.top)/b.height));y.style.left=nx*100+'%';y.style.top=ny*100+'%';y.hidden=false;const vx=lo+nx*(hi-lo),vy=yhi-ny*(yhi-ylo);r.textContent='Your point: about '+vx.toFixed(0)+q.dataset.xunit+', '+(q.dataset.delta&&vy>0?'+':'')+vy.toFixed(1)+q.dataset.yunit;r.hidden=false;cl.hidden=false});cl&&cl.addEventListener('click',()=>{y.hidden=r.hidden=cl.hidden=true})}
const vs=e.querySelectorAll('[data-view]');vs.forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.view;vs.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));e.querySelectorAll('.tr-fill,[data-avg]').forEach(f=>{const p=f.dataset[v];if(p==null)return;f.style[f.classList.contains('tr-fill')?'width':'left']=p+'%'});e.querySelectorAll('.tr-val,[data-avglab]').forEach(f=>{if(f.dataset[v]!=null)f.textContent=f.dataset[v]});if(q)e.querySelectorAll('[data-pt]').forEach(p=>{const n=+p.dataset[v];p.style.top=(100-(n-ylo)/(yhi-ylo)*100)+'%';const s=p.querySelector('[data-chg]');if(s)s.textContent=(q.dataset.delta&&n>0?'+':'')+n.toFixed(1)+q.dataset.yunit})}))});</script>`;

T.forEach(t => {
  const url = `/trends/${t.slug}/`;
  const body = `<main class="art">
<header class="trhead">${crumbs([['Fintech Trends', '/trends/'], [t.title]])}
  <div class="ameta"><span class="atag">Fintech Trends · No. ${t.issue}</span><span>${esc(t.kicker)}</span><time datetime="${t.date}">${fmtDate(t.date)}</time></div>
  <h1>${esc(t.title)}</h1><p class="lede">${esc(t.description)}</p></header>
<div class="trwide"><div class="tr" data-trend>
  <div class="tr-share"><span class="tr-eyebrow">Share with a colleague:</span><a class="tr-icon" href="#" aria-label="Email this page" data-mail="Fintech Trends: ${esc(t.title)}">${ICON_MAIL}</a><button class="tr-icon" type="button" aria-label="Copy link" data-copy>${ICON_LINK}</button></div>
  <div class="tr-grid">${summaryHtml(t)}${chartHtml(t)}</div>
  <p class="tr-disc"><strong>Interest disclosure.</strong> ${esc(t.disclosure)}</p>
</div></div>
<article class="prose trbody">${markdown(t.body, SITE)}</article>
<section class="trsrc"><h2>Sources</h2>${sources(t.sources)}</section>
${CTA(t.sector)}
${T.length > 1 ? `<section class="related"><h2>More Fintech Trends</h2><div class="pgrid">${T.filter(x => x !== t).slice(0, 3).map(tcard).join('')}</div></section>` : ''}
</main>`;
  page(`trends/${t.slug}/index.html`, {
    title: `${t.title} | Fintech Trends`, desc: t.description, canon: url.slice(1), body, active: 'trends', scripts: TREND_JS, article: true,
    ld: [{ '@context': 'https://schema.org', '@type': 'Article', headline: t.title, description: t.description, datePublished: t.date, dateModified: t.updated || t.date, author: org, publisher: org, mainEntityOfPage: SITE + url, citation: t.sources.map(s => s.url) },
      crumbLd([['Fintech Trends', '/trends/'], [t.title, url]])],
  });
});

page('trends/index.html', {
  title: `Fintech Trends: one data-led briefing a week | ${BRAND}`,
  desc: 'A weekly, sourced briefing on one trend in fintech, payments, regtech or insurtech, with the chart and the original data behind it.',
  canon: 'trends/', active: 'trends', ld: [crumbLd([['Fintech Trends', '/trends/']])],
  body: `<main class="art"><header class="lhead">${crumbs([['Fintech Trends']])}<h1>Fintech Trends</h1><p class="lede">One trend a week across fintech, paytech, regtech and insurtech: the headline number, a chart you can explore, and every source linked.</p></header>
<div class="lbody">${T.length ? `<div class="pgrid">${T.map(tcard).join('')}</div>` : '<p class="mute">Issue No. 1 is on its way.</p>'}</div>${CTA()}</main>`,
});

// ---------- homepage block ----------
const homeF = path.join(PUB, 'index.html');
if (fs.existsSync(homeF)) {
  const latest = G.slice(0, T.length ? 2 : 3);
  const block = (latest.length || T.length) ? `<!--LATEST-->
<section class="wrap latest" aria-labelledby="latest-h"><div class="head"><div><div class="k">From the blog</div><h2 id="latest-h">Guides and trends</h2></div><a class="more" href="/blog/">All articles →</a></div>
<div class="pgrid">${T[0] ? tcard(T[0]) : ''}${latest.map(card).join('')}</div></section>
<!--/LATEST-->` : '<!--LATEST-->\n<!--/LATEST-->';
  const h = fs.readFileSync(homeF, 'utf8');
  if (!h.includes('<!--LATEST-->')) console.warn('warning: public/index.html has no <!--LATEST--> marker; homepage not updated');
  else fs.writeFileSync(homeF, h.replace(/<!--LATEST-->[\s\S]*?<!--\/LATEST-->/, block));
}

// ---------- feeds ----------
const x = s => esc(s);
fs.writeFileSync(path.join(PUB, 'blog', 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>${BRAND}</title><link>${SITE}/blog/</link><description>Guides and Fintech Trends from ${BRAND}</description>
${[...G.map(g => ({ t: g.title, u: `/blog/${g.slug}/`, d: g.date, s: g.description })), ...T.map(t => ({ t: `Fintech Trends No. ${t.issue}: ${t.title}`, u: `/trends/${t.slug}/`, d: t.date, s: t.description }))].sort((a, b) => b.d.localeCompare(a.d)).slice(0, 40).map(i => `<item><title>${x(i.t)}</title><link>${SITE}${i.u}</link><guid>${SITE}${i.u}</guid><pubDate>${new Date(i.d + 'T08:00:00Z').toUTCString()}</pubDate><description>${x(i.s)}</description></item>`).join('\n')}
</channel></rss>\n`);
const urls = [['/', TODAY], ['/blog/', G[0]?.date || TODAY], ['/trends/', T[0]?.date || TODAY], ...G.map(g => [`/blog/${g.slug}/`, g.updated || g.date]), ...T.map(t => [`/trends/${t.slug}/`, t.updated || t.date])];
fs.writeFileSync(path.join(PUB, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, d]) => `<url><loc>${SITE}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
const rob = path.join(PUB, 'robots.txt');
const rt = fs.existsSync(rob) ? fs.readFileSync(rob, 'utf8') : 'User-agent: *\nAllow: /\n';
if (!rt.includes('Sitemap:')) fs.writeFileSync(rob, rt.trimEnd() + `\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`built ${G.length} guides, ${T.length} trend issues (${guides.length - G.length + trends.length - T.length} queued or draft)`);
