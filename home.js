/* OrboBot Homepage: prompt handoff to /start#signup + interactive 4-bot & approval preview + mobile nav */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const PENDING_KEY = 'aidentify_pending_prompt';

// Mobile drawer toggle
const menuBtn = $('#obMenuBtn');
const drawer = $('#obMobileDrawer');
if (menuBtn && drawer) {
  menuBtn.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}

// Prompt form handoff
const ideaForm = $('#idea');
const ideaText = $('#ideaText');
if (ideaForm && ideaText) {
  ideaForm.addEventListener('submit', (e) => {
    const val = ideaText.value.trim();
    if (val) {
      try {
        sessionStorage.setItem('launch_prompt', val);
        localStorage.setItem(PENDING_KEY, val);
      } catch { /* ignore storage errors */ }
    }
    e.preventDefault();
    location.href = '/start#signup';
  });
}

// Interactive Multi-Bot & Inline Approval Preview
const BOTS = {
  chief: {
    title: 'Chief',
    sub: 'Coordinator · Routes tasks and runs one-sentence schedules',
    model: 'fast',
    messages: [
      { role: 'user', text: 'Every weekday at 9 AM IST, summarize new WhatsApp leads and flag anyone waiting over 2 hours.' },
      { role: 'bot', sender: 'Chief', text: 'Got it. I drafted a recurring schedule and linked WhatsApp Desk + Lead Hunter to report into your morning digest.' }
    ],
    approval: {
      id: 'appr-chief',
      badge: 'Schedule Draft',
      title: 'Arm recurring daily digest at 09:00 IST',
      body: 'Trigger: Mon-Fri 09:00 Asia/Kolkata\nScope: WhatsApp Cloud API inbox + CRM leads\nAction: Post summary card to Chief thread & highlight >2h waiting leads',
      cta: 'Approve & Arm Schedule',
      doneText: 'Schedule armed for Mon-Fri 09:00 IST. Next run queued in Mumbai (bom1).'
    }
  },
  whatsapp: {
    title: 'WhatsApp Desk',
    sub: 'Meta WhatsApp Business Cloud API + one-tap wa.me fallback',
    model: 'fast',
    messages: [
      { role: 'user', text: 'Rohan Sharma asked on WhatsApp about pricing and availability for tomorrow afternoon.' },
      { role: 'bot', sender: 'WhatsApp Desk', text: 'Checked your calendar (3:30 PM & 5:00 PM IST open) and drafted a clear WhatsApp Business reply with your booking link.' }
    ],
    approval: {
      id: 'appr-wa',
      badge: 'WhatsApp Cloud API',
      title: 'Send WhatsApp reply to Rohan Sharma (+91 98*** **410)',
      body: 'Hi Rohan! We have slots open tomorrow at 3:30 PM and 5:00 PM IST. Plans start at Rs 1,499/mo with a free trial. Reply 1 for 3:30 PM or 2 for 5:00 PM to lock your slot.',
      cta: 'Approve & Send via Cloud API',
      doneText: 'Sent via Meta WhatsApp Cloud API (message queued, wa.me fallback logged).'
    }
  },
  leads: {
    title: 'Lead Hunter',
    sub: 'Qualifies inbound leads and prepares personalized outreach',
    model: 'deep',
    messages: [
      { role: 'user', text: 'Qualify the 3 new website leads from today and prepare follow-up drafts for the warmest one.' },
      { role: 'bot', sender: 'Lead Hunter', text: 'Scored all 3 leads. Peak score (94/100): Priya Nair (Founder, Lumina Dental) requested WhatsApp automation + landing page.' }
    ],
    approval: {
      id: 'appr-leads',
      badge: 'Outreach Draft',
      title: 'Queue personalized follow-up for Priya Nair (Score 94)',
      body: 'Hi Priya, saw your note on automating WhatsApp follow-ups for Lumina Dental. We spun up a quick preview workspace so you can test inline approvals in 2 minutes. Want the link?',
      cta: 'Approve & Queue Follow-up',
      doneText: 'Follow-up approved and added to today\'s outreach queue with CRM status updated.'
    }
  },
  site: {
    title: 'Site Builder',
    sub: 'Builds mobile-first pages and publishes straight to /s/<slug>',
    model: 'fast',
    messages: [
      { role: 'user', text: 'Publish a clean dark-mode booking page for Apex Studio at /s/apex-studio with WhatsApp CTA.' },
      { role: 'bot', sender: 'Site Builder', text: 'Generated responsive page with hero, services, UPI booking note, and instant WhatsApp button. Ready to publish live.' }
    ],
    approval: {
      id: 'appr-site',
      badge: 'Built-in Site Publish',
      title: 'Publish live page to /s/apex-studio',
      body: 'Route: https://orbobot-ai.vercel.app/s/apex-studio\nSections: Hero, 3 Services, Testimonials, WhatsApp Lead Form\nExternal hosting tokens needed: None (built-in)',
      cta: 'Approve & Publish Live',
      doneText: 'Published live to /s/apex-studio with SSL and mobile viewport verified.'
    }
  }
};

const state = {
  active: 'chief',
  models: { chief: 'fast', whatsapp: 'fast', leads: 'deep', site: 'fast' },
  statuses: {}, // botId -> 'pending' | 'approved' | 'skipped' | 'editing'
  editedBody: {}
};

const msgBox = $('#obPreviewMessages');
const botTitle = $('#obBotTitle');
const botSub = $('#obBotSub');
const modelPick = $('#obModelPick');
const approvedBadge = $('#obApprovedCount');

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function updateApprovedCount() {
  const n = Object.values(state.statuses).filter((v) => v === 'approved').length;
  if (approvedBadge) approvedBadge.textContent = n === 1 ? '1 action approved' : n + ' actions approved';
}

function renderBot(id) {
  state.active = id;
  const bot = BOTS[id];
  if (!bot || !msgBox) return;

  $$('.ob-bot-item').forEach((btn) => btn.classList.toggle('active', btn.dataset.bot === id));
  if (botTitle) botTitle.textContent = bot.title;
  if (botSub) botSub.textContent = bot.sub;
  if (modelPick) modelPick.value = state.models[id] || bot.model;

  const status = state.statuses[id] || 'pending';
  const bodyText = state.editedBody[id] ?? bot.approval.body;

  let html = '';
  for (const m of bot.messages) {
    if (m.role === 'user') {
      html += '<div class="ob-msg user">' + esc(m.text) + '</div>';
    } else {
      html += '<div class="ob-msg bot"><div class="ob-msg-sender">' + esc(m.sender) + ' <span class="ob-badge">' + esc(state.models[id]) + '</span></div>' + esc(m.text) + '</div>';
    }
  }

  const cardClass = status === 'approved' ? 'ob-approval approved' : status === 'skipped' ? 'ob-approval skipped' : 'ob-approval';
  const badgeClass = status === 'approved' ? 'emerald' : status === 'skipped' ? '' : 'amber';
  const badgeText = status === 'approved' ? 'Approved & Executed' : status === 'skipped' ? 'Skipped' : bot.approval.badge;

  html += '<div class="' + cardClass + '">';
  html += '<div class="ob-approval-top"><span class="ob-approval-title">' + esc(bot.approval.title) + '</span><span class="ob-badge ' + badgeClass + '">' + esc(badgeText) + '</span></div>';

  if (status === 'editing') {
    html += '<textarea class="ob-approval-edit" id="obEditBox">' + esc(bodyText) + '</textarea>';
    html += '<div class="ob-approval-actions">'
      + '<button class="ob-btn ob-btn-emerald ob-btn-sm" type="button" data-act="save-approve">Save &amp; Approve</button>'
      + '<button class="ob-btn ob-btn-ghost ob-btn-sm" type="button" data-act="cancel-edit">Cancel</button>'
      + '</div>';
  } else {
    html += '<div class="ob-approval-body">' + esc(bodyText) + '</div>';
    if (status === 'approved') {
      html += '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12.5px;color:var(--ob-emerald);">'
        + '<span>✓ ' + esc(bot.approval.doneText) + '</span>'
        + '<button class="ob-btn ob-btn-ghost ob-btn-sm" type="button" data-act="reset">Reset card</button>'
        + '</div>';
    } else if (status === 'skipped') {
      html += '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;color:var(--ob-text-3);">'
        + '<span>Action skipped. Nothing was sent.</span>'
        + '<button class="ob-btn ob-btn-ghost ob-btn-sm" type="button" data-act="reset">Restore</button>'
        + '</div>';
    } else {
      html += '<div class="ob-approval-actions">'
        + '<button class="ob-btn ob-btn-primary ob-btn-sm" type="button" data-act="approve">' + esc(bot.approval.cta) + '</button>'
        + '<button class="ob-btn ob-btn-ghost ob-btn-sm" type="button" data-act="edit">Edit draft</button>'
        + '<button class="ob-btn ob-btn-ghost ob-btn-sm" type="button" data-act="skip">Skip</button>'
        + '</div>';
    }
  }
  html += '</div>';

  msgBox.innerHTML = html;
  msgBox.scrollTop = msgBox.scrollHeight;
  updateApprovedCount();
}

$$('.ob-bot-item').forEach((btn) => {
  btn.addEventListener('click', () => renderBot(btn.dataset.bot));
});

if (modelPick) {
  modelPick.addEventListener('change', () => {
    state.models[state.active] = modelPick.value;
    renderBot(state.active);
  });
}

if (msgBox) {
  msgBox.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;
    const id = state.active;
    if (act === 'approve') state.statuses[id] = 'approved';
    else if (act === 'edit') state.statuses[id] = 'editing';
    else if (act === 'cancel-edit') state.statuses[id] = 'pending';
    else if (act === 'save-approve') {
      const box = $('#obEditBox');
      if (box) state.editedBody[id] = box.value;
      state.statuses[id] = 'approved';
    } else if (act === 'skip') state.statuses[id] = 'skipped';
    else if (act === 'reset') state.statuses[id] = 'pending';
    renderBot(id);
  });
  renderBot('chief');
}
