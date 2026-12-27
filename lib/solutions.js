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
  body { background: var(--ob-bg); color: var(--ob-text); }
  .so-glow { position: absolute; inset: 0 0 auto 0; height: 620px; pointer-events: none; z-index: 0;
    background: radial-gradient(600px 320px at 50% -40px, rgba(34,211,238,.16), transparent 70%), radial-gradient(520px 300px at 80% 120px, rgba(129,140,248,.12), transparent 70%); }
  main { position: relative; z-index: 1; }
  .so-nav { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 18px 0; }
  .so-nav-links { display: flex; gap: 18px; align-items: center; flex-wrap: wrap; }
  .so-link { color: var(--ob-text-2); font-size: 14.5px; text-decoration: none; border-bottom: 1px solid var(--ob-border-strong); padding-bottom: 2px; }
  .so-link:hover { color: var(--ob-text); }
  .so-hero { padding: 48px 0 28px; display: flex; flex-direction: column; align-items: flex-start; }
  .so-crumb { color: var(--ob-text-3); font-size: 13.5px; margin-bottom: 18px; }
  .so-crumb a { color: var(--ob-text-2); text-decoration: none; }
  .so-pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px; border: 1px solid rgba(34,211,238,.28);
    background: var(--ob-cyan-soft); color: var(--ob-cyan); font-size: 13px; font-weight: 500; margin-bottom: 20px; }
  .so-pill i { width: 7px; height: 7px; border-radius: 50%; background: var(--ob-emerald); display: inline-block; }
  .so-hero h1 { font: 700 clamp(32px, 5.4vw, 54px)/1.08 var(--ob-display); letter-spacing: -0.035em; margin: 0 0 18px; max-width: 900px; }
  .so-hero h1 span { background: linear-gradient(90deg, #22D3EE, #818CF8); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .so-sub { font-size: clamp(16px, 2vw, 18.5px); line-height: 1.65; color: var(--ob-text-2); max-width: 760px; margin: 0 0 28px; }
  .so-cta { display: flex; gap: 14px; align-items: center; flex-wrap: wrap; }
  .so-sec { padding: 28px 0; }
  .so-sec h2 { font: 600 clamp(22px, 3vw, 30px)/1.2 var(--ob-display); letter-spacing: -0.02em; margin: 0 0 8px; }
  .so-sec > p.lead { color: var(--ob-text-2); margin: 0 0 22px; max-width: 720px; line-height: 1.6; }
  .so-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  .so-grid.two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .so-card { display: block; background: var(--ob-card); border: 1px solid var(--ob-border); border-radius: var(--ob-r-lg); padding: 24px; color: inherit; text-decoration: none; }
  a.so-card:hover { border-color: rgba(34,211,238,.4); }
  .so-card h3 { font: 600 17px/1.3 var(--ob-display); margin: 0 0 8px; letter-spacing: -0.01em; }
  .so-card p { margin: 0; color: var(--ob-text-2); font-size: 14.5px; line-height: 1.6; }
  .so-card .more { display: inline-block; margin-top: 14px; color: var(--ob-cyan); font-size: 14px; font-weight: 500; }
  .so-pain .lbl { display: inline-block; font-size: 12px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--ob-text-3); margin: 14px 0 4px; }
  .so-pain .lbl.how { color: var(--ob-cyan); }
  .so-faq details { background: var(--ob-card); border: 1px solid var(--ob-border); border-radius: var(--ob-r-lg); padding: 16px 20px; margin-bottom: 10px; }
  .so-faq summary { cursor: pointer; font-weight: 600; font-size: 15.5px; }
  .so-faq details p { color: var(--ob-text-2); line-height: 1.65; margin: 10px 0 0; }
  .so-band { margin: 28px 0 48px; padding: 32px; border-radius: var(--ob-r-lg); border: 1px solid rgba(34,211,238,.25);
    background: linear-gradient(135deg, rgba(34,211,238,.08), rgba(129,140,248,.08)); }
  .so-band h2 { font: 600 clamp(22px, 3vw, 28px)/1.2 var(--ob-display); margin: 0 0 10px; }
  .so-band p { color: var(--ob-text-2); margin: 0 0 20px; line-height: 1.6; }
  .so-chips { display: flex; flex-wrap: wrap; gap: 10px; }
  .so-chips a { padding: 8px 14px; border-radius: 999px; border: 1px solid var(--ob-border); background: var(--ob-surface); color: var(--ob-text-2); font-size: 14px; text-decoration: none; }
  .so-chips a:hover { color: var(--ob-text); border-color: rgba(34,211,238,.4); }
  .so-foot { border-top: 1px solid var(--ob-border); padding: 22px 0 30px; display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; color: var(--ob-text-3); font-size: 13px; }
  .so-foot a { color: var(--ob-text-2); text-decoration: none; }
  @media (max-width: 860px) { .so-grid, .so-grid.two { grid-template-columns: 1fr; } .so-band { padding: 24px; } }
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
<meta name="theme-color" content="#040405">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/theme.css">
<link rel="stylesheet" href="/orbobot-ui.css">
<style>${CSS}</style>
<script type="application/ld+json">${jsonLd(ld)}</script>
</head>
<body>
<div class="so-glow" aria-hidden="true"></div>
<main class="ob-wrap">
  <header class="so-nav">
    <a class="ob-brand" href="/" aria-label="OrboBot home">${LOGO}<span>OrboBot</span></a>
    <nav class="so-nav-links" aria-label="Main">
      <a class="so-link" href="/solutions">Solutions</a>
      <a class="so-link" href="/founder">Founder Offer</a>
      <a class="so-link" href="https://orbobot-ai.vercel.app">Open OrboBot</a>
    </nav>
  </header>
${body}
  <footer class="so-foot">
    <span>&copy; 2026 OrboBot</span>
    <span><a href="/solutions">Solutions</a> &#183; <a href="/founder">Founder Offer</a> &#183; <a href="/privacy">Privacy</a> &#183; <a href="/terms">Terms</a></span>
  </footer>
</main>
</body>
</html>
`;
}

const ctaButtons = () => `<div class="so-cta">
      <a class="ob-btn ob-btn-primary ob-btn-lg" href="/">Start Free Workspace -&gt;</a>
      <a class="ob-btn ob-btn-secondary ob-btn-lg" href="/founder">Founder Offer: Free BYOK + Rs 999 Live Setup -&gt;</a>
    </div>`;

const band = () => `<section class="so-band" aria-label="Get started with OrboBot">
    <h2>Start free, or get set up live in 15 minutes</h2>
    <p>Start your OrboBot workspace free with your own AI provider key (Free BYOK). The first 5 clients can also book a 15-minute live setup with the founder for a one-time &#8377;999, paid by UPI.</p>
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

export function renderSolutionsIndex() {
  const canonical = SITE + '/solutions';
  const title = 'OrboBot Solutions: AI Workspace for Indian Clinics, Studios & Agencies';
  const description = 'Explore OrboBot solutions for dental clinics, skin and hair clinics, interior designers, real estate agents, coaching institutes, and digital agencies in India.';
  const cards = SOLUTIONS.map((s) => `<a class="so-card" href="/solutions/${s.slug}">
        <h3>${esc(s.h1)}</h3>
        <p>${esc(s.description)}</p>
        <span class="more">See the ${esc(s.nav)} solution -&gt;</span>
      </a>`).join('\n      ');
  const body = `  <section class="so-hero">
    <div class="so-pill"><i></i> Solutions by industry</div>
    <h1>AI workspace solutions for <span>Indian small businesses</span></h1>
    <p class="so-sub">OrboBot helps teams reply faster, follow up on time, and keep daily operations organised. Pick your industry to see the everyday problems OrboBot helps with and how each workflow fits your business.</p>
    ${ctaButtons()}
  </section>

  <section class="so-sec" aria-label="Solutions by industry">
    <h2>Choose your industry</h2>
    <p class="lead">Six practical playbooks for follow-ups, reminders, lead handling, and client updates.</p>
    <div class="so-grid">
      ${cards}
    </div>
  </section>

  <section class="so-sec so-faq" aria-label="Frequently asked questions">
    <h2>Frequently asked questions</h2>
    <p class="lead">Common questions about using OrboBot across industries.</p>
    ${HUB_FAQS.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n    ')}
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
  const pains = s.pains.map((p) => `<article class="so-card so-pain">
        <h3>${esc(p.title)}</h3>
        <span class="lbl">The problem</span>
        <p>${esc(p.pain)}</p>
        <span class="lbl how">How OrboBot helps</span>
        <p>${esc(p.how)}</p>
      </article>`).join('\n      ');
  const siblings = SOLUTIONS.filter((o) => o.slug !== s.slug).map((o) => `<a href="/solutions/${o.slug}">${esc(o.nav)}</a>`).join('\n      ');
  const body = `  <section class="so-hero">
    <div class="so-crumb"><a href="/">Home</a> / <a href="/solutions">Solutions</a> / ${esc(s.nav)}</div>
    <div class="so-pill"><i></i> ${esc(s.nav)}</div>
    <h1>${esc(s.h1)}</h1>
    <p class="so-sub">${esc(s.intro)}</p>
    ${ctaButtons()}
  </section>

  <section class="so-sec" aria-label="Workflows">
    <h2>Everyday workflows OrboBot helps with</h2>
    <p class="lead">Real situations teams like yours deal with every week, and how OrboBot fits in.</p>
    <div class="so-grid two">
      ${pains}
    </div>
  </section>

  <section class="so-sec so-faq" aria-label="Frequently asked questions">
    <h2>Frequently asked questions</h2>
    <p class="lead">Questions from ${esc(s.nav.toLowerCase())} teams before they start.</p>
    ${s.faqs.map((f) => `<details open><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n    ')}
  </section>

  <section class="so-sec" aria-label="Other solutions">
    <h2>Other OrboBot solutions</h2>
    <p class="lead">See how OrboBot fits other Indian businesses, or browse <a class="so-link" href="/solutions">all solutions</a>.</p>
    <div class="so-chips">
      ${siblings}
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
