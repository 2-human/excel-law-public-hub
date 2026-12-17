/* Excel Law Firm proposal and showcase. Every word in the hub lives here.
 * House rules: North Star voice (no em dashes, no exclamation points, American spelling); "help" and "pursue", never
 * "guarantee", "enforce" or "stop paying"; the reference client is never named; demo records are invented (example.com, 555). */
(function () {
  var D = window.HUB_DATA = window.HUB_DATA || {};

  D.nav = [
    { id: 'proposal', sec: 'Proposal', items: [
      { label: 'Overview', route: '/proposal' },
      { label: 'Where you are today', route: '/situation' },
      { label: 'Why HubSpot', route: '/why-hubspot' },
      { label: 'What we would build', route: '/scope' },
      { label: 'Next steps', route: '/next-steps' }
    ] },
    { id: 'north-star', sec: 'North Star', items: [
      { label: 'About North Star', route: '/about' },
      { label: 'Who leads the work', route: '/lead' },
      { label: 'Debt-defense track record', route: '/track-record' }
    ] },
    { id: 'showcase', sec: 'Showcase', items: [
      { label: 'Introduction', route: '/showcase' },
      { label: 'Every status, in order', route: '/statuses' },
      { label: 'Client: sued over a card', route: '/journey/sued' },
      { label: 'Client: collectors calling', route: '/journey/collectors' },
      { label: 'Client: inside the portal', route: '/journey/portal' },
      { label: 'Client portal screens', route: '/portal-screens' },
      { label: 'Intake team', route: '/journey/intake' },
      { label: 'Attorney', route: '/journey/attorney' },
      { label: 'Negotiator', route: '/journey/negotiator' },
      { label: 'Client service', route: '/journey/service' },
      { label: 'How the money moves', route: '/journey/money' },
      { label: 'Managing partner and marketing', route: '/journey/management' }
    ] }
  ];

  /* screenshots that are phone-sized */
  D.shots = { w04_lp_sued_phone: { phone: true } };

  D.pages = {
    '/proposal': {
      eyebrow: 'Proposal for Excel Law Firm · December 2026',
      title: 'One system for every person who <em>reaches out</em>, from the first click to a settled account',
      lede: 'Excel Law Firm already does the hard part: real attorneys, in every state, defending people who are being pursued for debt. What is missing is the system around that work. This proposal shows how HubSpot can carry it, and the showcase shows it running.',
      body: '<div class="xl-grid">' +
        '<div class="xl-card"><span class="xl-tag">01</span><h3>Where you are today</h3><p>A strong offer that the website hides, no way to see where a lead came from, and a client login that goes nowhere.</p></div>' +
        '<div class="xl-card"><span class="xl-tag">02</span><h3>Why HubSpot</h3><p>Website, forms, chat, CRM, case records, automation, service and reporting on one platform, so nothing is lost between teams.</p></div>' +
        '<div class="xl-card"><span class="xl-tag">03</span><h3>What we would build</h3><p>The build in the showcase, set up for your firm in phases: capture, intake, program, litigation, service, reporting.</p></div>' +
        '<div class="xl-card"><span class="xl-tag">04</span><h3>The showcase</h3><p>A step-by-step walk through a working HubSpot account, from the view of your clients and of each team at the firm.</p></div>' +
        '</div><div class="xl-prose"><p>We are North Star Communications. Throughout 2026 we have run marketing, landing pages, ads and lead handling for another US consumer debt-defense law firm, so we know this work from the inside: the answer deadline that cannot slip, the caller who is frightened and wants a person, the attorney whose time has to go to cases, not data entry.</p><p>We built the showcase account before asking for your time. Everything in it can be clicked, and everything in it is invented except your public website content and your attorneys\' public names.</p></div>',
      next: [['/situation', 'Start with where you are today'], ['/showcase', 'Jump to the showcase']]
    },

    '/situation': {
      eyebrow: 'Proposal · 01',
      title: 'Where you are today',
      lede: 'We looked at excel.law and at the public records of online ads on December 15, 2026. This is what anyone on the outside can see, so it is a starting point for a conversation, not a verdict.',
      body: '<div class="xl-prose"><h2>What is strong</h2><ul>' +
        '<li>You are a law firm, not a debt settlement company. If a creditor sues a client over a debt in the program, your attorneys defend the case at no extra attorneys\' fees in the trial court. Most companies that advertise debt relief cannot offer that.</li>' +
        '<li>Thirty attorneys, and every client works with an attorney licensed in their own state, in all 50 states.</li>' +
        '<li>More than 1,000 cases taken to court against creditors since 2006, and an A+ rating with the Better Business Bureau.</li>' +
        '<li>A clear starting point: the quote form is for people with $7,500 or more of credit card and other unsecured debt.</li></ul>' +
        '<h2>What is holding it back</h2><p>None of these is a legal problem. They are about how people find the firm, how they reach it, and what the firm can learn from each new client.</p></div>' +
        '<table class="xl-table"><thead><tr><th>What we saw</th><th>Why it matters</th></tr></thead><tbody>' +
        '<tr><td>The website does not record where visitors come from.</td><td>You cannot tell whether a new client found you through Google, a referral or an ad, so it is hard to know where your money is best spent.</td></tr>' +
        '<tr><td>The same phone number appears everywhere.</td><td>When someone calls, nobody can tell which ad or page made them pick up the phone. Calls are often your best leads.</td></tr>' +
        '<tr><td>The contact form asks only for a name and contact details.</td><td>Your intake team starts every call without knowing the person\'s situation: sued, wages garnished or just behind on cards.</td></tr>' +
        '<tr><td>There is no page for each situation. That your attorneys defend lawsuits is mentioned in the third paragraph of the program page.</td><td>Someone who was just served with a lawsuit lands on a general debt relief page and may not see that you help with exactly that.</td></tr>' +
        '<tr><td>There is no chat, no way to book a call and no confirmation page after the form.</td><td>People who reach out in the evening or on a weekend wait for an answer, and many call another firm.</td></tr>' +
        '<tr><td>The "Client Login" link goes nowhere.</td><td>The site promises clients an online account they cannot open.</td></tr>' +
        '<tr><td>The blog was last updated in April 2025.</td><td>People who search for help with a lawsuit from a specific creditor find other firms\' articles.</td></tr>' +
        '<tr><td>Excel Law runs no Google or Facebook ads.</td><td>Its parent firm, The Law Firm of Higbee &amp; Associates, already advertises its RecordGone record-clearing service on Google, with a separate phone number for each state so it can see which ads bring calls. The same approach could work for debt relief, and the firm already knows how to run it.</td></tr>' +
        '<tr><td>Pages about text messages were added to the site on December 14.</td><td>Texting clients looks planned. It needs a record of each person\'s permission to be texted, and a system to send the texts from.</td></tr>' +
        '</tbody></table>' +
        '<div class="xl-prose"><p>None of this is unusual. It is what a firm looks like when the legal work has grown faster than the tools around it.</p></div>',
      next: [['/why-hubspot', 'Why HubSpot']]
    },

    '/why-hubspot': {
      eyebrow: 'Proposal · 02',
      title: 'Why HubSpot is a <em>turnkey</em> fit for a debt-defense firm',
      lede: 'A debt-defense practice is a chain: ad, page, form or call, intake, consultation, enrollment, debts, lawsuits, settlements, service. Most firms run each link in a different tool. HubSpot runs the whole chain in one place.',
      body: '<div class="xl-grid">' +
        '<div class="xl-card"><span class="xl-tag">Website</span><h3>Pages, forms and chat on one platform</h3><p>Landing pages by situation, a multi-step form that asks the right questions, a chat bot that qualifies after hours, and a blog your attorneys write for. Every visit is tied to the person who later calls.</p></div>' +
        '<div class="xl-card"><span class="xl-tag">CRM</span><h3>Records shaped like your practice</h3><p>Custom objects for Debts, Lawsuits and Settlements, linked to the client and the enrollment. An attorney sees the case; a negotiator sees the accounts.</p></div>' +
        '<div class="xl-card"><span class="xl-tag">Automation</span><h3>The deadline cannot slip</h3><p>When a lawsuit\'s served date is entered, HubSpot works out the answer deadline, assigns the attorney and escalates before it is too late. Calls update lead status on their own.</p></div>' +
        '<div class="xl-card"><span class="xl-tag">Service</span><h3>Clients are looked after, not just enrolled</h3><p>A help desk for client questions, settlement approvals by email, and a client portal that shows each client their own debts and settlements.</p></div>' +
        '<div class="xl-card"><span class="xl-tag">Reporting</span><h3>Know what produces clients</h3><p>Dashboards for acquisition, intake, program, litigation and service, emailed each morning. Spend follows the sources that sign clients, not the ones that send clicks.</p></div>' +
        '<div class="xl-card"><span class="xl-tag">One vendor</span><h3>Less to maintain</h3><p>One login, one contract, one support line. No glue between a website builder, a form tool, a chat tool, a CRM and a reporting tool.</p></div>' +
        '</div><div class="xl-prose"><h2>Why "turnkey"</h2><p>Everything in the showcase is standard HubSpot, configured, not custom software. Your team learns one tool, HubSpot keeps it current, and the setup can grow with the firm (a Spanish site, more states, more practice areas) without a rebuild.</p>' +
        '<h2>What to know before deciding</h2><ul>' +
        '<li>The full build uses HubSpot Enterprise (custom objects, the client portal, lead scoring, custom code). A Professional setup is possible with fewer features; we mark Enterprise-only items in the scope.</li>' +
        '<li>HubSpot lists debt collection and forgiveness among restricted uses for its own SMS. We would confirm your eligibility with HubSpot before relying on it, or connect a texting tool.</li>' +
        '<li>Your attorney-advertising and state disclosures stay as your team sets them; we build them into every template.</li></ul></div>',
      next: [['/scope', 'What we would build']]
    },

    '/scope': {
      eyebrow: 'Proposal · 03',
      title: 'What we would build',
      lede: 'The same build as the showcase, moved to your HubSpot account and fitted to your team, in six phases. Each phase ends with something your team uses on Monday.',
      body: '<table class="xl-table"><thead><tr><th>Phase</th><th>What you get</th><th>Who uses it</th></tr></thead><tbody>' +
        '<tr><td><b>1. Foundations</b></td><td>Account setup, users and teams for intake, attorneys, negotiators and client service; Debt, Lawsuit and Settlement records <span class="xl-badge">Enterprise</span>; program and lawsuit pipelines; import of current clients</td><td>Everyone</td></tr>' +
        '<tr><td><b>2. Capture</b></td><td>Website on HubSpot with your brand and content; landing pages for sued, collectors calling and wage garnishment; multi-step form with the $7,500 line and TCPA consent; source tracking; thank-you page; creditor pages for search</td><td>Prospective clients, marketing</td></tr>' +
        '<tr><td><b>3. Intake</b></td><td>Chat bot with office-hours routing; round-robin assignment; call outcomes that set lead status; qualification and lead score <span class="xl-badge">Enterprise</span>; consultation booking with the right attorney</td><td>Intake team</td></tr>' +
        '<tr><td><b>4. Program and litigation</b></td><td>Enrollment tasks; one record per debt; settlement approvals by email; answer-deadline calculation and escalations <span class="xl-badge">Enterprise</span></td><td>Negotiators, attorneys</td></tr>' +
        '<tr><td><b>5. Service</b></td><td>Help desk and ticket pipeline; client portal showing each client\'s own debts and settlements <span class="xl-badge">Enterprise</span>; knowledge articles from your blog</td><td>Client service, clients</td></tr>' +
        '<tr><td><b>6. Reporting and growth</b></td><td>Five dashboards with daily email; ad accounts connected; Google and Meta campaigns by situation; a testing routine for pages and ads</td><td>Managing partner, marketing</td></tr>' +
        '</tbody></table>' +
        '<div class="xl-prose"><p>We work in short cycles: build, put in front of real people, measure, keep what works. Your team sees each piece in the account as it is built, the same way you can see the showcase now.</p></div>',
      next: [['/next-steps', 'Next steps'], ['/showcase', 'See it in the showcase']]
    },

    '/next-steps': {
      eyebrow: 'Proposal · 04',
      title: 'Next steps',
      lede: 'A short path from this page to a system your team uses.',
      body: '<table class="xl-table"><tbody>' +
        '<tr><td><b>1. Walkthrough</b></td><td>A 45-minute call: we walk the showcase with your intake lead, a supervising attorney and whoever owns marketing. You tell us where it does not match how you work.</td></tr>' +
        '<tr><td><b>2. Scope and price</b></td><td>We confirm the phases, HubSpot edition and seats you need, and send a fixed price per phase.</td></tr>' +
        '<tr><td><b>3. Phase 1 starts</b></td><td>Foundations in your account, with your current clients imported. Most of the showcase setup moves over as it is.</td></tr>' +
        '</tbody></table>' +
        '<div class="xl-prose"><p>Questions we will ask on the call: how leads reach you today, who answers the phone after hours, how answer deadlines are tracked now, and which number of clients per month would make the next year a good one.</p></div>',
      next: [['/about', 'About North Star']]
    },

    '/about': {
      eyebrow: 'North Star Communications',
      title: 'We close the gap between what an organization is and <em>how it communicates</em>',
      lede: 'North Star Communications is a communications and revenue-development agency, founded in 2019. We work with organizations at the moments when communications become consequential.',
      body: '<div class="xl-prose"><h2>What we do</h2></div><div class="xl-grid">' +
        '<div class="xl-card"><h3>Brand Works</h3><p>Develop and refresh the brand to stay relevant and visible.</p></div>' +
        '<div class="xl-card"><h3>Community Connect</h3><p>Socialize the brand and values in the spaces audiences already gather.</p></div>' +
        '<div class="xl-card"><h3>Attention Grab</h3><p>Get eyeballs on what matters and build clout.</p></div>' +
        '<div class="xl-card"><h3>RevDev</h3><p>Develop and sustain healthy revenue streams. This proposal is RevDev work.</p></div>' +
        '<div class="xl-card"><h3>IRL</h3><p>Get people into the room where it happens.</p></div></div>' +
        '<div class="xl-prose"><h2>How we work</h2><p>Four tracks run in parallel through every engagement: Discovery, Delivery, Validation and Integration. We treat assumptions about a market as hypotheses, build from reusable parts so testing is affordable, and call nothing a winner until the evidence clears a bar.</p>' +
        '<h2>What we value</h2><ul><li><b>Human First.</b> Technology is a tool that brings people closer together, not a substitute for real relationship. For a debt-defense firm, that means a frightened caller reaches a person quickly.</li>' +
        '<li><b>Zero Distance.</b> The best communications disappear: no friction, no noise, value flowing in both directions.</li>' +
        '<li><b>Sustainable Growth.</b> Growth that matches capacity, compounds over time and feeds itself.</li>' +
        '<li><b>Resilient Outcomes.</b> Work designed to hold up when markets shift and plans change.</li></ul>' +
        '<h2>HubSpot</h2><p>We have implemented HubSpot directly on client accounts for years, and in December 2026 we began joining the HubSpot Solutions Partner Program. As a partner, the work for your firm is backed by HubSpot\'s partner team and tools, including a full Enterprise sandbox for testing changes before they reach your live account.</p></div>',
      next: [['/lead', 'Who leads the work'], ['/track-record', 'Debt-defense track record']]
    },

    '/lead': {
      eyebrow: 'North Star Communications',
      title: 'Miloš Milosavljević',
      lede: 'Owner of North Star Communications, and the person who built the showcase account. Product and marketing operations background, with a focus on systems that shorten the distance between a business and the people it serves.',
      body: '<div class="xl-prose"><h2>HubSpot certifications</h2></div>' +
        '<table class="xl-table"><thead><tr><th>Certification</th><th>Issued by</th></tr></thead><tbody>' +
        '<tr><td>HubSpot Sales Software</td><td>HubSpot Academy</td></tr>' +
        '<tr><td>Inbound</td><td>HubSpot Academy</td></tr>' +
        '<tr><td>Inbound Marketing</td><td>HubSpot Academy</td></tr>' +
        '<tr><td>Inbound Sales</td><td>HubSpot Academy</td></tr>' +
        '<tr><td>Content Marketing</td><td>HubSpot Academy</td></tr>' +
        '</tbody></table>' +
        '<div class="xl-prose"><p>HubSpot Solutions Partner Program: application in progress, December 2026.</p></div>',
      next: [['/track-record', 'Debt-defense track record']]
    },

    '/track-record': {
      eyebrow: 'North Star Communications',
      title: 'We already do this work for a US consumer <em>debt-defense</em> law firm',
      lede: 'Throughout 2026 we have run marketing and lead handling for another national consumer debt-defense law firm.',
      body: '<div class="xl-grid">' +
        '<div class="xl-card"><span class="xl-tag">Discovery</span><h3>Seven situations, seven directions</h3><p>We mapped the market into distinct situations (sued, harassment, garnishment, medical, payday, credit card and more), each with its own language and urgency, and tested which ones produced clients.</p></div>' +
        '<div class="xl-card"><span class="xl-tag">Landing pages</span><h3>A cluster of pages by situation</h3><p>More than 28 landing-page variants built from shared components, each with alternative heroes, a claims bar and one FAQ, plus a microsite of service pages with its own menu.</p></div>' +
        '<div class="xl-card"><span class="xl-tag">Ads</span><h3>Google, Meta and Nextdoor</h3><p>More than 36 ad-copy variations, weekly search-term reviews, a phone number per ad group, Meta instant forms, and a retargeting ladder with its own creative.</p></div>' +
        '<div class="xl-card"><span class="xl-tag">Conversion</span><h3>Chat and testing</h3><p>An intake chat bot on the landing pages and a follow-up bot on the thank-you page; split tests on pages and heroes, read only after a minimum number of conversions.</p></div>' +
        '<div class="xl-card"><span class="xl-tag">Organic</span><h3>Four platforms, every week</h3><p>A posting program across Facebook, Instagram, LinkedIn and Nextdoor with a creative per post, tracked short links, a daily neighborhood feed scan and AI explainer videos.</p></div>' +
        '<div class="xl-card"><span class="xl-tag">Operations</span><h3>CRM, reporting and a shared hub</h3><p>A map of their CRM, a daily performance report, a move to a new CRM platform, and a marketing hub where the firm reviews and approves every asset.</p></div>' +
        '</div><div class="xl-prose"><p>What carries over to Excel Law: the situations, the page structure, the testing discipline and the rules we keep for legal advertising copy (we help and pursue; we never promise outcomes).</p></div>',
      next: [['/showcase', 'Go to the showcase']]
    },

    '/portal-screens': {
      eyebrow: 'Showcase · Client portal',
      title: 'The client portal, screen by screen',
      lede: 'What a client sees from the moment they sign in, on a computer and on a phone, including signing an offer and opening a request.',
      body: '<div class="xl-prose"><p>These are the screens of the client portal exactly as they render in HubSpot: the sign-in pages from the live test site, and the signed-in pages rendered by HubSpot for our invented client, Renata Cho, from her own records. Scroll inside each window.</p></div>' +
        '<div class="xl-prose"><h2>1. Signing in</h2><p>The link in the client\'s invitation email, or the Client portal link on the website, opens this page. It carries the firm\'s look, gives the client service number for anyone stuck, and offers a one-time sign-in link by email instead of a password.</p></div>' +
        '<div class="xl-pair">' +
        '<figure class="xl-browser"><div class="xl-browser__bar"><i></i><i></i><i></i><span>Client portal · Excel Law Firm</span></div>' +
        '<div class="xl-browser__view" style="max-height:560px"><img loading="lazy" src="assets/shots/q01_signin.jpg" alt="Sign-in page on a computer"></div></figure>' +
        '<figure class="xl-phone"><div class="xl-phone__view"><img loading="lazy" src="assets/shots/q01_signin_phone.jpg" alt="On a phone"></div><figcaption>On a phone</figcaption></figure>' +
        '</div>' +
        '<div class="xl-prose"><h2>2. Forgotten password</h2><p>One field and one button. HubSpot emails a link to choose a new password; the page that opens from it uses the same look.</p></div>' +
        '<div class="xl-pair">' +
        '<figure class="xl-browser"><div class="xl-browser__bar"><i></i><i></i><i></i><span>Client portal · Excel Law Firm</span></div>' +
        '<div class="xl-browser__view" style="max-height:560px"><img loading="lazy" src="assets/shots/q02_reset.jpg" alt="Reset password page on a computer"></div></figure>' +
        '<figure class="xl-phone"><div class="xl-phone__view"><img loading="lazy" src="assets/shots/q02_reset_phone.jpg" alt="On a phone"></div><figcaption>On a phone</figcaption></figure>' +
        '</div>' +
        '<div class="xl-prose"><h2>3. Signed in, on a computer</h2><p>The whole page as Renata sees it, top to bottom: the offer waiting for her signature, her program at a glance, her five cards, both settlements, every deposit and creditor payment, eighteen documents, her two requests and how to reach the team. Each figure is read live from her HubSpot records when the page loads.</p></div>' +
        '<figure class="xl-browser"><div class="xl-browser__bar"><i></i><i></i><i></i><span>Client portal · Excel Law Firm</span></div>' +
        '<div class="xl-browser__view" style="max-height:720px"><img loading="lazy" src="assets/shots/q03_portal_full.jpg" alt="Client portal signed in, full page"></div></figure>' +
        '<div class="xl-prose"><h2>4. Signed in, on a phone</h2><p>Most clients will check the portal on a phone. Tables turn into cards, the section buttons wrap, and the phone numbers call with one tap.</p></div>' +
        '<div class="xl-phones">' +
        '<figure class="xl-phone"><div class="xl-phone__view"><img loading="lazy" src="assets/shots/q04_phone_1.jpg" alt="Top: the offer waiting"></div><figcaption>Top: the offer waiting</figcaption></figure>' +
        '<figure class="xl-phone"><div class="xl-phone__view"><img loading="lazy" src="assets/shots/q04_phone_2.jpg" alt="Program at a glance"></div><figcaption>Program at a glance</figcaption></figure>' +
        '<figure class="xl-phone"><div class="xl-phone__view"><img loading="lazy" src="assets/shots/q04_phone_3.jpg" alt="Her five cards"></div><figcaption>Her five cards</figcaption></figure>' +
        '<figure class="xl-phone"><div class="xl-phone__view"><img loading="lazy" src="assets/shots/q04_phone_4.jpg" alt="Settlements and payments"></div><figcaption>Settlements and payments</figcaption></figure>' +
        '<figure class="xl-phone"><div class="xl-phone__view"><img loading="lazy" src="assets/shots/q04_phone_5.jpg" alt="Documents"></div><figcaption>Documents</figcaption></figure>' +
        '<figure class="xl-phone"><div class="xl-phone__view"><img loading="lazy" src="assets/shots/q04_phone_6.jpg" alt="Requests and help"></div><figcaption>Requests and help</figcaption></figure>' +
        '</div>' +
        '<div class="xl-prose"><h2>5. Signing an offer</h2><p>"Review and sign the offer" opens the terms right in the portal: who it is with, what she pays, the plan and the deadline, with the full letter one tap away. She ticks that she approves it and types her name, which works as her signature. The name has to match her account.</p></div>' +
        '<figure class="xl-browser"><div class="xl-browser__bar"><i></i><i></i><i></i><span>Client portal · Excel Law Firm</span></div>' +
        '<div class="xl-browser__view"><img loading="lazy" src="assets/shots/r01_sign.jpg" alt="Signing the Discover offer in the portal"></div></figure>' +
        '<div class="xl-prose"><p>The moment she signs, the offer card turns green and the Discover account reads "Signed, being confirmed". Her negotiator gets a high-priority task, due the next business day, to confirm the offer with the creditor. Only then does the settlement become Approved, so the portal never shows a deal as final before it is.</p></div>' +
        '<div class="xl-pair">' +
        '<figure class="xl-browser"><div class="xl-browser__bar"><i></i><i></i><i></i><span>Client portal · Excel Law Firm</span></div>' +
        '<div class="xl-browser__view"><img loading="lazy" src="assets/shots/r04_signed.jpg" alt="After signing: the offer card and the Discover account"></div></figure>' +
        '<figure class="xl-phone"><div class="xl-phone__view"><img loading="lazy" src="assets/shots/r06_signed_phone.jpg" alt="After signing, on a phone"></div><figcaption>After signing, on a phone</figcaption></figure>' +
        '</div>' +
        '<div class="xl-prose"><h2>6. Opening a request</h2><p>A collector calls again, a phone number changes, a document is missing: she picks the topic, writes what happened and sends it. HubSpot opens a help desk ticket for her client service team, named by the topic and assigned to her owner. The portal lists it straight away with "We received your request" until the team writes her an update.</p></div>' +
        '<div class="xl-pair">' +
        '<figure class="xl-browser"><div class="xl-browser__bar"><i></i><i></i><i></i><span>Client portal · Excel Law Firm</span></div>' +
        '<div class="xl-browser__view"><img loading="lazy" src="assets/shots/r02_request.jpg" alt="Opening a new request"></div></figure>' +
        '<figure class="xl-phone"><div class="xl-phone__view"><img loading="lazy" src="assets/shots/r07_request_phone.jpg" alt="The request form on a phone"></div><figcaption>The request form on a phone</figcaption></figure>' +
        '</div>' +
        '<figure class="xl-browser"><div class="xl-browser__bar"><i></i><i></i><i></i><span>Client portal · Excel Law Firm</span></div>' +
        '<div class="xl-browser__view"><img loading="lazy" src="assets/shots/r03_request_sent.jpg" alt="The confirmation after sending"></div></figure>' +
        '<figure class="xl-browser"><div class="xl-browser__bar"><i></i><i></i><i></i><span>Client portal · Excel Law Firm</span></div>' +
        '<div class="xl-browser__view"><img loading="lazy" src="assets/shots/r05_requests_after.jpg" alt="The new request in her list"></div></figure>' +
        '<div class="xl-prose"><h2>What works today, and what comes next</h2><ul>' +
        '<li><b>Built and tested in the test account:</b> the members-only page, the four sign-in pages, signing an offer and opening a request. Both were sent as Renata: her signature landed on her record, her negotiator got the task, and her request became a help desk ticket. Two workflows do this, and neither sends an email.</li>' +
        '<li><b>Needs one setting before clients can sign in:</b> HubSpot sends the invitation email only from a connected email domain, so the firm\'s domain has to be connected first. Until then the signed-in pages are shown through HubSpot\'s own preview of the client.</li>' +
        '<li><b>A choice for the firm:</b> the typed-name signature is a simple approval that the negotiator confirms. If the firm wants a signing service with an audit certificate for settlement letters, it can replace this one step without changing the rest of the portal.</li></ul></div>',
      next: [['/journey/portal', 'Read the story behind these screens'], ['/showcase', 'All journeys']]
    },

    '/showcase': {
      eyebrow: 'Showcase',
      title: 'A detailed walk through a <em>real</em> HubSpot buildout',
      lede: 'This is not a mockup. We built a complete HubSpot Enterprise account for Excel Law Firm, based on your website and on what we know about debt-defense work and how a firm like yours runs.',
      body: '<div class="xl-prose"><p>The account has your website on HubSpot (with your content and your attorneys as blog authors), the forms and chat that capture leads, records for debts, lawsuits and settlements, the automation between them, a help desk, and five dashboards. To make it feel lived in, we filled it with about 150 invented people at every stage, from a first visit to a settled account, and ran real visits and chats through the live site.</p>' +
        '<p>Each journey below follows one person through the setup, step by step: a short explanation of what happens and a screenshot of where it happens. Three journeys are from the client\'s side. The rest are from the side of the people at the firm who serve them.</p>' +
        '<p><b>About the data.</b> Every client, phone number and email in the screenshots is invented (example.com addresses, 555 numbers). Your attorneys appear by their public names as owners of cases and authors of articles. No email or text message went to a real person.</p></div>' +
        '<div class="xl-prose"><h2>Clients</h2></div><div class="xl-grid">' +
        '<a class="xl-card" href="#/journey/sued"><span class="xl-tag">Client</span><h3>Sued over a credit card</h3><p>From a Google search on the day the papers arrive to an answered lawsuit and settled accounts.</p></a>' +
        '<a class="xl-card" href="#/journey/collectors"><span class="xl-tag">Client</span><h3>Collectors calling</h3><p>From an article read late at night to a conversation with intake the next morning.</p></a>' +
        '<a class="xl-card" href="#/journey/portal"><span class="xl-tag">Client</span><h3>Inside the client portal</h3><p>Seven months into her program: what a client sees when she signs in.</p></a>' +
        '<a class="xl-card" href="#/portal-screens"><span class="xl-tag">Client</span><h3>Client portal screens</h3><p>Every screen of the portal on a computer and a phone, from sign-in to signing an offer and opening a request.</p></a></div>' +
        '<div class="xl-prose"><h2>The firm</h2></div><div class="xl-grid">' +
        '<a class="xl-card" href="#/journey/intake"><span class="xl-tag">Team</span><h3>Intake team</h3><p>New leads, calls, qualification and consultations.</p></a>' +
        '<a class="xl-card" href="#/journey/attorney"><span class="xl-tag">Team</span><h3>Attorney</h3><p>Lawsuits, answer deadlines and escalations.</p></a>' +
        '<a class="xl-card" href="#/journey/negotiator"><span class="xl-tag">Team</span><h3>Negotiator</h3><p>Debts, offers, client approvals and payment plans.</p></a>' +
        '<a class="xl-card" href="#/journey/service"><span class="xl-tag">Team</span><h3>Client service</h3><p>Questions, tickets and the client portal.</p></a>' +
        '<a class="xl-card" href="#/journey/management"><span class="xl-tag">Team</span><h3>Managing partner and marketing</h3><p>Dashboards, automation, pages, chat and content.</p></a></div>' +
        '<div class="xl-prose"><h2>End to end</h2></div><div class="xl-grid">' +
        '<a class="xl-card" href="#/statuses"><span class="xl-tag">Overview</span><h3>Every status, in order</h3><p>All 17 stages a person passes through, from a new lead to a resolved request, on one bar you can click through.</p></a>' +
        '<a class="xl-card" href="#/journey/money"><span class="xl-tag">Overview</span><h3>How the money moves</h3><p>The quote, monthly deposits, settlement payments and the fee invoice, followed through one client\'s program.</p></a></div>',
      next: [['/journey/sued', 'Start with the first journey']]
    }
  };

  /* end-to-end status tour: every stage of the firm's three pipelines, counts as of 17 Dec 2026 */
  D.tours = {
    '/statuses': {
      eyebrow: 'Showcase · End to end',
      title: 'Every status, <em>in order</em>',
      labels: { stage: 'stage', means: 'What it means', enters: 'How a record gets here', next: 'What happens next', client: 'What the client sees', owner: 'Who owns it', count: 'In the demo today', example: 'Example:', prev: '← Previous', nextStage: 'Next stage →', bar: 'Every stage, in order', key: 'Dashed circles are closing stages: a record that reaches one leaves that pipeline. The number under each name is how many records sit there in the demo today.' },
      lede: 'A person who reaches out passes through three pipelines: as a lead with intake, as an enrollment once the firm sends an agreement, and as a client with questions for client service. Click any stage to see what it means, what moves a record there, what happens next, and an example from the demo.',
      bands: [
        { label: 'Lead', object: 'Leads · Excel.Law intake', unit: 'lead', units: 'leads', stages: [
          { name: 'New', count: 6, means: 'Someone has asked for help, by form, chat or phone, and no one at the firm has spoken to them yet.', enters: 'Created when the form is submitted, a chat is handed to intake or a call is logged. A workflow creates the lead at New and links it to the contact. (On in the demo for the form, chat, Meta and SMS; calls start it once a calling line is connected at launch.) The lead score and the qualification workflow run at once and read the debt total and situation from the form.', next: 'The lead goes to an intake specialist with a task to call within five minutes. If no one answers, the follow-up runs: a second call on day 1, an email on day 3 and a last call on day 5. (Built; turned on at launch.)', owner: 'Intake team', shot: 'st01_lead_new', where: 'HubSpot › Leads › a new lead, not yet spoken to' },
          { name: 'Contacted', count: 6, means: 'Intake has spoken with the person or had a reply, and is learning about their debts.', enters: 'Intake moves it after a connected call, a chat or an email reply. Calls, chats and emails all log on the record.', next: 'Intake confirms the debt total, the type of debt and whether anyone has been sued, then moves it on or closes it.', owner: 'Intake specialist', shot: 'st02_lead_contacted', where: 'HubSpot › Leads › a lead intake has spoken with' },
          { name: 'Qualified', count: 4, means: 'The person fits the program: at least $7,500 of unsecured debt and a situation the firm can help with.', enters: 'The qualification workflow marks the contact qualified from the debt total; intake confirms it on the call. (On in the demo.)', next: 'Intake offers a consultation and books it from the shared intake calendar.', owner: 'Intake specialist', shot: 'st03_lead_qualified', where: 'HubSpot › Leads › a lead that fits the program' },
          { name: 'Consult booked', count: 4, means: 'A consultation is on the calendar.', enters: 'Intake books the meeting; it is logged on the contact with its time and owner.', next: 'At the consultation the firm explains the program and, if the person wants to go ahead, prepares the estimate.', owner: 'Intake specialist', shot: 'st04_lead_consult', where: 'HubSpot › Leads › a lead with a consultation booked' },
          { name: 'Proposal sent', count: 3, means: 'The person has the program estimate and the agreement to review.', enters: 'Intake creates the enrollment, sends the estimate as a quote, and sends the program agreement for signature. The enrollment starts at "Program agreement sent".', next: 'Intake follows up until the agreement is signed or the person decides not to go ahead.', owner: 'Intake specialist', shot: 'st05_lead_proposal', where: 'HubSpot › Leads › a lead reviewing the estimate and agreement' },
          { name: 'Enrolled', count: 12, end: true, means: 'The person signed and is now a client. The lead is closed as won.', enters: 'Intake closes the lead when the enrollment reaches Signed.', next: 'The work carries on in the enrollment pipeline below.', owner: 'Intake, handing over to the negotiation team', shot: 'st06_lead_enrolled', where: 'HubSpot › Leads › a lead closed as won' },
          { name: 'Not qualified', count: 3, end: true, means: 'The program is not the right fit, usually because the debt is under $7,500 or is secured.', enters: 'The qualification workflow sets the contact as below the minimum and sends a referral email with other options. (On in the demo.) Intake can also close a lead here after a call; HubSpot asks for a closing reason before it saves.', next: 'Nothing further from intake. The contact stays on file, so a later inquiry starts with the full history.', owner: 'Intake team', shot: 'st07_lead_notqualified', where: 'HubSpot › Leads › a lead closed as not a fit' },
          { name: 'Lost', count: 2, end: true, means: 'The person stopped responding or chose another route.', enters: 'Intake closes the lead after the follow-up runs out. HubSpot asks for a closing reason before it saves.', next: 'The intake dashboard shows closed leads by reason and source, month by month, so marketing can see which channels bring people who go quiet.', owner: 'Intake team', shot: 'st08_lead_lost', where: 'HubSpot › Leads › a lead closed as lost' }
        ] },
        { label: 'Enrollment', object: 'Deals · Program enrollment', unit: 'enrollment', units: 'enrollments', stages: [
          { name: 'Program agreement sent', count: 10, means: 'The agreement and the estimate are with the person, waiting for a signature.', enters: 'Created by intake from the lead at "Proposal sent", with the enrolled debt as the amount.', next: 'Signature moves it to Signed. The forecast counts it at 40%.', owner: 'Intake specialist', shot: 'st09_deal_sent', where: 'HubSpot › Deals › an enrollment waiting for signature' },
          { name: 'Signed', count: 5, means: 'The client has signed the program agreement.', enters: 'Moved when the signed agreement comes back.', next: 'The enrollment workflow sets up the case: a task to send each creditor a letter of representation within two business days, one record per enrolled debt, the contact marked as a client and given portal access. (Built; turned on at launch.)', client: 'A welcome and a sign-in to the client portal.', owner: 'Negotiation team', shot: 'st10_deal_signed', where: 'HubSpot › Deals › a signed enrollment' },
          { name: 'First deposit', count: 4, means: 'The first monthly deposit has cleared into the client\'s dedicated account.', enters: 'Moved when the first deposit is recorded as cleared.', next: 'Negotiators start work on the accounts once enough has been saved for a first offer.', client: 'The deposit appears in the portal under Payments.', owner: 'Negotiation team', shot: 'st11_deal_deposit', where: 'HubSpot › Deals › an enrollment with its first deposit in' },
          { name: 'Active', count: 27, end: true, means: 'The program is running: deposits each month, accounts in negotiation, settlements being paid.', enters: 'Moved once deposits are regular. The enrollment counts as won.', next: 'Each debt moves through negotiation and settlement on its own record. A fee invoice is raised for each settlement once its first payment is made.', client: 'The whole program in the portal: cards, settlements, deposits, documents and requests.', owner: 'Negotiation team and client service', shot: 'st12_deal_active', where: 'HubSpot › Deals › an active enrollment' },
          { name: 'Did not enroll', count: 4, end: true, means: 'The person did not sign, or cancelled before the first deposit.', enters: 'Intake closes it and must pick a reason, so the dashboard can show why people did not go ahead.', next: 'Counted in the intake dashboard as a lost enrollment, by source and reason.', owner: 'Intake specialist', shot: 'st13_deal_lost', where: 'HubSpot › Deals › an enrollment that did not go ahead' }
        ] },
        { label: 'Client service', object: 'Tickets · Client service', unit: 'request', units: 'requests', stages: [
          { name: 'New', count: 8, means: 'A client has asked something and no one has picked it up yet.', enters: 'Created from a portal request (automatic, on in the demo), or from an email, chat or call that client service turns into a ticket. The client\'s records come attached.', next: 'Client service picks it up, answers or works on it, and writes a short update for the client.', client: 'The request appears as "New".', owner: 'Client service', shot: 'st14_ticket_new', where: 'HubSpot › Help desk › a new request' },
          { name: 'Waiting on client', count: 3, means: 'The firm needs something from the client: a document, a date, an answer.', enters: 'Client service moves it after asking.', next: 'When the client replies, the ticket moves back into work.', client: 'The request shows "Waiting for you", with what is needed.', owner: 'Client service', shot: 'st15_ticket_client', where: 'HubSpot › Help desk › a request waiting on the client' },
          { name: 'Waiting on creditor', count: 6, means: 'The firm has written to a creditor, collector or court and is waiting to hear back.', enters: 'Client service or a negotiator moves it after contacting the other side.', next: 'When the reply comes in, the ticket is updated and resolved or moved back to the client.', client: 'The request shows "We are on it".', owner: 'Client service with the negotiation team', shot: 'st16_ticket_creditor', where: 'HubSpot › Help desk › a request waiting on a creditor' },
          { name: 'Resolved', count: 9, end: true, means: 'The question is answered or the problem is dealt with.', enters: 'Client service resolves it with a closing update for the client.', next: 'The client service dashboard shows requests by type and the average time to resolve each type.', client: 'The request shows "Resolved" with the final update.', owner: 'Client service', shot: 'st17_ticket_resolved', where: 'HubSpot › Help desk › a resolved request' }
        ] }
      ],
      next: [['/journey/sued', 'Follow one client through it'], ['/journey/money', 'See how the money moves']]
    }
  };

  D.journeys = {
    '/journey/sued': {
      eyebrow: 'Showcase · Client journey',
      title: 'Sued over a credit card',
      lede: 'The most urgent person who will ever contact the firm: papers in hand, a deadline running, and no idea who to call.',
      persona: { initials: 'ZL', name: 'Zack Lindqvist, Nevada (invented)', about: 'Owes about $24,000 across six accounts. A debt buyer has just served him with a lawsuit.', goal: 'Wants to know if he can still respond, and whether someone will stand next to him in court.' },
      steps: [
        { title: 'He searches Google the evening he is served', text: 'He types something like "sued by LVNV what do I do". A search ad written for exactly that situation appears, speaking to the deadline, not to debt relief in general.', where: 'Google Ads, ad group "Sued"', ad: { label: 'Sponsored', url: 'excel.law › sued', headline: 'Sued for Credit Card Debt? | Respond Before Your Deadline', desc: 'A law firm, not a settlement company. Free consultation with an attorney licensed in your state. Since 2006.' } },
        { title: 'He lands on a page made for people who were just sued', text: 'No menu to wander off into, one clear form, the deadline message first, and the firm\'s claims in a bar under the fold. The phone number on the page is the Google number, so his call can be traced to this ad.', where: 'HubSpot landing page /lp/sued-credit-card-debt', shot: 'w02_lp_sued' },
        { title: 'Most people arrive on a phone', text: 'The same page on a phone puts the first form question in the first screen. Tapping the number calls the firm directly.', where: 'Same page, 390 px wide', shot: 'w04_lp_sued_phone' },
        { title: 'A form that asks the right questions, in the right order', text: 'First his total debt on a slider (the program starts at $7,500), then his situation (sued, garnishment, collectors calling), then his contact details with SMS consent. Short steps feel easy; the answers tell intake what to expect before they call.', where: 'Multi-step form, three steps', shot: 'w05_form_step' },
        { title: 'The thank-you page tells him what happens next', text: 'It repeats what he told us, explains that an intake specialist will call shortly, and keeps the phone number from his ad. If he wants to talk now, a chat opens on its own a few seconds later.', where: 'HubSpot page /thank-you with a follow-up chat bot', shot: 'w07_phone_source' },
        { title: 'HubSpot creates his record with everything intake needs', text: 'His answers, his source and campaign, a lead score and a qualification result are saved the moment he submits, and workflows tidy his phone number and state code. Months later, the record also carries a summary of his whole case that HubSpot writes from the activity, so anyone who opens it is up to speed in seconds.', where: 'HubSpot › Contacts › Zack Lindqvist', shot: 'a06_contact' },
        { title: 'Intake calls him within minutes and books a consultation', text: 'Each call is logged with an outcome ("Qualified, consultation booked"), and the outcome sets his lead status on its own. The consultation is with the attorney who covers Nevada.', where: 'Contact record › Activities', shot: 'a07_activity' },
        { title: 'He enrolls in the program', text: 'His enrollment is a deal in the program pipeline. Moving it to Signed creates the letter-of-representation task, opens one record per debt and gives him access to the client portal.', where: 'HubSpot › Deals › Program pipeline', shot: 'a08_deal' },
        { title: 'Each of his debts is tracked on its own', text: 'Creditor, current owner, balance and status for every account, linked to him and to his enrollment. Negotiators work from these records, not from spreadsheets.', where: 'HubSpot › Debts (custom object)', shot: 'a09_debt' },
        { title: 'The lawsuit has a deadline nobody can miss', text: 'When the served date is entered, HubSpot works out the answer deadline, assigns his attorney and schedules reminders and an escalation before it falls due. His case ended dismissed.', where: 'HubSpot › Lawsuits (custom object)', shot: 'a10_lawsuit' },
        { title: 'Settlements come to him for approval', text: 'Each offer is a settlement record. When it is sent to him he gets an approval email; once he approves, the negotiator is tasked to confirm the agreement and set up payments, and the debt is marked settled.', where: 'HubSpot › Settlements (custom object)', shot: 'a11_settlement' },
        { title: 'He can see his own case online', text: 'The client portal replaces the "Client Login" link that goes nowhere today. Clients sign in to see their own debts and settlements, straight from the same records.', where: 'HubSpot memberships page /client-portal', shot: 'p01_overview' },
        { title: 'When he has a question, it becomes a ticket', text: 'A question about a payment date goes to client service as a ticket with his records attached, so whoever answers sees the whole case.', where: 'HubSpot › Help desk', shot: 'a12_ticket' }
      ],
      next: [['/journey/collectors', 'Next journey: collectors calling']]
    },

    '/journey/collectors': {
      eyebrow: 'Showcase · Client journey',
      title: 'Collectors calling',
      lede: 'Not sued yet, but the calls are constant. She is researching at night, and she is not ready to phone anyone.',
      persona: { initials: 'RC', name: 'Renata Cho, Georgia (invented)', about: 'About $16,500 on cards. Collectors call her at work several times a week.', goal: 'Wants the calls to stop and wants to understand her rights before she talks to anyone.' },
      steps: [
        { title: 'She arrives from Facebook, or from an article', text: 'A Facebook ad about collector calls brings her to a page made for that situation: tell them you have a lawyer, know your rights under the FDCPA. Its phone number is the Facebook number.', where: 'HubSpot landing page /lp/collectors-calling', shot: 'w03_lp_collectors' },
        { title: 'The blog answers her questions in plain language', text: 'Articles written by the firm\'s attorneys, with their names and photos, answer the exact questions she types into Google. Every article ends with a way to reach the firm.', where: 'HubSpot blog, author pages per attorney', shot: 'w09_article' },
        { title: 'A chat offers to help, without a phone call', text: 'After she scrolls a little, a chat opens. It asks her situation, total debt, state, name, phone and email, one question at a time. It never opens on the thank-you page or after she has used the form.', where: 'HubSpot chatflow "Intake bot"', shot: 'b02_chat' },
        { title: 'The whole conversation is kept on her record', text: 'Every message, from the bot\'s first question to her answers, is saved on her contact record. When a person takes over, the chat is assigned round robin to whoever on the intake team is available; after hours she is told when the office opens and gets the number to call.', where: 'Contact record › Activities › Live chat', shot: 'b03_inbox' },
        { title: 'Her answers are already on her record', text: 'The bot writes every answer to her contact record, marks the lead channel as chat and runs the same qualification as the form. Intake calls her in the morning knowing her situation.', where: 'HubSpot › Contacts › Renata Cho', shot: 'b04_contact' }
      ],
      next: [['/journey/portal', 'Next: inside her client portal']]
    },

    '/journey/portal': {
      eyebrow: 'Showcase · Client journey',
      title: 'Inside the client portal',
      lede: 'Seven months after that first chat, the same client signs in to see where her program stands. Everything on the page is read live from her HubSpot records.',
      persona: { initials: 'RC', name: 'Renata Cho, Georgia (invented)', about: 'Five credit cards, $31,400 in all. Deposits $468 a month into a program account in her name, month 7 of 36.', goal: 'Wants to know what has been settled, what is next, and whether anything needs her.' },
      steps: [
        { title: 'The first thing she sees is what needs her', text: 'A settlement offer from Discover is waiting for her signature, with the amount, the payment plan and the date it expires. Below it: total enrolled debt, the balance in her program account, what she has saved on settled accounts so far, and her next deposit. Each figure is worked out from her own records when the page loads.', where: 'HubSpot members-only page /client-portal, signed in as the client', shot: 'p01_overview' },
        { title: 'Every card, who holds it now, and where it stands', text: 'Capital One is settled and being paid off. Discover has an offer waiting. Chase is in negotiation, and Citi has been sold to a collection agency, which the portal names so a call from them is no surprise. Settlements show the percentage, the plan and whether she has approved them.', where: 'Debts and Settlements (custom objects)', shot: 'p02_debts' },
        { title: 'Every deposit and every payment to a creditor', text: 'Her monthly deposits and the Capital One installments in one list, newest first. The August deposit that bounced and cleared on retry is there too, so the record matches her bank statement.', where: 'Program payments (custom object)', shot: 'p03_payments' },
        { title: 'Her documents, grouped the way she thinks of them', text: 'Signed agreements, settlement letters, the letters the firm sent each creditor and monthly statements, each with a status. Eighteen in all, each stored once in HubSpot and linked to the card it concerns.', where: 'Client documents (custom object) with files in HubSpot', shot: 'p04_documents' },
        { title: 'Nothing is agreed until she signs', text: 'The offer letter sets out the balance, the 45% settlement, six payments and what she saves, and says plainly that she can decline. "Review and sign the offer" on the portal opens this letter.', where: 'Sample PDF generated for the demo', shot: 'p05_offer_pdf' },
        { title: 'Her questions become requests she can follow', text: 'When a collector kept calling her at work, client service opened a ticket and asked the collector in writing to contact the firm instead. She sees a short update written for her, marked "We are on it" until it is resolved, with the number to call if it happens again.', where: 'Tickets in the client service help desk', shot: 'p06_requests' },
        { title: 'Behind the portal: every message on one record', text: 'Monthly statements, payment confirmations, the offer email and her text replies are all logged on her contact record, next to her program deal and open tasks for the negotiator. Whoever she talks to sees the same history she does.', where: 'HubSpot › Contacts › Renata Cho › Emails', shot: 'p07_emails' }
      ],
      next: [['/portal-screens', 'See every portal screen'], ['/journey/intake', 'Next: the intake team']]
    },

    '/journey/intake': {
      eyebrow: 'Showcase · The firm',
      title: 'Intake team',
      lede: 'Intake turns a frightened stranger into a client, usually in one or two calls. Speed matters more than anything else here.',
      persona: { initials: 'IN', name: 'Intake specialist', about: 'Answers new leads from forms, chat and calls, qualifies them and books consultations.', goal: 'Call every new lead within minutes and spend no time on data entry.' },
      steps: [
        { title: 'One list of everyone waiting for a call', text: 'New leads arrive from forms, chat, calls and Meta instant forms, already assigned. Lead status, owner and score show who to call first.', where: 'HubSpot › Contacts, saved view', shot: 'i01_leads' },
        { title: 'Everything about the person on one screen', text: 'Before dialing, intake sees the situation, debt amount, state, where the person came from and what they read on the site.', where: 'Contact record', shot: 'i02_contact' },
        { title: 'Calls logged with an outcome', text: 'Every call needs an outcome: qualified and booked, no answer, call back, below the program minimum. Nothing is left as "called, not sure what happened".', where: 'Contact record › Activities', shot: 'i03_calls' },
        { title: 'Outcomes update lead status on their own', text: 'A workflow reads each call outcome and sets the lead status: attempted, connected, in progress, bad timing or unqualified. Managers see the real state of intake without asking.', where: 'Workflow "Call outcome → lead status"', shot: 'm08_call_wf' },
        { title: 'Qualification runs as soon as the debt amount is known', text: 'At $7,500 or more the person is marked qualified. Below it they are marked below minimum and can be sent a referral email, so nobody is left without an answer.', where: 'Workflow "Qualification"', shot: 'i06_w2' },
        { title: 'Enrollments move across a board', text: 'Agreement sent, signed, first deposit, active. Each card is one client\'s enrollment, and moving it triggers the next team\'s work.', where: 'HubSpot › Deals › Program pipeline', shot: 'i04_deals_board' },
        { title: 'The program estimate, as a quote', text: 'When a client is ready to enroll, intake sends a quote from the enrollment. It lists every enrolled debt and the firm\'s fee on each: 20% of the balance, charged only after the client approves a settlement on that debt and a payment has been made. The terms explain the monthly deposit into an account the client owns.', where: 'HubSpot › Quotes, on the enrollment deal', shot: 'i07_quote' },
        { title: 'A dashboard for the intake lead', text: 'Deals by stage, by owner, lead status by owner and qualification results, emailed every morning.', where: 'Dashboard "Intake"', shot: 'i05_dash' }
      ],
      next: [['/journey/attorney', 'Next: the attorney']]
    },

    '/journey/attorney': {
      eyebrow: 'Showcase · The firm',
      title: 'Attorney',
      lede: 'An attorney\'s time is the firm\'s most valuable resource. The setup brings them the cases that need them, with the deadline in front.',
      persona: { initials: 'AG', name: 'Antranig Garibian, Of Counsel', about: 'Covers clients in California, Arizona, Nevada, Washington, Oregon and Colorado in the showcase account.', goal: 'Never miss an answer deadline, and see every case in one place.' },
      steps: [
        { title: 'Every lawsuit on one board', text: 'Lawsuits move through served, answer filed, negotiation, dismissed and settled. Each card shows the creditor, the client and the attorney who owns it.', where: 'HubSpot › Lawsuits board', shot: 't01_lawsuits_board' },
        { title: 'The case record carries the deadline', text: 'Court, county, case number, served date and the answer deadline HubSpot calculated, linked to the client, the debt and the enrollment.', where: 'Lawsuit record', shot: 'a10_lawsuit' },
        { title: 'The deadline workflow does the remembering', text: 'When the served date is entered: work out the deadline, assign a review task to the attorney, notify the team seven days before, and escalate three days before.', where: 'Workflow "Lawsuit intake"', shot: 't03_w4' },
        { title: 'A task list instead of a sticky note', text: 'Review the complaint, file the answer, call the client. Tasks are assigned with due dates and priorities, and show up in the attorney\'s own queue.', where: 'HubSpot › Tasks', shot: 't02_tasks' },
        { title: 'The litigation dashboard', text: 'Lawsuits by stage, by county and by answer deadline, so a supervising attorney can see the next fortnight at a glance.', where: 'Dashboard "Litigation"', shot: 't04_dash' }
      ],
      next: [['/journey/negotiator', 'Next: the negotiator']]
    },

    '/journey/negotiator': {
      eyebrow: 'Showcase · The firm',
      title: 'Negotiator',
      lede: 'Negotiators work account by account. They need every debt, every offer and every approval in one place.',
      persona: { initials: 'NG', name: 'Negotiator', about: 'Works enrolled clients\' debts with creditors and debt buyers.', goal: 'Know which accounts are ready to settle, and get offers approved quickly.' },
      steps: [
        { title: 'All enrolled debts in one table', text: 'Creditor, current owner, balance and status for every account in the program, filtered and sorted like a spreadsheet.', where: 'HubSpot › Debts', shot: 'n01_debts' },
        { title: 'One record per debt', text: 'The full history of an account: who owns it now, what has been offered, and links to the client and any lawsuit.', where: 'Debt record', shot: 'a09_debt' },
        { title: 'Settlements by status', text: 'Offers in negotiation, sent to the client, approved, paying and completed, each with the offer amount and the negotiator who owns it.', where: 'HubSpot › Settlements', shot: 'n02_settlements' },
        { title: 'Approvals without phone tag', text: 'When an offer is sent to the client, they get an approval email. When they approve, the negotiator gets a task to confirm the agreement and set up payments, and the debt is marked settled.', where: 'Workflow "Settlement offer"', shot: 'n03_w5' },
        { title: 'A settlement record', text: 'The offer, the terms, the payment schedule and the client\'s approval, linked to the debt it settles.', where: 'Settlement record', shot: 'a11_settlement' },
        { title: 'A fee invoice once a settlement is paying', text: 'After the client approves a settlement and the first payment reaches the creditor, the firm\'s fee on that debt is invoiced, linked to the client and the enrollment. When the fee is drawn from the client\'s dedicated account, the invoice is recorded as paid. Debts that are not settled are never invoiced.', where: 'HubSpot › Invoices', shot: 'n05_invoices' },
        { title: 'What the invoice says', text: 'One line for the settled debt: the enrolled balance, the settlement and the date of the first payment. The fee is paid from the client\'s dedicated account, so the invoice carries no payment link and shows as paid once the fee is drawn. HubSpot payments are not used for the monthly deposits either: those go into an account in the client\'s name.', where: 'Invoice preview', shot: 'n06_invoice' },
        { title: 'The program dashboard', text: 'Debt balance by status, debts by creditor, settlements by status and the average settlement as a share of balance.', where: 'Dashboard "Program"', shot: 'n04_dash' }
      ],
      next: [['/journey/service', 'Next: client service']]
    },

    '/journey/money': {
      eyebrow: 'Showcase · End to end',
      title: 'How the money moves',
      lede: 'One client\'s program followed from the estimate to the firm\'s fee. HubSpot holds the quote, the record of every deposit and creditor payment, and the fee invoices. The money itself moves through an account in the client\'s name, never through HubSpot.',
      persona: { initials: 'RC', name: 'Renata Cho, Georgia (invented)', about: 'Five credit cards, $31,400 enrolled. Deposits $468 a month, month 7 of an estimated 36.', goal: 'Knows what she pays each month, what each settlement costs, and what the firm charges, before anything is charged.' },
      steps: [
        { title: 'The estimate, as a quote', text: 'Before she enrolls, intake sends a quote from her enrollment. It lists each enrolled card and the firm\'s fee on it: 20% of the enrolled balance, charged only after she approves a settlement on that card and its first payment is made. The terms set out the monthly deposit and the estimated length of the program.', where: 'HubSpot › Deals › Cho · Debt program › Quotes', shot: 'i07_quote' },
        { title: 'Quote, deal and invoices on one record', text: 'Once she signs, the enrollment moves to Active. The deal record keeps the quote, the fee payments and the fee invoices raised so far together, so anyone at the firm can answer a question about money from one screen. Her first fee, $970 on the Capital One settlement, shows as paid.', where: 'HubSpot › Deals › Cho · Debt program', shot: 'mo01_deal' },
        { title: 'Monthly deposits go into an account in her name', text: 'Each month $468 moves from her bank to a dedicated account that she owns, held by a payment provider. HubSpot does not take these deposits. It keeps a record of each one, with the date it cleared, and shows it to her in the portal. The August deposit that bounced and cleared on retry is there too.', where: 'Client portal › Payments', shot: 'p03_payments' },
        { title: 'The firm sees the same ledger', text: 'Every monthly deposit and every payment to a creditor is a program payment record linked to her: type, amount, status, who it was paid to, the scheduled date and the date it cleared. The returned August deposit and its retry are both there. Client service answers "did my payment go through" from this list.', where: 'HubSpot › Program payments', shot: 'mo02_ledger' },
        { title: 'A settlement sets the creditor payments', text: 'When a negotiator reaches an offer, the settlement record holds the amount, the percentage of the balance and the payment plan. Nothing is paid until she approves it. Payments to the creditor then come out of her dedicated account on the agreed dates.', where: 'Settlement record', shot: 'a11_settlement' },
        { title: 'A fee invoice once a settlement is paying', text: 'After the first payment reaches the creditor, the firm\'s fee on that card is invoiced, linked to her contact and her enrollment. Cards that are not settled are never invoiced. Six invoices exist in the demo, one per settlement that has started paying.', where: 'HubSpot › Invoices', shot: 'n05_invoices' },
        { title: 'What the invoice says', text: 'One line for the settled card: the enrolled balance, the settlement and the date of the first payment. It carries no payment link, because the fee is drawn from her dedicated account rather than paid by card.', where: 'Invoice preview', shot: 'n06_invoice' },
        { title: 'Marked paid when the fee is drawn', text: 'When the provider releases a fee to the firm, a payment is recorded against its invoice with the date and a note, and no receipt email goes out. The six fees in the demo all show as succeeded, so the firm\'s fee income can be reported from HubSpot alongside the enrollments it came from.', where: 'HubSpot › Payments', shot: 'mo03_paid' },
        { title: 'What a live setup would add', text: 'In the demo these records were entered by hand. In a live setup, deposits, creditor payments and fee releases would come in from the dedicated account provider each day, so the ledger, the portal and the invoices stay current without anyone typing them. HubSpot payments, subscriptions and card checkout are not used, as the program charges nothing up front.', where: 'Scope note' }
      ],
      next: [['/statuses', 'See every status, in order'], ['/journey/management', 'Next: managing partner and marketing']]
    },

    '/journey/service': {
      eyebrow: 'Showcase · The firm',
      title: 'Client service',
      lede: 'A program runs for years. Clients who feel looked after stay in it, refer friends and leave good reviews.',
      persona: { initials: 'CS', name: 'Client service specialist', about: 'Answers enrolled clients\' questions about payments, settlements and court dates.', goal: 'Answer every client quickly, with the whole case in view.' },
      steps: [
        { title: 'Every client question in one help desk', text: 'Questions from email, chat, calls and forms become tickets, sorted by status and priority. The Channel column shows how each one arrived. In this demo the channels are illustrative; they fill in on their own once the firm\'s email, chat and phone lines are connected to the help desk.', where: 'HubSpot › Help desk', shot: 'c01_helpdesk' },
        { title: 'A ticket with the case attached', text: 'The ticket shows the client, their enrollment, debts and lawsuits, so the answer is right the first time.', where: 'Ticket record', shot: 'c02_ticket' },
        { title: 'Clients can look things up themselves', text: 'The client portal shows each client their own debts and settlements, which answers many questions before they are asked.', where: 'HubSpot memberships page /client-portal', shot: 'p01_overview' },
        { title: 'The service dashboard', text: 'Tickets by stage and priority, so the team lead can see what is waiting.', where: 'Dashboard "Service"', shot: 'c03_dash' }
      ],
      next: [['/journey/management', 'Next: managing partner and marketing']]
    },

    '/journey/management': {
      eyebrow: 'Showcase · The firm',
      title: 'Managing partner and marketing',
      lede: 'The view from above: what produces clients, what the automation is doing, and the pages, chat and content that bring people in.',
      persona: { initials: 'MP', name: 'Managing partner and marketing lead', about: 'Decide where to spend, what to change on the site and how the teams are doing.', goal: 'Spend on what signs clients, and see problems before clients do.' },
      steps: [
        { title: 'Acquisition, every morning', text: 'Leads by channel, by landing-page situation, by original source and by lead status. This dashboard and the intake one arrive by email at 8:00 each day.', where: 'Dashboard "Acquisition"', shot: 'm01_dash' },
        { title: 'The automation, in plain view', text: 'Every workflow in one list: new lead, qualification, enrollment, lawsuit intake, settlement offer, data quality and call outcomes. Each can be read step by step.', where: 'HubSpot › Workflows', shot: 'm02_workflows' },
        { title: 'The chat bot', text: 'The intake bot\'s questions, the answers it saves, and where it hands over to a person. Marketing can change a question without a developer.', where: 'HubSpot › Chatflows', shot: 'm03_chatflow' },
        { title: 'Lead score', text: 'Fit (sued or garnished, debt size) plus engagement (forms, calls, email clicks), so intake calls the most urgent people first.', where: 'HubSpot › Lead scoring', shot: 'm04_score' },
        { title: 'The website on HubSpot', text: 'Home, program, practice areas, the three situation landing pages, the thank-you page, legal pages and a staged redesign ready to publish.', where: 'HubSpot › Website pages', shot: 'm05_pages' },
        { title: 'The form', text: 'One multi-step form used across the site, writing every answer to the record, with TCPA consent and hidden source fields.', where: 'HubSpot › Forms', shot: 'm07_form' },
        { title: 'Content your attorneys own', text: 'Your 17 articles moved over with their original dates, each attributed to an attorney with a bio, plus a latest-articles strip on the home page.', where: 'HubSpot › Blog', shot: 'm06_blog' },
        { title: 'Pages for every creditor that sues', text: '"Who is suing you?" pages built from a table of debt buyers and original creditors, so a search for a creditor\'s name finds the firm.', where: 'HubSpot page /creditors, from a HubDB table', shot: 'w11_creditors' }
      ],
      next: [['/next-steps', 'Back to next steps'], ['/showcase', 'All journeys']]
    }
  };
})();
