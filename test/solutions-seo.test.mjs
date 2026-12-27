// OrboBot programmatic SEO pages: /solutions hub, 6 vertical pages, /sitemap.xml and /robots.txt.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { startServer, ROOT } from './helpers.mjs';
import { SOLUTIONS } from '../lib/solutions.js';

const SLUGS = ['dental-clinics', 'skin-hair-clinics', 'interior-designers', 'real-estate-agents', 'coaching-institutes', 'local-agencies'];
const SITE = 'https://phanindramalladi.online';
const BANNED = new RegExp([['aident', 'ify'].join(''), ['aa', 'as'].join(''), 'early bird', 'claude', 'openrouter', 'anthropic', 'openai', 'gemini', 'chatgpt', 'gpt-', 'mistral', 'llama', 'deepseek', 'grok'].join('|'), 'i');

function ldBlocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
}
function checkPage(html, canonical, label) {
  assert.ok(!html.includes('\u2014'), label + ': no em-dash');
  assert.ok(!html.includes('\u2013'), label + ': no en-dash');
  assert.doesNotMatch(html, BANNED, label + ': no legacy brand or LLM vendor names');
  assert.match(html, /<title>[^<]*OrboBot[^<]*<\/title>/, label + ': title');
  assert.match(html, /<meta name="description" content="[^"]{50,}">/, label + ': description');
  assert.ok(html.includes('<link rel="canonical" href="' + canonical + '">'), label + ': canonical');
  assert.ok(html.includes('<meta property="og:title"'), label + ': og:title');
  assert.ok(html.includes('<meta property="og:description"'), label + ': og:description');
  assert.ok(html.includes('<meta property="og:url" content="' + canonical + '">'), label + ': og:url');
  const types = ldBlocks(html).flatMap((b) => (b['@graph'] || [b]).map((n) => n['@type']));
  assert.ok(types.includes('SoftwareApplication'), label + ': SoftwareApplication JSON-LD');
  assert.ok(types.includes('FAQPage'), label + ': FAQPage JSON-LD');
  assert.match(html, /data-theme="dark"/, label + ': dark mode');
  assert.match(html, /href="\/orbobot-ui\.css"/, label + ': OrboBot UI stylesheet');
}

test('solutions data covers the 6 verticals', () => {
  assert.deepEqual(SOLUTIONS.map((s) => s.slug), SLUGS);
  assert.equal(new Set(SOLUTIONS.map((s) => s.title)).size, 6, 'unique titles');
  assert.equal(new Set(SOLUTIONS.map((s) => s.description)).size, 6, 'unique descriptions');
});

test('server: /solutions, verticals, sitemap and robots', async (t) => {
  const s = await startServer({ RATE_LIMIT: 'off', AI_PROVIDER: 'mock', AI_MOCK: 'on' });
  t.after(s.stop);
  const get = async (p) => { const r = await fetch(s.base + p); return { status: r.status, type: r.headers.get('content-type') || '', body: await r.text() }; };

  const hub = await get('/solutions');
  assert.equal(hub.status, 200);
  assert.match(hub.type, /text\/html/);
  checkPage(hub.body, SITE + '/solutions', '/solutions');
  for (const slug of SLUGS) assert.ok(hub.body.includes('href="/solutions/' + slug + '"'), 'hub links ' + slug);
  assert.equal((await get('/solutions/')).status, 200);

  for (const slug of SLUGS) {
    const p = await get('/solutions/' + slug);
    assert.equal(p.status, 200, slug);
    checkPage(p.body, SITE + '/solutions/' + slug, slug);
    const sol = SOLUTIONS.find((x) => x.slug === slug);
    assert.ok(p.body.includes('<h1>' + sol.h1.replace(/&/g, '&amp;') + '</h1>'), slug + ': h1');
    assert.ok(sol.pains.length >= 3 && sol.pains.length <= 4, slug + ': 3-4 workflows');
    assert.ok(sol.faqs.length >= 3 && sol.faqs.length <= 4, slug + ': 3-4 FAQs');
    assert.ok((p.body.match(/How OrboBot helps/g) || []).length >= 3, slug + ': workflow blocks');
    assert.ok((p.body.match(/<details/g) || []).length >= 3, slug + ': FAQ blocks');
    for (const other of SLUGS.filter((o) => o !== slug)) assert.ok(p.body.includes('href="/solutions/' + other + '"'), slug + ' links sibling ' + other);
    assert.match(p.body, /href="\/"[^>]*>Start Free Workspace/, slug + ': CTA to /');
    assert.match(p.body, /href="\/founder"/, slug + ': CTA to /founder');
    assert.match(p.body, /Free BYOK/, slug + ': Free BYOK');
    assert.ok(p.body.includes('first 5 clients'), slug + ': first 5 clients');
    assert.equal((await get('/solutions/' + slug + '/')).status, 200, slug + ' trailing slash');
  }
  assert.equal((await get('/solutions/not-a-vertical')).status, 404);

  const sm = await get('/sitemap.xml');
  assert.equal(sm.status, 200);
  assert.match(sm.type, /xml/);
  for (const u of [SITE + '/', SITE + '/founder', SITE + '/solutions', ...SLUGS.map((x) => SITE + '/solutions/' + x)]) assert.ok(sm.body.includes('<loc>' + u + '</loc><lastmod>2026-12-27</lastmod>'), 'sitemap ' + u);
  assert.equal((sm.body.match(/<loc>/g) || []).length, 9);

  const rb = await get('/robots.txt');
  assert.equal(rb.status, 200);
  assert.match(rb.type, /text\/plain/);
  assert.match(rb.body, /User-agent: \*\nAllow: \/\n/);
  assert.match(rb.body, /Sitemap: https:\/\/phanindramalladi\.online\/sitemap\.xml/);

  for (const [p, marker] of [['/', 'fn-foot'], ['/founder', 'fo-foot'], ['/funnel', 'fn-foot']]) {
    const r = await get(p);
    assert.equal(r.status, 200, p);
    if (p !== '/') assert.ok(r.body.includes('href="/solutions">Solutions</a>'), p + ' links to /solutions');
  }
  const root = await fetch(s.base + '/', { headers: { 'x-forwarded-host': 'phanindramalladi.online' } });
  assert.ok((await root.text()).includes('href="/solutions">Solutions</a>'), 'funnel root on phanindramalladi.online links to /solutions');
  const sol = await fetch(s.base + '/solutions/dental-clinics', { headers: { 'x-forwarded-host': 'phanindramalladi.online' } });
  assert.equal(sol.status, 200);
  assert.match(await sol.text(), /AI Workspace for Dental Clinics in India/);
});

test('vercel build writes the solutions pages, sitemap and robots into public/', () => {
  const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  assert.equal(vercel.rewrites.find((r) => r.source === '/solutions')?.destination, '/solutions.html');
  assert.equal(vercel.rewrites.find((r) => r.source === '/solutions/:slug')?.destination, '/solutions/:slug/index.html');
  try {
    execFileSync(process.execPath, ['scripts/vercel-build.mjs'], { cwd: ROOT, env: process.env });
    const pub = (f) => fs.readFileSync(path.join(ROOT, 'public', f), 'utf8');
    checkPage(pub('solutions.html'), SITE + '/solutions', 'public/solutions.html');
    checkPage(pub('solutions/index.html'), SITE + '/solutions', 'public/solutions/index.html');
    for (const slug of SLUGS) checkPage(pub('solutions/' + slug + '/index.html'), SITE + '/solutions/' + slug, 'public/solutions/' + slug);
    assert.match(pub('sitemap.xml'), /phanindramalladi\.online\/solutions\/local-agencies<\/loc><lastmod>2026-12-27/);
    assert.match(pub('robots.txt'), /Sitemap: https:\/\/phanindramalladi\.online\/sitemap\.xml/);
    assert.match(pub('funnel.html'), /href="\/solutions">Solutions<\/a>/);
    assert.match(pub('founder.html'), /href="\/solutions">Solutions<\/a>/);
  } finally {
    fs.rmSync(path.join(ROOT, 'public'), { recursive: true, force: true });
  }
});
