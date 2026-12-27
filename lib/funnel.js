// OrboBot lead-capture funnel (phanindramalladi.online): POST /api/funnel/lead.
// Every submission is saved first (funnel_leads in Postgres, or the key-value store when that table is not available),
// then synced to GoHighLevel when GHL_API_TOKEN (or GHL_WEBHOOK_URL) is set. A CRM error never fails the signup.
import crypto from 'node:crypto';

export const FUNNEL_HOSTS = new Set(['phanindramalladi.online', 'www.phanindramalladi.online']);
export const USE_CASES = ['Lead follow-ups', 'Daily research & ops', 'Content & social', 'Custom workflow'];
const GHL_BASE = 'https://services.leadconnectorhq.com';
const GHL_VERSION = '2021-07-28';
const DEFAULT_LOCATION = '9iRGjkfxuQcMnVhubQwc';
const PIPELINE_ID = 'fDTOpakUbXMApej5oilP'; // OrboBot
const STAGE_ID = 'ec1a461e-70fa-4cc5-af40-129ef25a961a'; // New Lead
const ASSIGNED_TO = 'qYPvpGkHayeWoVbXyr3P'; // Phanindra M
const ghlRouting = () => ({
  pipelineId: env('GHL_PIPELINE_ID') || PIPELINE_ID,
  pipelineStageId: env('GHL_STAGE_ID') || STAGE_ID,
  assignedTo: env('GHL_ASSIGNED_TO') || ASSIGNED_TO,
});
const SOURCE = 'OrboBot Funnel (phanindramalladi.online)';

const env = (k, d = '') => (process.env[k] ?? d).toString().trim();
const clean = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function cleanHost(h) {
  return String(h || '').split(',')[0].trim().toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '');
}
export const isFunnelHost = (h) => FUNNEL_HOSTS.has(cleanHost(h));

export function normPhone(v) {
  const s = String(v ?? '').trim();
  if (!s) return '';
  const plus = s.startsWith('+');
  const digits = s.replace(/\D/g, '');
  if (!digits) return '';
  if (plus) return digits.length >= 7 && digits.length <= 15 ? '+' + digits : null;
  if (digits.length === 10) return '+91' + digits;
  if (digits.length === 12 && digits.startsWith('91')) return '+' + digits;
  if (digits.length === 11 && digits.startsWith('0')) return '+91' + digits.slice(1);
  return digits.length >= 7 && digits.length <= 15 ? '+' + digits : null;
}

export function validateLead(b = {}) {
  const name = clean(b.name, 120);
  const email = clean(b.email, 200).toLowerCase();
  const phone = normPhone(b.phone);
  const consent = b.consent === true || b.consent === 'on' || b.consent === 'true' || b.consent === 1;
  const errs = {};
  if (!name) errs.name = 'Enter your full name.';
  if (!email || !EMAIL.test(email)) errs.email = 'Enter a valid email address, like you@business.com.';
  if (phone === null) errs.phone = 'Enter a valid phone number, like +91 98765 43210, or leave it blank.';
  if (!consent) errs.consent = 'Tick the box to agree to receive OrboBot access details and updates.';
  const lead = {
    name, email, phone: phone || '',
    use_case: clean(b.use_case ?? b.useCase, 80),
    utm_source: clean(b.utm_source, 120),
    utm_medium: clean(b.utm_medium, 120),
    utm_campaign: clean(b.utm_campaign, 160),
    referrer: clean(b.referrer, 500),
  };
  return { ok: !Object.keys(errs).length, errs, lead, honeypot: clean(b.company_website, 200) !== '' };
}

// ---- storage ----
const schemaPrefix = () => { const s = env('DATABASE_SCHEMA'); return s && /^[a-z_][a-z0-9_]{0,50}$/.test(s) ? '"' + s + '".' : ''; };
export function funnelTableSql() {
  const S = schemaPrefix();
  return `create table if not exists ${S}funnel_leads (
    id bigserial primary key,
    name text not null,
    email text not null,
    phone text,
    use_case text,
    utm_source text,
    utm_medium text,
    utm_campaign text,
    referrer text,
    ghl_contact_id text,
    ghl_opportunity_id text,
    ghl_status text,
    created_at timestamptz not null default now()
  )`;
}

let tableReady = null;
// Creates funnel_leads as the table owner when the owner login is known (DATABASE_ADMIN_URL, set at startup on Vercel),
// and lets the app login orbobot_app insert and update rows. Never throws: returns false when the table cannot be prepared.
async function ensureTable(st) {
  if (typeof st.sql !== 'function') return false;
  if (!tableReady) tableReady = (async () => {
    const S = schemaPrefix();
    const admin = env('DATABASE_ADMIN_URL');
    if (admin) {
      const db = await import('./db.js');
      const a = await db.connect(admin, { retries: 1 });
      try {
        await a.q(funnelTableSql());
        if ((await a.q('select 1 from pg_roles where rolname = $1', [db.APP_ROLE])).length) {
          await a.q(`grant select, insert, update on ${S}funnel_leads to "${db.APP_ROLE}"`);
          await a.q(`grant usage, select on sequence ${S}funnel_leads_id_seq to "${db.APP_ROLE}"`);
        }
        return true;
      } finally { await a.close().catch(() => {}); }
    }
    // No owner login known: works when this login owns the schema, otherwise the table must already exist.
    try { await st.sql(funnelTableSql()); } catch { /* app login cannot create tables */ }
    await st.sql(`select 1 from ${S}funnel_leads limit 1`);
    return true;
  })().catch((e) => { console.warn('Funnel: funnel_leads table not available, using the key-value store:', e.message); tableReady = null; return false; });
  return tableReady;
}

async function saveLead(st, lead) {
  if (await ensureTable(st)) {
    try {
      const S = schemaPrefix();
      const r = await st.sql(`insert into ${S}funnel_leads (name, email, phone, use_case, utm_source, utm_medium, utm_campaign, referrer, ghl_status)
        values ($1, $2, $3, $4, $5, $6, $7, $8, 'pending') returning id`,
        [lead.name, lead.email, lead.phone || null, lead.use_case || null, lead.utm_source || null, lead.utm_medium || null, lead.utm_campaign || null, lead.referrer || null]);
      return { store: 'funnel_leads', id: String(r[0].id) };
    } catch (e) { console.warn('Funnel: insert into funnel_leads failed, using the key-value store:', e.message); }
  }
  const id = Date.now().toString(36) + crypto.randomBytes(4).toString('hex');
  await st.put('as_sys_funnel:' + id, JSON.stringify({ id, ...lead, ghl_contact_id: null, ghl_opportunity_id: null, ghl_status: 'pending', created_at: new Date().toISOString() }), Date.now());
  return { store: 'kv', id };
}

async function updateLead(st, ref, patch) {
  try {
    if (ref.store === 'funnel_leads') {
      await st.sql(`update ${schemaPrefix()}funnel_leads set ghl_contact_id = $2, ghl_opportunity_id = $3, ghl_status = $4 where id = $1`,
        [ref.id, patch.ghl_contact_id || null, patch.ghl_opportunity_id || null, String(patch.ghl_status || '').slice(0, 300)]);
    } else {
      const k = 'as_sys_funnel:' + ref.id;
      const cur = JSON.parse((await st.get(k))?.v || '{}');
      await st.put(k, JSON.stringify({ ...cur, ...patch }), Date.now());
    }
  } catch (e) { console.warn('Funnel: could not record CRM status:', e.message); }
}

// ---- GoHighLevel (v2 API) ----
async function ghl(pathname, body, token, fetchImpl) {
  const r = await fetchImpl(GHL_BASE + pathname, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, Version: GHL_VERSION, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  });
  let d = null; try { d = await r.json(); } catch { /* no json */ }
  if (!r.ok) throw new Error(`${pathname} HTTP ${r.status}${d && (d.message || d.error) ? ': ' + String(d.message || d.error).slice(0, 120) : ''}`);
  return d || {};
}

export async function syncToGhl(lead, fetchImpl = fetch) {
  const token = env('GHL_API_TOKEN');
  const locationId = env('GHL_LOCATION_ID', DEFAULT_LOCATION) || DEFAULT_LOCATION;
  const routing = ghlRouting();
  if (!token) {
    const hook = env('GHL_WEBHOOK_URL');
    if (!hook) return { ghl_status: 'not_configured' };
    try {
      const r = await fetchImpl(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...lead, ...routing, source: SOURCE, tags: ['orbobot-lead', 'source:funnel'] }), signal: AbortSignal.timeout(10000) });
      return { ghl_status: r.ok ? 'webhook_sent' : 'webhook_error: HTTP ' + r.status };
    } catch (e) { return { ghl_status: 'webhook_error: ' + String(e.message).slice(0, 120) }; }
  }
  const parts = lead.name.split(' ');
  const firstName = parts[0], lastName = parts.slice(1).join(' ');
  let contactId = null, opportunityId = null;
  try {
    const c = await ghl('/contacts/upsert', {
      locationId, firstName, lastName, name: lead.name, email: lead.email,
      ...(lead.phone ? { phone: lead.phone } : {}),
      source: SOURCE, tags: ['orbobot-lead', 'source:funnel'], assignedTo: routing.assignedTo,
    }, token, fetchImpl);
    contactId = c.contact?.id || c.id || null;
    if (!contactId) return { ghl_status: 'error: contact upsert returned no id' };
  } catch (e) { return { ghl_status: 'error: ' + String(e.message).slice(0, 200) }; }
  const opp = { locationId, ...routing, name: `${lead.name} - OrboBot Funnel`, status: 'open', contactId, source: 'OrboBot Funnel' };
  try {
    let o;
    try { o = await ghl('/opportunities/upsert', opp, token, fetchImpl); }
    catch (e) { if (!/HTTP 40[045]/.test(e.message)) throw e; o = await ghl('/opportunities/', opp, token, fetchImpl); }
    opportunityId = o.opportunity?.id || o.id || null;
    return { ghl_contact_id: contactId, ghl_opportunity_id: opportunityId, ghl_status: opportunityId ? 'synced' : 'partial: opportunity returned no id' };
  } catch (e) { return { ghl_contact_id: contactId, ghl_status: 'partial: ' + String(e.message).slice(0, 200) }; }
}

function parseBody(body) {
  if (body && typeof body === 'object') return body;
  const s = String(body || '').trim();
  if (!s) return {};
  if (s.startsWith('{')) { try { return JSON.parse(s); } catch { return {}; } }
  return Object.fromEntries(new URLSearchParams(s));
}

// Returns undefined when the path is not ours.
export async function funnelPublic({ method, pathname, body, ip, st, throttle, noteAttempt, HttpError, fetchImpl }) {
  if (pathname !== '/api/funnel/lead') return undefined;
  if (method !== 'POST') throw new HttpError(405, 'method_not_allowed', 'Use POST.');
  if (ip && throttle) { throttle('funnel:' + ip, 12); noteAttempt && noteAttempt('funnel:' + ip); }
  const b = parseBody(body);
  const v = validateLead(b);
  if (v.honeypot) return { ok: true }; // bots that fill the hidden field get a quiet success, nothing is saved
  if (!v.ok) throw new HttpError(400, 'invalid_lead', Object.values(v.errs)[0], { fields: v.errs });
  const ref = await saveLead(st, v.lead);
  const ghlResult = await syncToGhl(v.lead, fetchImpl || fetch);
  await updateLead(st, ref, ghlResult);
  return { ok: true, id: ref.id, launch: 'https://orbobot-ai.vercel.app' };
}
