// Builds the Session 1 classroom deck: decks/TOEIC-Session-1.pptx
// Run: node tools/session1-deck.js
// Facts follow the ETS TOEIC test descriptions. All practice items are original
// and different from the Study Hub diagnostic, so homework is not spoiled.
const path = require('path');
const pptxgen = require('pptxgenjs');
const { applyTheme } = require(process.env.PPTX_SKILL + '/scripts/apply_theme.js');

const OUT = path.join(__dirname, '..', 'decks', 'TOEIC-Session-1.pptx');
const IMG = path.join(__dirname, '..', 'decks', 'img');

const THEME = {
  name: 'TOEIC Prep',
  headFontFace: 'Calibri',
  bodyFontFace: 'Calibri',
  colors: {
    dk1: '1B2A4A', lt1: 'FFFFFF', dk2: '3E4C66', lt2: 'F3F5FA',
    accent1: '2563EB', // Listening
    accent2: '7C3AED', // Reading
    accent3: '0F8A7E', // Speaking
    accent4: 'D9480F', // Writing
    accent5: 'F5B700', // highlight
    accent6: '2F9E44', // correct
    hlink: '2563EB', folHlink: '7C3AED'
  }
};
// hex copies for places that need hex
const HX = { navy: '1B2A4A', ink: '3E4C66', mute: '6B7690', soft: 'FFFFFF', bg: 'F4F6FB', zeb: 'EEF1F8', line: 'E3E7F0',
  L: '2563EB', Lt: 'E3ECFD', R: '7C3AED', Rt: 'EEE7FD', S: '0F8A7E', St: 'DDF3F0', W: 'D9480F', Wt: 'FCE6DC',
  gold: 'F5B700', goldT: 'FFF4CC', ok: '2F9E44', okT: 'E2F4E5', bad: 'C92A2A', white: 'FFFFFF' };

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.33 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = 'TOEIC Session 1: Know the TOEIC Test and Take Your Diagnostic';
pres.author = 'Ms. Maria · Learnovate Qatar';
pres.company = 'Learnovate Qatar';
const C = pres.SchemeColor;
const FOOT = 'TOEIC Prep Course · Elevate with Ms. Maria · Learnovate Qatar';

// ---------- layouts ----------
pres.defineSlideMaster({
  title: 'DARK', background: { color: HX.navy },
  objects: [
{ placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 2.3, w: 9.6, h: 1.6, fontSize: 44, bold: true, color: C.background1, valign: 'bottom', align: 'left' }, text: '' } },
    { placeholder: { options: { name: 'body', type: 'body', x: 0.8, y: 4.05, w: 9.6, h: 1.6, fontSize: 20, color: 'C9D3E8', valign: 'top', align: 'left' }, text: '' } },
    { text: { text: FOOT, options: { x: 0.8, y: 6.75, w: 9, h: 0.4, fontSize: 11, color: 'AEB8CE' } } }]
});
pres.defineSlideMaster({
  title: 'CONTENT', background: { color: HX.bg },
  margin: [0.5, 0.6, 0.6, 0.6],
  objects: [{ placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.52, w: 12.1, h: 0.8, fontSize: 32, bold: true, color: C.text1, valign: 'middle', align: 'left' }, text: '' } },
    { text: { text: FOOT, options: { x: 0.6, y: 6.95, w: 9, h: 0.35, fontSize: 10, color: HX.mute } } }],
  slideNumber: { x: 12.2, y: 6.95, w: 0.5, h: 0.35, fontSize: 10, color: HX.mute, align: 'right' }
});

// ---------- helpers ----------
let sec = '';
const SECCOL = { 'Welcome': 'F5B700', 'Map the tests': '2563EB', 'Scoring': '7C3AED', 'Every part': '0F8A7E', 'Error causes': 'D9480F', 'Targets and homework': 'F5B700' };
const SECNO = { 'Map the tests': '01', 'Scoring': '02', 'Every part': '03', 'Error causes': '04', 'Targets and homework': '05' };
const section = t => { sec = t; pres.addSection({ title: t }); };
function content(title, notes) {
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: sec });
  const col = SECCOL[sec] || HX.navy;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.62, y: 0.3, w: 0.42, h: 0.14, rectRadius: 0.07, fill: { color: col }, line: { color: col, width: 0 } });
  s.addText((SECNO[sec] ? 'BLOCK ' + SECNO[sec] + ' · ' : '') + sec.toUpperCase(), { isTextBox: true, x: 1.12, y: 0.2, w: 8, h: 0.34, fontSize: 11, bold: true, color: col === 'F5B700' ? 'B7860B' : col, charSpacing: 2, margin: 0, valign: 'middle' });
  s.addText(title, { placeholder: 'title' });
  if (notes) s.addNotes(notes);
  return s;
}
function blobs(s) {
  const o = (x, y, d, c, t) => s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: c, transparency: t }, line: { color: c, width: 0 } });
  o(9.6, -1.6, 5.4, HX.L, 75); o(11.3, 4.4, 3.4, HX.R, 65); o(10.6, 3.55, 0.7, HX.gold, 0); o(12.4, 2.6, 0.35, HX.S, 0);
}
function dark(title, sub, notes) {
  const s = pres.addSlide({ masterName: 'DARK', sectionTitle: sec });
  blobs(s);
  if (SECNO[sec] && /^Block/.test(title)) s.addText(SECNO[sec], { isTextBox: true, x: 0.75, y: 0.75, w: 3, h: 1.5, fontSize: 96, bold: true, color: SECCOL[sec], margin: 0 });
  s.addText(title, { placeholder: 'title' });
  if (sub) s.addText(sub, { placeholder: 'body' });
  if (notes) s.addNotes(notes);
  return s;
}
const T = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, fontSize: 16, color: HX.navy, valign: 'top', margin: 0.08 }, o));
function card(s, x, y, w, h, fill, o = {}) {
  const white = fill === HX.white;
  const line = o.line && o.line !== HX.line ? o.line : null;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.14, fill: { color: fill }, line: { color: line || fill, width: line ? 1.5 : 0 }, objectName: o.name,
    shadow: white || line ? { type: 'outer', blur: 10, offset: 2, angle: 90, color: '1B2A4A', opacity: 0.12 } : undefined });
}
// chip: small rounded label
function chip(s, x, y, text, fill, color = HX.white, w = 1.6) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.38, rectRadius: 0.19, fill: { color: fill }, line: { color: fill, width: 0 } });
  T(s, text, { x, y, w, h: 0.38, fontSize: 12, bold: true, color, align: 'center', valign: 'middle', margin: 0 });
}
// circle with a letter/number
function dot(s, x, y, d, fill, text, color = HX.white, fs = 18) {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill, width: 0 } });
  T(s, text, { x, y, w: d, h: d, fontSize: fs, bold: true, color, align: 'center', valign: 'middle', margin: 0 });
}
// lines -> paragraphs with optional bold lead
function paras(items, o = {}) {
  const out = [];
  items.forEach((it, i) => {
    const last = i === items.length - 1;
    const base = { bullet: o.bullet ? (o.num ? { type: 'number' } : true) : false, paraSpaceAfter: o.gap ?? 8, breakLine: !last };
    if (Array.isArray(it)) {
      out.push({ text: it[0], options: Object.assign({}, base, { bold: true, breakLine: false, color: o.leadColor }) });
      out.push({ text: it[1], options: Object.assign({}, base, { bullet: false }) });
    } else out.push({ text: it, options: base });
  });
  return out;
}
function table(s, rows, o) {
  const head = rows[0].map(h => ({ text: h, options: { bold: true, color: HX.white, fill: { color: o.headFill || HX.navy }, fontSize: o.fs || 15 } }));
  const body = rows.slice(1).map((r, i) => r.map((c, j) => ({ text: String(c), options: { color: HX.navy, fontSize: o.fs || 15, bold: j === 0, fill: { color: i % 2 ? HX.white : (o.zebra || HX.zeb) } } })));
  s.addTable([head, ...body], { x: o.x, y: o.y, w: o.w, colW: o.colW, border: { type: 'solid', color: HX.line, pt: 0.75 }, valign: 'middle', margin: [0.06, 0.1, 0.06, 0.1], rowH: o.rowH || 0.5 });
}
function optionList(s, x, y, w, opts, o = {}) {
  // opts: ['text',...]; o.answer index highlights; o.letters default A..
  const L = o.letters || 'ABCD';
  const h = o.h || 0.55;
  opts.forEach((t, i) => {
    const right = o.answer === i;
    card(s, x, y + i * (h + 0.12), w, h, right ? HX.okT : HX.soft, { line: right ? HX.ok : undefined });
    dot(s, x + 0.1, y + i * (h + 0.12) + (h - 0.4) / 2, 0.4, right ? HX.ok : HX.navy, L[i], HX.white, 14);
    T(s, t, { x: x + 0.6, y: y + i * (h + 0.12), w: w - 0.7, h, fontSize: o.fs || 17, valign: 'middle', bold: right });
  });
}

// =====================================================================
section('Welcome');
{
  const s = pres.addSlide({ masterName: 'DARK', sectionTitle: sec });
  blobs(s);
  s.addNotes('WELCOME (0:00). Greet students as they arrive. Show the course website on the board and confirm everyone has their access code. Today we learn how the test works, try every part once together, and finish by setting targets.');
  chip(s, 0.8, 1.05, 'SESSION 01 OF 12', HX.gold, HX.navy, 2.2);
  T(s, 'Know the TOEIC Test and Take Your Diagnostic', { x: 0.8, y: 1.7, w: 6.4, h: 2.6, fontSize: 44, bold: true, color: HX.white, valign: 'top', margin: 0 });
  T(s, 'TOEIC Prep Course', { x: 0.8, y: 4.45, w: 6.4, h: 0.45, fontSize: 20, bold: true, color: 'C9D3E8', margin: 0 });
  T(s, 'Elevate with Ms. Maria · Learnovate Qatar', { x: 0.8, y: 4.9, w: 6.4, h: 0.45, fontSize: 18, color: 'C9D3E8', margin: 0 });
  ['Listening', 'Reading', 'Speaking', 'Writing'].forEach((t, i) => chip(s, 0.8 + i * 1.55, 5.65, t, [HX.L, HX.R, HX.S, HX.W][i], HX.white, 1.42));
  card(s, 7.45, 1.35, 5.2, 3.6, HX.white);
  s.addImage({ path: path.join(IMG, 'p_typing.png'), x: 7.6, y: 1.5, w: 4.9, h: 3.19, altText: 'Illustration: a woman typing on a laptop at an office desk.' });
}

{
  const s = content('Today’s two hours', 'AGENDA (0:02). Walk through the five blocks. Tell students the timing so they know the class has a clear plan. The Study Hub homework at the end is their diagnostic: it shows their starting point.');
  const blocks = [
    ['0:00–0:20', 'Map the two tests', 'Listening & Reading · Speaking & Writing', HX.L],
    ['0:20–0:40', 'Explain scoring', '10–990 and 0–200 · no penalty for guessing', HX.R],
    ['0:40–1:22', 'Try every part', 'L&R Parts 1–7, then each Speaking & Writing task', HX.S],
    ['1:22–1:45', 'Teach the error causes', 'Five causes you will log all course', HX.W],
    ['1:45–2:00', 'Set targets', 'Your score goal and your Study Hub', HX.gold]
  ];
  blocks.forEach((b, i) => {
    const y = 1.45 + i * 1.04;
    card(s, 0.6, y, 12.1, 0.9, HX.soft);
    dot(s, 0.8, y + 0.15, 0.6, b[3], String(i + 1), b[3] === HX.gold ? HX.navy : HX.white, 20);
    T(s, b[0], { x: 1.6, y, w: 1.9, h: 0.9, fontSize: 16, bold: true, color: HX.ink, valign: 'middle' });
    T(s, b[1], { x: 3.5, y, w: 4.2, h: 0.9, fontSize: 20, bold: true, valign: 'middle', fontFace: 'Calibri' });
    T(s, b[2], { x: 7.7, y, w: 4.9, h: 0.9, fontSize: 16, color: HX.ink, valign: 'middle' });
  });
}

{
  const s = content('By the end of today, you can…', 'OUTCOMES (0:04). Read these aloud. Come back to this slide at 1:55 and ask students to tick each one.');
  const items = [
    ['Map', 'Name the 4 Listening parts and 3 Reading parts, with the number of questions and the time.', HX.L],
    ['Score', 'Explain the score ranges and why you should never leave an answer blank.', HX.R],
    ['Try', 'Try every Listening and Reading part, and each Speaking and Writing task.', HX.S],
    ['Diagnose', 'Name the five causes of a mistake: Distractor, Vocabulary, Grammar, Timing, Inference.', HX.W],
    ['Plan', 'Set a target score for each section and know this week’s Study Hub tasks.', HX.gold]
  ];
  items.forEach((it, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.6 + col * 6.15, y = 1.45 + row * 1.75, w = i === 4 ? 12.1 : 5.95;
    card(s, x, y, w, 1.55, HX.soft);
    chip(s, x + 0.25, y + 0.22, it[0].toUpperCase(), it[2], it[2] === HX.gold ? HX.navy : HX.white, 1.5);
    T(s, it[1], { x: x + 0.2, y: y + 0.68, w: w - 0.4, h: 0.8, fontSize: 17 });
  });
}

{
  const s = content('Warm-up: Why do you need TOEIC?', 'WARM-UP (0:06–0:10). Pair work, 3 minutes. Then take 3–4 answers. Write any score requirements students mention on the board: you will use them at 1:40 when they set targets. If a student does not know the required score, their homework is to ask their employer or university.');
  T(s, 'Talk to a partner for 3 minutes.', { x: 0.6, y: 1.35, w: 12, h: 0.5, fontSize: 20, color: HX.ink });
  const qs = [['1', 'Who asked you for a TOEIC score: an employer, a university, or a licensing body?'],
    ['2', 'Which test do they want: Listening & Reading, Speaking & Writing, or both?'],
    ['3', 'What score do they ask for, and by when do you need it?']];
  qs.forEach((q, i) => {
    const y = 2.05 + i * 1.3;
    card(s, 0.6, y, 12.1, 1.1, i === 1 ? HX.goldT : HX.soft);
    dot(s, 0.85, y + 0.25, 0.6, HX.navy, q[0]);
    T(s, q[1], { x: 1.7, y, w: 10.8, h: 1.1, fontSize: 21, valign: 'middle' });
  });
}

// =====================================================================
section('Map the tests');
dark('Block 1 · Map the two tests', '0:00–0:20 on your plan · Listening & Reading, then Speaking & Writing',
  'SECTION DIVIDER. Open the course website → Session 1 → Live tab → Test Map, and keep it on the second screen if you have one.');

{
  const s = content('Two tests, two separate score reports', 'TWO TESTS (0:10). Many students think TOEIC is one test. It is two separate tests with separate scores. Most employers in our region ask for Listening & Reading. Some also ask for Speaking & Writing. Ask: which one did your employer ask for?');
  const col = (x, fill, tint, head, rows) => {
    card(s, x, 1.45, 5.95, 5.25, tint);
    T(s, head, { x: x + 0.3, y: 1.6, w: 5.4, h: 0.6, fontSize: 24, bold: true, color: fill, fontFace: 'Calibri' });
    rows.forEach((r, i) => {
      const y = 2.35 + i * 1.05;
      T(s, r[0], { x: x + 0.3, y, w: 2.4, h: 0.95, fontSize: 30, bold: true, color: HX.navy, valign: 'middle', fontFace: 'Calibri' });
      T(s, r[1], { x: x + 2.7, y, w: 3.05, h: 0.95, fontSize: 16, color: HX.ink, valign: 'middle' });
    });
  };
  col(0.6, HX.L, HX.Lt, 'Listening & Reading', [['200', 'multiple-choice questions'], ['≈ 2 hrs', 'about 45 min Listening + 75 min Reading'], ['10–990', 'total score (5–495 for each section)'], ['Pick', 'one answer: A, B, C or D (Part 2: A, B or C)']]);
  col(6.75, HX.S, HX.St, 'Speaking & Writing', [['11 + 8', 'Speaking questions + Writing questions'], ['≈ 80 min', 'about 20 min Speaking + 60 min Writing'], ['0–200', 'for Speaking and 0–200 for Writing'], ['Produce', 'you speak into a microphone and type answers']]);
}

{
  const s = content('Listening · about 45 minutes · 100 questions', 'LISTENING (0:12). Key facts to stress: (1) every recording plays ONCE; (2) in Parts 1 and 2 nothing is printed except the photo, so you only hear the options; (3) Part 2 has only three choices; (4) in Parts 3 and 4 the questions and options are printed, and some questions use a graphic. Click Listening on the Test Map to show the same table live.');
  table(s, [['Part', 'What you hear', 'What you see', 'Questions', 'Choices'],
    ['1 · Photographs', 'Four statements about a photo', 'The photo only', '6', 'A–D'],
    ['2 · Question-Response', 'A question or statement, then three responses', 'Nothing printed', '25', 'A–C'],
    ['3 · Conversations', 'Conversations, 2 or 3 speakers', 'Questions and choices; some graphics', '39 (13 × 3)', 'A–D'],
    ['4 · Talks', 'Short talks by one speaker', 'Questions and choices; some graphics', '30 (10 × 3)', 'A–D']],
    { x: 0.6, y: 1.45, w: 12.1, colW: [2.6, 3.6, 3.3, 1.5, 1.1], rowH: 0.72, headFill: HX.L, zebra: HX.Lt, fs: 16 });
  card(s, 0.6, 5.35, 12.1, 1.25, HX.goldT);
  T(s, [{ text: 'Remember: ', options: { bold: true } }, { text: 'each recording plays only once, and the test moves on by itself. Read the printed questions for Parts 3 and 4 before the audio starts.' }],
    { x: 0.85, y: 5.35, w: 11.6, h: 1.25, fontSize: 19, valign: 'middle' });
}

{
  const s = content('Reading · 75 minutes · 100 questions', 'READING (0:15). One clock for all of Reading: nobody tells you when to move from Part 5 to Part 7, so students must manage their own time. Show the suggested time plan; it is our course plan, not an ETS rule. Part 7 is long: many test takers run out of time there, which is why we practise timing all course.');
  table(s, [['Part', 'What you do', 'Questions'],
    ['5 · Incomplete Sentences', 'Choose the word or phrase that completes one sentence', '30'],
    ['6 · Text Completion', 'Fill blanks in short texts; one blank needs a whole sentence', '16 (4 texts × 4)'],
    ['7 · Single passages', 'Read one text (e-mail, notice, chat, article) and answer', '29'],
    ['7 · Multiple passages', 'Connect information across 2 or 3 related texts', '25']],
    { x: 0.6, y: 1.45, w: 7.6, colW: [2.6, 3.6, 1.4], rowH: 0.78, headFill: HX.R, zebra: HX.Rt, fs: 15 });
  card(s, 8.55, 1.45, 4.15, 5.15, HX.soft);
  T(s, 'Suggested time plan', { x: 8.8, y: 1.6, w: 3.7, h: 0.5, fontSize: 20, bold: true, fontFace: 'Calibri' });
  [['Part 5', '≈ 10 min'], ['Part 6', '≈ 10 min'], ['Part 7', '≈ 50 min'], ['Check & guess', '≈ 5 min']].forEach((r, i) => {
    const y = 2.25 + i * 0.85;
    card(s, 8.8, y, 3.65, 0.7, HX.white);
    T(s, r[0], { x: 8.95, y, w: 1.9, h: 0.7, fontSize: 17, bold: true, valign: 'middle' });
    T(s, r[1], { x: 10.8, y, w: 1.55, h: 0.7, fontSize: 17, color: HX.R, bold: true, valign: 'middle', align: 'right' });
  });
  T(s, 'One 75-minute clock covers all three parts. You control the pace.', { x: 8.8, y: 5.7, w: 3.7, h: 0.8, fontSize: 14, color: HX.ink });
}

{
  const s = content('Speaking · about 20 minutes (with instructions) · 11 questions', 'SPEAKING (0:17). Just a map today; we teach each task in Sessions 9–11. Point out the very short preparation time for Questions 5–10 (3 seconds) and that Question 10 is heard twice. Rating: Q1–10 are rated 0–3 and Q11 is rated 0–5; ETS converts these to a 0–200 scale.');
  table(s, [['Questions', 'Task', 'Preparation', 'Response'],
    ['1–2', 'Read a text aloud', '45 s', '45 s'],
    ['3–4', 'Describe a picture', '45 s', '30 s'],
    ['5–7', 'Respond to questions', '3 s', '15 s · 15 s · 30 s'],
    ['8–10', 'Respond to questions using information provided', '45 s to read, then 3 s', '15 s · 15 s · 30 s (Q10 heard twice)'],
    ['11', 'Express an opinion', '45 s', '60 s']],
    { x: 0.6, y: 1.45, w: 12.1, colW: [1.5, 5.0, 2.6, 3.0], rowH: 0.66, headFill: HX.S, zebra: HX.St, fs: 16 });
  T(s, 'Rated 0–3 for Questions 1–10 and 0–5 for Question 11 · reported on a 0–200 scale', { x: 0.6, y: 5.75, w: 12.1, h: 0.5, fontSize: 17, color: HX.ink });
}

{
  const s = content('Writing · about 60 minutes · 8 questions', 'WRITING (0:19). Again a map only; taught in Sessions 10–11. Stress that the essay needs at least 300 words in 30 minutes and that answers are typed. Then ask the class: “Which of the two tests looks harder to you, and why?” Take two answers and move to scoring.');
  const rows = [['1–5', 'Write a sentence based on a picture', 'Use the two words given', '8 min for all five', '0–3'],
    ['6–7', 'Respond to a written request', 'An e-mail reply with the tasks asked', '10 min each', '0–4'],
    ['8', 'Write an opinion essay', 'Give reasons and examples · 300+ words', '30 min', '0–5']];
  rows.forEach((r, i) => {
    const y = 1.45 + i * 1.6;
    card(s, 0.6, y, 12.1, 1.4, i % 2 ? HX.white : HX.Wt, { line: i % 2 ? HX.line : undefined });
    T(s, 'Q' + r[0], { x: 0.85, y, w: 1.3, h: 1.4, fontSize: 30, bold: true, color: HX.W, valign: 'middle', fontFace: 'Calibri' });
    T(s, [{ text: r[1], options: { bold: true, fontSize: 21, breakLine: true } }, { text: r[2], options: { fontSize: 16, color: HX.ink } }], { x: 2.2, y, w: 6.4, h: 1.4, valign: 'middle' });
    T(s, r[3], { x: 8.6, y, w: 2.3, h: 1.4, fontSize: 18, bold: true, valign: 'middle' });
    chip(s, 10.95, y + 0.5, 'rated ' + r[4], HX.W, HX.white, 1.55);
  });
  T(s, 'Answers are typed on a computer · reported on a 0–200 scale', { x: 0.6, y: 6.25, w: 12.1, h: 0.45, fontSize: 17, color: HX.ink });
}

// =====================================================================
section('Scoring');
dark('Block 2 · How TOEIC is scored', '0:20–0:40 on your plan', 'SECTION DIVIDER.');

{
  const s = content('The score ranges', 'SCORE RANGES (0:21). There is no pass or fail on TOEIC. The organisation that asks for the score sets the required level. Speaking and Writing scores go up in steps of 10.');
  const stat = (x, w, big, label, fill, tint) => {
    card(s, x, 1.5, w, 2.5, tint);
    T(s, big, { x, y: 1.65, w, h: 1.2, fontSize: 54, bold: true, color: fill, align: 'center', valign: 'middle', fontFace: 'Calibri' });
    T(s, label, { x: x + 0.2, y: 2.9, w: w - 0.4, h: 0.9, fontSize: 18, align: 'center', color: HX.navy });
  };
  stat(0.6, 3.9, '5–495', 'Listening', HX.L, HX.Lt);
  stat(4.7, 3.9, '5–495', 'Reading', HX.R, HX.Rt);
  stat(8.8, 3.9, '10–990', 'Listening & Reading total', HX.navy, HX.goldT);
  stat2();
  function stat2() {
    card(s, 0.6, 4.25, 5.95, 2.45, HX.St);
    T(s, '0–200', { x: 0.6, y: 4.4, w: 5.95, h: 1.15, fontSize: 50, bold: true, color: HX.S, align: 'center', valign: 'middle', fontFace: 'Calibri' });
    T(s, 'Speaking · steps of 10', { x: 0.6, y: 5.6, w: 5.95, h: 0.7, fontSize: 18, align: 'center' });
    card(s, 6.75, 4.25, 5.95, 2.45, HX.Wt);
    T(s, '0–200', { x: 6.75, y: 4.4, w: 5.95, h: 1.15, fontSize: 50, bold: true, color: HX.W, align: 'center', valign: 'middle', fontFace: 'Calibri' });
    T(s, 'Writing · steps of 10', { x: 6.75, y: 5.6, w: 5.95, h: 0.7, fontSize: 18, align: 'center' });
  }
}

{
  const s = content('How your Listening & Reading score is made', 'RAW TO SCALED (0:26). Draw this on the board as well. Points to make: (1) every question is worth the same; (2) a wrong answer costs nothing more than a blank, so ALWAYS guess; (3) ETS converts the number correct into the scaled score using statistical tables for each test form, and these tables are not published. So any practice score, including ours, is an estimate. Our course reports your practice as “number correct” plus an estimated range.');
  const steps = [['1', 'Count correct answers', 'Listening: number right out of 100. Reading: number right out of 100.', HX.L],
    ['2', 'No penalty for wrong answers', 'A wrong answer and a blank both score 0. A guess can be right, a blank never is.', HX.gold],
    ['3', 'ETS converts to a scaled score', 'Each test form has its own conversion. The tables are not published, so practice scores are estimates.', HX.R]];
  steps.forEach((st, i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.5, 3.9, 4.0, HX.soft);
    dot(s, x + 0.3, 1.75, 0.8, st[3], st[0], st[3] === HX.gold ? HX.navy : HX.white, 26);
    T(s, st[1], { x: x + 0.3, y: 2.75, w: 3.3, h: 1.0, fontSize: 21, bold: true, fontFace: 'Calibri' });
    T(s, st[2], { x: x + 0.3, y: 3.75, w: 3.3, h: 1.65, fontSize: 16, color: HX.ink });
    if (i < 2) s.addShape(pres.shapes.RIGHT_ARROW, { x: x + 3.88, y: 3.3, w: 0.24, h: 0.4, fill: { color: HX.line }, line: { color: HX.line, width: 0 } });
  });
  card(s, 0.6, 5.8, 12.1, 0.9, HX.okT);
  T(s, [{ text: 'Test-day rule: ', options: { bold: true } }, { text: 'never leave a blank. If time is almost up, choose a letter for every question left.' }], { x: 0.85, y: 5.8, w: 11.6, h: 0.9, fontSize: 19, valign: 'middle' });
}

{
  const s = content('How Speaking & Writing are scored', 'S&W RATING (0:31). Trained raters score each response on a scale, and ETS converts the ratings to 0–200. In the course, the Writing tool can give AI feedback on the same scales, and I rate your recordings in the Teacher Portal.');
  table(s, [['Section', 'Questions', 'Rated on', 'What raters look for'],
    ['Speaking', '1–2 (read aloud)', '0–3', 'Pronunciation and intonation & stress'],
    ['Speaking', '3–10', '0–3', 'Complete, relevant, clear answers'],
    ['Speaking', '11 (opinion)', '0–5', 'A clear opinion with reasons and examples'],
    ['Writing', '1–5 (picture sentences)', '0–3', 'Grammar, and the sentence matches the picture'],
    ['Writing', '6–7 (e-mail)', '0–4', 'All requested tasks done, organisation, language'],
    ['Writing', '8 (essay)', '0–5', 'Opinion supported with reasons, organisation, language']],
    { x: 0.6, y: 1.45, w: 12.1, colW: [1.8, 3.1, 1.5, 5.7], rowH: 0.62, fs: 16 });
  T(s, 'The ratings are converted to a score from 0 to 200 for each section.', { x: 0.6, y: 6.05, w: 12.1, h: 0.5, fontSize: 17, color: HX.ink });
}

{
  const s = content('Quick check: true or false?', 'QUICK CHECK (0:35–0:40). Students show thumbs up (true) or down (false) for each. Answers: 1 FALSE (Part 2 has three choices: A, B, C). 2 FALSE (recordings play once). 3 FALSE (no penalty; always guess). 4 FALSE (one 75-minute clock for all of Reading). 5 TRUE (Q8 needs at least 300 words in 30 minutes). Next slide shows the answers.');
  ['Listening Part 2 has four answer choices.', 'You can replay a Listening recording once if you missed it.', 'A wrong answer takes points away from your score.', 'Each Reading part has its own time limit.', 'The Writing essay should be at least 300 words.'].forEach((q, i) => {
    const y = 1.45 + i * 1.03;
    card(s, 0.6, y, 12.1, 0.88, HX.soft);
    dot(s, 0.8, y + 0.17, 0.55, HX.navy, String(i + 1), HX.white, 16);
    T(s, q, { x: 1.55, y, w: 8.6, h: 0.88, fontSize: 20, valign: 'middle' });
    T(s, 'TRUE  /  FALSE', { x: 10.2, y, w: 2.3, h: 0.88, fontSize: 16, bold: true, color: HX.mute, valign: 'middle', align: 'right' });
  });
}

{
  const s = content('Quick check: answers', 'ANSWERS. Spend a moment on number 3: it changes test behaviour more than anything else today.');
  [['Listening Part 2 has four answer choices.', false, 'Three choices: A, B or C.'], ['You can replay a Listening recording once if you missed it.', false, 'Every recording plays once.'],
    ['A wrong answer takes points away from your score.', false, 'No penalty. Always guess.'], ['Each Reading part has its own time limit.', false, 'One 75-minute clock for all of Reading.'],
    ['The Writing essay should be at least 300 words.', true, 'Question 8: 300+ words in 30 minutes.']].forEach((q, i) => {
    const y = 1.45 + i * 1.03;
    card(s, 0.6, y, 12.1, 0.88, q[1] ? HX.okT : HX.soft);
    chip(s, 0.8, y + 0.25, q[1] ? 'TRUE' : 'FALSE', q[1] ? HX.ok : HX.bad, HX.white, 1.2);
    T(s, q[0], { x: 2.15, y, w: 5.6, h: 0.88, fontSize: 17, valign: 'middle' });
    T(s, q[2], { x: 7.8, y, w: 4.75, h: 0.88, fontSize: 17, bold: true, valign: 'middle' });
  });
}

// =====================================================================
section('Every part');
dark('Block 3 · Try every part once', '0:40–1:22 on your plan · Listening Parts 1–4, Reading Parts 5–7, then Speaking & Writing',
  'SECTION DIVIDER. For the Listening items, read the script aloud ONCE at natural speed (or with a student as the second speaker). Do not repeat it: students should feel the “once only” rule. These items are different from the homework diagnostic, so the homework stays a fair check.');

{
  const s = content('Part 1 · Photographs', 'PART 1 (0:41). Give students 5 seconds to look and name: WHO, ACTION, OBJECTS, PLACE (write it on the board). Then read the four statements ONCE, slowly:\n(A) He’s writing on the whiteboard.\n(B) He’s sitting at a table.\n(C) He’s drinking from a cup.\n(D) He’s putting papers in a drawer.\nStudents write a letter, then go to the next slide.');
  s.addImage({ path: path.join(IMG, 'p1_s1_photo.jpg'), x: 0.6, y: 1.55, w: 7.4, h: 4.93, rounding: false, altText: 'A meeting room. A man sits at a table. Papers and a cup are on the table and a whiteboard is on the wall.' });
  card(s, 8.3, 1.4, 4.4, 5.42, HX.Lt);
  T(s, 'In the test you only SEE the photo.', { x: 8.55, y: 1.55, w: 3.9, h: 0.9, fontSize: 18, bold: true, color: HX.L });
  T(s, 'Before the audio, name:', { x: 8.55, y: 2.45, w: 3.9, h: 0.5, fontSize: 17 });
  T(s, paras(['Who?', 'Action?', 'Objects?', 'Place?'], { bullet: true, gap: 6 }), { x: 8.55, y: 2.95, w: 3.9, h: 1.9, fontSize: 18 });
  T(s, 'Listen: (A)  (B)  (C)  (D)', { x: 8.55, y: 5.3, w: 3.9, h: 0.6, fontSize: 20, bold: true });
  T(s, 'Four statements, heard once', { x: 8.55, y: 5.9, w: 3.9, h: 0.5, fontSize: 14, color: HX.ink });
}

{
  const s = content('Part 1 · Answer and why', 'PART 1 ANSWER. B. Stress the trap: the whiteboard, cup and papers are all in the picture, but the man is not USING them. In Part 1 the right answer matches the action and the objects together.');
  s.addImage({ path: path.join(IMG, 'p1_s1_photo.jpg'), x: 0.6, y: 1.4, w: 4.6, h: 3.07, altText: 'The same meeting room photo: a man sitting at a table.' });
  optionList(s, 5.5, 1.4, 7.2, ['He’s writing on the whiteboard.', 'He’s sitting at a table.', 'He’s drinking from a cup.', 'He’s putting papers in a drawer.'], { answer: 1 });
  card(s, 0.6, 4.95, 12.1, 1.75, HX.goldT);
  T(s, [{ text: 'Why B: ', options: { bold: true } }, { text: 'he is sitting at the table. The whiteboard, the cup and the papers are in the photo, but he is not writing, drinking or putting anything away. ' },
    { text: 'Trap: ', options: { bold: true } }, { text: 'a statement that names an object you can see, with the wrong action.' }], { x: 0.85, y: 4.95, w: 11.6, h: 1.75, fontSize: 18, valign: 'middle' });
}

{
  const s = content('Part 2 · Question-Response', 'PART 2 (0:45). Read ONCE with natural intonation:\nQuestion: “Where should I leave these invoices?”\n(A) Yes, I paid them yesterday.\n(B) Just put them on my desk.\n(C) At the end of the month.\nNothing is printed in the real test: students see only this screen. Ask them to write A, B or C.');
  card(s, 0.6, 1.45, 7.3, 5.25, HX.Lt);
  T(s, 'What you see in the test:', { x: 0.9, y: 1.6, w: 6.8, h: 0.5, fontSize: 18, color: HX.ink });
  T(s, 'Mark your answer.', { x: 0.9, y: 2.3, w: 6.8, h: 0.8, fontSize: 30, bold: true, fontFace: 'Calibri' });
  ['A', 'B', 'C'].forEach((l, i) => dot(s, 1.2 + i * 1.6, 3.5, 1.0, HX.white, l, HX.navy, 28));
  T(s, 'No question and no answers are printed. You hear a question and three responses, once.', { x: 0.9, y: 5.0, w: 6.8, h: 1.2, fontSize: 18 });
  card(s, 8.2, 1.45, 4.5, 5.25, HX.soft);
  T(s, 'Listen for the first words', { x: 8.45, y: 1.6, w: 4.0, h: 0.6, fontSize: 20, bold: true, fontFace: 'Calibri' });
  T(s, paras([['Where → ', 'a place'], ['When → ', 'a time'], ['Who → ', 'a person'], ['Why → ', 'a reason'], ['Yes/No question → ', 'yes, no, or a natural reply']], { gap: 10 }), { x: 8.45, y: 2.3, w: 4.0, h: 4.2, fontSize: 18 });
}

{
  const s = content('Part 2 · Answer and why', 'PART 2 ANSWER. B. A is a yes/no answer to a WH-question and reuses the idea of invoices (“paid”). C answers “When?”, not “Where?”. Teach: “yes” and “no” almost never answer a WH-question.');
  card(s, 0.6, 1.45, 12.1, 0.9, HX.Lt);
  T(s, [{ text: 'You heard:  ', options: { color: HX.ink } }, { text: '“Where should I leave these invoices?”', options: { bold: true } }], { x: 0.85, y: 1.45, w: 11.6, h: 0.9, fontSize: 21, valign: 'middle' });
  optionList(s, 0.6, 2.6, 12.1, ['Yes, I paid them yesterday.', 'Just put them on my desk.', 'At the end of the month.'], { answer: 1, letters: 'ABC', h: 0.6 });
  card(s, 0.6, 4.95, 12.1, 1.75, HX.goldT);
  T(s, [{ text: 'Why B: ', options: { bold: true } }, { text: '“Where” asks for a place, and “on my desk” is a place. ' }, { text: 'A ', options: { bold: true } }, { text: 'answers yes/no and links to “invoices” with “paid”. ' }, { text: 'C ', options: { bold: true } }, { text: 'gives a time, which answers “When?”.' }],
    { x: 0.85, y: 4.95, w: 11.6, h: 1.75, fontSize: 18, valign: 'middle' });
}

const P3 = [['Woman', 'Hi, Karim. Did you book the meeting room for the client visit on Thursday?'],
  ['Man', 'I tried, but the large room is closed that day. They’re putting in new lights.'],
  ['Woman', 'Hmm. The small room only holds six people, and eight are coming.'],
  ['Man', 'Why don’t we use the café downstairs? It’s quiet in the mornings. I’ll call them now and reserve a table.']];
const P3Q = [['What are the speakers mainly discussing?', ['A new product', 'A place for a meeting', 'A client’s complaint', 'A training schedule'], 1, '“Did you book the meeting room…?” The whole conversation is about where to meet.'],
  ['What problem does the man mention?', ['A room is unavailable.', 'The client is late.', 'The lights are too bright.', 'Some chairs are missing.'], 0, '“The large room is closed that day.” “Lights” is repeated in C, but the lights are not the problem: they are the reason the room is closed.'],
  ['What will the man probably do next?', ['Send an e-mail', 'Cancel the visit', 'Move some furniture', 'Call a café'], 3, '“I’ll call them now and reserve a table.” “Them” is the café.']];
{
  const s = content('Part 3 · Conversations', 'PART 3 (0:49). Give students 15 seconds to READ the three questions first and underline key words (discussing, problem, next). Then read the conversation ONCE with a student:\n' + P3.map(l => l[0] + ': ' + l[1]).join('\n') + '\nStudents answer all three, then next slide.');
  P3Q.forEach((q, i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.45, 3.9, 5.25, HX.Lt);
    T(s, (i + 1) + '. ' + q[0], { x: x + 0.2, y: 1.6, w: 3.5, h: 1.25, fontSize: 18, bold: true });
    q[1].forEach((o, j) => T(s, '(' + 'ABCD'[j] + ')  ' + o, { x: x + 0.2, y: 3.0 + j * 0.85, w: 3.5, h: 0.75, fontSize: 16, valign: 'middle' }));
  });
}
{
  const s = content('Part 3 · Answers and why', 'PART 3 ANSWERS: B, A, D. Then show the script and point out: the answers come in the same order as the questions, and the right options paraphrase the audio (“closed” → “unavailable”).');
  P3Q.forEach((q, i) => {
    const y = 1.45 + i * 1.75;
    card(s, 0.6, y, 12.1, 1.6, i % 2 ? HX.white : HX.soft, { line: i % 2 ? HX.line : undefined });
    chip(s, 0.85, y + 0.2, (i + 1) + ' → ' + 'ABCD'[q[2]], HX.ok, HX.white, 1.25);
    T(s, q[0] + '  ' + q[1][q[2]], { x: 2.3, y: y + 0.1, w: 10.2, h: 0.55, fontSize: 18, bold: true });
    T(s, q[3], { x: 2.3, y: y + 0.65, w: 10.2, h: 0.85, fontSize: 16, color: HX.ink });
  });
}

const P4 = 'Attention, passengers on Flight 418 to Muscat. This flight is now departing from Gate 22, not Gate 15. The change is due to maintenance work near the original gate. Boarding will begin in twenty minutes. Passengers traveling with small children are invited to board first. Thank you for your patience.';
const P4Q = [['Where is the announcement being made?', ['At a train station', 'At an airport', 'At a hotel', 'At a bus terminal'], 1, '“Passengers on Flight 418… Gate 22.” Flights and gates mean an airport.'],
  ['Why has the gate changed?', ['The flight is full.', 'The weather is bad.', 'Work is being done.', 'A plane is late.'], 2, '“The change is due to maintenance work.” Maintenance work = work being done.'],
  ['Who is invited to board first?', ['People with young children', 'Business-class passengers', 'Airline staff', 'Passengers with heavy bags'], 0, '“Passengers traveling with small children are invited to board first.” Small = young.']];
{
  const s = content('Part 4 · Talks', 'PART 4 (0:53). Same routine: 15 seconds to read the questions, then read the announcement ONCE:\n' + P4 + '\nNotice the change of gate: TOEIC loves corrections (“not Gate 15”).');
  P4Q.forEach((q, i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.45, 3.9, 5.25, HX.Lt);
    T(s, (i + 1) + '. ' + q[0], { x: x + 0.2, y: 1.6, w: 3.5, h: 1.25, fontSize: 18, bold: true });
    q[1].forEach((o, j) => T(s, '(' + 'ABCD'[j] + ')  ' + o, { x: x + 0.2, y: 3.0 + j * 0.85, w: 3.5, h: 0.75, fontSize: 16, valign: 'middle' }));
  });
}
{
  const s = content('Part 4 · Answers and why', 'PART 4 ANSWERS: B, C, A. Ask: which words in the audio became different words in the correct answers? (maintenance work → work being done; small → young).');
  P4Q.forEach((q, i) => {
    const y = 1.45 + i * 1.75;
    card(s, 0.6, y, 12.1, 1.6, i % 2 ? HX.white : HX.soft, { line: i % 2 ? HX.line : undefined });
    chip(s, 0.85, y + 0.2, (i + 1) + ' → ' + 'ABCD'[q[2]], HX.ok, HX.white, 1.25);
    T(s, q[0] + '  ' + q[1][q[2]], { x: 2.3, y: y + 0.1, w: 10.2, h: 0.55, fontSize: 18, bold: true });
    T(s, q[3], { x: 2.3, y: y + 0.65, w: 10.2, h: 0.85, fontSize: 16, color: HX.ink });
  });
}

const P5 = [['The manager asked all staff to arrive ______ for the safety training.', ['punctual', 'punctually', 'punctuality', 'punctuate'], 1, 'The blank describes the verb “arrive”, so we need an adverb: punctually.'],
  ['Mr. Saleh has been working here ______ fifteen years.', ['since', 'during', 'for', 'ago'], 2, '“For” + a length of time with the present perfect. “Since” needs a starting point (since 2010).'],
  ['Please ______ your receipt in case you need to return the item.', ['keep', 'keeps', 'kept', 'keeping'], 0, 'A request with “Please” uses the base form of the verb: please keep.']];
{
  const s = content('Part 5 · Incomplete Sentences', 'PART 5 (0:57). Give 1 minute for all three (about 20 seconds each: that is the real-test pace). Teach the routine: look at the four choices FIRST. Same root with different endings = a word-form question; find the part of speech the blank needs.');
  P5.forEach((q, i) => {
    const y = 1.45 + i * 1.75;
    card(s, 0.6, y, 12.1, 1.6, HX.Rt);
    T(s, (i + 1) + '.  ' + q[0], { x: 0.85, y: y + 0.12, w: 11.6, h: 0.7, fontSize: 19, bold: true });
    T(s, q[1].map((o, j) => '(' + 'ABCD'[j] + ') ' + o).join('        '), { x: 0.85, y: y + 0.85, w: 11.6, h: 0.6, fontSize: 18 });
  });
}
{
  const s = content('Part 5 · Answers and why', 'PART 5 ANSWERS: B, C, A. For question 1 show the clue: arrive (verb) + ______ → adverb. For question 2 contrast for/since on the board.');
  P5.forEach((q, i) => {
    const y = 1.45 + i * 1.75;
    card(s, 0.6, y, 12.1, 1.6, i % 2 ? HX.white : HX.soft, { line: i % 2 ? HX.line : undefined });
    chip(s, 0.85, y + 0.2, (i + 1) + ' → ' + 'ABCD'[q[2]], HX.ok, HX.white, 1.25);
    T(s, q[0].replace('______', q[1][q[2]].toUpperCase()), { x: 2.3, y: y + 0.1, w: 10.2, h: 0.6, fontSize: 18, bold: true });
    T(s, q[3], { x: 2.3, y: y + 0.7, w: 10.2, h: 0.8, fontSize: 16, color: HX.ink });
  });
}

const P6Q = [[['because', 'because of', 'although', 'unless'], 1, '“Because of” + a noun phrase (“the national holiday”). “Because” needs a subject and a verb.'],
  [['Orders placed online will be shipped on Monday.', 'Our new store opened last month.', 'The holiday is celebrated every year.', 'Please update your password regularly.'], 0, 'The text is about the office being closed. Only A tells customers what happens to orders during the closure.'],
  [['contact', 'contacted', 'contacting', 'to contact'], 0, 'After “please” we use the base form of the verb: please contact.']];
{
  const s = content('Part 6 · Text Completion', 'PART 6 (1:00). Students read the whole notice, not only the sentence with the blank: question 2 needs a full sentence that fits the text around it. 2 minutes.');
  card(s, 0.6, 1.45, 5.6, 5.25, HX.soft);
  T(s, [{ text: 'NOTICE TO CUSTOMERS', options: { bold: true, breakLine: true, fontSize: 18 } },
    { text: '\nOur offices will be closed on Thursday ', options: {} }, { text: '__1__', options: { bold: true, color: HX.R } }, { text: ' the national holiday. ', options: {} },
    { text: '__2__', options: { bold: true, color: HX.R } }, { text: ' If you have an urgent question, please ', options: {} }, { text: '__3__', options: { bold: true, color: HX.R } }, { text: ' our help desk by e-mail. We will reply within one business day.', options: {} }],
    { x: 0.85, y: 1.65, w: 5.1, h: 4.9, fontSize: 19, lineSpacingMultiple: 1.2 });
  P6Q.forEach((q, i) => {
    const y = 1.45 + i * 1.78;
    card(s, 6.45, y, 6.25, 1.62, HX.Rt);
    T(s, String(i + 1), { x: 6.6, y: y + 0.08, w: 0.4, h: 0.4, fontSize: 18, bold: true, color: HX.R });
    T(s, q[0].map((o, j) => '(' + 'ABCD'[j] + ') ' + o).join('\n'), { x: 7.0, y: y + 0.05, w: 5.6, h: 1.52, fontSize: i === 1 ? 14 : 15, valign: 'middle' });
  });
}
{
  const s = content('Part 6 · Answers and why', 'PART 6 ANSWERS: B, A, A. Question 2 is the sentence-insertion type that only Part 6 has: the answer must connect to the ideas before and after it.');
  P6Q.forEach((q, i) => {
    const y = 1.45 + i * 1.75;
    card(s, 0.6, y, 12.1, 1.6, i % 2 ? HX.white : HX.soft, { line: i % 2 ? HX.line : undefined });
    chip(s, 0.85, y + 0.2, (i + 1) + ' → ' + 'ABCD'[q[1]], HX.ok, HX.white, 1.25);
    T(s, q[0][q[1]], { x: 2.3, y: y + 0.1, w: 10.2, h: 0.6, fontSize: 18, bold: true });
    T(s, q[2], { x: 2.3, y: y + 0.7, w: 10.2, h: 0.8, fontSize: 16, color: HX.ink });
  });
}

const P7Q = [['What is the purpose of the e-mail?', ['To announce a new manager', 'To give instructions for a visit', 'To cancel a meeting', 'To ask for a report'], 1, 'The e-mail tells Ms. Novak where to park, what to bring and where to wait: instructions for her visit.'],
  ['What should Ms. Novak bring?', ['A parking permit', 'Her laptop', 'A form of photo ID', 'A printed invitation'], 2, '“Please bring a photo ID.” The parking pass is given to her, so A is a distractor.'],
  ['What is suggested about the meeting?', ['It will take place in the afternoon.', 'It will be held online.', 'It has been moved to Friday.', 'It will start after Ms. Novak signs in.'], 3, 'Inference: she must sign in at reception first and then Mr. Haddad meets her. The text does not say this directly.']];
{
  const s = content('Part 7 · Reading Comprehension', 'PART 7 (1:03). Read the questions first, then scan the e-mail for each answer. 2–3 minutes. Question 3 is an inference question (“suggested”): the answer is not written in one sentence.');
  card(s, 0.6, 1.45, 5.6, 5.25, HX.soft);
  T(s, [{ text: 'To: Irina Novak\nFrom: Omar Haddad\nSubject: Your visit on Tuesday', options: { bold: true, breakLine: true, fontSize: 15 } },
    { text: '\nDear Ms. Novak,\nThank you for agreeing to visit our factory on Tuesday at 10 a.m. When you arrive, please park in Lot B; a parking pass will be waiting for you at the gate. Please bring a photo ID, as all visitors must sign in at reception. After you sign in, I will meet you there and take you to the meeting room.\nBest regards,\nOmar Haddad', options: { fontSize: 15 } }],
    { x: 0.8, y: 1.6, w: 5.25, h: 5.0, lineSpacingMultiple: 1.05 });
  P7Q.forEach((q, i) => {
    const y = 1.45 + i * 1.78;
    card(s, 6.45, y, 6.25, 1.62, HX.Rt);
    T(s, (i + 1) + '. ' + q[0], { x: 6.6, y: y + 0.03, w: 6.0, h: 0.42, fontSize: 15, bold: true });
    T(s, q[1].map((o, j) => '(' + 'ABCD'[j] + ') ' + o).join('\n'), { x: 6.6, y: y + 0.42, w: 6.0, h: 1.18, fontSize: 14 });
  });
}
{
  const s = content('Part 7 · Answers and why', 'PART 7 ANSWERS: B, C, D. Point out the distractor in question 2 (parking pass is mentioned but she does not bring it) and the inference in question 3. Next: try each Speaking and Writing task.');
  P7Q.forEach((q, i) => {
    const y = 1.45 + i * 1.75;
    card(s, 0.6, y, 12.1, 1.6, i % 2 ? HX.white : HX.soft, { line: i % 2 ? HX.line : undefined });
    chip(s, 0.85, y + 0.2, (i + 1) + ' → ' + 'ABCD'[q[2]], HX.ok, HX.white, 1.25);
    T(s, q[0] + '  ' + q[1][q[2]], { x: 2.3, y: y + 0.1, w: 10.2, h: 0.6, fontSize: 18, bold: true });
    T(s, q[3], { x: 2.3, y: y + 0.7, w: 10.2, h: 0.8, fontSize: 16, color: HX.ink });
  });
}

// ---------- Speaking & Writing: try each task type (different from the homework baseline) ----------
const PHOTO = path.join(IMG, 'p1_s1_photo.jpg');
const timerChips = (s, x, y, items, col) => items.forEach((t, i) => chip(s, x + i * 2.05, y, t, col, HX.white, 1.9));
{
  const s = content('Speaking Q1–2 · Read a text aloud', 'SPEAKING Q1–2 (1:08–1:11). Pairs: one reads, one listens for the three marks below, then swap. Give 45 seconds of silent preparation first, like the test. Model the list intonation yourself: “to make, ↗ change, ↗ or cancel ↘ an appointment”. Raters score pronunciation and intonation & stress (0–3 each).');
  timerChips(s, 0.6, 1.4, ['Prepare 45 s', 'Read 45 s'], HX.S);
  card(s, 0.6, 1.95, 7.6, 4.75, HX.white);
  T(s, 'Thank you for calling Westside Dental Clinic. Our office is open Monday to Friday, from eight a.m. to six p.m., and on Saturday mornings. To make, change, or cancel an appointment, press one. For questions about your bill, press two. For all other questions, please stay on the line, and the next available receptionist will help you.',
    { x: 0.9, y: 2.15, w: 7.0, h: 4.4, fontSize: 23, lineSpacingMultiple: 1.3 });
  card(s, 8.5, 1.4, 4.2, 5.3, HX.St);
  T(s, 'Listen for', { x: 8.75, y: 1.55, w: 3.8, h: 0.5, fontSize: 20, bold: true, color: HX.S });
  T(s, paras([['Pauses ', 'at every comma and period'], ['Lists ', 'rise, rise, fall: make ↗ change ↗ or cancel ↘'], ['Stress ', 'key words: names, days, numbers'], ['Clear endings ', '-s and -ed sounds']], { gap: 12 }), { x: 8.75, y: 2.1, w: 3.75, h: 4.4, fontSize: 16 });
}
{
  const s = content('Speaking Q3–4 · Describe a picture', 'SPEAKING Q3–4 (1:11–1:14). 45 seconds to prepare, 30 seconds to speak. Students use the five steps. Then show the model on the next slide. Tip: in 30 seconds, aim for 5–6 sentences; no need to describe everything.');
  timerChips(s, 0.6, 1.4, ['Prepare 45 s', 'Speak 30 s'], HX.S);
  s.addImage({ path: PHOTO, x: 0.6, y: 1.95, w: 7.0, h: 4.67, altText: 'A man in a blue shirt sits at a meeting-room table with papers and a white cup. A whiteboard is behind him.' });
  card(s, 7.9, 1.4, 4.8, 5.3, HX.St);
  T(s, 'Five steps', { x: 8.15, y: 1.55, w: 4.3, h: 0.5, fontSize: 20, bold: true, color: HX.S });
  T(s, paras([['1 Place: ', 'This picture was taken in…'], ['2 Main person: ', 'In the center, I can see…'], ['3 Action: ', 'He is …-ing'], ['4 Details: ', 'On the table / behind him…'], ['5 Feeling: ', 'It looks like…']], { gap: 12 }), { x: 8.15, y: 2.1, w: 4.4, h: 4.5, fontSize: 16 });
}
{
  const s = content('Speaking Q3–4 · Model answer', 'MODEL (1:14). Read it aloud at a natural pace: it takes about 30 seconds. Point out the present continuous for actions (is sitting, is looking) and the place words (in the center, on the table, behind him).');
  s.addImage({ path: PHOTO, x: 0.6, y: 1.4, w: 4.6, h: 3.07, altText: 'The same meeting-room photo.' });
  card(s, 5.5, 1.4, 7.2, 5.3, HX.white);
  T(s, [{ text: 'This picture was taken in a meeting room in an office. ', options: { color: HX.S, bold: true } },
    { text: 'In the center, I can see a man with short dark hair and a beard. He is wearing a light-blue shirt. ' },
    { text: 'He is sitting at a wooden table and looking down at some papers. ', options: { bold: true } },
    { text: 'On the table, there is a white cup on his right. Behind him, there is a large whiteboard, and there is a window on the left. ' },
    { text: 'It looks like he is preparing for a meeting.', options: { color: HX.S, bold: true } }],
    { x: 5.8, y: 1.6, w: 6.6, h: 4.9, fontSize: 19, lineSpacingMultiple: 1.25 });
}
{
  const s = content('Speaking Q11 · Express an opinion', 'SPEAKING Q11 (1:14–1:17). 45 seconds to prepare, 60 seconds to speak. Pairs: one speaks, the partner times it and checks the four parts. Raters score Q11 from 0 to 5: a clear opinion, reasons, examples, and language that is easy to follow.');
  timerChips(s, 0.6, 1.4, ['Prepare 45 s', 'Speak 60 s'], HX.S);
  card(s, 0.6, 1.95, 12.1, 1.35, HX.St);
  T(s, '“Do you agree or disagree with the following statement? It is better to learn a new work skill in a class with a teacher than by yourself online. Give reasons and examples to support your opinion.”', { x: 0.85, y: 1.95, w: 11.6, h: 1.35, fontSize: 18, valign: 'middle', italic: true });
  [['Opinion', 'I agree that… / In my opinion…'], ['Reason 1 + example', 'First, … For example, when I…'], ['Reason 2 + example', 'Second, … Last year, …'], ['Conclusion', 'That is why I believe…']].forEach((r, i) => {
    const x = 0.6 + i * 3.07;
    card(s, x, 3.55, 2.9, 3.15, HX.white);
    dot(s, x + 0.2, 3.75, 0.6, HX.S, String(i + 1), HX.white, 18);
    T(s, r[0], { x: x + 0.2, y: 4.45, w: 2.5, h: 0.8, fontSize: 18, bold: true });
    T(s, r[1], { x: x + 0.2, y: 5.25, w: 2.5, h: 1.3, fontSize: 15, color: HX.ink, italic: true });
  });
}
{
  const s = content('Writing Q1–5 · Write a sentence based on a picture', 'WRITING Q1–5 (1:17–1:19). Students write ONE sentence for each pair of words. Rules: use both words, in any order; you may change the word form (sit → sitting). Possible answers: 1) The man is sitting at a table. 2) There is a cup next to his papers. 3) He is looking at some documents in a meeting room. Raters score 0–3: grammar, and how well the sentence matches the picture.');
  timerChips(s, 0.6, 1.4, ['8 min for Q1–5', 'Rated 0–3'], HX.W);
  s.addImage({ path: PHOTO, x: 0.6, y: 1.95, w: 6.4, h: 4.27, altText: 'The same meeting-room photo.' });
  card(s, 7.3, 1.95, 5.4, 4.75, HX.Wt);
  T(s, 'One sentence for each pair:', { x: 7.55, y: 2.1, w: 4.9, h: 0.5, fontSize: 18, bold: true, color: HX.W });
  [['1', 'sit  /  table'], ['2', 'cup  /  next to'], ['3', 'look at  /  because']].forEach((r, i) => {
    const y = 2.75 + i * 0.95;
    card(s, 7.55, y, 4.9, 0.8, HX.white);
    dot(s, 7.7, y + 0.15, 0.5, HX.W, r[0], HX.white, 15);
    T(s, r[1], { x: 8.35, y, w: 4.0, h: 0.8, fontSize: 20, bold: true, valign: 'middle' });
  });
  T(s, 'Use both words, in any order. You can change the word form.', { x: 7.55, y: 5.65, w: 4.9, h: 0.9, fontSize: 14.5, color: HX.ink });
}
{
  const s = content('Writing Q1–5 · Possible answers', 'ANSWERS (1:19). Many answers are correct. For number 3, “because” is the hard word: it needs a reason with a subject and a verb.');
  [['sit / table', 'The man is sitting at a table in a meeting room.'], ['cup / next to', 'There is a white cup next to his papers.'], ['look at / because', 'He is looking at the papers because he has a meeting soon.']].forEach((r, i) => {
    const y = 1.45 + i * 1.5;
    card(s, 0.6, y, 12.1, 1.32, HX.white);
    chip(s, 0.85, y + 0.47, (i + 1) + ' · ' + r[0], HX.W, HX.white, 2.6);
    T(s, r[1], { x: 3.7, y, w: 8.8, h: 1.32, fontSize: 21, valign: 'middle', bold: true });
  });
  card(s, 0.6, 6.1, 12.1, 0.6, HX.goldT);
  T(s, 'Check: both words used · one complete sentence · it matches the picture', { x: 0.85, y: 6.1, w: 11.6, h: 0.6, fontSize: 16, valign: 'middle' });
}
{
  const s = content('Writing Q6–7 · Respond to a written request', 'WRITING Q6–7 (1:19–1:21). Do not write the whole e-mail in class: students circle the THREE tasks in the directions and plan one line for each. Missing a task is the most common reason for a low score (0–4). Homework has a different e-mail on the site.');
  timerChips(s, 0.6, 1.4, ['10 min', 'Rated 0–4'], HX.W);
  card(s, 0.6, 1.95, 7.0, 4.75, HX.white);
  T(s, [{ text: 'From: Sara Malik, Office Manager\nTo: All staff\nSubject: Our new break room', options: { bold: true, breakLine: true, fontSize: 15 } },
    { text: '\nNext month, we will turn the empty room on the second floor into a break room for staff. We have a small budget for furniture and equipment, and we would like your ideas before we place the order.', options: { fontSize: 16 } }],
    { x: 0.85, y: 2.1, w: 6.5, h: 3.2, lineSpacingMultiple: 1.15 });
  card(s, 0.85, 5.3, 6.5, 1.25, HX.Wt);
  T(s, [{ text: 'Directions: ', options: { bold: true } }, { text: 'Respond as an employee. Make TWO suggestions for the room and ask ONE question.' }], { x: 1.0, y: 5.3, w: 6.2, h: 1.25, fontSize: 15.5, valign: 'middle' });
  card(s, 7.9, 1.95, 4.8, 4.75, HX.Wt);
  T(s, 'Plan', { x: 8.15, y: 2.1, w: 4.3, h: 0.5, fontSize: 20, bold: true, color: HX.W });
  T(s, paras([['Greeting: ', 'Dear Ms. Malik,'], ['Purpose: ', 'Thank you for asking…'], ['Suggestion 1: ', 'It would be great to have…'], ['Suggestion 2: ', 'Could we also add…?'], ['Question: ', 'When will the room open?'], ['Closing: ', 'Best regards, + name']], { gap: 9 }), { x: 8.15, y: 2.65, w: 4.4, h: 3.95, fontSize: 15 });
}
{
  const s = content('Writing Q8 · Write an opinion essay', 'WRITING Q8 (1:21–1:22). Show the plan only; students write a full essay in Session 11 and in the mock tests. Rated 0–5: a clear opinion, well-organised reasons and examples, and accurate language. 300 words is the minimum: plan for 5 minutes, write for 20, check for 5.');
  timerChips(s, 0.6, 1.4, ['30 min', '300+ words', 'Rated 0–5'], HX.W);
  card(s, 0.6, 1.95, 12.1, 1.1, HX.Wt);
  T(s, '“Some companies let employees choose their own working hours. Do you think this is a good idea? Give reasons and examples to support your opinion.”', { x: 0.85, y: 1.95, w: 11.6, h: 1.1, fontSize: 18, valign: 'middle', italic: true });
  [['Introduction', 'Restate the question + your opinion', '≈ 50 words'], ['Reason 1', 'Topic sentence + example or experience', '≈ 90 words'], ['Reason 2', 'Topic sentence + example or experience', '≈ 90 words'], ['Conclusion', 'Repeat your opinion in new words', '≈ 50 words']].forEach((r, i) => {
    const x = 0.6 + i * 3.07;
    card(s, x, 3.3, 2.9, 3.4, HX.white);
    dot(s, x + 0.2, 3.5, 0.6, HX.W, String(i + 1), HX.white, 18);
    T(s, r[0], { x: x + 0.2, y: 4.2, w: 2.5, h: 0.6, fontSize: 18, bold: true });
    T(s, r[1], { x: x + 0.2, y: 4.8, w: 2.5, h: 1.2, fontSize: 15, color: HX.ink });
    T(s, r[2], { x: x + 0.2, y: 6.05, w: 2.5, h: 0.45, fontSize: 14, bold: true, color: HX.W });
  });
}

// =====================================================================
section('Error causes');
dark('Block 4 · Why do we get answers wrong?', '1:22–1:45 on your plan · five causes you will log all course',
  'SECTION DIVIDER. Ask: “Think of one question you got wrong in the last 30 minutes. Why did you get it wrong?” Take a few answers; most will say “I don’t know”. This block gives them the words.');

{
  const s = content('The five error causes', 'FIVE CAUSES (1:23). Every mistake in the Study Hub goes into the Error Log with one of these causes. The site chooses one automatically, and students can change it. After a few sessions, the Error Log shows each student their top cause, and that tells us what to practise.');
  const cs = [['D', 'Distractor', 'You chose an answer that repeated something you heard or read, but it did not answer the question.', HX.L],
    ['V', 'Vocabulary', 'The answer said the same idea in different words, or you did not know a key word.', HX.R],
    ['G', 'Grammar', 'The question tested word form or sentence structure (Reading Parts 5–6).', HX.S],
    ['T', 'Timing', 'You ran out of time or left the question blank.', HX.W],
    ['I', 'Inference', 'The answer was implied, not said directly.', HX.ok]];
  cs.forEach((c, i) => {
    const y = 1.4 + i * 1.07;
    card(s, 0.6, y, 12.1, 0.95, HX.soft);
    dot(s, 0.8, y + 0.15, 0.65, c[3], c[0], HX.white, 22);
    T(s, c[1], { x: 1.65, y, w: 2.4, h: 0.95, fontSize: 21, bold: true, valign: 'middle', fontFace: 'Calibri' });
    T(s, c[2], { x: 4.05, y, w: 8.5, h: 0.95, fontSize: 17, color: HX.ink, valign: 'middle' });
  });
}

{
  const s = content('Name the cause', 'ACTIVITY (1:28–1:35). Pairs decide the cause for each student mistake. 5 minutes, then check on the next slide. Answers: 1 Distractor, 2 Vocabulary, 3 Grammar, 4 Timing, 5 Inference.');
  [['Layla heard “Where should I leave these invoices?” and chose “Yes, I paid them yesterday” because she heard a word about invoices.'],
    ['Faisal did not choose “Work is being done” because he did not know that “maintenance” means repair work.'],
    ['Noor chose “punctual” for “arrive ______”.'],
    ['Ahmed left the last six Part 7 questions blank.'],
    ['Sara missed “It will start after Ms. Novak signs in” because she looked for those exact words in the e-mail.']].forEach((q, i) => {
    const y = 1.4 + i * 1.07;
    card(s, 0.6, y, 12.1, 0.95, HX.soft);
    dot(s, 0.8, y + 0.17, 0.6, HX.navy, String(i + 1), HX.white, 16);
    T(s, q[0], { x: 1.6, y, w: 9.0, h: 0.95, fontSize: 16.5, valign: 'middle' });
    T(s, 'D · V · G · T · I', { x: 10.6, y, w: 1.95, h: 0.95, fontSize: 15, bold: true, color: HX.mute, valign: 'middle', align: 'right' });
  });
}

{
  const s = content('Name the cause: answers and fixes', 'ANSWERS (1:35–1:40). For each cause, give the fix. These tips are the same ones the Error Log shows under “How to fix”.');
  [['Distractor', 'Repeated idea, wrong answer', 'The right answer usually paraphrases. Match the question word first.', HX.L],
    ['Vocabulary', '“maintenance” → “work being done”', 'Keep a list of word pairs: what you heard → how the answer said it.', HX.R],
    ['Grammar', 'arrive + adverb → punctually', 'Look at the four choices first; find the part of speech the blank needs.', HX.S],
    ['Timing', 'Blanks at the end', 'Follow the time plan. In the last minute, choose a letter for every blank.', HX.W],
    ['Inference', 'The answer was not written directly', 'For “suggested” or “most likely”, join two clues from the text.', HX.ok]].forEach((c, i) => {
    const y = 1.4 + i * 1.07;
    card(s, 0.6, y, 12.1, 0.95, HX.soft);
    chip(s, 0.8, y + 0.28, (i + 1) + ' · ' + c[0], c[3], HX.white, 2.0);
    T(s, c[1], { x: 3.0, y, w: 3.8, h: 0.95, fontSize: 16, bold: true, valign: 'middle' });
    T(s, c[2], { x: 6.85, y, w: 5.7, h: 0.95, fontSize: 16, color: HX.ink, valign: 'middle' });
  });
}

{
  const s = content('Your Error Log on the course website', 'ERROR LOG DEMO (1:40–1:45). Sign in as a test student on the site and open Error Log. Show: each missed question appears with the correct answer, the reason, and a cause marked “auto”; students can change the cause; “How to fix” gives the tip. Tell them: after every Study Hub set, spend 2 minutes on the Error Log.');
  const steps = [['1', 'Do a Study Hub set', 'Every missed question is saved automatically.'], ['2', 'Check the cause', 'The site picks one (marked auto). Change it if it does not fit.'],
    ['3', 'Read “How to fix”', 'The right answer, why it is right, and a tip for that cause.'], ['4', 'Watch your pattern', 'Your top cause shows what to practise next.']];
  steps.forEach((st, i) => {
    const x = 0.6 + i * 3.07;
    card(s, x, 1.6, 2.9, 4.2, i % 2 ? HX.Wt : HX.soft);
    dot(s, x + 0.25, 1.85, 0.75, HX.W, st[0], HX.white, 24);
    T(s, st[1], { x: x + 0.25, y: 2.8, w: 2.45, h: 1.0, fontSize: 20, bold: true, fontFace: 'Calibri' });
    T(s, st[2], { x: x + 0.25, y: 3.85, w: 2.45, h: 1.8, fontSize: 16, color: HX.ink });
  });
  T(s, 'After every set: 2 minutes in your Error Log.', { x: 0.6, y: 6.05, w: 12.1, h: 0.6, fontSize: 20, bold: true, color: HX.W });
}

// =====================================================================
section('Targets and homework');
dark('Block 5 · Set your targets', '1:45–2:00 on your plan', 'SECTION DIVIDER. Open the Score Goal Planner on the Session 1 Live tab.');

{
  const s = content('Set a target for each section', 'TARGETS (1:46–1:52). Use the requirements students named in the warm-up. Students enter their targets in the Score Goal Planner, then save them on their dashboard (the “Set your target scores” task). If a student does not know the required score, they enter an estimate today and ask their employer or university this week.');
  const st = [['1', 'Find the requirement', 'Which test, which score, and the deadline, from your employer or university.'], ['2', 'Split it by section', 'Listening and Reading each have 5–495. Many people are stronger in one: plan for that.'],
    ['3', 'Enter it on the site', 'Score Goal Planner, then your dashboard. We track progress against it all course.']];
  st.forEach((x0, i) => {
    const y = 1.45 + i * 1.65;
    card(s, 0.6, y, 7.3, 1.5, HX.soft);
    dot(s, 0.85, y + 0.38, 0.75, HX.gold, x0[0], HX.navy, 24);
    T(s, x0[1], { x: 1.85, y: y + 0.12, w: 5.9, h: 0.55, fontSize: 20, bold: true, fontFace: 'Calibri' });
    T(s, x0[2], { x: 1.85, y: y + 0.65, w: 5.9, h: 0.8, fontSize: 16, color: HX.ink });
  });
  card(s, 8.2, 1.45, 4.5, 4.8, HX.goldT);
  T(s, 'My targets', { x: 8.45, y: 1.6, w: 4.0, h: 0.6, fontSize: 22, bold: true, fontFace: 'Calibri' });
  [['Listening', '____ / 495'], ['Reading', '____ / 495'], ['Speaking', '____ / 200'], ['Writing', '____ / 200'], ['Needed by', '__________']].forEach((r, i) => {
    T(s, r[0], { x: 8.45, y: 2.35 + i * 0.75, w: 1.8, h: 0.6, fontSize: 17, bold: true, valign: 'middle' });
    T(s, r[1], { x: 10.2, y: 2.35 + i * 0.75, w: 2.3, h: 0.6, fontSize: 17, valign: 'middle', align: 'right' });
  });
}

{
  const s = content('Your Study Hub this week: the diagnostic', 'HOMEWORK (1:52–1:56). Show the Session 1 Study Hub tab on the site. The diagnostic is the starting point; the same tasks are repeated in Session 12 so students can see their progress. Tell them to do the Listening Check somewhere quiet with headphones, because the audio plays once.');
  const tasks = [['Set your target scores', 'Score Goal Planner → dashboard', HX.gold], ['Take the Listening Check', 'One question from each part · audio plays once', HX.L],
    ['Take the Reading Check', 'Parts 5, 6 and 7 · timed', HX.R], ['Record your Speaking baseline', 'A read-aloud and an opinion answer · keep it for Session 12', HX.S],
    ['Write your baseline e-mail', 'Respond to a written request in 10 minutes', HX.W], ['Save your starting point and tag your errors', 'Save the summary, then check each miss in the Error Log', HX.navy]];
  tasks.forEach((t, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.6 + col * 6.15, y = 1.45 + row * 1.7;
    card(s, x, y, 5.95, 1.5, HX.soft);
    dot(s, x + 0.25, y + 0.4, 0.7, t[2], String(i + 1), t[2] === HX.gold ? HX.navy : HX.white, 20);
    T(s, t[0], { x: x + 1.15, y: y + 0.15, w: 4.65, h: 0.6, fontSize: 18, bold: true });
    T(s, t[1], { x: x + 1.15, y: y + 0.72, w: 4.65, h: 0.7, fontSize: 15, color: HX.ink });
  });
}

{
  const s = content('Exit ticket', 'EXIT TICKET (1:56–1:58). Students answer on paper or in the chat. Answers: 1) 100 questions, about 45 minutes, four parts; 2) never: there is no penalty, so always guess; 3) any of Distractor, Vocabulary, Grammar, Timing, Inference with a correct example. Then go back to the outcomes slide and let students tick what they can do.');
  [['1', 'How many questions are in Listening, and how many parts?'], ['2', 'When should you leave an answer blank?'], ['3', 'Name two error causes and give an example of each.']].forEach((q, i) => {
    const y = 1.6 + i * 1.6;
    card(s, 0.6, y, 12.1, 1.35, i === 1 ? HX.goldT : HX.soft);
    dot(s, 0.85, y + 0.3, 0.75, HX.navy, q[0], HX.white, 22);
    T(s, q[1], { x: 1.9, y, w: 10.6, h: 1.35, fontSize: 23, valign: 'middle' });
  });
}

dark('Next session: Listening Parts 1–2', 'Photographs and Question-Response · finish your diagnostic before class\n\nThis course is independent and not affiliated with or endorsed by ETS. TOEIC is a registered trademark of ETS. All practice questions are original.',
  'CLOSE (1:58–2:00). Remind students: finish the six Study Hub tasks before Session 2; message you on the site if anything does not work. Session 2 starts with the class’s Listening error pattern from the diagnostic.');

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log('Wrote ' + OUT);
})();
