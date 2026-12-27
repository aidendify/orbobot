// OrboBot Founder Launch Offer (/founder): GET /api/founder/config and POST /api/founder/order.
// Every order is saved first (founder_orders in Postgres, or the key-value store when that table is not available),
// then synced to GoHighLevel when GHL_API_TOKEN is set. A CRM error never fails the order.
import crypto from 'node:crypto';
import QRCode from 'qrcode';
import { normPhone } from './funnel.js';

export const AMOUNT_INR = 999;
export const DEFAULT_VPA = '6302381884@ptsbi';
export const DEFAULT_PAYEE = 'Phanindra Malladi';
export const SLOTS = [
  'Today / Tomorrow Morning (10 AM - 1 PM IST)',
  'Afternoon (2 PM - 5 PM IST)',
  'Evening (6 PM - 9 PM IST)',
  'Flexible - ping me on WhatsApp',
];
const GHL_BASE = 'https://services.leadconnectorhq.com';
const GHL_VERSION = '2021-07-28';
const DEFAULT_LOCATION = '9iRGjkfxuQcMnVhubQwc';
const PIPELINE_ID = 'fDTOpakUbXMApej5oilP'; // OrboBot
const STAGE_ID = '3ba18f98-8654-4067-9436-9f5746448443'; // Founder Setup Paid
const ASSIGNED_TO = 'qYPvpGkHayeWoVbXyr3P'; // Phanindra M
const ghlRouting = () => ({
  pipelineId: env('GHL_PIPELINE_ID') || PIPELINE_ID,
  pipelineStageId: env('GHL_FOUNDER_STAGE_ID') || STAGE_ID,
  assignedTo: env('GHL_ASSIGNED_TO') || ASSIGNED_TO,
});
const SOURCE = 'OrboBot Founder Offer (UPI)';
const TAGS = ['orbobot-founder-offer', 'upi-submitted', 'source:funnel'];
const VPA_RE = /^[\w.\-]{2,40}@[\w.\-]{2,64}$/;

const env = (k, d = '') => (process.env[k] ?? d).toString().trim();
const clean = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function upiDetails(e = process.env) {
  const v = String(e.UPI_VPA || '').trim();
  const vpa = VPA_RE.test(v) ? v : DEFAULT_VPA;
  const payee = String(e.UPI_PAYEE_NAME || '').trim().slice(0, 50) || DEFAULT_PAYEE;
  const link = 'upi://pay?pa=' + encodeURIComponent(vpa) + '&pn=' + encodeURIComponent(payee) + '&am=' + AMOUNT_INR + '&cu=INR&tn=' + encodeURIComponent('OrboBot Founder Setup');
  return { vpa, payee, link };
}

export async function founderConfig() {
  const u = upiDetails();
  let qr = '';
  try { qr = await QRCode.toString(u.link, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' }); } catch { qr = ''; }
  return { ok: true, amount_inr: AMOUNT_INR, upi_vpa: u.vpa, payee_name: u.payee, upi_link: u.link, qr_svg: qr };
}

export function validateOrder(b = {}) {
  const name = clean(b.name, 120);
  const email = clean(b.email, 200).toLowerCase();
  const phone = normPhone(b.phone);
  const utr = clean(b.utr, 40).replace(/\s+/g, '');
  const slotRaw = clean(b.preferred_slot ?? b.preferredSlot, 80);
  const errs = {};
  if (!name) errs.name = 'Enter your full name.';
  if (!email || !EMAIL.test(email)) errs.email = 'Enter a valid email address, like you@business.com.';
  if (!clean(b.phone, 30)) errs.phone = 'Enter your WhatsApp number, like +91 98765 43210.';
  else if (!phone) errs.phone = 'Enter a valid WhatsApp number, like +91 98765 43210.';
  if (!utr) errs.utr = 'Enter the UPI Transaction ID / UTR from your payment app.';
  else if (utr.length < 6 || !/^[A-Za-z0-9\-]+$/.test(utr)) errs.utr = 'Enter a valid UPI Transaction ID / UTR (at least 6 letters or digits).';
  const order = {
    name, email, phone: phone || '', utr,
    preferred_slot: SLOTS.includes(slotRaw) ? slotRaw : (slotRaw || SLOTS[3]),
    goal: clean(b.goal, 500),
    utm_source: clean(b.utm_source, 120),
    utm_medium: clean(b.utm_medium, 120),
    utm_campaign: clean(b.utm_campaign, 160),
  };
  return { ok: !Object.keys(errs).length, errs, order, honeypot: clean(b.company_website, 200) !== '' };
}

// ---- storage ----
const schemaPrefix = () => { const s = env('DATABASE_SCHEMA'); return s && /^[a-z_][a-z0-9_]{0,50}$/.test(s) ? '"' + s + '".' : ''; };
export function founderTableSql() {
  const S = schemaPrefix();
  return `create table if not exists ${S}founder_orders (
    id bigserial primary key,
    name text not null,
    email text not null,
    phone text,
    utr text,
    preferred_slot text,
    goal text,
    amount_inr integer,
    upi_vpa text,
    utm_source text,
    utm_medium text,
    utm_campaign text,
    ghl_contact_id text,
    ghl_opportunity_id text,
    ghl_status text,
    created_at timestamptz not null default now()
  )`;
}

let tableReady = null;
// Same pattern as funnel_leads: create the table as the owner when DATABASE_ADMIN_URL is known and grant the app login.
async function ensureTable(st) {
  if (typeof st.sql !== 'function') return false;
  if (!tableReady) tableReady = (async () => {
    const S = schemaPrefix();
    const admin = env('DATABASE_ADMIN_URL');
    if (admin) {
      const db = await import('./db.js');
      const a = await db.connect(admin, { retries: 1 });
      try {
        await a.q(founderTableSql());
        if ((await a.q('select 1 from pg_roles where rolname = $1', [db.APP_ROLE])).length) {
          await a.q(`grant select, insert, update on ${S}founder_orders to "${db.APP_ROLE}"`);
          await a.q(`grant usage, select on sequence ${S}founder_orders_id_seq to "${db.APP_ROLE}"`);
        }
        return true;
      } finally { await a.close().catch(() => {}); }
    }
    try { await st.sql(founderTableSql()); } catch { /* app login cannot create tables */ }
    await st.sql(`select 1 from ${S}founder_orders limit 1`);
    return true;
  })().catch((e) => { console.warn('Founder: founder_orders table not available, using the key-value store:', e.message); tableReady = null; return false; });
  return tableReady;
}

async function saveOrder(st, o) {
  const vpa = upiDetails().vpa;
  if (await ensureTable(st)) {
    try {
      const S = schemaPrefix();
      const r = await st.sql(`insert into ${S}founder_orders (name, email, phone, utr, preferred_slot, goal, amount_inr, upi_vpa, utm_source, utm_medium, utm_campaign, ghl_status)
        values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 'pending') returning id`,
        [o.name, o.email, o.phone || null, o.utr, o.preferred_slot || null, o.goal || null, AMOUNT_INR, vpa, o.utm_source || null, o.utm_medium || null, o.utm_campaign || null]);
      return { store: 'founder_orders', id: String(r[0].id) };
    } catch (e) { console.warn('Founder: insert into founder_orders failed, using the key-value store:', e.message); }
  }
  const id = Date.now().toString(36) + crypto.randomBytes(4).toString('hex');
  await st.put('as_sys_founder:' + id, JSON.stringify({ id, ...o, amount_inr: AMOUNT_INR, upi_vpa: vpa, ghl_contact_id: null, ghl_opportunity_id: null, ghl_status: 'pending', created_at: new Date().toISOString() }), Date.now());
  return { store: 'kv', id };
}

async function updateOrder(st, ref, patch) {
  try {
    if (ref.store === 'founder_orders') {
      await st.sql(`update ${schemaPrefix()}founder_orders set ghl_contact_id = $2, ghl_opportunity_id = $3, ghl_status = $4 where id = $1`,
        [ref.id, patch.ghl_contact_id || null, patch.ghl_opportunity_id || null, String(patch.ghl_status || '').slice(0, 300)]);
    } else {
      const k = 'as_sys_founder:' + ref.id;
      const cur = JSON.parse((await st.get(k))?.v || '{}');
      await st.put(k, JSON.stringify({ ...cur, ...patch }), Date.now());
    }
  } catch (e) { console.warn('Founder: could not record CRM status:', e.message); }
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

export async function syncOrderToGhl(o, fetchImpl = fetch) {
  const token = env('GHL_API_TOKEN');
  const locationId = env('GHL_LOCATION_ID', DEFAULT_LOCATION) || DEFAULT_LOCATION;
  const routing = ghlRouting();
  if (!token) return { ghl_status: 'not_configured' };
  const parts = o.name.split(' ');
  const firstName = parts[0], lastName = parts.slice(1).join(' ');
  let contactId = null, opportunityId = null;
  try {
    const c = await ghl('/contacts/upsert', {
      locationId, firstName, lastName, name: o.name, email: o.email,
      ...(o.phone ? { phone: o.phone } : {}),
      source: SOURCE, tags: TAGS, assignedTo: routing.assignedTo,
    }, token, fetchImpl);
    contactId = c.contact?.id || c.id || null;
    if (!contactId) return { ghl_status: 'error: contact upsert returned no id' };
  } catch (e) { return { ghl_status: 'error: ' + String(e.message).slice(0, 200) }; }
  const opp = {
    locationId, ...routing,
    name: `${o.name} - OrboBot Founder Setup (UTR ${o.utr})`,
    monetaryValue: AMOUNT_INR, status: 'open', contactId, source: SOURCE,
  };
  try {
    let r;
    try { r = await ghl('/opportunities/', opp, token, fetchImpl); }
    catch (e) { if (!/HTTP 40[045]/.test(e.message)) throw e; r = await ghl('/opportunities/upsert', opp, token, fetchImpl); }
    opportunityId = r.opportunity?.id || r.id || null;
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

export const referenceFor = (id) => 'OBF-' + String(id).toUpperCase();

// Returns undefined when the path is not ours.
export async function founderPublic({ method, pathname, body, ip, st, throttle, noteAttempt, HttpError, fetchImpl }) {
  if (pathname === '/api/founder/config') {
    if (method !== 'GET' && method !== 'HEAD') throw new HttpError(405, 'method_not_allowed', 'Use GET.');
    return founderConfig();
  }
  if (pathname !== '/api/founder/order') return undefined;
  if (method !== 'POST') throw new HttpError(405, 'method_not_allowed', 'Use POST.');
  if (ip && throttle) { throttle('founder:' + ip, 12); noteAttempt && noteAttempt('founder:' + ip); }
  const b = parseBody(body);
  const v = validateOrder(b);
  if (v.honeypot) return { ok: true }; // bots that fill the hidden field get a quiet success, nothing is saved
  if (!v.ok) throw new HttpError(400, 'invalid_order', Object.values(v.errs)[0], { fields: v.errs });
  const ref = await saveOrder(st, v.order);
  const ghlResult = await syncOrderToGhl(v.order, fetchImpl || fetch);
  await updateOrder(st, ref, ghlResult);
  return { ok: true, id: ref.id, reference: referenceFor(ref.id), store: ref.store, ghl_status: ghlResult.ghl_status, workspace: 'https://orbobot-ai.vercel.app' };
}
