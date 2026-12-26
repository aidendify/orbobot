/* OrboBot /demo Interactive Sandbox */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const menuBtn = $('#obMenuBtn');
const drawer = $('#obMobileDrawer');
if (menuBtn && drawer) {
  menuBtn.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}

const BOTS = {
  chief: {
    name: 'Chief',
    sub: 'Coordinator · Routes tasks and manages one-sentence schedules',
    model: 'Fast · Balanced',
    chips: [
      'Every weekday at 9 AM IST, summarize new WhatsApp leads',
      'Draft a weekly founder status briefing',
      'Check which leads are waiting over 2 hours'
    ],
    memory: [
      'Always report times in IST (Asia/Kolkata).',
      'Never send external messages without explicit operator approval.'
    ],
    thread: [
      { role: 'bot', text: 'Welcome to the OrboBot sandbox. Ask me to coordinate your crew, or type any one-sentence schedule to arm it on the right.' },
      {
        role: 'approval',
        id: 'd-chief-1',
        status: 'pending',
        badge: 'Ops Action',
        title: 'Run morning lead & WhatsApp triage',
        body: 'Scan 14 unread WhatsApp threads, rank top 5 hot leads, and draft personalized follow-ups for approval.',
        cta: 'Approve Triage',
        done: 'Triage completed: 5 hot leads ranked and drafts queued in WhatsApp Desk.'
      }
    ]
  },
  whatsapp: {
    name: 'WhatsApp Desk',
    sub: 'Meta WhatsApp Business Cloud API + instant wa.me fallback',
    model: 'Fast · Balanced',
    chips: [
      'Reply to Karan asking for pricing & slots',
      'Send appointment reminder to 4 bookings',
      'Generate a wa.me fallback link for new inquiries'
    ],
    memory: [
      'Tone: warm, concise, under 3 short sentences.',
      'Include UPI checkout link only after lead confirms plan.'
    ],
    thread: [
      { role: 'bot', text: 'WhatsApp Desk online. Connected to Meta Cloud API (sandbox) with one-tap wa.me fallback ready.' },
      {
        role: 'approval',
        id: 'd-wa-1',
        status: 'pending',
        badge: 'WhatsApp Cloud API',
        title: 'Send reply to Ananya Verma (+91 97*** **218)',
        body: 'Hi Ananya! Yes, we have an opening tomorrow at 4:00 PM IST. Reply YES to confirm your booking or tap here to pick another time.',
        cta: 'Approve & Send',
        done: 'Message dispatched via Meta WhatsApp Cloud API (delivery receipt logged).'
      }
    ]
  },
  leads: {
    name: 'Lead Hunter',
    sub: 'Qualifies inbound leads and prepares personalized outreach',
    model: 'Deep · Reasoning',
    chips: [
      'Score today\'s 6 inbound website leads',
      'Draft follow-up for a dental clinic founder',
      'Prepare a 3-day no-reply nudge'
    ],
    memory: [
      'Prioritize leads mentioning WhatsApp automation or multi-branch bookings.',
      'Exclude generic spam inquiries automatically.'
    ],
    thread: [
      { role: 'bot', text: 'Lead Hunter ready. I score inbound inquiries and draft tailored messages for your one-tap approval.' },
      {
        role: 'approval',
        id: 'd-lead-1',
        status: 'pending',
        badge: 'Outreach Draft',
        title: 'Queue follow-up for Vikram Rao (Score 92/100)',
        body: 'Hi Vikram, noticed you checked out OrboBot for your agency client pages. We support isolated client workspaces + instant /s/ publishing. Want a 3-min walkthrough?',
        cta: 'Approve & Queue',
        done: 'Follow-up queued and lead status updated to Contacted.'
      }
    ]
  },
  site: {
    name: 'Site Builder',
    sub: 'Builds mobile-ready pages and publishes straight to /s/<slug>',
    model: 'Fast · Balanced',
    chips: [
      'Publish a dark booking page at /s/studio-one',
      'Add a UPI payment note to my landing page',
      'Update hero headline for weekend promo'
    ],
    memory: [
      'Default style: obsidian-dark mobile-first layout with WhatsApp CTA.',
      'Always publish to built-in /s/<slug> route.'
    ],
    thread: [
      { role: 'bot', text: 'Site Builder online. Tell me what page to build and I will stage it for one-click publishing to /s/<slug>.' },
      {
        role: 'approval',
        id: 'd-site-1',
        status: 'pending',
        badge: 'Built-in /s/ Publish',
        title: 'Publish live landing page to /s/studio-one',
        body: 'URL: https://orbobot-ai.vercel.app/s/studio-one\nIncludes: Hero, Service Cards, WhatsApp Quick-Chat CTA, Lead Capture Form.',
        cta: 'Approve & Publish',
        done: 'Live at /s/studio-one (0 external hosting tokens needed).'
      }
    ]
  }
};

const schedules = [
  { id: 's1', text: 'Every weekday at 9:00 AM IST, summarize new WhatsApp leads', active: true },
  { id: 's2', text: 'Every Friday at 6:00 PM IST, compile weekly conversion & spend report', active: true }
];

let activeBot = 'chief';
let approvedTotal = 0;

const msgEl = $('#demoMessages');
const chipsEl = $('#demoChips');
const titleEl = $('#demoBotTitle');
const subEl = $('#demoBotSub');
const modelEl = $('#demoModelSelect');
const schedListEl = $('#schedList');
const schedCountEl = $('#schedCount');
const memListEl = $('#memList');
const memBotTagEl = $('#memBotTag');
const statApprovedEl = $('#demoStatApproved');
const statSchedEl = $('#demoStatSched');

function renderStats() {
  if (statApprovedEl) statApprovedEl.textContent = approvedTotal + ' approved';
  const activeScheds = schedules.filter((s) => s.active).length;
  if (statSchedEl) statSchedEl.textContent = activeScheds + ' schedules active';
  if (schedCountEl) schedCountEl.textContent = String(schedules.length);
}

function renderSchedules() {
  if (!schedListEl) return;
  schedListEl.innerHTML = schedules.map((s) =>
    '<div class="sched-item">' + esc(s.text) +
      '<div class="sched-meta">' +
        '<span style="color:' + (s.active ? 'var(--ob-emerald)' : 'var(--ob-text-3)') + ';">' + (s.active ? '● Armed (IST)' : '○ Paused') + '</span>' +
        '<button type="button" data-sched-toggle="' + esc(s.id) + '" style="background:none;border:0;color:var(--ob-cyan);cursor:pointer;font-size:11.5px;">' + (s.active ? 'Pause' : 'Resume') + '</button>' +
      '</div>' +
    '</div>'
  ).join('');
  renderStats();
}

function renderMemory() {
  const bot = BOTS[activeBot];
  if (memBotTagEl) memBotTagEl.textContent = bot.name;
  if (!memListEl) return;
  memListEl.innerHTML = bot.memory.map((m) => '<div class="mem-item">• ' + esc(m) + '</div>').join('');
}

function renderThread() {
  const bot = BOTS[activeBot];
  if (titleEl) titleEl.textContent = bot.name;
  if (subEl) subEl.textContent = bot.sub;
  if (modelEl) modelEl.value = bot.model;
  $$('.ob-bot-item').forEach((b) => b.classList.toggle('active', b.dataset.bot === activeBot));

  if (chipsEl) {
    chipsEl.innerHTML = bot.chips.map((c) => '<button type="button" class="demo-chip" data-chip="' + esc(c) + '">' + esc(c) + '</button>').join('');
  }

  if (msgEl) {
    msgEl.innerHTML = bot.thread.map((item) => {
      if (item.role === 'user') return '<div class="ob-msg user">' + esc(item.text) + '</div>';
      if (item.role === 'bot') {
        return '<div class="ob-msg bot"><div class="ob-msg-sender">' + esc(bot.name) + ' <span class="ob-badge">' + esc(bot.model) + '</span></div>' + esc(item.text) + '</div>';
      }
      const cls = item.status === 'approved' ? 'ob-approval approved' : item.status === 'skipped' ? 'ob-approval skipped' : 'ob-approval';
      const bCls = item.status === 'approved' ? 'emerald' : item.status === 'skipped' ? '' : 'amber';
      const bTxt = item.status === 'approved' ? 'Approved' : item.status === 'skipped' ? 'Skipped' : item.badge;
      let inner = '<div class="' + cls + '" data-card="' + esc(item.id) + '">'
        + '<div class="ob-approval-top"><span class="ob-approval-title">' + esc(item.title) + '</span><span class="ob-badge ' + bCls + '">' + esc(bTxt) + '</span></div>';
      if (item.status === 'editing') {
        inner += '<textarea class="ob-approval-edit" data-edit-box="' + esc(item.id) + '">' + esc(item.body) + '</textarea>'
          + '<div class="ob-approval-actions">'
          + '<button class="ob-btn ob-btn-emerald ob-btn-sm" type="button" data-card-act="save" data-card-id="' + esc(item.id) + '">Save &amp; Approve</button>'
          + '<button class="ob-btn ob-btn-ghost ob-btn-sm" type="button" data-card-act="cancel" data-card-id="' + esc(item.id) + '">Cancel</button>'
          + '</div>';
      } else {
        inner += '<div class="ob-approval-body">' + esc(item.body) + '</div>';
        if (item.status === 'approved') {
          inner += '<div style="font-size:12.5px;color:var(--ob-emerald);">✓ ' + esc(item.done) + '</div>';
        } else if (item.status === 'skipped') {
          inner += '<div style="font-size:12.5px;color:var(--ob-text-3);">Skipped by operator.</div>';
        } else {
          inner += '<div class="ob-approval-actions">'
            + '<button class="ob-btn ob-btn-primary ob-btn-sm" type="button" data-card-act="approve" data-card-id="' + esc(item.id) + '">' + esc(item.cta) + '</button>'
            + '<button class="ob-btn ob-btn-ghost ob-btn-sm" type="button" data-card-act="edit" data-card-id="' + esc(item.id) + '">Edit</button>'
            + '<button class="ob-btn ob-btn-ghost ob-btn-sm" type="button" data-card-act="skip" data-card-id="' + esc(item.id) + '">Skip</button>'
            + '</div>';
        }
      }
      return inner + '</div>';
    }).join('');
    msgEl.scrollTop = msgEl.scrollHeight;
  }
  renderMemory();
  renderStats();
}

function handlePrompt(text) {
  const clean = text.trim();
  if (!clean) return;
  const bot = BOTS[activeBot];
  bot.thread.push({ role: 'user', text: clean });

  // Detect one-sentence schedule intent
  if (/\b(every|daily|weekday|monday|tuesday|wednesday|thursday|friday|weekly|am|pm|ist)\b/i.test(clean)) {
    const id = 's-' + Date.now();
    schedules.unshift({ id, text: clean, active: true });
    renderSchedules();
    bot.thread.push({ role: 'bot', text: 'Armed your one-sentence schedule in the Schedules panel on the right. It will execute in Mumbai (bom1) and post an inline approval card before any external send.' });
  } else {
    bot.thread.push({ role: 'bot', text: 'Drafted a concrete action using ' + bot.model + '. Review or edit below before approving:' });
    bot.thread.push({
      role: 'approval',
      id: 'dyn-' + Date.now(),
      status: 'pending',
      badge: bot.name + ' Draft',
      title: 'Execute: ' + clean.slice(0, 64),
      body: 'Prepared by ' + bot.name + ' (' + bot.model + '):\n"' + clean + '"\n\nReady for one-tap approval inside your OrboBot workspace.',
      cta: 'Approve Action',
      done: 'Action approved and logged in workspace audit trail.'
    });
  }
  renderThread();
}

$$('.ob-bot-item').forEach((b) => b.addEventListener('click', () => { activeBot = b.dataset.bot; renderThread(); }));
if (modelEl) modelEl.addEventListener('change', () => { BOTS[activeBot].model = modelEl.value; renderThread(); });
if (chipsEl) chipsEl.addEventListener('click', (e) => { const btn = e.target.closest('button[data-chip]'); if (btn) handlePrompt(btn.dataset.chip); });

const demoForm = $('#demoForm');
const demoInput = $('#demoInput');
if (demoForm && demoInput) {
  demoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handlePrompt(demoInput.value);
    demoInput.value = '';
  });
}

if (msgEl) {
  msgEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-card-act]');
    if (!btn) return;
    const id = btn.dataset.cardId;
    const act = btn.dataset.cardAct;
    const item = BOTS[activeBot].thread.find((x) => x.id === id);
    if (!item) return;
    if (act === 'approve') { item.status = 'approved'; approvedTotal++; }
    else if (act === 'edit') item.status = 'editing';
    else if (act === 'cancel') item.status = 'pending';
    else if (act === 'save') {
      const box = msgEl.querySelector('textarea[data-edit-box="' + id + '"]');
      if (box) item.body = box.value;
      item.status = 'approved';
      approvedTotal++;
    } else if (act === 'skip') item.status = 'skipped';
    renderThread();
  });
}

if (schedListEl) {
  schedListEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-sched-toggle]');
    if (!btn) return;
    const s = schedules.find((x) => x.id === btn.dataset.schedToggle);
    if (s) { s.active = !s.active; renderSchedules(); }
  });
}

const schedForm = $('#schedForm');
const schedInput = $('#schedInput');
if (schedForm && schedInput) {
  schedForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = schedInput.value.trim();
    if (!val) return;
    schedules.unshift({ id: 's-' + Date.now(), text: val, active: true });
    schedInput.value = '';
    renderSchedules();
  });
}

const memForm = $('#memForm');
const memInput = $('#memInput');
if (memForm && memInput) {
  memForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = memInput.value.trim();
    if (!val) return;
    BOTS[activeBot].memory.unshift(val);
    memInput.value = '';
    renderMemory();
  });
}

renderSchedules();
renderThread();
