// The public site: home, /demo, /solutions, pricing, sign-in (/start) and legal pages.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { startServer, ROOT } from './helpers.mjs';
import { BUSINESS_TYPES } from '../lib/waitlist.js';
import { applyPriceTokens, TIERS } from '../lib/pricing.js';

const read = (name) => fs.readFileSync(path.join(ROOT, name), 'utf8');
const SECTION_ROUTES = [['/why-orbobot', 'problem'], ['/benefits', 'benefits'], ['/how-it-works', 'how'], ['/who-its-for', 'who'], ['/features', 'features'], ['/faq', 'faq']];
const VENDORS = /\b(Northstar|OpenAI|Anthropic|Claude|Gemini|Google AI|DeepSeek|Perplexity|GPT)\b/;
const RETIRED = [['/waitlist', '/start#signup'], ['/waitlist.html', '/start#signup'], ['/early-access', '/start#signup'], ['/v1', '/start#signup'], ['/white-label', '/pricing#agency'], ['/white-label.html', '/pricing#agency'], ['/v2', '/'], ['/landing-v2.html', '/']];

test('home page: obsidian-dark OrboBot workspace, interactive preview, /demo & /solutions links', () => {
  const home = read('home.html');
  assert.match(home, /Your 24\/7 AI bot crew/);
  assert.match(home, /href="\/theme\.css"/, 'the home page uses the global theme');
  assert.match(home, /href="\/orbobot-ui\.css"/, 'the home page uses the obsidian design system');
  assert.match(home, /id="obPreview"/, 'interactive multi-bot approval preview is present');
  assert.match(home, /id="idea" action="\/start"/);
  assert.match(home, /<textarea id="ideaText" name="prompt"/);
  assert.match(home, /href="\/start">Sign in/);
  assert.match(home, /href="\/start#signup">Launch Free/);
  assert.match(home, /href="\/demo"/, 'links to interactive sandbox');
  assert.match(home, /href="\/solutions"/, 'links to solutions hub');
  assert.match(home, /data-gst="\{\{GST_PCT\}\}" data-standard="\{\{STANDARD_AMOUNT\}\}"/, 'prices come from lib/pricing.js');
  assert.doesNotMatch(home, new RegExp(['aident', 'ify'].join('') + '|' + ['aa', 'as'].join(''), 'i'), 'zero legacy brand baggage on homepage');
  assert.doesNotMatch(home, /\/Aesthetic/, 'no link opens the skin clinic workspace');
  assert.doesNotMatch(home, /free forever|forever/i);
  assert.doesNotMatch(home, /₹[1-9]|\$\d/, 'no price is hardcoded into the home page');
  assert.doesNotMatch(applyPriceTokens(home), /\{\{[A-Z_]+\}\}/);
  assert.match(applyPriceTokens(home), /data-standard="1499" data-premium="3999" data-agency="9999"/);
  assert.match(applyPriceTokens(home), /150 AI credits<\/span>\s*<span>14-day free trial<\/span>\s*<span>No card needed/);
  assert.doesNotMatch(home, /—|–/);
  assert.doesNotMatch(home, VENDORS);
  assert.doesNotMatch(home, /href="\/white-label"|href="\/waitlist"|href="\/v1"/);
  assert.match(read('home.js'), /sessionStorage\.setItem\('launch_prompt'/);
  assert.match(read('home.js'), /'\/start#signup'/);
  for (const page of [home, read('pricing.html')]) {
    assert.match(page, /<meta property="og:image" content="https:\/\/orbobot-ai\.vercel\.app\/og-image\.png">/);
    assert.match(page, /<meta name="twitter:image" content="https:\/\/orbobot-ai\.vercel\.app\/og-image\.png">/);
    assert.match(page, /<link rel="manifest" href="\/site\.webmanifest">/);
    assert.equal((page.match(/rel="icon"/g) || []).length, 4, 'one icon set');
    assert.equal((page.match(/property="og:image"/g) || []).length, 1, 'one og:image');
    assert.match(page, /<meta property="og:image:width" content="1200">/);
    assert.match(page, /<meta name="twitter:card" content="summary_large_image">/);
    assert.match(page, /<link rel="icon" href="\/favicon\.ico"/);
    assert.match(page, /<link rel="apple-touch-icon" href="\/apple-touch-icon\.png"/);
  }
  for (const f of ['favicon.ico', 'favicon.svg', 'favicon-16x16.png', 'favicon-32x32.png', 'favicon-48x48.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'site.webmanifest', 'og-image.png', 'orbobot-logo-horizontal-on-dark.svg', 'orbobot-logo-horizontal-on-light.svg', 'orbobot-mark.svg']) assert.ok(fs.existsSync(path.join(ROOT, 'site-root', f)), f);
  assert.ok(fs.existsSync(path.join(ROOT, 'brand', 'og-image.png')));
});

test('demo and solutions pages: obsidian-dark, zero vendor names, zero em-dashes', () => {
  for (const f of ['demo.html', 'solutions.html']) {
    const html = read(f);
    assert.match(html, /href="\/orbobot-ui\.css"/, f);
    assert.doesNotMatch(html, VENDORS, f);
    assert.doesNotMatch(html, /—|–/, f);
    assert.doesNotMatch(html, new RegExp(['aident', 'ify'].join(''), 'i'), f);
    assert.doesNotMatch(applyPriceTokens(html), /\{\{[A-Z_]+\}\}/, f);
  }
  assert.match(read('demo.html'), /id="schedForm"/);
  assert.match(read('demo.html'), /id="demoModelSelect"/);
  assert.match(read('solutions.html'), /data-cat="clinics"/);
  assert.match(read('solutions.html'), /data-cat="agencies"/);
  assert.match(read('sitemap.xml'), /https:\/\/orbobot-ai\.vercel\.app\/demo/);
  assert.match(read('sitemap.xml'), /https:\/\/orbobot-ai\.vercel\.app\/solutions/);
});

test('pricing: one price source, no developer note, no "free forever", FAQ matches', () => {
  const html = read('pricing.html'), js = read('pricing.js');
  assert.doesNotMatch(js, /edit the PRICING block/i);
  assert.doesNotMatch(html + js, /free forever|forever/i);
  assert.doesNotMatch(html + js, /—/);
  assert.doesNotMatch(html + js, VENDORS);
  assert.doesNotMatch(html, /href="\/white-label"|href="\/waitlist"|\/Aesthetic/);
  assert.match(js, /cta: 'Start free'/);
  assert.match(js, /'\/start#signup'/);
  for (const [i, tok] of [[1, 'STANDARD'], [2, 'PREMIUM'], [3, 'AGENCY']]) {
    assert.match(js, new RegExp(`Number\\('\\{\\{${tok}_AMOUNT\\}\\}'\\)`), tok + ' price comes from lib/pricing.js');
    assert.doesNotMatch(js, new RegExp(`name: '${TIERS[i].name}', price: \\d`), tok + ' price is not typed twice');
  }
  const priced = applyPriceTokens(js);
  assert.doesNotMatch(priced, /\{\{[A-Z_]+\}\}/);
  assert.match(priced, /Number\('9999'\)/);
  assert.match(priced, /new account gets 150 AI credits for 14 days/i);
  assert.match(applyPriceTokens(html), /Start with a free 14-day trial, no card needed/);
  assert.match(applyPriceTokens(html), /150<\/b> credits once/);
  assert.match(priced, /"credits":500,"price":499\},\{"credits":1100,"price":999\},\{"credits":2400,"price":1999/);
  assert.doesNotMatch(applyPriceTokens(html), /every month/);
});

test('privacy and legal pages name no model vendors; sample names are neutral', () => {
  for (const f of ['privacy.html', 'terms.html', 'data-deletion.html', 'checkout.html']) {
    assert.doesNotMatch(read(f), VENDORS, f);
    assert.doesNotMatch(read(f), /—/, f);
  }
  assert.match(read('privacy.html'), /AI providers we use/);
  for (const f of ['website.js', 'lib/sites/templates.js']) assert.doesNotMatch(read(f), /Northstar/i, f);
});

test('build: retired pages are gone, new /demo /solutions /orbobot-ui.css & SEO files are in output', () => {
  const vercel = JSON.parse(read('vercel.json'));
  assert.deepEqual(vercel.regions, ['bom1']);
  for (const [src, to] of RETIRED) {
    assert.equal(vercel.redirects.find((r) => r.source === src)?.destination, to, src);
    assert.equal(vercel.rewrites.some((r) => r.source === src), false, src);
  }
  assert.equal(vercel.rewrites.find((r) => r.source === '/start')?.destination, '/clinic.html');
  assert.equal(vercel.rewrites.find((r) => r.source === '/demo')?.destination, '/demo.html');
  assert.equal(vercel.rewrites.find((r) => r.source === '/solutions')?.destination, '/solutions.html');
  for (const [src, to] of [['/login', '/start'], ['/signin', '/start'], ['/signup', '/start#signup'], ['/register', '/start#signup']]) assert.equal(vercel.redirects.find((r) => r.source === src)?.destination, to, src);
  const pub = (name) => fs.readFileSync(path.join(ROOT, 'public', name), 'utf8');
  try {
    execFileSync(process.execPath, ['scripts/vercel-build.mjs'], { cwd: ROOT, env: process.env });
    assert.equal(pub('index.html'), applyPriceTokens(read('home.html')), 'the home page is served at /');
    assert.equal(pub('app.html'), read('index.html'), 'the workplace app moves to /app');
    for (const f of ['demo.html', 'demo.js', 'solutions.html', 'orbobot-ui.css', 'sitemap.xml', 'robots.txt', 'favicon.ico', 'favicon.svg', 'site.webmanifest', 'og-image.png', 'orbobot-logo-horizontal-on-dark.svg', 'brand/og-image.png', 'brand/orbobot-mark-small.svg']) assert.ok(fs.existsSync(path.join(ROOT, 'public', f)), f);
    assert.equal(pub('pricing.js'), applyPriceTokens(read('pricing.js')));
    assert.equal(pub('pricing.html'), applyPriceTokens(read('pricing.html')));
    assert.equal(pub('demo.html'), applyPriceTokens(read('demo.html')));
    for (const [route] of SECTION_ROUTES) assert.equal(fs.readFileSync(path.join(ROOT, 'public', route.slice(1), 'index.html'), 'utf8'), applyPriceTokens(read('home.html')), route);
  } finally {
    fs.rmSync(path.join(ROOT, 'public'), { recursive: true, force: true });
  }
});

test('server: retired pages redirect, /start /demo /solutions /pricing /sitemap.xml load', async (t) => {
  const s = await startServer();
  t.after(s.stop);
  for (const [src, to] of RETIRED) {
    const r = await fetch(s.base + src, { redirect: 'manual' });
    assert.equal(r.status, 302, src);
    assert.equal(r.headers.get('location'), to, src);
  }
  for (const [src, to] of [['/login', '/start'], ['/signup', '/start#signup']]) assert.equal((await fetch(s.base + src, { redirect: 'manual' })).headers.get('location'), to);
  for (const p of ['/start', '/demo', '/solutions', '/pricing', '/checkout', '/orbobot-ui.css', '/demo.js', '/sitemap.xml', '/robots.txt']) {
    const r = await fetch(s.base + p);
    assert.equal(r.status, 200, p);
  }
  const pricing = await (await fetch(s.base + '/pricing')).text();
  assert.match(pricing, /Agency ₹9,999 a month/);
  assert.doesNotMatch(pricing, /\{\{[A-Z_]+\}\}/);
  const home = await (await fetch(s.base + '/')).text();
  assert.match(home, /Your 24\/7 AI bot crew/);
  const opts = await s.api('/api/waitlist/options');
  assert.deepEqual(opts.d.businessTypes, BUSINESS_TYPES);
});
