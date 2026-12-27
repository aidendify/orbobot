// OrboBot Founder Launch Offer: /founder on every host, GET /api/founder/config, POST /api/founder/order, and the brand scrub.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { startServer, ROOT } from './helpers.mjs';
import { validateOrder, syncOrderToGhl, upiDetails, founderTableSql, SLOTS } from '../lib/founder.js';

const page = fs.readFileSync(path.join(ROOT, 'founder.html'), 'utf8');
const funnel = fs.readFileSync(path.join(ROOT, 'funnel.html'), 'utf8');
const LEGACY = new RegExp([['aident', 'ify'].join(''), ['aa', 'as'].join(''), 'early bird', 'claude', 'openrouter', 'anthropic', 'openai', 'gemini'].join('|'), 'i');
const SPLIT_LEGACY = /brand-rest">dentify<\/span>/;

test('founder page: offer copy, UPI block, inline QR, form, no em-dashes or legacy brands', () => {
  assert.match(page, /<title>OrboBot Founder Launch Offer/);
  assert.match(page, /Founder Launch Offer - First 5 Clients/);
  assert.match(page, /Start OrboBot free, or get <span>set up live in 15 minutes<\/span>/);
  assert.match(page, /Free BYOK Self-Serve/);
  assert.match(page, /Launch Free Workspace -&gt;/);
  assert.match(page, /Founder 15-Min Live Setup/);
  assert.match(page, /Confirm Payment &amp; Claim Founder Spot/);
  assert.match(page, /6302381884@ptsbi/);
  assert.match(page, /upi:\/\/pay\?pa=6302381884@ptsbi&amp;pn=Phanindra%20Malladi&amp;am=999&amp;cu=INR&amp;tn=OrboBot%20Founder%20Setup/);
  assert.match(page, /id="foQr"[^>]*><svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, 'inline QR SVG');
  assert.doesNotMatch(page, /<img[^>]+qr/i, 'no external QR image');
  assert.match(page, /name="company_website"/);
  assert.match(page, /\/api\/founder\/order/);
  assert.match(page, /Send Confirmation on WhatsApp -&gt;/);
  assert.match(page, /Open OrboBot Workspace -&gt;/);
  assert.match(page, /wa\.me\/916302381884/);
  for (const s of SLOTS) assert.ok(page.includes(s), s);
  for (const f of ['Full Name', 'WhatsApp Number', 'UPI Transaction ID / 12-digit UTR', 'Preferred 15-Min Setup Window in IST']) assert.ok(page.includes(f), f);
  assert.ok(!page.includes('\u2014'), 'no em-dash');
  assert.ok(!LEGACY.test(page), 'no legacy brand or vendor names');
  assert.doesNotMatch(page, /countdown|testimonial/i);
});

test('funnel success card links to the founder offer', () => {
  assert.match(funnel, /id="fnLaunch"[^>]*>Launch OrboBot Now -&gt;<\/a>\s*<a class="fn-founder" href="\/founder">Want a 15-minute live setup\? See the Founder Launch Offer -&gt;<\/a>/);
});

test('UPI details come from env with a safe fallback', () => {
  assert.deepEqual(upiDetails({}), { vpa: '6302381884@ptsbi', payee: 'Phanindra Malladi', link: 'upi://pay?pa=6302381884%40ptsbi&pn=Phanindra%20Malladi&am=999&cu=INR&tn=OrboBot%20Founder%20Setup' });
  assert.equal(upiDetails({ UPI_VPA: 'not a vpa' }).vpa, '6302381884@ptsbi');
  assert.equal(upiDetails({ UPI_VPA: 'shop@okaxis', UPI_PAYEE_NAME: 'Shop' }).payee, 'Shop');
});

test('order validation: name, email, WhatsApp, UTR, honeypot', () => {
  const good = { name: 'Asha Rao', email: 'asha@example.com', phone: '9876543210', utr: '412345678901' };
  const v = validateOrder(good);
  assert.equal(v.ok, true);
  assert.equal(v.order.phone, '+919876543210');
  assert.equal(v.order.preferred_slot, SLOTS[3]);
  assert.equal(validateOrder({ ...good, name: '' }).ok, false);
  assert.equal(validateOrder({ ...good, email: 'bad' }).ok, false);
  assert.equal(validateOrder({ ...good, phone: '' }).ok, false);
  assert.equal(validateOrder({ ...good, phone: 'abc' }).ok, false);
  assert.equal(validateOrder({ ...good, utr: '' }).ok, false);
  assert.equal(validateOrder({ ...good, utr: '12345' }).ok, false);
  assert.equal(validateOrder({ ...good, utr: 'TEST UTR 123456' }).order.utr, 'TESTUTR123456');
  assert.equal(validateOrder({ ...good, preferred_slot: SLOTS[1] }).order.preferred_slot, SLOTS[1]);
  assert.equal(validateOrder({ ...good, company_website: 'spam' }).honeypot, true);
});

function isolateGhlRouting(t) {
  const keys = ["GHL_PIPELINE_ID","GHL_STAGE_ID","GHL_FOUNDER_STAGE_ID","GHL_ASSIGNED_TO"];
  const saved = Object.fromEntries(keys.map(k => [k, process.env[k]]));
  for (const k of keys) delete process.env[k];
  t.after(() => { for (const k of keys) { if (saved[k] === undefined) delete process.env[k]; else process.env[k] = saved[k]; } });
}

test('GoHighLevel sync: founder tags, source, and a 999 rupee opportunity', async (t) => {
  isolateGhlRouting(t);
  const order = { name: 'Asha Rao', email: 'asha@example.com', phone: '+919876543210', utr: '412345678901' };
  const saved = process.env.GHL_API_TOKEN;
  try {
    delete process.env.GHL_API_TOKEN;
    assert.deepEqual(await syncOrderToGhl(order, async () => { throw new Error('should not call'); }), { ghl_status: 'not_configured' });
    process.env.GHL_API_TOKEN = 'test-token';
    const calls = [];
    const fake = async (url, opts) => {
      calls.push({ url, body: JSON.parse(opts.body) });
      if (url.endsWith('/contacts/upsert')) return { ok: true, status: 200, json: async () => ({ contact: { id: 'c1' } }) };
      return { ok: true, status: 201, json: async () => ({ opportunity: { id: 'o1' } }) };
    };
    assert.deepEqual(await syncOrderToGhl(order, fake), { ghl_contact_id: 'c1', ghl_opportunity_id: 'o1', ghl_status: 'synced' });
    assert.equal(calls[0].body.locationId, '9iRGjkfxuQcMnVhubQwc');
    assert.deepEqual(calls[0].body.tags, ['orbobot-founder-offer', 'upi-submitted', 'source:funnel']);
    assert.equal(calls[0].body.source, 'OrboBot Founder Offer (UPI)');
    assert.equal(calls[1].url, 'https://services.leadconnectorhq.com/opportunities/');
    assert.equal(calls[1].body.pipelineId, 'fDTOpakUbXMApej5oilP');
    assert.equal(calls[1].body.pipelineStageId, '3ba18f98-8654-4067-9436-9f5746448443');
    assert.equal(calls[0].body.assignedTo, 'qYPvpGkHayeWoVbXyr3P');
    assert.equal(calls[1].body.assignedTo, 'qYPvpGkHayeWoVbXyr3P');
    assert.equal(calls[1].body.name, 'Asha Rao - OrboBot Founder Setup (UTR 412345678901)');
    assert.equal(calls[1].body.monetaryValue, 999);
    assert.equal(calls[1].body.status, 'open');
    const r = await syncOrderToGhl(order, async () => ({ ok: false, status: 401, json: async () => ({ message: 'Invalid token' }) }));
    assert.match(r.ghl_status, /^error: .*401/);
  } finally {
    if (saved === undefined) delete process.env.GHL_API_TOKEN; else process.env.GHL_API_TOKEN = saved;
  }
});

test('server: /founder on the app host and the funnel domain, config returns UPI details and QR SVG', async () => {
  const s = await startServer({ RATE_LIMIT: 'off', AI_PROVIDER: 'mock', AI_MOCK: 'on', UPI_VPA: '', UPI_PAYEE_NAME: '' });
  try {
    for (const p of ['/founder', '/founder/', '/founder.html']) {
      const r = await fetch(s.base + p);
      assert.equal(r.status, 200, p);
      assert.match(await r.text(), /Founder Launch Offer - First 5 Clients/, p);
    }
    const d = await fetch(s.base + '/founder', { headers: { 'x-forwarded-host': 'phanindramalladi.online' } });
    assert.equal(d.status, 200);
    assert.match(await d.text(), /6302381884@ptsbi/);
    const root = await fetch(s.base + '/', { headers: { 'x-forwarded-host': 'phanindramalladi.online' } });
    assert.match(await root.text(), /Get Instant Access to OrboBot/, 'funnel domain root still shows the funnel');
    const c = await fetch(s.base + '/api/founder/config');
    assert.equal(c.status, 200);
    const cfg = await c.json();
    assert.equal(cfg.upi_vpa, '6302381884@ptsbi');
    assert.equal(cfg.payee_name, 'Phanindra Malladi');
    assert.equal(cfg.amount_inr, 999);
    assert.ok(cfg.qr_svg.startsWith('<svg'), 'QR SVG generated in Node');
  } finally { await s.stop(); }
});

test('POST /api/founder/order: validation, honeypot, saved order', async () => {
  const s = await startServer({ RATE_LIMIT: 'off', AI_PROVIDER: 'mock', AI_MOCK: 'on', GHL_API_TOKEN: '', GHL_WEBHOOK_URL: '' });
  try {
    const post = (b) => fetch(s.base + '/api/founder/order', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) });
    const good = { name: 'Asha Rao', email: 'Asha@Example.com', phone: '+91 98765 43210', utr: '412345678901', preferred_slot: SLOTS[2], goal: 'Lead follow-ups' };
    assert.equal((await post({ ...good, name: '' })).status, 400);
    assert.equal((await post({ ...good, email: 'bad' })).status, 400);
    assert.equal((await post({ ...good, phone: '' })).status, 400);
    assert.equal((await post({ ...good, utr: '123' })).status, 400);
    const hp = await post({ ...good, company_website: 'http://spam' });
    assert.equal(hp.status, 200);
    assert.equal((await hp.json()).id, undefined);
    const ok = await post({ ...good, utm_source: 'x', utm_campaign: 'founder' });
    assert.equal(ok.status, 200);
    const d = await ok.json();
    assert.equal(d.ok, true); assert.ok(d.id); assert.equal(d.reference, 'OBF-' + d.id.toUpperCase());
    const kv = JSON.parse(fs.readFileSync(path.join(s.dir, 'data', 'kv.json'), 'utf8'));
    const rows = Object.keys(kv).filter((k) => k.startsWith('as_sys_founder:'));
    assert.equal(rows.length, 1, 'honeypot not saved, real order saved');
    const saved = JSON.parse(kv[rows[0]].v);
    assert.equal(saved.email, 'asha@example.com'); assert.equal(saved.phone, '+919876543210');
    assert.equal(saved.utr, '412345678901'); assert.equal(saved.amount_inr, 999); assert.equal(saved.upi_vpa, '6302381884@ptsbi');
    assert.equal(saved.preferred_slot, SLOTS[2]); assert.equal(saved.utm_source, 'x');
    assert.equal(saved.ghl_status, 'not_configured');
    assert.equal((await fetch(s.base + '/api/founder/order')).status, 405);
  } finally { await s.stop(); }
});

test('founder_orders table in Postgres: created, inserted, and CRM status updated', async () => {
  let PGlite = null; try { ({ PGlite } = await import('@electric-sql/pglite')); } catch { /* skip */ }
  if (!PGlite) return;
  const db = new PGlite();
  await db.query(founderTableSql());
  await db.query(founderTableSql());
  const r = await db.query("insert into founder_orders (name, email, phone, utr, preferred_slot, goal, amount_inr, upi_vpa, utm_source, ghl_status) values ('Asha', 'asha@example.com', '+919876543210', '412345678901', 'Evening (6 PM - 9 PM IST)', 'Leads', 999, '6302381884@ptsbi', 'x', 'pending') returning id");
  await db.query('update founder_orders set ghl_contact_id = $2, ghl_opportunity_id = $3, ghl_status = $4 where id = $1', [r.rows[0].id, 'c1', 'o1', 'synced']);
  const row = (await db.query('select * from founder_orders')).rows[0];
  assert.equal(row.ghl_status, 'synced'); assert.equal(row.amount_inr, 999); assert.equal(row.utr, '412345678901'); assert.ok(row.created_at);
  await db.close();
});

test('brand scrub: /, /pricing, /signin, /funnel and /founder carry OrboBot only', async () => {
  const s = await startServer({ RATE_LIMIT: 'off', AI_PROVIDER: 'mock', AI_MOCK: 'on' });
  try {
    for (const p of ['/', '/pricing', '/pricing.js', '/signin', '/start', '/funnel', '/founder']) {
      const r = await fetch(s.base + p, { redirect: 'follow' });
      assert.equal(r.status, 200, p);
      const html = await r.text();
      assert.ok(!/aidentify/i.test(html), p + ' mentions a legacy brand name');
      assert.doesNotMatch(html, SPLIT_LEGACY, p + ' shows the legacy split brand');
      assert.ok(!html.includes('\u2014') || p === '/signin' || p === '/start', p + ' has an em-dash');
      if (['/', '/pricing', '/pricing.js', '/funnel', '/founder'].includes(p)) assert.ok(!LEGACY.test(html), p + ' mentions a legacy brand or AI vendor');
    }
    const signin = await (await fetch(s.base + '/signin')).text();
    assert.match(signin, /brand-rest">Bot<\/span>/);
    const pricing = await (await fetch(s.base + '/pricing.js')).text();
    assert.match(pricing, /your own AI provider key/);
  } finally { await s.stop(); }
});

test('Vercel build copies founder.html and rewrites /founder', () => {
  execFileSync(process.execPath, ['scripts/vercel-build.mjs'], { cwd: ROOT });
  assert.ok(fs.existsSync(path.join(ROOT, 'public', 'founder.html')));
  const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  assert.ok(v.rewrites.some((r) => r.source === '/founder' && r.destination === '/founder.html'));
});

test('GoHighLevel sync: founder routing supports environment overrides and fallback', async (t) => {
  isolateGhlRouting(t);
  const saved = process.env.GHL_API_TOKEN;
  try {
    process.env.GHL_API_TOKEN = 'test-token';
    process.env.GHL_PIPELINE_ID = 'custom-pipeline';
    process.env.GHL_STAGE_ID = 'custom-lead-stage';
    process.env.GHL_FOUNDER_STAGE_ID = 'custom-founder-stage';
    process.env.GHL_ASSIGNED_TO = 'custom-owner';
    const calls = [];
    const fake = async (url, opts) => {
      calls.push({ url, body: JSON.parse(opts.body) });
      if (url.endsWith('/contacts/upsert')) return { ok: true, status: 200, json: async () => ({ contact: { id: 'c1' } }) };
      if (calls.length === 2) return { ok: false, status: 400, json: async () => ({ message: 'fallback' }) };
      return { ok: true, status: 200, json: async () => ({ opportunity: { id: 'o1' } }) };
    };
    const r = await syncOrderToGhl({ name: 'Asha Rao', email: 'asha@example.com', phone: '+919876543210', utr: '412345678901' }, fake);
    assert.equal(r.ghl_status, 'synced');
    assert.equal(calls.length, 3);
    assert.equal(calls[0].body.assignedTo, 'custom-owner');
    for (const call of calls.slice(1)) {
      assert.equal(call.body.pipelineId, 'custom-pipeline');
      assert.equal(call.body.pipelineStageId, 'custom-founder-stage');
      assert.equal(call.body.assignedTo, 'custom-owner');
    }
  } finally {
    if (saved === undefined) delete process.env.GHL_API_TOKEN; else process.env.GHL_API_TOKEN = saved;
  }
});
