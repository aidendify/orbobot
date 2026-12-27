// OrboBot lead-capture funnel: /funnel, host routing for phanindramalladi.online, and POST /api/funnel/lead.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startServer, ROOT } from './helpers.mjs';
import { isAppHost, siteHostRewrite, funnelHostRewrite } from '../middleware.js';
import { validateLead, syncToGhl, normPhone, isFunnelHost } from '../lib/funnel.js';

const page = fs.readFileSync(path.join(ROOT, 'funnel.html'), 'utf8');

test('funnel page: OrboBot brand only, required copy, no em-dashes or legacy brands', () => {
  assert.match(page, /<title>OrboBot/);
  assert.match(page, /Get Instant Access to OrboBot/);
  assert.match(page, /Already have access\? Open OrboBot/);
  assert.match(page, /Launch OrboBot Now -&gt;/);
  assert.match(page, /I agree to receive OrboBot access details and updates\./);
  assert.match(page, /name="company_website"/);
  assert.match(page, /\/api\/funnel\/lead/);
  for (const u of ['Lead follow-ups', 'Daily research &amp; ops', 'Content &amp; social', 'Custom workflow']) assert.ok(page.includes(u), u);
  assert.ok(!page.includes('\u2014'), 'no em-dash');
  assert.ok(!/aidentify|aaas|early bird|claude|openrouter|anthropic|openai/i.test(page), 'no legacy brand or vendor names');
});

test('host routing: funnel domain is an app host and its root shows the funnel', () => {
  const env = { APP_URL: 'https://orbobot-ai.vercel.app', VERCEL_PROJECT_PRODUCTION_URL: 'orbobot-ai.vercel.app' };
  for (const h of ['phanindramalladi.online', 'www.phanindramalladi.online', 'WWW.PhanindraMalladi.online:443']) {
    assert.equal(isFunnelHost(h), true, h);
    assert.equal(isAppHost(h, env), true, h);
    assert.equal(siteHostRewrite(h, '/', env), null, h);
    assert.equal(funnelHostRewrite(h, '/'), '/funnel.html', h);
    assert.equal(funnelHostRewrite(h, '/index.html'), '/funnel.html', h);
    assert.equal(funnelHostRewrite(h, '/pricing'), null, h);
  }
  assert.equal(funnelHostRewrite('orbobot-ai.vercel.app', '/'), null);
  assert.equal(isAppHost('orbobot-ai.vercel.app', env), true);
  assert.equal(isAppHost('drsmile.in', env), false);
  assert.equal(siteHostRewrite('drsmile.in', '/', env), '/api/site-host');
});

test('validation: name, email, consent, optional phone', () => {
  assert.equal(validateLead({ name: 'Asha Rao', email: 'asha@example.com', consent: true }).ok, true);
  assert.equal(validateLead({ name: '', email: 'asha@example.com', consent: true }).ok, false);
  assert.equal(validateLead({ name: 'Asha', email: 'not-an-email', consent: true }).ok, false);
  assert.equal(validateLead({ name: 'Asha', email: 'asha@example.com', consent: false }).ok, false);
  assert.equal(validateLead({ name: 'Asha', email: 'asha@example.com', consent: true, phone: 'abc' }).ok, true);
  assert.equal(normPhone('9876543210'), '+919876543210');
  assert.equal(normPhone('+1 415 555 0100'), '+14155550100');
  assert.equal(validateLead({ name: 'A', email: 'a@b.com', consent: true, company_website: 'spam' }).honeypot, true);
});

function isolateGhlRouting(t) {
  const keys = ["GHL_PIPELINE_ID","GHL_STAGE_ID","GHL_FOUNDER_STAGE_ID","GHL_ASSIGNED_TO"];
  const saved = Object.fromEntries(keys.map(k => [k, process.env[k]]));
  for (const k of keys) delete process.env[k];
  t.after(() => { for (const k of keys) { if (saved[k] === undefined) delete process.env[k]; else process.env[k] = saved[k]; } });
}

test('GoHighLevel sync: contact upsert then opportunity, errors are recorded not thrown', async (t) => {
  isolateGhlRouting(t);
  const lead = { name: 'Asha Rao', email: 'asha@example.com', phone: '+919876543210' };
  const saved = { ...process.env };
  try {
    delete process.env.GHL_API_TOKEN; delete process.env.GHL_WEBHOOK_URL;
    assert.deepEqual(await syncToGhl(lead, async () => { throw new Error('should not call'); }), { ghl_status: 'not_configured' });

    process.env.GHL_API_TOKEN = 'test-token';
    const calls = [];
    const fake = async (url, opts) => {
      calls.push({ url, headers: opts.headers, body: JSON.parse(opts.body) });
      if (url.endsWith('/contacts/upsert')) return { ok: true, status: 200, json: async () => ({ contact: { id: 'c1' } }) };
      return { ok: true, status: 200, json: async () => ({ opportunity: { id: 'o1' } }) };
    };
    assert.deepEqual(await syncToGhl(lead, fake), { ghl_contact_id: 'c1', ghl_opportunity_id: 'o1', ghl_status: 'synced' });
    assert.equal(calls[0].url, 'https://services.leadconnectorhq.com/contacts/upsert');
    assert.equal(calls[0].headers.Version, '2021-07-28');
    assert.equal(calls[0].headers.Authorization, 'Bearer test-token');
    assert.equal(calls[0].body.locationId, '9iRGjkfxuQcMnVhubQwc');
    assert.equal(calls[0].body.firstName, 'Asha'); assert.equal(calls[0].body.lastName, 'Rao');
    assert.deepEqual(calls[0].body.tags, ['orbobot-lead', 'source:funnel']);
    assert.equal(calls[1].url, 'https://services.leadconnectorhq.com/opportunities/upsert');
    assert.equal(calls[1].body.pipelineId, 'fDTOpakUbXMApej5oilP');
    assert.equal(calls[1].body.pipelineStageId, 'ec1a461e-70fa-4cc5-af40-129ef25a961a');
    assert.equal(calls[0].body.assignedTo, 'qYPvpGkHayeWoVbXyr3P');
    assert.equal(calls[1].body.assignedTo, 'qYPvpGkHayeWoVbXyr3P');
    assert.equal(calls[1].body.name, 'Asha Rao - OrboBot Funnel');
    assert.equal(calls[1].body.contactId, 'c1');

    const failing = async () => ({ ok: false, status: 401, json: async () => ({ message: 'Invalid token' }) });
    const r = await syncToGhl(lead, failing);
    assert.match(r.ghl_status, /^error: .*401/);

    delete process.env.GHL_API_TOKEN; process.env.GHL_WEBHOOK_URL = 'https://hooks.example.com/x';
    let hooked = null;
    assert.deepEqual(await syncToGhl(lead, async (url, opts) => { hooked = { url, body: JSON.parse(opts.body) }; return { ok: true, status: 200 }; }), { ghl_status: 'webhook_sent' });
    assert.equal(hooked.url, 'https://hooks.example.com/x'); assert.equal(hooked.body.email, 'asha@example.com');
  } finally {
    for (const k of ['GHL_API_TOKEN', 'GHL_WEBHOOK_URL']) { if (saved[k] === undefined) delete process.env[k]; else process.env[k] = saved[k]; }
  }
});

test('server: /funnel on any host, / on the funnel domain, / on the app host stays the home page', async () => {
  const s = await startServer({ RATE_LIMIT: 'off', AI_PROVIDER: 'mock', AI_MOCK: 'on' });
  try {
    const f = await fetch(s.base + '/funnel');
    assert.equal(f.status, 200);
    assert.match(f.headers.get('content-type') || '', /text\/html/);
    assert.match(await f.text(), /Get Instant Access to OrboBot/);
    assert.equal((await fetch(s.base + '/funnel.html')).status, 200);

    for (const host of ['phanindramalladi.online', 'www.phanindramalladi.online']) {
      const r = await fetch(s.base + '/', { headers: { 'x-forwarded-host': host } });
      assert.equal(r.status, 200, host);
      assert.match(await r.text(), /Get Instant Access to OrboBot/, host);
    }
    const home = await fetch(s.base + '/');
    assert.equal(home.status, 200);
    const homeHtml = await home.text();
    assert.ok(!homeHtml.includes('Get Instant Access to OrboBot'), 'app host root is not the funnel');
    assert.match(homeHtml, /Your 24\/7 AI bot crew/);
  } finally { await s.stop(); }
});

test('POST /api/funnel/lead: validation, honeypot, and saved lead with attribution', async () => {
  const s = await startServer({ RATE_LIMIT: 'off', AI_PROVIDER: 'mock', AI_MOCK: 'on', GHL_API_TOKEN: '', GHL_WEBHOOK_URL: '' });
  try {
    const post = (b) => fetch(s.base + '/api/funnel/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) });
    assert.equal((await post({ email: 'a@b.com', consent: true })).status, 400);
    assert.equal((await post({ name: 'A', email: 'bad', consent: true })).status, 400);
    assert.equal((await post({ name: 'A', email: 'a@b.com' })).status, 400);
    const hp = await post({ name: 'Bot', email: 'bot@example.com', consent: true, company_website: 'http://spam' });
    assert.equal(hp.status, 200);
    assert.equal((await hp.json()).id, undefined);

    const ok = await post({ name: 'Asha Rao', email: 'Asha@Example.com', phone: '9876543210', use_case: 'Lead follow-ups', consent: true, utm_source: 'x', utm_medium: 'social', utm_campaign: 'launch', referrer: 'https://x.com/' });
    assert.equal(ok.status, 200);
    const d = await ok.json();
    assert.equal(d.ok, true); assert.ok(d.id);
    const kv = JSON.parse(fs.readFileSync(path.join(s.dir, 'data', 'kv.json'), 'utf8'));
    const rows = Object.keys(kv).filter((k) => k.startsWith('as_sys_funnel:'));
    assert.equal(rows.length, 1, 'honeypot not saved, real lead saved');
    const saved = JSON.parse(kv[rows[0]].v);
    assert.equal(saved.email, 'asha@example.com'); assert.equal(saved.phone, '+919876543210');
    assert.equal(saved.utm_source, 'x'); assert.equal(saved.utm_campaign, 'launch'); assert.equal(saved.referrer, 'https://x.com/');
    assert.equal(saved.ghl_status, 'not_configured');
    assert.equal((await fetch(s.base + '/api/funnel/lead')).status, 405);
  } finally { await s.stop(); }
});

test('funnel_leads table in Postgres: created, inserted, and CRM status updated', async () => {
  let PGlite = null; try { ({ PGlite } = await import('@electric-sql/pglite')); } catch { /* skip */ }
  if (!PGlite) return;
  const db = new PGlite();
  const { funnelTableSql } = await import('../lib/funnel.js');
  await db.query(funnelTableSql());
  await db.query(funnelTableSql());
  const r = await db.query("insert into funnel_leads (name, email, phone, use_case, utm_source, ghl_status) values ('Asha', 'asha@example.com', '+919876543210', 'Lead follow-ups', 'x', 'pending') returning id");
  await db.query('update funnel_leads set ghl_contact_id = $2, ghl_opportunity_id = $3, ghl_status = $4 where id = $1', [r.rows[0].id, 'c1', 'o1', 'synced']);
  const row = (await db.query('select * from funnel_leads')).rows[0];
  assert.equal(row.ghl_status, 'synced'); assert.equal(row.utm_source, 'x'); assert.ok(row.created_at);
  await db.close();
});

test('GoHighLevel sync: funnel routing supports environment overrides and fallback', async (t) => {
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
    const r = await syncToGhl({ name: 'Asha Rao', email: 'asha@example.com' }, fake);
    assert.equal(r.ghl_status, 'synced');
    assert.equal(calls.length, 3);
    assert.equal(calls[0].body.assignedTo, 'custom-owner');
    for (const call of calls.slice(1)) {
      assert.equal(call.body.pipelineId, 'custom-pipeline');
      assert.equal(call.body.pipelineStageId, 'custom-lead-stage');
      assert.equal(call.body.assignedTo, 'custom-owner');
    }
  } finally {
    if (saved === undefined) delete process.env.GHL_API_TOKEN; else process.env.GHL_API_TOKEN = saved;
  }
});
