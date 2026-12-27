// OrboBot programmatic SEO pages: /solutions hub, /solutions/<slug> vertical pages, /sitemap.xml and /robots.txt.
// Data-driven: add or edit a vertical in SOLUTIONS and every page, link, FAQ block and sitemap entry follows.
export const SITE = 'https://phanindramalladi.online';
export const LASTMOD = '2026-12-27';

export const SOLUTIONS = [
  {
    slug: 'dental-clinics',
    nav: 'Dental Clinics',
    title: 'AI Workspace for Dental Clinics in India | OrboBot',
    description: 'OrboBot helps Indian dental clinics handle patient WhatsApp follow-ups, recall reminders, appointment prep, and billing queries from one AI workspace.',
    h1: 'AI Workspace for Dental Clinics in India',
    intro: 'Dental clinics in India run on WhatsApp: appointment requests, "is the doctor available today?", post-treatment questions, and payment follow-ups all land in the same chat. OrboBot gives your front desk an AI workspace that drafts replies, plans recall reminders, and prepares appointment notes, while your team approves every message before it goes out.',
    pains: [
      { title: 'Patient WhatsApp follow-ups slip through', pain: 'A patient asks about a root canal price at 9 PM, the message is seen the next afternoon, and by then they have booked elsewhere.', how: 'OrboBot drafts a polite, clinic-specific reply with your timings, consultation fee range, and a booking prompt. Your receptionist reviews it and sends it in seconds instead of typing from scratch.' },
      { title: 'Recall reminders are forgotten', pain: 'Six-month scaling and check-up recalls, aligner reviews, and implant follow-ups depend on someone remembering to call.', how: 'Keep a recall list in your workspace and ask OrboBot to prepare reminder messages for each patient group, in English or simple Hinglish, ready for your team to send on schedule.' },
      { title: 'Appointment prep takes time', pain: 'Before a busy day, staff need to confirm appointments, share directions, and remind patients about X-rays or fasting instructions.', how: 'OrboBot prepares a daily appointment summary and confirmation messages for each patient, so the front desk starts the day with a clear list.' },
      { title: 'Billing queries repeat all day', pain: 'Patients ask about treatment costs, instalments, insurance paperwork, and pending balances again and again.', how: 'Save your fee sheet and payment policy once. OrboBot uses them to draft consistent answers to billing questions, and flags anything unusual for the doctor or accounts person.' },
    ],
    faqs: [
      { q: 'Does OrboBot send WhatsApp messages to patients on its own?', a: 'OrboBot prepares drafts, reminders, and summaries for your team. Your staff review and approve messages before they are sent, so the clinic stays in control of patient communication.' },
      { q: 'Can replies be written in Hindi or Hinglish?', a: 'Yes. Ask OrboBot to draft replies in English, Hindi, or Hinglish, and match the tone your clinic already uses with patients.' },
      { q: 'Do we need to install software at the clinic?', a: 'No. OrboBot runs in the browser. Sign in with Google and start from any computer or phone at the front desk.' },
      { q: 'How much does it cost to start?', a: 'You can start free with your own AI provider key (Free BYOK). The first 5 clients can also book a 15-minute live setup with the founder for a one-time Rs 999.' },
    ],
  },
  {
    slug: 'skin-hair-clinics',
    nav: 'Skin & Hair Clinics',
    title: 'AI Workspace for Dermatology, Skin & Hair Clinics | OrboBot',
    description: 'OrboBot helps dermatology, skin, and hair clinics in India follow up consultation leads, send treatment-plan reminders, and request reviews with AI-drafted messages.',
    h1: 'AI Workspace for Dermatology, Skin & Hair Clinics',
    intro: 'Skin and hair clinics get a steady stream of Instagram and WhatsApp enquiries about laser sessions, PRP, acne treatment, and hair transplants. Many leads go cold because nobody follows up at the right time. OrboBot helps your counsellors follow up faster, keep clients on their treatment plan, and collect more reviews.',
    pains: [
      { title: 'Consultation leads go cold', pain: 'Someone asks "What is the cost of laser hair removal?" on WhatsApp, gets a price, and never hears back.', how: 'OrboBot drafts friendly follow-ups for each stage: after the first price reply, after a consultation, and after a missed visit, so counsellors can follow up the same day.' },
      { title: 'Clients miss treatment sessions', pain: 'Packages like PRP or chemical peels need sessions every few weeks, and clients forget or postpone.', how: 'Ask OrboBot to prepare session reminder messages and a weekly list of clients due for their next sitting, based on the treatment plan you share.' },
      { title: 'Reviews are rarely requested', pain: 'Happy clients leave without being asked for a Google review, so the clinic profile grows slowly.', how: 'OrboBot drafts a short, polite review request with your Google review link, ready to send after a successful session.' },
      { title: 'Counsellors answer the same questions', pain: 'Downtime, side effects, number of sessions, and package pricing come up in almost every chat.', how: 'Save your treatment FAQs in the workspace. OrboBot drafts consistent answers that counsellors can personalise before sending.' },
    ],
    faqs: [
      { q: 'Can OrboBot help with Instagram enquiries too?', a: 'Yes. Paste or note the enquiry in your workspace and ask OrboBot to draft a reply or follow-up that your team can send on Instagram or WhatsApp.' },
      { q: 'Is it suitable for a single-doctor skin clinic?', a: 'Yes. Solo dermatologists and small clinics can use it to keep follow-ups organised without hiring extra front-desk staff.' },
      { q: 'Will it give medical advice to patients?', a: 'OrboBot drafts messages from the information your clinic provides. Clinical advice stays with your doctor, who reviews anything treatment-related before it is sent.' },
      { q: 'Can we get help setting it up?', a: 'Yes. The Founder Launch Offer gives the first 5 clients a 15-minute live setup for a one-time Rs 999, where your first follow-up workflow is set up with you.' },
    ],
  },
  {
    slug: 'interior-designers',
    nav: 'Interior Designers',
    title: 'AI Workspace for Interior Design Studios in India | OrboBot',
    description: 'OrboBot helps interior design studios in India qualify site-visit leads, follow up on quotes, and send clear client update summaries from one AI workspace.',
    h1: 'AI Workspace for Interior Design Studios',
    intro: 'Interior design studios juggle site visits, mood boards, vendor quotes, and clients who want daily updates. OrboBot gives designers and studio managers an AI workspace to qualify enquiries, follow up on proposals, and turn messy project notes into clear client updates.',
    pains: [
      { title: 'Site-visit requests are hard to qualify', pain: 'Enquiries arrive from ads and referrals with little detail, and designers spend time visiting homes that are not a fit.', how: 'OrboBot drafts a short qualification message asking about location, property type, budget range, and timeline, so you visit the right prospects first.' },
      { title: 'Quotes sit without follow-up', pain: 'A detailed quote is sent, the client goes quiet, and the studio forgets to check in.', how: 'Ask OrboBot to prepare polite follow-ups for pending quotes at 3, 7, and 14 days, each with a helpful nudge such as a material option or a question.' },
      { title: 'Client updates take evenings', pain: 'Clients ask "What is the status of my kitchen?" and writing a clear update after a long site day is tiring.', how: 'Share rough site notes or voice-note transcripts, and OrboBot turns them into a clean progress summary with completed work, next steps, and pending decisions.' },
      { title: 'Project details get scattered', pain: 'Measurements, vendor names, and client preferences live across chats and notebooks.', how: 'Keep project notes in one workspace and ask OrboBot to summarise them before meetings with clients or vendors.' },
    ],
    faqs: [
      { q: 'Can OrboBot create design concepts?', a: 'OrboBot focuses on the business side: lead qualification, quote follow-ups, summaries, and client communication. Your designers stay in charge of the creative work.' },
      { q: 'Does it work for modular kitchen or turnkey studios?', a: 'Yes. The workflows fit modular kitchen studios, turnkey interior firms, and independent designers who manage their own leads.' },
      { q: 'Can updates be written in a client-friendly tone?', a: 'Yes. Ask for a warm, professional tone, and edit the draft before sending it to the client.' },
      { q: 'How do we start?', a: 'Start free with your own AI provider key, or book the Founder Launch Offer: a 15-minute live setup for a one-time Rs 999, available to the first 5 clients.' },
    ],
  },
  {
    slug: 'real-estate-agents',
    nav: 'Real Estate Agents',
    title: 'AI Workspace for Real Estate Teams & Brokers in India | OrboBot',
    description: 'OrboBot helps Indian real estate teams and brokers qualify property leads, schedule site visits, and follow up with buyers using AI-drafted messages.',
    h1: 'AI Workspace for Real Estate Teams & Brokers',
    intro: 'Real estate brokers and channel partners in India handle leads from portals, ads, and referrals, often across many projects. Speed matters: the agent who replies first usually gets the site visit. OrboBot helps your team qualify leads quickly, schedule visits, and keep buyers engaged until they decide.',
    pains: [
      { title: 'Property leads are not qualified', pain: 'Many enquiries are for a different budget, location, or possession timeline, and agents spend hours calling them.', how: 'OrboBot drafts a quick qualification reply asking about budget, preferred location, BHK size, and buying timeline, so agents focus on serious buyers.' },
      { title: 'Site visits are hard to schedule', pain: 'Coordinating buyer availability, pickup points, and sales team slots takes many back-and-forth messages.', how: 'Ask OrboBot to draft visit confirmation messages with date, time, meeting point, and documents to carry, plus a reminder the day before.' },
      { title: 'Buyers go quiet after the visit', pain: 'After a site visit, buyers compare projects and stop responding.', how: 'OrboBot prepares follow-up messages with project highlights, payment plan summaries, or answers to common objections, ready for the agent to personalise.' },
      { title: 'Team leads lack a daily picture', pain: 'Managers do not know which leads were followed up and which were missed.', how: 'Paste the day\'s lead notes and OrboBot summarises follow-ups done, visits scheduled, and leads that still need a call.' },
    ],
    faqs: [
      { q: 'Can OrboBot work with leads from property portals?', a: 'Yes. Copy lead details into your workspace and ask OrboBot to draft the first reply or a follow-up for each lead.' },
      { q: 'Is it useful for small broker teams?', a: 'Yes. Independent brokers and small teams can use it to reply faster and keep follow-ups organised without a large back office.' },
      { q: 'Can messages mention RERA details or payment plans?', a: 'Yes. Share your approved project information, and OrboBot uses it in drafts. Your team checks every detail before sending.' },
      { q: 'What does it cost?', a: 'Start free with your own AI provider key (Free BYOK). The first 5 clients can book a 15-minute live setup with the founder for a one-time Rs 999.' },
    ],
  },
  {
    slug: 'coaching-institutes',
    nav: 'Coaching Institutes',
    title: 'AI Workspace for Coaching & Training Institutes in India | OrboBot',
    description: 'OrboBot helps coaching and training institutes in India handle admissions enquiries, send batch reminders, and share parent and student updates with AI drafts.',
    h1: 'AI Workspace for Coaching & Training Institutes',
    intro: 'Coaching and training institutes handle admissions enquiries, demo class bookings, fee reminders, and parent updates, often during peak admission season. OrboBot gives institute owners and counsellors an AI workspace to respond faster and keep students and parents informed.',
    pains: [
      { title: 'Admissions enquiries pile up', pain: 'Parents ask about courses, fees, batch timings, and results, and counsellors cannot reply to everyone quickly.', how: 'Save your course and fee details once. OrboBot drafts clear replies to admissions enquiries and follow-ups for parents who have not enrolled yet.' },
      { title: 'Batch reminders are manual', pain: 'New batch start dates, test schedules, and holiday notices are sent one by one.', how: 'Ask OrboBot to prepare batch reminder messages and announcements for each group, ready for your staff to send.' },
      { title: 'Parents want regular updates', pain: 'Parents ask about attendance, test scores, and upcoming exams.', how: 'Share attendance or test notes, and OrboBot turns them into short, respectful parent updates.' },
      { title: 'Fee follow-ups feel awkward', pain: 'Staff delay reminding parents about pending instalments.', how: 'OrboBot drafts polite fee reminder messages with due dates and payment details, so reminders go out on time and stay courteous.' },
    ],
    faqs: [
      { q: 'Is OrboBot useful outside admission season?', a: 'Yes. Institutes use it through the year for batch reminders, parent updates, fee follow-ups, and planning announcements.' },
      { q: 'Can it support skill training or language institutes?', a: 'Yes. The workflows fit exam coaching, skill and computer training, language classes, and professional certification institutes.' },
      { q: 'Can messages be drafted in regional languages?', a: 'Yes. Ask OrboBot to draft in English, Hindi, or a mix, and review the draft before sending.' },
      { q: 'How can we get started?', a: 'Start free with your own AI provider key, or book a 15-minute live setup with the founder for a one-time Rs 999. The live setup is for the first 5 clients.' },
    ],
  },
  {
    slug: 'local-agencies',
    nav: 'Digital & Marketing Agencies',
    title: 'AI Workspace for Digital & Marketing Agencies in India | OrboBot',
    description: 'OrboBot helps digital and marketing agencies in India draft client reports, handle lead intake, and manage multi-client operations from one AI workspace.',
    h1: 'AI Workspace for Digital & Marketing Agencies',
    intro: 'Small digital and marketing agencies in India manage many clients at once: social media, ads, SEO, and websites. Reporting and follow-ups eat into billable time. OrboBot gives agency owners and account managers an AI workspace to draft client reports, organise incoming leads, and keep multi-client work on track.',
    pains: [
      { title: 'Client reporting takes days', pain: 'At month end, account managers pull numbers from different dashboards and write reports late into the night.', how: 'Paste the month\'s metrics and notes, and OrboBot drafts a clear client report with highlights, results, and next month\'s plan.' },
      { title: 'Lead intake is messy', pain: 'New client enquiries arrive by WhatsApp, email, and referrals, with different details each time.', how: 'OrboBot turns raw enquiry notes into a structured lead summary with business type, services needed, budget, and suggested next step.' },
      { title: 'Multi-client ops lose track', pain: 'Deliverables across clients slip because tasks live in chats and spreadsheets.', how: 'Share your task list and OrboBot summarises what is due per client, what is overdue, and what to prioritise today.' },
      { title: 'Proposals and follow-ups are slow', pain: 'Prospects wait days for a proposal, and follow-ups are forgotten.', how: 'OrboBot drafts proposal outlines and follow-up messages based on the discovery call notes you share.' },
    ],
    faqs: [
      { q: 'Can an agency use OrboBot for several clients?', a: 'Yes. Keep notes and drafts organised per client in your workspace, and ask OrboBot to work from the details of the client you are handling.' },
      { q: 'Does OrboBot publish posts or run ads?', a: 'OrboBot helps draft reports, summaries, proposals, and messages. Your team reviews the work and publishes or sends it through your usual tools.' },
      { q: 'Can we bring our own AI provider key?', a: 'Yes. Free BYOK lets you start with your own AI provider key, so you control your AI usage.' },
      { q: 'Is there help to set up agency workflows?', a: 'Yes. The first 5 clients can book a 15-minute live setup with the founder for a one-time Rs 999.' },
    ],
  },
];

const BY_SLUG = new Map(SOLUTIONS.map((s) => [s.slug, s]));
export const solutionFor = (slug) => BY_SLUG.get(slug) || null;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonLd = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');

const LOGO = '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><defs><linearGradient id="obg" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#22D3EE"/><stop offset="1" stop-color="#818CF8"/></linearGradient></defs><rect x="2" y="2" width="32" height="32" rx="9" fill="#111215" stroke="url(#obg)" stroke-width="1.8"/><circle cx="18" cy="18" r="7.5" stroke="url(#obg)" stroke-width="1.8"/><circle cx="18" cy="18" r="3" fill="#22D3EE"/><circle cx="25.5" cy="10.5" r="2.2" fill="#25CD82"/></svg>';

const CSS = `
  :root {
    --rx-bg: #05070e; --rx-glass: rgba(15, 20, 35, 0.72); --rx-line: rgba(255,255,255,0.09);
    --rx-text: #f3f6fc; --rx-text-2: #a3adc2; --rx-text-3: #6f7a92;
    --rx-cyan: #22d3ee; --rx-indigo: #6366f1; --rx-violet: #a855f7; --rx-green: #34d399;
    --rx-font: 'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    --rx-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body.rx { margin: 0; background: var(--rx-bg); color: var(--rx-text); font-family: var(--rx-font); -webkit-font-smoothing: antialiased; overflow-x: hidden; }
  .rx a { color: inherit; }
  .rx-bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;
    background-image: radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px); background-size: 26px 26px;
    -webkit-mask-image: radial-gradient(ellipse 90% 70% at 50% 0%, #000 30%, transparent 100%); mask-image: radial-gradient(ellipse 90% 70% at 50% 0%, #000 30%, transparent 100%); }
  .rx-orb { position: absolute; border-radius: 50%; filter: blur(70px); will-change: transform, opacity; }
  .rx-orb.a { width: 620px; height: 620px; left: 50%; top: -300px; margin-left: -310px;
    background: radial-gradient(circle at 40% 45%, rgba(34,211,238,.55), rgba(99,102,241,.38) 45%, rgba(168,85,247,.22) 70%, transparent 78%);
    animation: rxBreathe 9s ease-in-out infinite; }
  .rx-orb.b { width: 420px; height: 420px; right: -140px; top: 260px;
    background: radial-gradient(circle, rgba(168,85,247,.32), rgba(99,102,241,.16) 55%, transparent 75%); animation: rxDrift 14s ease-in-out infinite; }
  .rx-orb.c { width: 380px; height: 380px; left: -160px; top: 420px;
    background: radial-gradient(circle, rgba(34,211,238,.26), transparent 72%); animation: rxDrift 16s ease-in-out infinite reverse; }
  @keyframes rxBreathe { 0%,100% { transform: scale(1); opacity: .75; } 50% { transform: scale(1.12); opacity: 1; } }
  @keyframes rxDrift { 0%,100% { transform: translate3d(0,0,0); } 50% { transform: translate3d(30px,-40px,0); } }
  .rx-wrap { position: relative; z-index: 1; width: 100%; max-width: 1180px; margin: 0 auto; padding: 0 22px; }
  .rx-nav { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 18px 0; }
  .rx-brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; font-weight: 700; font-size: 17px; letter-spacing: -0.02em; }
  .rx-brand svg { width: 30px; height: 30px; }
  .rx-nav-links { display: flex; align-items: center; gap: 22px; }
  .rx-nav-links a { color: var(--rx-text-2); font-size: 14px; text-decoration: none; transition: color .2s; }
  .rx-nav-links a:hover { color: var(--rx-text); }
  .rx-emblem { position: relative; width: 64px; height: 64px; display: inline-block; }
  .rx-emblem::before { content: ''; position: absolute; inset: -22px; border-radius: 50%;
    background: radial-gradient(circle, rgba(34,211,238,.55), rgba(99,102,241,.35) 45%, rgba(168,85,247,.18) 65%, transparent 75%); filter: blur(14px); animation: rxBreathe 5s ease-in-out infinite; }
  .rx-emblem::after { content: ''; position: absolute; inset: -10px; border-radius: 50%; border: 1px solid rgba(255,255,255,.12); border-top-color: rgba(34,211,238,.7); animation: rxSpin 7s linear infinite; }
  .rx-emblem i { position: absolute; inset: 0; border-radius: 50%;
    background: radial-gradient(circle at 32% 28%, #e0fbff 0%, #67e8f9 14%, #22d3ee 30%, #6366f1 62%, #7c3aed 86%, #2e1065 100%);
    box-shadow: inset -8px -10px 22px rgba(0,0,0,.45), inset 6px 6px 16px rgba(255,255,255,.35), 0 0 40px rgba(99,102,241,.55); }
  @keyframes rxSpin { to { transform: rotate(360deg); } }
  .rx-pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 13px; border-radius: 999px; border: 1px solid rgba(34,211,238,.28);
    background: rgba(34,211,238,.07); color: #a5f3fc; font: 500 12px/1 var(--rx-mono); letter-spacing: .02em; }
  .rx-pill i, .rx-live { width: 7px; height: 7px; border-radius: 50%; background: var(--rx-green); display: inline-block; box-shadow: 0 0 0 0 rgba(52,211,153,.6); animation: rxPulse 2s ease-out infinite; }
  @keyframes rxPulse { 0% { box-shadow: 0 0 0 0 rgba(52,211,153,.55); } 70% { box-shadow: 0 0 0 7px rgba(52,211,153,0); } 100% { box-shadow: 0 0 0 0 rgba(52,211,153,0); } }
  .rx h1, .rx h2, .rx h3 { letter-spacing: -0.03em; }
  .rx-grad { background: linear-gradient(100deg, #67e8f9 0%, #818cf8 50%, #c084fc 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .rx-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 22px; border-radius: 12px;
    font: 600 15px/1 var(--rx-font); text-decoration: none; border: 1px solid transparent; cursor: pointer; transition: transform .18s, box-shadow .18s, background .18s, border-color .18s; white-space: nowrap; }
  .rx-btn:active { transform: translateY(1px); }
  .rx-btn-primary { color: #04121a; background: linear-gradient(180deg, #67e8f9, #22d3ee 60%, #06b6d4);
    box-shadow: 0 0 0 1px rgba(34,211,238,.6), 0 10px 34px -8px rgba(34,211,238,.55), inset 0 1px 0 rgba(255,255,255,.55); }
  .rx-btn-primary:hover { box-shadow: 0 0 0 1px rgba(34,211,238,.8), 0 14px 44px -8px rgba(34,211,238,.75), inset 0 1px 0 rgba(255,255,255,.55); transform: translateY(-1px); }
  .rx-btn-ghost { color: var(--rx-text); background: rgba(255,255,255,.04); border-color: rgba(255,255,255,.12); box-shadow: inset 0 1px 0 rgba(255,255,255,.08); }
  .rx-btn-ghost:hover { background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.22); }
  .rx-glass { background: var(--rx-glass); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); border: 1px solid var(--rx-line);
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 30px 80px -40px rgba(0,0,0,.9); border-radius: 20px; }
  .rx-mono { font-family: var(--rx-mono); }
  .rx-sec { padding: 56px 0 8px; }
  .rx-sec-head { text-align: center; margin-bottom: 28px; }
  .rx-sec-head h2 { font-size: clamp(26px, 3.6vw, 40px); font-weight: 700; line-height: 1.1; margin: 12px 0 8px; }
  .rx-sec-head p { margin: 0; color: var(--rx-text-2); font-size: 16px; }
  .rx-foot { margin-top: 64px; border-top: 1px solid var(--rx-line); padding: 22px 0 30px; display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; color: var(--rx-text-3); font-size: 13px; }
  .rx-foot a { color: var(--rx-text-2); text-decoration: none; margin-left: 14px; }
  .rx-foot a:hover { color: var(--rx-text); }

  /* Live simulator */
  .sim { position: relative; border-radius: 18px; overflow: hidden; text-align: left; }
  .sim::before { content: ''; position: absolute; inset: -1px; border-radius: 19px; padding: 1px; pointer-events: none;
    background: linear-gradient(140deg, rgba(34,211,238,.55), rgba(255,255,255,.06) 35%, rgba(168,85,247,.45));
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; }
  .sim-top { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--rx-line); background: rgba(255,255,255,.02); }
  .sim-dots { display: flex; gap: 6px; }
  .sim-dots span { width: 10px; height: 10px; border-radius: 50%; background: #3a4054; }
  .sim-dots span:nth-child(1) { background: #ff5f57; } .sim-dots span:nth-child(2) { background: #febc2e; } .sim-dots span:nth-child(3) { background: #28c840; }
  .sim-title { font: 500 12px/1 var(--rx-mono); color: var(--rx-text-2); flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sim-live { display: inline-flex; align-items: center; gap: 6px; font: 500 10.5px/1 var(--rx-mono); color: var(--rx-green); letter-spacing: .08em; }
  .sim-tabs { display: flex; gap: 6px; padding: 10px 12px; border-bottom: 1px solid var(--rx-line); overflow-x: auto; scrollbar-width: none; }
  .sim-tabs::-webkit-scrollbar { display: none; }
  .sim-tab { flex: 1 0 auto; min-height: 36px; padding: 0 12px; border-radius: 9px; border: 1px solid transparent; background: transparent; color: var(--rx-text-2);
    font: 500 12.5px/1 var(--rx-font); cursor: pointer; transition: background .2s, color .2s, border-color .2s; white-space: nowrap; }
  .sim-tab:hover { color: var(--rx-text); background: rgba(255,255,255,.04); }
  .sim-tab[aria-selected="true"] { color: #e0fbff; background: rgba(34,211,238,.1); border-color: rgba(34,211,238,.35); box-shadow: inset 0 1px 0 rgba(255,255,255,.08); }
  .sim-body { padding: 16px; display: flex; flex-direction: column; gap: 12px; min-height: 372px; }
  .sim-step { opacity: 0; transform: translateY(10px) scale(.985); transition: opacity .45s ease, transform .45s cubic-bezier(.2,.8,.2,1); }
  .sim-step.on { opacity: 1; transform: none; }
  .sim-trigger { display: flex; gap: 12px; align-items: flex-start; padding: 12px 14px; border-radius: 14px; background: rgba(255,255,255,.035); border: 1px solid var(--rx-line); }
  .sim-ava { flex: none; width: 34px; height: 34px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 16px;
    background: linear-gradient(135deg, rgba(34,211,238,.25), rgba(99,102,241,.25)); border: 1px solid rgba(255,255,255,.1); }
  .sim-meta { display: flex; justify-content: space-between; gap: 8px; font: 500 11px/1.3 var(--rx-mono); color: var(--rx-text-3); margin-bottom: 5px; }
  .sim-meta b { color: #a5f3fc; font-weight: 500; }
  .sim-trigger p { margin: 0; font-size: 14px; line-height: 1.45; color: var(--rx-text); }
  .sim-think { display: flex; align-items: center; gap: 10px; padding: 4px 2px; font: 500 12px/1 var(--rx-mono); color: var(--rx-text-2); }
  .sim-mini { position: relative; width: 18px; height: 18px; border-radius: 50%; flex: none;
    background: radial-gradient(circle at 32% 28%, #e0fbff, #22d3ee 35%, #6366f1 70%, #a855f7); box-shadow: 0 0 14px rgba(99,102,241,.8); animation: rxBreathe 1.2s ease-in-out infinite; }
  .sim-typing { display: inline-flex; gap: 3px; }
  .sim-typing i { width: 5px; height: 5px; border-radius: 50%; background: #a5f3fc; animation: simDot 1s infinite; }
  .sim-typing i:nth-child(2) { animation-delay: .15s; } .sim-typing i:nth-child(3) { animation-delay: .3s; }
  @keyframes simDot { 0%,80%,100% { opacity: .25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }
  .sim-draft { border-radius: 14px; padding: 14px; background: linear-gradient(180deg, rgba(99,102,241,.12), rgba(15,20,35,.4)); border: 1px solid rgba(129,140,248,.28); }
  .sim-draft-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px; }
  .sim-draft-top .who { display: inline-flex; align-items: center; gap: 8px; font-size: 12.5px; font-weight: 600; }
  .sim-badge { font: 500 10px/1 var(--rx-mono); letter-spacing: .08em; padding: 5px 8px; border-radius: 6px; color: #fcd34d; background: rgba(251,191,36,.1); border: 1px solid rgba(251,191,36,.3); white-space: nowrap; }
  .sim-badge.ok { color: #6ee7b7; background: rgba(52,211,153,.12); border-color: rgba(52,211,153,.4); }
  .sim-text { margin: 0 0 12px; font-size: 14px; line-height: 1.5; color: #e6ebf5; min-height: 63px; }
  .sim-text .caret { display: inline-block; width: 2px; height: 1em; background: var(--rx-cyan); vertical-align: -2px; margin-left: 1px; animation: simCaret .8s steps(1) infinite; }
  @keyframes simCaret { 50% { opacity: 0; } }
  .sim-actions { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  .sim-approve { min-height: 40px; padding: 0 16px; border-radius: 10px; border: 0; cursor: pointer; font: 600 13.5px/1 var(--rx-font); color: #04121a;
    background: linear-gradient(180deg, #6ee7b7, #34d399); box-shadow: 0 8px 24px -8px rgba(52,211,153,.7), inset 0 1px 0 rgba(255,255,255,.5); transition: transform .18s, box-shadow .18s; }
  .sim-approve:hover { transform: translateY(-1px); }
  .sim-approve:disabled { cursor: default; opacity: .55; }
  .sim-edit { min-height: 40px; padding: 0 14px; border-radius: 10px; border: 1px solid var(--rx-line); background: rgba(255,255,255,.03); color: var(--rx-text-2); font: 500 13px/1 var(--rx-font); cursor: pointer; }
  .sim-done { display: none; align-items: center; gap: 8px; font: 600 13px/1 var(--rx-font); color: #6ee7b7; }
  .sim-done .tick { width: 22px; height: 22px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: rgba(52,211,153,.18); border: 1px solid rgba(52,211,153,.5); animation: simPop .45s cubic-bezier(.2,1.4,.4,1); }
  @keyframes simPop { from { transform: scale(.3); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  .sim-draft.approved { border-color: rgba(52,211,153,.5); background: linear-gradient(180deg, rgba(52,211,153,.12), rgba(15,20,35,.4)); }
  .sim-draft.approved .sim-done { display: inline-flex; }
  .sim-draft.approved .sim-approve, .sim-draft.approved .sim-edit { display: none; }

  /* Bento */
  .bento { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 16px; }
  .bx { position: relative; overflow: hidden; padding: 22px; border-radius: 20px; display: flex; flex-direction: column; gap: 16px; min-width: 0;
    background: var(--rx-glass); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); border: 1px solid var(--rx-line);
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.12); transition: border-color .25s, transform .25s; }
  .bx:hover { border-color: rgba(255,255,255,.18); transform: translateY(-2px); }
  .bx-wide { grid-column: span 4; } .bx-narrow { grid-column: span 2; } .bx-half { grid-column: span 3; }
  .bx h3 { margin: 0 0 4px; font-size: 19px; font-weight: 650; font-weight: 600; }
  .bx p { margin: 0; color: var(--rx-text-2); font-size: 14px; line-height: 1.45; }
  .bx-visual { flex: 1; display: flex; flex-direction: column; justify-content: center; min-height: 150px; }

  .dock { display: grid; grid-template-columns: 170px minmax(0,1fr); gap: 12px; }
  .dock-list { display: flex; flex-direction: column; gap: 6px; }
  .dock-bot { display: flex; align-items: center; gap: 9px; padding: 8px 10px; border-radius: 10px; background: rgba(255,255,255,.03); border: 1px solid var(--rx-line); font-size: 12.5px; font-weight: 500; }
  .dock-bot.on { background: rgba(34,211,238,.08); border-color: rgba(34,211,238,.3); }
  .dock-bot .d { width: 7px; height: 7px; border-radius: 50%; background: var(--rx-green); margin-left: auto; box-shadow: 0 0 8px rgba(52,211,153,.8); animation: rxPulse 2.2s infinite; }
  .dock-bot .ic { width: 22px; height: 22px; border-radius: 7px; display: inline-flex; align-items: center; justify-content: center; font-size: 11px;
    background: linear-gradient(135deg, rgba(34,211,238,.3), rgba(168,85,247,.3)); }
  .dock-chat { display: flex; flex-direction: column; gap: 8px; padding: 12px; border-radius: 12px; background: rgba(5,7,14,.55); border: 1px solid var(--rx-line); }
  .bub { max-width: 88%; padding: 8px 11px; border-radius: 12px; font-size: 12.5px; line-height: 1.4; }
  .bub.u { align-self: flex-end; background: rgba(99,102,241,.28); border: 1px solid rgba(129,140,248,.35); border-bottom-right-radius: 4px; }
  .bub.b { align-self: flex-start; background: rgba(255,255,255,.05); border: 1px solid var(--rx-line); border-bottom-left-radius: 4px; color: #dbe3f1; }
  .bub small { display: block; font: 500 9.5px/1 var(--rx-mono); color: #a5f3fc; margin-bottom: 4px; letter-spacing: .06em; }

  .flow { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
  .flow-node { flex: 1; min-width: 0; text-align: center; padding: 12px 6px; border-radius: 12px; background: rgba(255,255,255,.035); border: 1px solid var(--rx-line); font-size: 12px; font-weight: 500; }
  .flow-node .k { display: block; font: 500 9.5px/1 var(--rx-mono); color: var(--rx-text-3); letter-spacing: .08em; margin-bottom: 6px; }
  .flow-node.mid { border-color: rgba(34,211,238,.35); background: rgba(34,211,238,.07); }
  .flow-node.end { border-color: rgba(52,211,153,.4); background: rgba(52,211,153,.08); color: #a7f3d0; }
  .flow-arrow { color: var(--rx-text-3); font-size: 14px; flex: none; }
  .switch { margin: 14px auto 0; width: 64px; height: 34px; border-radius: 999px; background: linear-gradient(90deg, #22d3ee, #6366f1); position: relative; box-shadow: 0 0 24px rgba(99,102,241,.5), inset 0 1px 0 rgba(255,255,255,.3); }
  .switch::after { content: ''; position: absolute; top: 4px; left: 34px; width: 26px; height: 26px; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.4); animation: swKnob 3.2s ease-in-out infinite; }
  @keyframes swKnob { 0%, 35% { left: 4px; } 55%, 90% { left: 34px; } 100% { left: 4px; } }

  .tl { position: relative; display: flex; flex-direction: column; gap: 10px; padding-left: 22px; }
  .tl::before { content: ''; position: absolute; left: 6px; top: 6px; bottom: 6px; width: 2px; background: linear-gradient(180deg, #22d3ee, #6366f1, #a855f7); opacity: .6; }
  .tl-item { position: relative; display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 11px; background: rgba(255,255,255,.035); border: 1px solid var(--rx-line); font-size: 13px; }
  .tl-item::before { content: ''; position: absolute; left: -21px; top: 50%; margin-top: -5px; width: 10px; height: 10px; border-radius: 50%; background: #0b1020; border: 2px solid #22d3ee; }
  .tl-item:nth-child(2)::before { border-color: #818cf8; } .tl-item:nth-child(3)::before { border-color: #c084fc; }
  .tl-item time { font: 500 11.5px/1 var(--rx-mono); color: #a5f3fc; }
  .tl-item.now { border-color: rgba(34,211,238,.4); box-shadow: 0 0 24px -8px rgba(34,211,238,.6); }
  .tl-item .st { margin-left: auto; font: 500 9.5px/1 var(--rx-mono); color: var(--rx-text-3); letter-spacing: .06em; }

  .price-vis { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .price-chip { display: block; text-decoration: none; padding: 16px 14px; border-radius: 14px; background: rgba(255,255,255,.03); border: 1px solid var(--rx-line); }
  .price-chip b { display: block; font-size: 30px; letter-spacing: -0.03em; line-height: 1; margin-bottom: 6px; }
  .price-chip span { font: 500 11px/1.3 var(--rx-mono); color: var(--rx-text-2); letter-spacing: .04em; }
  .price-chip.glow { border-color: rgba(34,211,238,.45); background: linear-gradient(180deg, rgba(34,211,238,.1), rgba(99,102,241,.06)); box-shadow: 0 0 34px -10px rgba(34,211,238,.6), inset 0 1px 0 rgba(255,255,255,.12); }
  .price-chip.founder { border-color: rgba(168,85,247,.4); background: linear-gradient(180deg, rgba(168,85,247,.12), rgba(99,102,241,.05)); }
  .price-chip.founder:hover { border-color: rgba(168,85,247,.7); }

  @media (max-width: 960px) {
    .bento { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .bx-wide, .bx-half { grid-column: span 2; } .bx-narrow { grid-column: span 1; }
  }
  @media (max-width: 480px) {
    .sim-tabs { gap: 4px; padding: 8px; }
    .sim-tab { flex: 1 1 0; padding: 0 4px; font-size: 11.5px; }
  }
  @media (max-width: 640px) {
    .rx-wrap { padding: 0 16px; }
    .bento { grid-template-columns: minmax(0, 1fr); }
    .bx-wide, .bx-half, .bx-narrow { grid-column: span 1; }
    .dock { grid-template-columns: minmax(0,1fr); }
    .dock-list { display: grid; grid-template-columns: 1fr 1fr; }
    .rx-nav-links .hide-sm { display: none; }
    .sim-body { min-height: 0; padding: 12px; }
    .rx-orb.a { width: 460px; height: 460px; margin-left: -230px; top: -240px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .rx *, .rx *::before, .rx *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; }
  }

  .so-hero { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); gap: 44px; align-items: center; padding: 48px 0 32px; }
  .so-hero.center { grid-template-columns: minmax(0, 1fr); text-align: center; justify-items: center; padding-top: 56px; }
  .so-hero-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 18px; min-width: 0; }
  .center .so-hero-copy { align-items: center; }
  .so-crumb { color: var(--rx-text-3); font: 500 12.5px/1 var(--rx-mono); }
  .so-crumb a { color: var(--rx-text-2); text-decoration: none; }
  .so-hero h1 { margin: 0; font-size: clamp(32px, 4.4vw, 54px); line-height: 1.06; font-weight: 700; letter-spacing: -0.035em; }
  .so-hero h1 span { background: linear-gradient(100deg, #67e8f9 0%, #818cf8 50%, #c084fc 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .so-sub { margin: 0; font-size: 16.5px; line-height: 1.55; color: var(--rx-text-2); max-width: 620px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  .so-cta { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
  .so-sec { padding: 44px 0 8px; }
  .so-sec h2 { font-size: clamp(24px, 3.2vw, 36px); font-weight: 700; line-height: 1.12; margin: 0 0 22px; text-align: center; }

  .flowcard { border-radius: 20px; padding: 22px; margin-bottom: 16px; }
  .flowcard h3 { margin: 0 0 16px; font-size: 19px; font-weight: 600; display: flex; align-items: center; gap: 10px; }
  .flowcard h3 .n { font: 500 11px/1 var(--rx-mono); color: #a5f3fc; padding: 6px 8px; border-radius: 7px; background: rgba(34,211,238,.08); border: 1px solid rgba(34,211,238,.3); }
  .flow3 { display: grid; grid-template-columns: minmax(0,1fr) 28px minmax(0,1fr) 28px minmax(0,1fr); gap: 8px; align-items: stretch; }
  .fstep { position: relative; padding: 14px; border-radius: 14px; background: rgba(255,255,255,.03); border: 1px solid var(--rx-line); min-width: 0; }
  .fstep .k { display: flex; align-items: center; gap: 7px; font: 500 10.5px/1 var(--rx-mono); letter-spacing: .08em; text-transform: uppercase; color: var(--rx-text-3); margin-bottom: 9px; }
  .fstep p { margin: 0; font-size: 13.5px; line-height: 1.5; color: #d5dcea; }
  .fstep.draft { background: linear-gradient(180deg, rgba(99,102,241,.12), rgba(15,20,35,.3)); border-color: rgba(129,140,248,.32); }
  .fstep.draft .k { color: #a5f3fc; }
  .fstep.appr { background: linear-gradient(180deg, rgba(52,211,153,.1), rgba(15,20,35,.3)); border-color: rgba(52,211,153,.32); }
  .fstep.appr .k { color: #6ee7b7; }
  .farr { display: flex; align-items: center; justify-content: center; color: var(--rx-text-3); font-size: 18px; }
  .mini-orb { width: 12px; height: 12px; border-radius: 50%; display: inline-block; flex: none; background: radial-gradient(circle at 32% 28%, #e0fbff, #22d3ee 35%, #6366f1 70%, #a855f7); box-shadow: 0 0 10px rgba(99,102,241,.8); }
  .appr-btn { display: inline-flex; margin-top: 10px; font: 600 12px/1 var(--rx-font); color: #04121a; padding: 8px 11px; border-radius: 8px; background: linear-gradient(180deg, #6ee7b7, #34d399); }

  .so-faq details { border-radius: 16px; padding: 0; margin-bottom: 10px; background: var(--rx-glass); border: 1px solid var(--rx-line); box-shadow: inset 0 1px 0 rgba(255,255,255,.08); }
  .so-faq summary { cursor: pointer; font-weight: 600; font-size: 15.5px; padding: 16px 20px; list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
  .so-faq summary::-webkit-details-marker { display: none; }
  .so-faq summary::after { content: '+'; font: 400 22px/1 var(--rx-font); color: var(--rx-cyan); transition: transform .2s; }
  .so-faq details[open] summary::after { transform: rotate(45deg); }
  .so-faq details p { color: var(--rx-text-2); line-height: 1.6; margin: 0; padding: 0 20px 18px; font-size: 14.5px; }
  .so-faq-wrap { max-width: 820px; margin: 0 auto; }

  .so-band { position: relative; overflow: hidden; margin: 56px 0 8px; padding: 44px 32px; border-radius: 24px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 14px; }
  .so-band::before { content: ''; position: absolute; width: 520px; height: 300px; left: 50%; top: -170px; margin-left: -260px; border-radius: 50%; background: radial-gradient(circle, rgba(34,211,238,.35), rgba(99,102,241,.25) 45%, rgba(168,85,247,.12) 70%, transparent 78%); filter: blur(30px); animation: rxBreathe 8s ease-in-out infinite; }
  .so-band > * { position: relative; }
  .so-band h2 { font-size: clamp(26px, 3.6vw, 38px); font-weight: 700; margin: 0; }
  .so-band p { color: var(--rx-text-2); margin: 0; }
  .so-band .so-cta { justify-content: center; }
  .so-chips { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
  .so-chips a { padding: 10px 16px; border-radius: 999px; border: 1px solid var(--rx-line); background: rgba(255,255,255,.03); color: var(--rx-text-2); font-size: 14px; text-decoration: none; box-shadow: inset 0 1px 0 rgba(255,255,255,.08); }
  .so-chips a:hover { color: var(--rx-text); border-color: rgba(34,211,238,.45); }

  .ind-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  .ind { display: flex; flex-direction: column; gap: 16px; padding: 20px; border-radius: 20px; text-decoration: none; color: inherit; min-width: 0;
    background: var(--rx-glass); border: 1px solid var(--rx-line); box-shadow: inset 0 1px 0 rgba(255,255,255,.12); transition: transform .25s, border-color .25s; }
  .ind:hover { transform: translateY(-3px); border-color: rgba(34,211,238,.45); }
  .ind-vis { padding: 12px; border-radius: 14px; background: rgba(5,7,14,.55); border: 1px solid var(--rx-line); display: flex; flex-direction: column; gap: 8px; min-height: 132px; }
  .ind h3 { margin: 0 0 4px; font-size: 18px; font-weight: 600; }
  .ind .more { color: var(--rx-cyan); font-size: 13.5px; font-weight: 500; }
  .ind-top { display: flex; align-items: center; gap: 10px; }
  .ind-ic { flex: none; width: 36px; height: 36px; border-radius: 11px; display: inline-flex; align-items: center; justify-content: center; font-size: 17px; background: linear-gradient(135deg, rgba(34,211,238,.25), rgba(168,85,247,.25)); border: 1px solid rgba(255,255,255,.1); }
  .tag-ok { align-self: flex-start; font: 500 10px/1 var(--rx-mono); letter-spacing: .06em; color: #6ee7b7; padding: 5px 7px; border-radius: 6px; border: 1px solid rgba(52,211,153,.35); background: rgba(52,211,153,.08); }

  .hv { padding: 16px; border-radius: 18px; display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 480px; text-align: left; justify-self: end; }
  .hv .sim-top { margin: -16px -16px 4px; border-radius: 18px 18px 0 0; }
  .center .hv { justify-self: center; }
  @media (max-width: 900px) {
    .so-hero { grid-template-columns: minmax(0, 1fr); gap: 28px; padding-top: 28px; }
    .hv { justify-self: stretch; max-width: none; }
    .ind-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .flow3 { grid-template-columns: minmax(0, 1fr); }
    .farr { transform: rotate(90deg); height: 18px; }
  }
  @media (max-width: 600px) { .ind-grid { grid-template-columns: minmax(0, 1fr); } .so-cta .rx-btn { width: 100%; white-space: normal; text-align: center; } .so-band { padding: 36px 18px; } }
`;

function layout({ title, description, canonical, ld, body }) {
  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:site_name" content="OrboBot">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="https://orbobot-ai.vercel.app/og-image.png">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#05070e">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/theme.css">
<link rel="stylesheet" href="/orbobot-ui.css">
<style>${CSS}</style>
<script type="application/ld+json">${jsonLd(ld)}</script>
</head>
<body class="rx">
<div class="rx-bg" aria-hidden="true"><div class="rx-orb a"></div><div class="rx-orb b"></div><div class="rx-orb c"></div></div>
<div class="rx-wrap">
  <header class="rx-nav">
    <a class="rx-brand" href="/" aria-label="OrboBot home">${LOGO}<span>OrboBot</span></a>
    <nav class="rx-nav-links" aria-label="Main">
      <a class="hide-sm" href="/solutions">Solutions</a>
      <a class="hide-sm" href="/founder">Founder Offer</a>
      <a href="https://orbobot-ai.vercel.app">Open OrboBot</a>
    </nav>
  </header>
<main>
${body}
</main>
  <footer class="rx-foot">
    <span>&copy; 2026 OrboBot</span>
    <span><a href="/solutions">Solutions</a><a href="/founder">Founder Offer</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></span>
  </footer>
</div>
</body>
</html>
`;
}

const ctaButtons = () => `<div class="so-cta">
      <a class="rx-btn rx-btn-primary" href="/">Start Free Workspace -&gt;</a>
      <a class="rx-btn rx-btn-ghost" href="/founder">Founder Offer: Free BYOK + Rs 999 Live Setup -&gt;</a>
    </div>`;

const band = () => `<section class="so-band rx-glass" aria-label="Get started with OrboBot">
    <span class="rx-emblem" aria-hidden="true"><i></i></span>
    <h2>Start free. Or get set up live.</h2>
    <p>Free BYOK with your own AI key. Live setup for the first 5 clients.</p>
    ${ctaButtons()}
  </section>`;

const softwareLd = (name, description, url) => ({
  '@type': 'SoftwareApplication',
  name,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description,
  url,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR', description: 'Free BYOK: start free with your own AI provider key' },
  publisher: { '@type': 'Organization', name: 'OrboBot', url: SITE + '/' },
});
const faqLd = (faqs) => ({ '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });

const HUB_FAQS = [
  { q: 'Which businesses is OrboBot built for?', a: 'OrboBot is built for Indian small and medium businesses such as dental clinics, skin and hair clinics, interior design studios, real estate teams, coaching institutes, and digital agencies.' },
  { q: 'Does OrboBot send messages without approval?', a: 'OrboBot drafts replies, reminders, follow-ups, and summaries. Your team reviews and approves what goes out.' },
  { q: 'Can I start for free?', a: 'Yes. Free BYOK lets you start free with your own AI provider key. The first 5 clients can also book a 15-minute live setup with the founder for a one-time Rs 999.' },
];

const ICON = { 'dental-clinics': '&#129463;', 'skin-hair-clinics': '&#10024;', 'interior-designers': '&#128719;&#65039;', 'real-estate-agents': '&#127968;', 'coaching-institutes': '&#127891;', 'local-agencies': '&#128200;' };
const firstSentence = (t) => { const i = t.indexOf('. '); return i > 0 ? t.slice(0, i + 1) : t; };

const previewCard = (label, trigger, draft) => `<div class="hv rx-glass" aria-hidden="true">
      <div class="sim-top"><div class="sim-dots"><span></span><span></span><span></span></div><span class="sim-title">orbobot / ${esc(label)}</span><span class="sim-live"><i class="rx-live"></i> LIVE</span></div>
      <div class="sim-trigger"><span class="sim-ava">&#128172;</span><div style="flex:1;min-width:0;"><div class="sim-meta"><b>Trigger</b><span>Today</span></div><p>${esc(trigger)}</p></div></div>
      <div class="sim-draft"><div class="sim-draft-top"><span class="who"><span class="mini-orb"></span> OrboBot draft</span><span class="sim-badge">DRAFT READY</span></div><p class="sim-text" style="min-height:0;">${esc(draft)}</p><div class="sim-actions"><span class="sim-approve" style="display:inline-flex;align-items:center;">Approve &amp; Send</span></div></div>
    </div>`;

export function renderSolutionsIndex() {
  const canonical = SITE + '/solutions';
  const title = 'OrboBot Solutions: AI Workspace for Indian Clinics, Studios & Agencies';
  const description = 'Explore OrboBot solutions for dental clinics, skin and hair clinics, interior designers, real estate agents, coaching institutes, and digital agencies in India.';
  const cards = SOLUTIONS.map((s) => {
    const p = s.pains[0];
    return `<a class="ind" href="/solutions/${s.slug}">
        <div class="ind-vis">
          <div class="bub u">${esc(p.title)}</div>
          <div class="bub b"><small>ORBOBOT DRAFT</small>${esc(firstSentence(p.how))}</div>
          <span class="tag-ok">&#10003; YOU APPROVE</span>
        </div>
        <div class="ind-top"><span class="ind-ic" aria-hidden="true">${ICON[s.slug] || '&#9678;'}</span><div><h3>${esc(s.nav)}</h3><span class="more">See the ${esc(s.nav)} solution -&gt;</span></div></div>
      </a>`;
  }).join('\n      ');
  const body = `  <section class="so-hero center">
    <div class="so-hero-copy">
      <span class="rx-emblem" aria-hidden="true"><i></i></span>
      <span class="rx-pill"><i></i> Solutions by industry</span>
      <h1>AI workspace solutions for <span>Indian small businesses</span></h1>
      <p class="so-sub">Pick your industry. See OrboBot draft the replies your team approves.</p>
      ${ctaButtons()}
    </div>
    ${previewCard('workflows', 'Is there a slot tomorrow evening?', 'Yes! We have 5:30 PM and 6:15 PM open tomorrow. Which works for you?')}
  </section>

  <section class="so-sec" aria-label="Solutions by industry">
    <h2>Choose your industry</h2>
    <div class="ind-grid">
      ${cards}
    </div>
  </section>

  <section class="so-sec so-faq" aria-label="Frequently asked questions">
    <h2>Questions</h2>
    <div class="so-faq-wrap">
    ${HUB_FAQS.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n    ')}
    </div>
  </section>

  ${band()}
`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    softwareLd('OrboBot', description, canonical),
    faqLd(HUB_FAQS),
    { '@type': 'ItemList', itemListElement: SOLUTIONS.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.h1, url: `${SITE}/solutions/${s.slug}` })) },
  ] };
  return layout({ title, description, canonical, ld, body });
}

export function renderSolutionPage(slug) {
  const s = solutionFor(slug);
  if (!s) return null;
  const canonical = `${SITE}/solutions/${s.slug}`;
  const pains = s.pains.map((p, i) => `<article class="flowcard rx-glass so-pain">
        <h3><span class="n">0${i + 1}</span>${esc(p.title)}</h3>
        <div class="flow3">
          <div class="fstep"><span class="k">Trigger</span><p>${esc(p.pain)}</p></div>
          <div class="farr" aria-hidden="true">&rarr;</div>
          <div class="fstep draft"><span class="k"><span class="mini-orb"></span>OrboBot Draft</span><span class="k how" style="margin-top:-4px;">How OrboBot helps</span><p>${esc(p.how)}</p></div>
          <div class="farr" aria-hidden="true">&rarr;</div>
          <div class="fstep appr"><span class="k">Your Approval</span><p>Your team reviews, edits if needed, and approves before anything is sent.</p><span class="appr-btn">Approve &amp; Send</span></div>
        </div>
      </article>`).join('\n      ');
  const siblings = SOLUTIONS.filter((o) => o.slug !== s.slug).map((o) => `<a href="/solutions/${o.slug}">${esc(o.nav)}</a>`).join('\n      ');
  const first = s.pains[0];
  const body = `  <section class="so-hero">
    <div class="so-hero-copy">
      <div class="so-crumb"><a href="/">Home</a> / <a href="/solutions">Solutions</a> / ${esc(s.nav)}</div>
      <span class="rx-pill"><i></i> ${esc(s.nav)} &middot; Free BYOK</span>
      <h1>${esc(s.h1)}</h1>
      <p class="so-sub">${esc(s.intro)}</p>
      ${ctaButtons()}
    </div>
    ${previewCard(s.slug, first.title, firstSentence(first.how))}
  </section>

  <section class="so-sec" aria-label="Workflows">
    <h2>Trigger. Draft. Your approval.</h2>
    <div>
      ${pains}
    </div>
  </section>

  <section class="so-sec so-faq" aria-label="Frequently asked questions">
    <h2>Questions</h2>
    <div class="so-faq-wrap">
    ${s.faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n    ')}
    </div>
  </section>

  <section class="so-sec" aria-label="Other solutions">
    <h2>Other OrboBot solutions</h2>
    <div class="so-chips">
      ${siblings}
      <a href="/solutions">All solutions</a>
    </div>
  </section>

  ${band()}
`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    softwareLd(`OrboBot for ${s.nav}`, s.description, canonical),
    faqLd(s.faqs),
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Solutions', item: SITE + '/solutions' },
      { '@type': 'ListItem', position: 3, name: s.nav, item: canonical },
    ] },
  ] };
  return layout({ title: s.title, description: s.description, canonical, ld, body });
}

export function sitemapXml() {
  const urls = [
    [SITE + '/', '1.0'],
    [SITE + '/founder', '0.9'],
    [SITE + '/solutions', '0.9'],
    ...SOLUTIONS.map((s) => [`${SITE}/solutions/${s.slug}`, '0.8']),
  ];
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(([loc, pr]) => `  <url><loc>${loc}</loc><lastmod>${LASTMOD}</lastmod><priority>${pr}</priority></url>`).join('\n') +
    '\n</urlset>\n';
}

export function robotsTxt() {
  return `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`;
}

// Returns { status, body, type } for a solutions, sitemap or robots path, or null when the path is not one of these.
export function solutionsResponse(pathname) {
  let p = String(pathname || '/');
  while (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  if (p === '/sitemap.xml') return { status: 200, body: sitemapXml(), type: 'application/xml; charset=utf-8' };
  if (p === '/robots.txt') return { status: 200, body: robotsTxt(), type: 'text/plain; charset=utf-8' };
  if (p === '/solutions' || p === '/solutions.html') return { status: 200, body: renderSolutionsIndex(), type: 'text/html; charset=utf-8' };
  const m = /^\/solutions\/([a-z0-9-]{1,60})(?:\.html)?$/.exec(p);
  if (m) {
    const html = renderSolutionPage(m[1]);
    return html ? { status: 200, body: html, type: 'text/html; charset=utf-8' } : { status: 404, body: null, type: null };
  }
  return null;
}
