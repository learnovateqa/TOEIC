// Builds downloads/TOEIC-Examinee-Handbook-and-Syllabus.pdf
// Our own course handbook: the facts about the tests come from the official ETS TOEIC examinee
// handbooks (Listening & Reading, paper delivered; Speaking & Writing, computer delivered),
// written in our own words. No ETS sample questions or text are reproduced.
// The syllabus is read from the website itself, so it always matches the site.
// Run: node tools/handbook.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'downloads', 'TOEIC-Examinee-Handbook-and-Syllabus.pdf');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const COL = { O: '#14213D', L: '#2563EB', R: '#7C3AED', S: '#0F8A7E', W: '#D9480F', T: '#B7860B' };
const SKN = { O: 'Orientation', L: 'Listening', R: 'Reading', S: 'Speaking', W: 'Writing', T: 'Test day' };

async function sessions() {
  const br = await chromium.launch(); const page = await br.newPage();
  await page.route('**/*', r => {
    const u = new URL(r.request().url());
    if (u.hostname === 'site.test') { const f = path.join(ROOT, decodeURIComponent(u.pathname)); return fs.existsSync(f) ? r.fulfill({ path: f }) : r.fulfill({ status: 404 }); }
    return r.fulfill({ status: 200, body: '' });
  });
  await page.goto('http://site.test/index.html'); await page.waitForFunction(() => typeof SESSIONS !== 'undefined');
  const s = await page.evaluate(() => SESSIONS.map(x => ({ n: x.n, k: x.k, title: x.title, obj: x.obj, live: x.live, tasks: x.tasks })));
  await br.close(); return s;
}

const table = (head, rows, cls = '') => `<table class="${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const box = (title, body, k = 'O') => `<div class="box" style="--c:${COL[k]}"><b>${title}</b>${body}</div>`;
const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;

function html(S) {
  const toc = [['1', 'About the TOEIC tests'], ['2', 'Listening & Reading test'], ['3', 'Speaking & Writing tests'], ['4', 'How scores work'], ['5', 'Test day: rules and checklist'], ['6', 'Taking the TOEIC in Qatar'], ['7', 'Our 12-session course syllabus'], ['8', 'How the course prepares you'], ['9', 'Official resources']];
  return `<!doctype html><html><head><meta charset="utf-8"><title>TOEIC Examinee Handbook & Course Syllabus</title><style>
  @page{size:A4;margin:16mm 15mm 18mm}
  *{box-sizing:border-box}body{font-family:"Inter","Segoe UI",Helvetica,Arial,sans-serif;color:#1B2A4A;font-size:10.4pt;line-height:1.5;margin:0}
  h1{font-size:30pt;line-height:1.1;margin:0}h2{font-size:18pt;margin:0 0 3mm;padding-top:1mm}h3{font-size:12.5pt;margin:5mm 0 2mm}
  p{margin:0 0 2.4mm}ul{margin:0 0 2.4mm;padding-left:5mm}li{margin:0 0 1mm}
  .page{page-break-after:always}.sec{page-break-before:always}
  .eyebrow{font-size:8.5pt;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6B7690}
  .num{display:inline-grid;place-items:center;width:9mm;height:9mm;border-radius:50%;background:#14213D;color:#fff;font-size:11pt;margin-right:3mm;vertical-align:middle}
  table{width:100%;border-collapse:collapse;margin:1.5mm 0 4mm;font-size:9.6pt;page-break-inside:avoid}
  th{background:#14213D;color:#fff;text-align:left;padding:2mm 2.4mm;font-weight:600}td{padding:1.8mm 2.4mm;border-bottom:1px solid #E3E7F0;vertical-align:top}
  tbody tr:nth-child(odd) td{background:#F4F6FB}
  table.L th{background:#2563EB}table.R th{background:#7C3AED}table.S th{background:#0F8A7E}table.W th{background:#D9480F}
  .box{border-left:0;background:#F4F6FB;border-radius:3mm;padding:3mm 4mm;margin:2mm 0 4mm;page-break-inside:avoid;box-shadow:inset 1.2mm 0 0 var(--c)}.box>b{display:block;margin-bottom:1mm;color:var(--c)}
  .grid2{display:grid;grid-template-columns:1fr 1fr;gap:4mm}.muted{color:#6B7690}.small{font-size:8.6pt}
  .cover{height:262mm;display:flex;flex-direction:column;justify-content:space-between;background:#14213D;color:#fff;border-radius:5mm;padding:16mm 14mm;position:relative;overflow:hidden}
  .cover .dot{position:absolute;border-radius:50%}.cover .eyebrow{color:#F5B700}
  .chips span{display:inline-block;padding:1.5mm 4mm;border-radius:99px;font-weight:600;font-size:9pt;margin:0 2mm 2mm 0;color:#fff}
  .toc{list-style:none;padding:0;margin:6mm 0}.toc li{display:flex;align-items:center;font-size:12.5pt;padding:2.6mm 0;border-bottom:1px solid #E3E7F0}
  .sess{page-break-inside:avoid;border:1px solid #E3E7F0;border-radius:3mm;padding:3.5mm 4mm;margin:0 0 4mm;border-top:1.4mm solid var(--c)}
  .sess h3{margin:0 0 1.5mm}.sess .tag{font-size:8pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--c)}
  .sess table{font-size:8.9pt;margin:1.5mm 0 2mm}.sess td:first-child{white-space:nowrap;width:24mm;font-weight:600}
  .fill td{height:11mm;vertical-align:middle}.fill td:first-child{width:52%}.check{padding:0;margin:0}.check li{list-style:none;display:flex;align-items:flex-start;gap:2.5mm;margin:0 0 2mm}.check li::before{content:"";flex:none;width:3.6mm;height:3.6mm;border:1.4px solid #14213D;border-radius:.8mm;margin-top:.7mm}
  .foot{font-size:8pt;color:#6B7690;border-top:1px solid #E3E7F0;padding-top:2mm;margin-top:6mm}
  </style></head><body>

  <section class="page cover">
    <div class="dot" style="width:120mm;height:120mm;right:-40mm;top:-40mm;background:rgba(37,99,235,.28)"></div>
    <div class="dot" style="width:70mm;height:70mm;right:-12mm;bottom:20mm;background:rgba(124,58,237,.3)"></div>
    <div class="dot" style="width:9mm;height:9mm;right:52mm;bottom:96mm;background:#F5B700"></div>
    <div style="position:relative"><div class="eyebrow">Learnovate Qatar · Elevate with Ms. Maria</div>
      <h1 style="margin-top:8mm">TOEIC Examinee Handbook<br>&amp; Course Syllabus</h1>
      <p style="font-size:13pt;margin-top:6mm;color:#C9D3E8;max-width:125mm">Everything you need to know about the TOEIC Listening &amp; Reading and Speaking &amp; Writing tests, test-day rules, scoring, and our 12-session plan to reach your target score.</p>
      <div class="chips" style="margin-top:6mm"><span style="background:#2563EB">Listening</span><span style="background:#7C3AED">Reading</span><span style="background:#0F8A7E">Speaking</span><span style="background:#D9480F">Writing</span></div></div>
    <div style="position:relative;font-size:9pt;color:#AEB8CE">TOEIC Prep Course · Elevate with Ms. Maria · Learnovate Qatar<br>This is an independent course handbook. It is not affiliated with or endorsed by ETS. TOEIC is a registered trademark of ETS. Test facts are summarised in our own words from the official ETS TOEIC examinee handbooks; always check the latest official handbook and your test center’s instructions before test day.</div>
  </section>

  <section class="page"><div class="eyebrow">Contents</div><h2 style="margin-top:2mm">In this handbook</h2>
    <ol class="toc">${toc.map(([n, t]) => `<li><span class="num">${n}</span>${t}</li>`).join('')}</ol>
    ${box('How to use this handbook', '<p>Read sections 1–6 before Session 2. Keep section 7 (the syllabus) next to you during the course: it lists what we do in each class and your Study Hub tasks. Read sections 5 and 6 again the week before your test.</p>')}
  </section>

  <section><div class="eyebrow">Section 1</div><h2>About the TOEIC tests</h2>
    <p>The TOEIC tests measure the everyday English used at work and in international business: meetings, e-mails, travel, phone calls, reports and customer service. They do not test specialist business knowledge; you only need English.</p>
    ${table(['', 'Listening &amp; Reading', 'Speaking &amp; Writing'], [
      ['What you do', 'Choose answers (multiple choice)', 'Speak into a microphone and type answers'],
      ['Questions', '200 (100 Listening + 100 Reading)', '11 Speaking + 8 Writing'],
      ['Time', 'About 2 hours (≈45 min + 75 min)', 'About 20 min Speaking + about 60 min Writing'],
      ['Scores', 'Listening 5–495, Reading 5–495, total 10–990', 'Speaking 0–200, Writing 0–200 (separate; no total)'],
      ['How it is given', 'On paper, with an answer sheet (the version in the official ETS handbook)', 'On a computer, with a headset and a QWERTY keyboard']])}
    <h3>Public and institutional tests</h3>
    <p>You can take a <b>public</b> test by registering yourself with the local ETS Preferred Network (EPN) member, which sets the dates and locations. An <b>institutional</b> test is arranged by a company or school for its own people. Ask your employer or university which one they accept.</p>
    ${box('There is no pass or fail', '<p>The organisation that asks for your score decides the score it needs. That is why we set a target for each section in Session 1.</p>', 'T')}
    ${box('Special accommodations', '<p>Test takers with disabilities or health-related needs can ask for accommodations, such as extra time, breaks or larger print. There is no extra cost, but requests must be approved in advance, so contact your EPN member early.</p>', 'S')}
  </section>

  <section class="sec"><div class="eyebrow">Section 2</div><h2>Listening &amp; Reading test</h2>
    <h3>Listening · about 45 minutes · 100 questions</h3>
    ${table(['Part', 'What you hear and see', 'Questions', 'Choices'], [
      ['1 · Photographs', 'Four statements about a photo. Only the photo is printed.', '6', 'A–D'],
      ['2 · Question-Response', 'A question or statement and three responses. Nothing is printed.', '25', 'A–C'],
      ['3 · Conversations', 'Conversations between 2 or 3 people; questions and choices are printed; some use a graphic.', '39 (13 × 3)', 'A–D'],
      ['4 · Talks', 'Short talks by one speaker (messages, announcements, ads); some use a graphic.', '30 (10 × 3)', 'A–D']], 'L')}
    <p><b>Each recording is played only once</b>, and the test moves on by itself. You hear speakers with different English accents.</p>
    <h3>Reading · 75 minutes · 100 questions</h3>
    ${table(['Part', 'What you do', 'Questions'], [
      ['5 · Incomplete Sentences', 'Choose the word or phrase that completes a sentence.', '30'],
      ['6 · Text Completion', 'Complete blanks in short texts; some blanks need a whole sentence.', '16 (4 texts × 4)'],
      ['7 · Single passages', 'Read one text (e-mail, notice, article, text chat…) and answer.', '29'],
      ['7 · Multiple passages', 'Connect information across two or three related texts.', '25']], 'R')}
    <p>One 75-minute clock covers all of Reading. Nobody tells you when to move to the next part, so you manage your own time.</p>
    ${box('Our suggested Reading time plan', '<p>Part 5 ≈ 10 minutes · Part 6 ≈ 10 minutes · Part 7 ≈ 50 minutes · last 5 minutes to check and fill in every blank. This is our course plan, not an ETS rule.</p>', 'R')}
    <h3>How to answer (paper test)</h3>
    ${ul(['Mark answers only on the <b>answer sheet</b>, not in the test book. Answers in the test book get no credit.', 'Mark only <b>one answer</b> per question. Two marks count as wrong, even if one is correct.', 'Work quickly and carefully; do not spend too long on one question.', 'You may <b>not</b> use note paper, make notes, or underline words in the test book.', 'There is <b>no penalty for guessing</b>: answer every question.'])}
  </section>

  <section class="sec"><div class="eyebrow">Section 3</div><h2>Speaking &amp; Writing tests</h2>
    <h3>Speaking · about 20 minutes · 11 questions</h3>
    ${table(['Questions', 'Task', 'Preparation', 'Response', 'Rated'], [
      ['1–2', 'Read a text aloud', '45 s', '45 s', '0–3'],
      ['3–4', 'Describe a picture', '45 s', '30 s', '0–3'],
      ['5–7', 'Respond to questions', '3 s', '15 s · 15 s · 30 s', '0–3'],
      ['8–10', 'Respond to questions using information provided', '45 s to read, then 3 s', '15 s · 15 s · 30 s (Q10 is heard twice)', '0–3'],
      ['11', 'Express an opinion', '45 s', '60 s', '0–5']], 'S')}
    <p>Questions 1–2 are rated for <b>pronunciation</b> and for <b>intonation and stress</b>. Speak in your normal voice, make sure the microphone is in the right place, and say as much as you can in the time.</p>
    <h3>Writing · about 60 minutes · 8 questions</h3>
    ${table(['Questions', 'Task', 'Time', 'Rated'], [
      ['1–5', 'Write a sentence based on a picture, using the two words given', '8 minutes for all five', '0–3'],
      ['6–7', 'Respond to a written request (an e-mail), doing every task asked', '10 minutes each', '0–4'],
      ['8', 'Write an opinion essay with reasons and examples', '30 minutes · 300+ words', '0–5']], 'W')}
    <p>Answers are typed on a <b>QWERTY keyboard</b>. Practise typing in English before the test. Note-taking is allowed on scratch paper the test center gives you; you may not bring your own paper.</p>
    ${box('How we practise Speaking and Writing in this course', '<p>The course website copies the timing of the real test, but it is not the official ETS test screen. <b>Speaking:</b> preparation time runs, then your browser records your answer automatically (allow the microphone); you listen back, score yourself and can send the recording to Ms. Maria. <b>Writing:</b> you type in a timed box (pasting is turned off) and can get AI feedback on the same 0–4 and 0–5 scales. In class we practise each task type out loud and on paper first.</p>', 'S')}
  </section>

  <section class="sec"><div class="eyebrow">Section 4</div><h2>How scores work</h2>
    <h3>Listening &amp; Reading</h3>
    ${ul(['Your score starts as the <b>number of correct answers</b> in each section (raw score). There is no penalty for wrong answers.', 'ETS converts the raw score into a <b>scaled score</b> (5–495 per section). Each test form has its own conversion table, so the same scaled score means the same ability on every form. The tables are not made public, so any practice score (including ours) is an <b>estimate</b>.', 'Total score = Listening + Reading (10–990).', 'Scores naturally vary a little from test to test. ETS reports that a difference of about <b>35 points</b> in a section between two tests may be measurement error, so look for larger changes before deciding you have really improved.'])}
    <h3>Speaking &amp; Writing</h3>
    ${ul(['Trained raters score each answer on the scales in Section 3, and ETS converts the ratings to a scaled score of <b>0–200</b> for Speaking and for Writing.', 'The two scores are reported <b>separately</b>. There is no combined score, and a Speaking score should not be compared with a Writing score.', 'Score reports also describe the abilities typical of test takers at your level.'])}
    ${box('Two-year limit', '<p>Official TOEIC scores more than two years old cannot be reported or validated, and score reports are not re-issued after two years. Plan your test date so your score is valid when you need it.</p>', 'T')}
    <h3>Scores in our course</h3>
    <p>In the Study Hub, Listening and Reading practice shows the number correct and the percentage. Mock tests give an <b>estimated</b> scaled score. Speaking and Writing practice uses the same rating scales as the real test (self-score, teacher rating, or AI feedback for writing). Use these to see progress, not as official scores.</p>
  </section>

  <section class="sec"><div class="eyebrow">Section 5</div><h2>Test day: rules and checklist</h2>
    <h3>Identification (ID)</h3>
    ${ul(['Bring <b>valid, original</b> ID with your <b>photo and signature</b>, such as a passport or national ID card. Expired documents and copies are not accepted.', 'Register with <b>exactly the same name</b> as on your ID (full first name and surname, no nickname). Only small spelling mistakes can be corrected at check-in.', 'Without acceptable ID you will not be allowed to test, and you lose the test fee.', 'ID checks may include a photo, thumbprint, video or signature check.', '<b>Not accepted:</b> expired ID, photocopies, ID shown on a phone, employee ID cards, international driver’s licences, temporary documents and birth certificates.'])}
    <h3>Testing outside your country of citizenship</h3>
    ${ul(['You must show your <b>passport</b> as your main ID. If you do not, your scores may not be reported.', 'If your passport is not written in English letters, also bring a second valid ID with a recent photo that <b>is in English</b>.', 'If your passport has no signature, sign it before the test or bring a second valid ID with your signature.', 'Exception: citizens of GCC, European Union, Schengen and Mercosur countries testing in another country of the same group may use their national identity card instead, if it shows name, recent photo, date of birth and signature (see below).'])}
    ${box('Testing in Qatar: which ID do I bring?', `<p><b>Qatari citizens:</b> you are testing in your own country, so one valid primary ID with your photo and signature is enough, such as your Qatari national ID card or passport. If your ID has no signature, bring a second ID as well.</p>
      <p><b>Citizens of other GCC countries</b> (Saudi Arabia, UAE, Kuwait, Bahrain, Oman): you may use your own valid <b>national ID card</b> if it shows your name, a recent photo, your date of birth and your signature. If it is missing any of these, bring your passport too.</p>
      <p><b>All other nationalities</b> (for example, residents from India, the Philippines, Egypt, Jordan or the UK): you are testing outside your country of citizenship, so you <b>must bring your passport</b>. Your Qatar residence ID (QID) does <b>not</b> replace it. If your passport is not in English letters or has no signature, also bring a second valid government ID in English with your photo, such as your QID.</p>
      <p class="small">Check your passport’s expiry date well before test day, and contact the local ETS Preferred Network (EPN) member before you register if you are not sure.</p>`, 'T')}
    <h3>In the test center</h3>
    ${ul(['Personal items (phone, bag, notes, study books) are stored away; you cannot use them during the test or any break.', 'Not allowed: pens, mechanical pencils, any watch (analog, digital or smart), phones, calculators, dictionaries, translators, highlighters, rulers, your own paper, and any recording or electronic device.', 'Listening &amp; Reading (paper): use only the <b>No. 2 pencils</b> allowed by the center; pens and mechanical pencils are not permitted.', 'You will not be admitted after the test materials have been handed out, so <b>arrive early</b>.', 'There is <b>no scheduled break</b>. If you must leave the room, you need the supervisor’s permission, and the lost time is not given back.', 'At the end, stay in your seat until all materials are collected.', 'Dress in layers so you are comfortable in any room temperature.'])}
    ${box('Never do this', '<p>Copying, talking during the test, taking notes out of the room, or using a phone or device leads to cancelled scores. Report suspicious behaviour to your EPN member.</p>', 'W')}
    <h3>My test-day checklist</h3>
    <div class="grid2"><ul class="check"><li>Test date, time and address confirmed</li><li>Original ID (photo + signature), not expired: passport if testing outside my country</li><li>Name on ID matches registration</li><li>Route planned; arrive early</li><li>Phone and watch left at home or stored</li></ul>
    <ul class="check"><li>Good sleep and a light meal</li><li>Layers of clothing</li><li>Reading time plan in my head (10 / 10 / 50 / 5)</li><li>“No blanks” rule: guess every question</li><li>For Speaking: speak clearly until the time ends</li></ul></div>
  </section>

  <section class="sec"><div class="eyebrow">Section 6</div><h2>Taking the TOEIC in Qatar</h2>
    <p>ETS rules are the same in every country, so <b>everything in Sections 2–5 applies in Qatar</b>. In each country the test is run by the local <b>ETS Preferred Network (EPN)</b> office, which sets the dates, places, prices and registration steps. This page brings the rules together for test takers in Qatar.</p>
    <h3>1 · Choose the right test</h3>
    ${ul(['Ask your employer, university or licensing body <b>which TOEIC test</b> they accept (Listening &amp; Reading, Speaking &amp; Writing, or both), the <b>score</b> they need, and the <b>deadline</b>.', 'Ask whether they accept a <b>public</b> test (you register yourself) or only an <b>institutional</b> test they arrange.', 'Remember the <b>two-year</b> limit: book a date so your score is still valid when you apply.'])}
    <h3>2 · Register</h3>
    ${ul(['Find the EPN office for Qatar in the ETS directory (<b>www.ets.org/epn_directory.html</b>), or register on <b>www.etsglobal.org</b> with the country set to <b>Qatar</b>. Only EPN-approved test centers can give the official TOEIC test.', 'Register with your name <b>exactly as it appears on your passport</b> (or Qatari / GCC ID): full first name and surname, no nickname. Check the confirmation e-mail carefully.', 'Book <b>early</b>. Registration deadlines and seat numbers are set locally, and late changes may not be possible.', 'If you need accommodations (extra time, breaks, large print), ask the EPN office <b>before you register</b>. There is no extra cost, but approval takes time.'])}
    <h3>3 · Bring the right ID</h3>
    ${box('Quick guide', '<p><b>Qatari citizens:</b> Qatari ID card or passport (photo + signature). <b>Other GCC citizens:</b> your GCC national ID card (name, photo, date of birth, signature) or passport. <b>All other nationalities:</b> your <b>passport</b>, original and not expired. A QID can be your second ID but never replaces the passport. Full rules: Section 5.</p>', 'T')}
    <h3>4 · On test day in Qatar</h3>
    ${ul(['Arrive early: nobody is admitted after the test materials are handed out.', 'Phones, smart watches and all other devices are stored away; you cannot use them during the test or any break.', 'Listening &amp; Reading on paper: No. 2 pencils only, no notes, answers only on the answer sheet. Speaking &amp; Writing: computer, headset and QWERTY keyboard; scratch paper is provided.', 'There is no scheduled break, and leaving the room needs the supervisor’s permission.', 'Breaking the rules (copying, devices, notes, someone else taking the test) leads to cancelled scores. Report it to the EPN office.'])}
    <h3>5 · Confirm with the Qatar EPN office or your test center</h3>
    <p class="muted small">These details are set locally and change, so this handbook does not give them. Write the answers here when you book.</p>
    ${table(['Ask about', 'Answer'], [['Which TOEIC tests are offered in Qatar, and where (address)', ''], ['Paper-based or computer-based for Listening &amp; Reading', ''], ['Next test dates and the registration deadline', ''], ['Test fee and payment method', ''], ['What time to arrive and what the center lets you bring', ''], ['When and how you receive your score report or certificate', ''], ['Rules for changing your date or taking the test again', '']], 'fill')}
  </section>

  <section class="sec"><div class="eyebrow">Section 7</div><h2>Our 12-session course syllabus</h2>
    <p>Each session is a 2-hour live class with Ms. Maria, then practice in your <b>Study Hub</b> on the course website before the next session. Every miss goes to your Error Log with a cause: Distractor, Vocabulary, Grammar, Timing or Inference. Class times are a guide; some blocks are longer when there is more to practise (for example, Session 1 tries all four skills).</p>
    ${S.map(s => `<div class="sess" style="--c:${COL[s.k] || COL.O}"><span class="tag">Session ${s.n} · ${s.n === 8 ? 'Listening &amp; Reading vocabulary' : (SKN[s.k] || '')}</span><h3>${esc(s.title)}</h3><p class="small">${esc(s.obj)}</p>
      <table><thead><tr><th>Time</th><th>In class</th></tr></thead><tbody>${s.live.map(l => `<tr><td>${esc(l[0])}–${esc(l[1])}</td><td><b>${esc(l[2])}.</b> ${esc(l[3])}</td></tr>`).join('')}</tbody></table>
      <p class="small" style="margin:0"><b>Study Hub:</b> ${s.tasks.map(t => esc(t[0])).join(' · ')}</p></div>`).join('')}
  </section>

  <section class="sec"><div class="eyebrow">Section 8</div><h2>How the course prepares you</h2>
    ${table(['Test section', 'Parts / questions', 'Course sessions'], [
      ['Listening', 'Parts 1–2', 'Session 2'], ['Listening', 'Parts 3–4', 'Session 3'],
      ['Reading', 'Part 5', 'Session 4'], ['Reading', 'Part 6', 'Session 5'], ['Reading', 'Part 7 (single and multiple passages)', 'Sessions 6–7'], ['Listening &amp; Reading', 'Business vocabulary (used in every part)', 'Session 8 + the Word Bank'],
      ['Speaking', 'Questions 1–7', 'Session 9'], ['Speaking', 'Questions 8–11', 'Session 10'], ['Writing', 'Questions 1–8', 'Session 11'],
      ['All', 'Strategy, timing and your final plan', 'Session 12 + mock tests']])}
    <h3>Your weekly routine</h3>
    ${ul(['After each class, finish the Study Hub steps for that session.', 'Spend 2 minutes on your <b>Error Log</b> after every practice set, and read “How to fix”.', 'Learn 10 words a week in the <b>Word Bank</b> and practise them with flashcards.', 'Message Ms. Maria on the website if something is not clear.'])}
  </section>

  <section class="sec"><div class="eyebrow">Section 9</div><h2>Official resources</h2>
    <p>For registration, test dates, prices and the full official rules, use the official ETS sources and your local ETS Preferred Network (EPN) member:</p>
    ${ul(['Find your local EPN office (choose Qatar): <b>www.ets.org/epn_directory.html</b>', 'Official TOEIC website: <b>www.ets.org/toeic</b> (test information, free examinee handbooks, sample tests and score information)', 'ETS Global: <b>www.etsglobal.org</b> (set the country to Qatar to see sessions)', 'TOEIC Listening &amp; Reading Examinee Handbook (paper-delivered) and TOEIC Speaking &amp; Writing Examinee Handbook (computer-delivered): free PDFs from ETS'])}
    ${box('Important', '<p>Rules and procedures can change and can differ by country and test center. If anything in this course handbook differs from the official ETS handbook or your test center’s instructions, follow the official ones.</p>', 'W')}
    <p class="foot">TOEIC Prep Course · Elevate with Ms. Maria · Learnovate Qatar. This independent handbook is not affiliated with or endorsed by ETS. ETS and TOEIC are registered trademarks of ETS. Test facts are summarised from the ETS TOEIC Listening &amp; Reading Examinee Handbook (2025) and the TOEIC Speaking &amp; Writing Examinee Handbook (2022) in our own words; no ETS test questions are reproduced.</p>
  </section>
  </body></html>`;
}

(async () => {
  const S = await sessions();
  const br = await chromium.launch(); const page = await br.newPage();
  await page.setContent(html(S), { waitUntil: 'load' });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  await page.pdf({ path: OUT, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="width:100%;font-size:7.5pt;color:#6B7690;padding:0 15mm;display:flex;justify-content:space-between"><span>TOEIC Examinee Handbook &amp; Course Syllabus · Learnovate Qatar</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
    margin: { top: '16mm', bottom: '18mm', left: '15mm', right: '15mm' } });
  await br.close(); console.log('Wrote ' + OUT);
})();
