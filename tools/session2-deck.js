// Builds decks/TOEIC-Session-2.pptx · Listening Parts 1–2: Photographs and Question-Response
// Run: node tools/session2-deck.js   (see tools/deck-kit.js)
// All items are original and different from the Study Hub sets L1, L2 and L3.
const path = require('path');
const K = require('./deck-kit')({ n: 2, title: 'Listening Parts 1–2: Photographs and Question-Response', sections: {
  'Welcome': ['F5B700'], 'Diagnostic debrief': ['7C3AED', '01'], 'Part 1 photos': ['2563EB', '02'], 'Part 2 responses': ['0F8A7E', '03'], 'Trap hunting': ['D9480F', '04'], 'Polls and homework': ['F5B700', '05'] } });
const { HX, T, card, chip, dot, paras, table, optionList, content, dark, section } = K;
const PHOTO_M = path.join(K.IMG, 'p1_s1_photo.jpg');                       // man at a meeting-room table (3:2)
const PHOTO_T = path.join(__dirname, '..', 'assets', 'photos', 'p_typing.jpg'); // woman typing at a desk (4:3)

const answerRows = (s, rows, y0 = 1.45, h = 1.6) => rows.forEach((q, i) => {   // [label, answer text, why]
  const y = y0 + i * (h + 0.15);
  card(s, 0.6, y, 12.1, h, HX.white);
  chip(s, 0.85, y + 0.2, q[0], HX.ok, HX.white, 1.35);
  T(s, q[1], { x: 2.4, y: y + 0.1, w: 10.1, h: 0.55, fontSize: 18, bold: true });
  T(s, q[2], { x: 2.4, y: y + 0.65, w: 10.1, h: h - 0.75, fontSize: 15, color: HX.ink });
});

// ================================================================ Welcome
section('Welcome');
K.cover('Listening Parts 1–2', 'WELCOME (0:00). Today is all about the first 31 Listening questions: 6 photographs and 25 question-response items. Students have done the diagnostic, so start with what it showed.', { path: PHOTO_T, h: 3.675, alt: 'A woman types on a laptop at an office desk.' });
{
  const s = content('Today’s two hours', 'AGENDA (0:02). Five blocks. Tell students that every item today plays ONCE, like the test, so they must listen actively.');
  [['0:00–0:15', 'Debrief the diagnostic', 'What your Listening Check showed', HX.R], ['0:15–0:45', 'Part 1: describe before you listen', 'Photos · actions · “is being” vs “has been”', HX.L],
   ['0:45–1:15', 'Part 2: the first words decide', 'Question words, question types, indirect answers', HX.S], ['1:15–1:40', 'Trap hunting', 'Sound-alikes, repeated words, wrong question words', HX.W],
   ['1:40–2:00', 'Prediction polls + homework', 'Commit to A, B or C · your Study Hub', HX.gold]].forEach((b, i) => {
    const y = 1.45 + i * 1.04;
    card(s, 0.6, y, 12.1, 0.9, HX.white);
    dot(s, 0.8, y + 0.15, 0.6, b[3], String(i + 1), b[3] === HX.gold ? HX.navy : HX.white, 20);
    T(s, b[0], { x: 1.6, y, w: 1.9, h: 0.9, fontSize: 16, bold: true, color: HX.ink, valign: 'middle' });
    T(s, b[1], { x: 3.5, y, w: 4.6, h: 0.9, fontSize: 20, bold: true, valign: 'middle' });
    T(s, b[2], { x: 8.1, y, w: 4.5, h: 0.9, fontSize: 15, color: HX.ink, valign: 'middle' });
  });
}
{
  const s = content('By the end of today, you can…', 'OUTCOMES (0:04). Read them aloud. Come back at 1:58 and ask students to rate themselves 1–3 on each.');
  [['Predict', 'Look at a photo for 5 seconds and name who, action, objects and place.', HX.L], ['Choose', 'Pick the Part 1 statement that matches the action, not just an object you can see.', HX.L],
   ['Decide', 'Use the first words of a Part 2 question to know what kind of answer you need.', HX.S], ['Avoid', 'Spot sound-alike, repeated-word and wrong-question-word traps.', HX.W]].forEach((it, i) => {
    const x = 0.6 + (i % 2) * 6.15, y = 1.45 + Math.floor(i / 2) * 2.55;
    card(s, x, y, 5.95, 2.35, HX.white);
    chip(s, x + 0.25, y + 0.25, it[0].toUpperCase(), it[2], HX.white, 1.6);
    T(s, it[1], { x: x + 0.25, y: y + 0.8, w: 5.45, h: 1.4, fontSize: 19 });
  });
}

// ================================================================ Block 1
section('Diagnostic debrief');
K.dark('Block 1 · What did your diagnostic show?', '0:00–0:15 on your plan', 'SECTION DIVIDER. Open the Teacher portal and look at the class’s Error Logs before class, so you can name the most common cause.');
{
  const s = content('Read your own Listening Check', 'DEBRIEF (0:06–0:12). Students open their Study Hub → Session 1 → Listening Check result and their Error Log. Pairs answer the three questions. Then ask: which cause did most of you have? (Usually Distractor for Parts 1–2.) Tell them today’s lesson targets exactly that.');
  [['1', 'Which part did you miss most: 1, 2, 3 or 4?'], ['2', 'What was the cause in your Error Log: Distractor, Vocabulary, Timing or Inference?'], ['3', 'Did you miss an answer because you heard a word from the question again?']].forEach((q, i) => {
    const y = 1.5 + i * 1.3;
    card(s, 0.6, y, 12.1, 1.1, i === 2 ? HX.goldT : HX.white);
    dot(s, 0.85, y + 0.25, 0.6, HX.R, q[0]);
    T(s, q[1], { x: 1.7, y, w: 10.8, h: 1.1, fontSize: 21, valign: 'middle' });
  });
  card(s, 0.6, 5.55, 12.1, 1.1, HX.Rt);
  T(s, [{ text: 'Tip: ', options: { bold: true } }, { text: 'your Error Log groups every miss by cause. Your top cause is what to practise first.' }], { x: 0.85, y: 5.55, w: 11.6, h: 1.1, fontSize: 18, valign: 'middle' });
}
{
  const s = content('Parts 1 and 2 at a glance', 'FORMAT (0:12–0:15). Stress: nothing is printed except the photo in Part 1, so students must hold the options in their head. About 5 seconds to answer after each item.');
  table(s, [['', 'Part 1 · Photographs', 'Part 2 · Question-Response'], ['Questions', '6', '25'], ['What you see', 'One photo', 'Nothing (only “Mark your answer”)'], ['What you hear', 'Four statements about the photo', 'A question or statement, then three responses'],
    ['Choices', 'A, B, C, D', 'A, B, C only'], ['Plays', 'Once', 'Once'], ['Pause to answer', 'About 5 seconds', 'About 5 seconds']],
    { x: 0.6, y: 1.45, w: 12.1, colW: [2.4, 4.85, 4.85], rowH: 0.62, headFill: HX.L, zebra: HX.Lt, fs: 17 });
}

// ================================================================ Block 2 · Part 1
section('Part 1 photos');
K.dark('Block 2 · Part 1: describe before you listen', '0:15–0:45 on your plan', 'SECTION DIVIDER. Write WHO · ACTION · OBJECTS · PLACE on the board and leave it there for the whole block.');
{
  const s = content('Five seconds before the audio: name four things', 'ROUTINE (0:16). The test gives a few seconds before the statements. Train students to say (silently) one word for each box. This turns listening into checking.');
  [['WHO', 'one person, two people, a group, nobody?', HX.L], ['ACTION', 'what is the person doing right now? (-ing)', HX.R], ['OBJECTS', 'what is on, under or next to what?', HX.S], ['PLACE', 'office, shop, street, warehouse, garden?', HX.W]].forEach((b, i) => {
    const x = 0.6 + i * 3.07;
    card(s, x, 1.5, 2.9, 4.0, HX.white);
    dot(s, x + 0.25, 1.75, 0.8, b[2], String(i + 1), HX.white, 24);
    T(s, b[0], { x: x + 0.25, y: 2.75, w: 2.45, h: 0.7, fontSize: 26, bold: true, color: b[2] });
    T(s, b[1], { x: x + 0.25, y: 3.5, w: 2.45, h: 1.8, fontSize: 17, color: HX.ink });
  });
  card(s, 0.6, 5.75, 12.1, 0.9, HX.goldT);
  T(s, 'Then listen and cross out: if a statement gets one box wrong, it is wrong.', { x: 0.85, y: 5.75, w: 11.6, h: 0.9, fontSize: 19, bold: true, valign: 'middle' });
}
{
  const s = content('The grammar of Part 1', 'GRAMMAR (0:20). These four patterns cover most Part 1 statements. Give a quick example for each with the classroom (“The door has been closed.” “I am standing.”). The key trap is “is being + -ed”: it needs a person doing the action NOW.');
  table(s, [['Pattern', 'Meaning', 'Example', 'Check in the photo'],
    ['is / are + -ing', 'A person is doing it now', 'She’s typing on a laptop.', 'Can you see the action?'],
    ['is / are being + -ed', 'Someone is doing it to the object now', 'A cup is being filled.', 'Is a person doing it right now?'],
    ['has / have been + -ed', 'Finished: the result is visible', 'A plant has been placed by the desk.', 'Can you see the result? (no person needed)'],
    ['There is / are … + place', 'Where things are', 'There’s a cup next to the papers.', 'Is the position word right?']],
    { x: 0.6, y: 1.45, w: 12.1, colW: [2.6, 3.0, 3.4, 3.1], rowH: 0.85, headFill: HX.L, zebra: HX.Lt, fs: 15.5 });
  card(s, 0.6, 5.95, 12.1, 0.75, HX.goldT);
  T(s, [{ text: 'Trap: ', options: { bold: true } }, { text: '“is being cleaned / repaired / filled” in a photo where nobody is doing it is WRONG.' }], { x: 0.85, y: 5.95, w: 11.6, h: 0.75, fontSize: 17, valign: 'middle' });
}
{
  const s = content('Part 1 · Try it (photo 1)', 'TRY IT (0:24). 5 seconds to name the four boxes, then read ONCE:\n(A) A cup is being filled with coffee.\n(B) A plant has been placed near the desk.\n(C) The woman is opening the window.\n(D) Some chairs are stacked in a corner.\nANSWER. B.');
  s.addImage({ path: PHOTO_T, x: 0.6, y: 1.45, w: 6.9, h: 5.18, altText: 'A woman types on a laptop at an office desk. A white mug is on the desk, a plant stands beside it and a window is behind her.' });
  card(s, 7.8, 1.45, 4.9, 5.18, HX.Lt);
  T(s, 'Name the four boxes', { x: 8.05, y: 1.6, w: 4.4, h: 0.6, fontSize: 20, bold: true, color: HX.L });
  T(s, paras(['WHO: …', 'ACTION: …', 'OBJECTS: …', 'PLACE: …'], { gap: 14 }), { x: 8.05, y: 2.3, w: 4.4, h: 2.6, fontSize: 20 });
  T(s, 'Listen: (A)  (B)  (C)  (D)', { x: 8.05, y: 5.3, w: 4.4, h: 0.6, fontSize: 20, bold: true });
}
{
  const s = content('Photo 1 · Answer and why', 'ANSWER. B. Point to the plant: it is beside the desk, so “has been placed” describes a finished result. Nobody is filling the cup (A, an “is being” trap), she is not touching the window (C), and there are no stacked chairs (D).');
  s.addImage({ path: PHOTO_T, x: 0.6, y: 1.45, w: 4.6, h: 3.45, altText: 'The same office photo.' });
  optionList(s, 5.5, 1.45, 7.2, ['A cup is being filled with coffee.', 'A plant has been placed near the desk.', 'The woman is opening the window.', 'Some chairs are stacked in a corner.'], { answer: 1 });
  card(s, 0.6, 5.15, 12.1, 1.55, HX.goldT);
  T(s, [{ text: 'Why B: ', options: { bold: true } }, { text: 'the plant is next to the desk: a finished result you can see. ' }, { text: 'A ', options: { bold: true } }, { text: 'says someone is filling the cup now: nobody is. ' }, { text: 'C ', options: { bold: true } }, { text: 'names an object you can see with the wrong action.' }], { x: 0.85, y: 5.15, w: 11.6, h: 1.55, fontSize: 17, valign: 'middle' });
}
{
  const s = content('Part 1 · Try it (photo 2)', 'TRY IT (0:31). Same routine. Read ONCE:\n(A) Some papers are being handed out.\n(B) The man is drinking from a mug.\n(C) A whiteboard has been mounted on the wall.\n(D) The window is being cleaned.\nANSWER. C.');
  s.addImage({ path: PHOTO_M, x: 0.6, y: 1.45, w: 7.0, h: 4.67, altText: 'A man in a blue shirt sits at a meeting-room table with papers and a white cup. A whiteboard is on the wall behind him.' });
  card(s, 7.9, 1.45, 4.8, 4.67, HX.Lt);
  T(s, 'Ask yourself', { x: 8.15, y: 1.6, w: 4.3, h: 0.6, fontSize: 20, bold: true, color: HX.L });
  T(s, paras(['Is anyone doing something to an object right now?', 'What is finished and visible?', 'What is the man really doing?'], { bullet: true, gap: 12 }), { x: 8.15, y: 2.3, w: 4.35, h: 3.0, fontSize: 18 });
  T(s, 'Listen: (A)  (B)  (C)  (D)', { x: 8.15, y: 5.4, w: 4.4, h: 0.6, fontSize: 20, bold: true });
}
{
  const s = content('Photo 2 · Answer and why', 'ANSWER. C. The whiteboard is fixed to the wall: a finished state, so “has been mounted” is right. A and D use “is being”, but nobody is handing out papers or cleaning. B: the mug is there, but he is not drinking.');
  s.addImage({ path: PHOTO_M, x: 0.6, y: 1.45, w: 4.6, h: 3.07, altText: 'The same meeting-room photo.' });
  optionList(s, 5.5, 1.45, 7.2, ['Some papers are being handed out.', 'The man is drinking from a mug.', 'A whiteboard has been mounted on the wall.', 'The window is being cleaned.'], { answer: 2 });
  card(s, 0.6, 5.15, 12.1, 1.55, HX.goldT);
  T(s, [{ text: 'Why C: ', options: { bold: true } }, { text: 'the whiteboard is on the wall: a finished, visible result. ' }, { text: 'A and D ', options: { bold: true } }, { text: 'use “is being”, but no one is doing those actions. ' }, { text: 'B ', options: { bold: true } }, { text: 'shows an object (the mug) with the wrong action.' }], { x: 0.85, y: 5.15, w: 11.6, h: 1.55, fontSize: 17, valign: 'middle' });
}
{
  const s = content('Six Part 1 traps', 'TRAPS (0:38–0:45). Go through each with a quick classroom example. Students copy the list: they will use it in the Study Hub transcript audit.');
  [['Right object, wrong action', 'The mug is there, but he isn’t drinking.'], ['“is being” with no person', 'Nobody is cleaning, so “is being cleaned” is wrong.'], ['Wrong position word', 'on / under / next to / behind: check where.'],
   ['Sound-alike words', 'walk / work · wall / hall · lamp / ramp'], ['Wearing vs putting on', '“wearing” = state; “putting on” = action now.'], ['Too much guessing', 'Don’t imagine: choose only what you can SEE.']].forEach((t, i) => {
    const x = 0.6 + (i % 3) * 4.1, y = 1.45 + Math.floor(i / 3) * 2.65;
    card(s, x, y, 3.9, 2.45, HX.white);
    dot(s, x + 0.2, y + 0.2, 0.55, HX.L, String(i + 1), HX.white, 16);
    T(s, t[0], { x: x + 0.2, y: y + 0.85, w: 3.5, h: 0.65, fontSize: 18, bold: true });
    T(s, t[1], { x: x + 0.2, y: y + 1.5, w: 3.5, h: 0.85, fontSize: 15, color: HX.ink });
  });
}

// ================================================================ Block 3 · Part 2
section('Part 2 responses');
K.dark('Block 3 · Part 2: the first words decide', '0:45–1:15 on your plan', 'SECTION DIVIDER. Part 2 is 25 questions with only three choices and nothing printed. The first 2–3 words of the question tell students what answer to expect.');
{
  const s = content('Listen for the first words', 'QUESTION WORDS (0:46). Drill: say a question word, students say what kind of answer it needs. Then the big rule at the bottom.');
  table(s, [['First words', 'The answer gives…', 'Example answer'], ['Who…?', 'a person, a team or a job', '“Ms. Lee in accounting.”'], ['When / What time…?', 'a time or a day', '“Not until Friday.”'], ['Where…?', 'a place', '“In the top drawer.”'],
    ['Why…?', 'a reason (often without “because”)', '“The client asked for it.”'], ['How long / How many / How much…?', 'a length of time, a number, a price', '“About two hours.”'], ['Which…?', 'one of several', '“The blue one.”']],
    { x: 0.6, y: 1.45, w: 12.1, colW: [3.6, 4.2, 4.3], rowH: 0.62, headFill: HX.S, zebra: HX.St, fs: 16 });
  card(s, 0.6, 5.95, 12.1, 0.75, HX.goldT);
  T(s, '“Yes” and “No” almost never answer a Who / When / Where / Why / How question.', { x: 0.85, y: 5.95, w: 11.6, h: 0.75, fontSize: 18, bold: true, valign: 'middle' });
}
{
  const s = content('Other Part 2 question types', 'TYPES (0:52). Not every item is a WH-question. Read each example and the natural reply.');
  [['Yes/No', 'Did you call the hotel?', 'Yes, this morning.'], ['Choice (A or B)', 'Tea or coffee?', 'Coffee, please. / Neither, thanks.'], ['Tag', 'You’re coming, aren’t you?', 'Of course. / Actually, I can’t.'],
   ['Request / Offer', 'Could you… ? / Would you like me to… ?', 'Sure. / Thanks, but…'], ['Suggestion', 'Why don’t we… ? / Let’s…', 'Good idea. / Maybe later.'], ['Statement', 'The printer isn’t working.', 'I’ll call the technician.']].forEach((t, i) => {
    const x = 0.6 + (i % 3) * 4.1, y = 1.45 + Math.floor(i / 3) * 2.65;
    card(s, x, y, 3.9, 2.45, HX.white);
    chip(s, x + 0.2, y + 0.2, t[0], HX.S, HX.white, 2.4);
    T(s, '“' + t[1] + '”', { x: x + 0.2, y: y + 0.75, w: 3.5, h: 0.85, fontSize: 16, bold: true });
    T(s, '→ ' + t[2], { x: x + 0.2, y: y + 1.6, w: 3.5, h: 0.75, fontSize: 15, color: HX.ink });
  });
}
{
  const s = content('Indirect answers are often right', 'INDIRECT (0:57). The test loves natural replies that do not answer directly. Students repeat each one. Ask: which questions could each reply answer?');
  T(s, 'The right answer doesn’t always give the information. Often it says:', { x: 0.6, y: 1.4, w: 12, h: 0.5, fontSize: 18, color: HX.ink });
  [['I’m not sure.', 'I don’t know yet'], ['Let me check.', 'I’ll find out'], ['Ask Mr. Kim.', 'Someone else knows'], ['It hasn’t been decided.', 'No answer yet'], ['I thought you did.', 'Surprise / correction'], ['It’s been cancelled.', 'The question no longer matters']].forEach((t, i) => {
    const x = 0.6 + (i % 3) * 4.1, y = 2.1 + Math.floor(i / 3) * 2.1;
    card(s, x, y, 3.9, 1.9, HX.St);
    T(s, '“' + t[0] + '”', { x: x + 0.25, y: y + 0.2, w: 3.4, h: 0.8, fontSize: 21, bold: true });
    T(s, t[1], { x: x + 0.25, y: y + 1.0, w: 3.4, h: 0.7, fontSize: 15, color: HX.ink });
  });
}
const P2 = [['Where did you put the sales report?', ['It sold very well.', 'On your desk.', 'Yes, I reported it.'], 1, '“Where” → a place. A repeats “sales/sold”; C answers yes/no and repeats “report”.'],
  ['When is the new manager starting?', ['Next Monday, I think.', 'In the marketing department.', 'She’s very friendly.'], 0, '“When” → a time. B gives a place; C answers “What is she like?”.'],
  ['Why is the office so cold today?', ['A coat and a scarf.', 'The heating is being repaired.', 'No, it’s on the fifth floor.'], 1, '“Why” → a reason, here without “because”. C is a “no” to a WH-question.'],
  ['Would you like tea or coffee?', ['Yes, please.', 'The copy machine is broken.', 'Just water, thanks.'], 2, 'A choice question: “Neither, just water” is natural. “Yes” does not choose; “copy” sounds like “coffee”.'],
  ['You’ve finished the budget, haven’t you?', ['Almost. I need one more hour.', 'It’s a big budget.', 'I’ll finish my lunch first.'], 0, 'A tag question checks a fact. A answers it. B repeats “budget”; C repeats “finish”.'],
  ['Who’s going to lead the training session?', ['Mr. Haddad volunteered.', 'It starts at ten.', 'A very long session.'], 0, '“Who” → a person. B gives a time; C repeats “session”.'],
  ['Can you send me the invoice?', ['An invoice number.', 'Twenty dollars.', 'Sure, I’ll e-mail it now.'], 2, 'A request: “Sure, I’ll…” accepts it. A repeats “invoice”.'],
  ['The printer is out of paper again.', ['Print it in color.', 'I’ll get some from the supply room.', 'It’s on page eight.'], 1, 'A statement about a problem → a helpful reaction. A repeats “print”.']];
{
  const s = content('Part 2 · Try 8 questions', 'PRACTICE (1:00–1:08). Read each item ONCE with natural intonation: “Number 1. [question] (A) … (B) … (C) …”, then pause 5 seconds. Students only see this screen, like the test.\n' + P2.map((q, i) => `${i + 1}. ${q[0]} (A) ${q[1][0]} (B) ${q[1][1]} (C) ${q[1][2]}`).join('\n') + '\nANSWERS: B, A, B, C, A, A, C, B.');
  T(s, 'What you see in the test:', { x: 0.6, y: 1.4, w: 12, h: 0.5, fontSize: 18, color: HX.ink });
  P2.forEach((q, i) => {
    const x = 0.6 + (i % 4) * 3.07, y = 2.05 + Math.floor(i / 4) * 2.35;
    card(s, x, y, 2.9, 2.15, HX.white);
    T(s, `${i + 1}. Mark your answer.`, { x: x + 0.2, y: y + 0.15, w: 2.5, h: 0.6, fontSize: 16, bold: true });
    ['A', 'B', 'C'].forEach((l, j) => dot(s, x + 0.25 + j * 0.85, y + 1.0, 0.65, HX.St, l, HX.navy, 18));
  });
}
{
  const s = content('Part 2 · Answers 1–4', 'ANSWERS (1:08–1:15) 1–4: B, A, B, C. For each one, ask the class WHY the other two are wrong before you show the reason.');
  answerRows(s, P2.slice(0, 4).map((q, i) => [`${i + 1} → ${'ABC'[q[2]]}`, `“${q[0]}” → ${q[1][q[2]]}`, q[3]]), 1.45, 1.2);
}
{
  const s = content('Part 2 · Answers 5–8', 'ANSWERS 5–8: A, A, C, B. Point out that four of the eight wrong options repeat a word from the question: that is the most common Part 2 trap.');
  answerRows(s, P2.slice(4).map((q, i) => [`${i + 5} → ${'ABC'[q[2]]}`, `“${q[0]}” → ${q[1][q[2]]}`, q[3]]), 1.45, 1.2);
}

// ================================================================ Block 4 · traps
section('Trap hunting');
K.dark('Block 4 · Trap hunting', '1:15–1:40 on your plan', 'SECTION DIVIDER. Now students read transcripts and NAME the trap in each wrong option. This is exactly the Study Hub “Audit the Transcript” task.');
{
  const s = content('Three traps in wrong options', 'TRAP TYPES (1:16). Teach the three names. Students will label every wrong option with one of them.');
  [['Sound-alike', 'A word that sounds like a word in the question.', 'copy / coffee · contact / contract · fare / fair · meet / meat', HX.W],
   ['Repeated word', 'The same word, or a word from the same family, but no answer.', '“report” → “I reported it.” · “session” → “a long session”', HX.R],
   ['Wrong question word', 'A good answer to a DIFFERENT question.', '“Where…?” → “At ten o’clock.” (answers When)', HX.L]].forEach((t, i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.5, 3.9, 5.1, HX.white);
    dot(s, x + 0.25, 1.75, 0.75, t[3], String(i + 1), HX.white, 22);
    T(s, t[0], { x: x + 0.25, y: 2.7, w: 3.4, h: 0.7, fontSize: 23, bold: true, color: t[3] });
    T(s, t[1], { x: x + 0.25, y: 3.45, w: 3.4, h: 1.2, fontSize: 17 });
    T(s, t[2], { x: x + 0.25, y: 4.7, w: 3.4, h: 1.7, fontSize: 15, color: HX.ink, italic: true });
  });
}
const AUD = [['How was the conference in Berlin?', [['It was really useful.', 'Correct'], ['By plane, I think.', 'Wrong question word (answers “How did you get there?”)'], ['The conference room is on the left.', 'Repeated word (“conference”)']]],
  ['Did you contact the supplier?', [['The contract is ready.', 'Sound-alike (contact / contract)'], ['Yes, this morning.', 'Correct'], ['He supplies paper.', 'Repeated word (supplier / supplies)']]],
  ['When will the shipment arrive?', [['By ship, probably.', 'Repeated word + wrong question word'], ['A large box.', 'Wrong question word (answers “What…?”)'], ['It should be here by Thursday.', 'Correct']]]];
{
  const s = content('Name the trap', 'ACTIVITY (1:20–1:30). Pairs: for each wrong option write S (sound-alike), R (repeated word) or Q (wrong question word). 6 minutes, then the next slide.');
  AUD.forEach((a, i) => {
    const y = 1.45 + i * 1.75;
    card(s, 0.6, y, 12.1, 1.6, HX.white);
    T(s, `${i + 1}. “${a[0]}”`, { x: 0.85, y: y + 0.1, w: 11.6, h: 0.55, fontSize: 18, bold: true });
    T(s, a[1].map((o, j) => `(${'ABC'[j]}) ${o[0]}`).join('      '), { x: 0.85, y: y + 0.7, w: 11.6, h: 0.75, fontSize: 17, color: HX.ink });
  });
}
{
  const s = content('Name the trap: answers', 'ANSWERS (1:30–1:35): 1 → A, 2 → B, 3 → C. Ask students which trap they fell for most in the diagnostic.');
  AUD.forEach((a, i) => {
    const y = 1.45 + i * 1.75, right = a[1].findIndex(o => o[1] === 'Correct');
    card(s, 0.6, y, 12.1, 1.6, HX.white);
    chip(s, 0.85, y + 0.2, `${i + 1} → ${'ABC'[right]}`, HX.ok, HX.white, 1.25);
    T(s, `“${a[0]}” → ${a[1][right][0]}`, { x: 2.3, y: y + 0.1, w: 10.2, h: 0.55, fontSize: 18, bold: true });
    T(s, a[1].map((o, j) => j === right ? null : `(${'ABC'[j]}) ${o[1]}`).filter(Boolean).join('   ·   '), { x: 2.3, y: y + 0.7, w: 10.2, h: 0.8, fontSize: 15, color: HX.ink });
  });
}
{
  const s = content('Sound-alike pairs to know', 'PAIRS (1:35–1:40). Say each pair; students repeat. Add any pairs from your own class’s mistakes.');
  table(s, [['Pair', 'Pair', 'Pair', 'Pair'], ['copy / coffee', 'contact / contract', 'fare / fair', 'meet / meat'], ['walk / work', 'right / write', 'lend / land', 'file / fire'],
    ['hire / higher', 'week / weak', 'lunch / launch', 'sale / sail'], ['address / dress', 'review / view', 'plane / plan', 'board / bored']],
    { x: 0.6, y: 1.5, w: 12.1, colW: [3.025, 3.025, 3.025, 3.025], rowH: 0.85, headFill: HX.W, zebra: HX.Wt, fs: 20 });
}

// ================================================================ Block 5
section('Polls and homework');
K.dark('Block 5 · Prediction polls', '1:40–2:00 on your plan', 'SECTION DIVIDER. Open the Prediction Poll on the Session 2 Live tab if you want live class votes; otherwise use fingers (1 = A, 2 = B, 3 = C).');
const POLL = [['Where’s the nearest bank?', ['Two blocks from here.', 'I need some cash.', 'It opens at nine.'], 0], ['Isn’t the meeting at three?', ['Three people.', 'Meet me at the entrance.', 'It was moved to four.'], 2],
  ['Why don’t we take a taxi?', ['Taxes are high this year.', 'Good idea. It’s raining.', 'Because it was late.'], 1], ['Has the shipment arrived yet?', ['Not yet. Maybe tomorrow.', 'The ship is very big.', 'I shipped it last year.'], 0]];
{
  const s = content('Commit, then check', 'POLLS (1:41–1:50). Read each item ONCE. Everyone shows A, B or C at the same time, no changing. Then reveal and ask a student to explain. ANSWERS: A, C, B, A.\n' + POLL.map((p, i) => `${i + 1}. ${p[0]} (A) ${p[1][0]} (B) ${p[1][1]} (C) ${p[1][2]}`).join('\n'));
  POLL.forEach((p, i) => {
    const x = 0.6 + (i % 2) * 6.15, y = 1.45 + Math.floor(i / 2) * 2.65;
    card(s, x, y, 5.95, 2.45, HX.white);
    T(s, `Poll ${i + 1}`, { x: x + 0.25, y: y + 0.15, w: 5.4, h: 0.5, fontSize: 18, bold: true, color: HX.S });
    T(s, 'Listen, then show A, B or C', { x: x + 0.25, y: y + 0.65, w: 5.4, h: 0.5, fontSize: 15, color: HX.ink });
    ['A', 'B', 'C'].forEach((l, j) => dot(s, x + 0.3 + j * 1.0, y + 1.3, 0.8, HX.St, l, HX.navy, 22));
  });
}
{
  const s = content('Polls: answers', 'Reveal each answer and the reason.');
  answerRows(s, POLL.map((p, i) => [`${i + 1} → ${'ABC'[p[2]]}`, `“${p[0]}” → ${p[1][p[2]]}`,
    ['“Where” → a place. B and C answer other questions.', 'A negative question about a fact: C corrects it. A and B repeat sounds (three, meet).', 'A suggestion: “Good idea” accepts it. A is a sound-alike (taxi / taxes); C answers “Why?”.', 'A yes/no question: “Not yet” answers it. B and C repeat “ship”.'][i]]), 1.45, 1.2);
}
{
  const s = content('Your Study Hub this week', 'HOMEWORK (1:50–1:56). Show the Session 2 Study Hub tab. Remind students: look at each photo for 5 seconds before pressing Play, and do the transcript audit after each set.');
  [['Do the Part 1 photo set', '6 photos · name WHO, ACTION, OBJECTS, PLACE first', HX.L], ['Do Part 2 Set A and Set B', '20 questions · three choices · first words', HX.S], ['Audit the transcript', 'Name the trap in every wrong option: S, R or Q', HX.W], ['Check your Error Log', 'Change any cause that does not fit', HX.navy]].forEach((t, i) => {
    const y = 1.45 + i * 1.3;
    card(s, 0.6, y, 12.1, 1.15, HX.white);
    dot(s, 0.85, y + 0.25, 0.65, t[2], String(i + 1), HX.white, 20);
    T(s, t[0], { x: 1.8, y: y + 0.1, w: 10.6, h: 0.5, fontSize: 20, bold: true });
    T(s, t[1], { x: 1.8, y: y + 0.6, w: 10.6, h: 0.45, fontSize: 16, color: HX.ink });
  });
}
{
  const s = content('Exit ticket', 'EXIT TICKET (1:56–1:58). Answers: 1) a place; “yes” or “no” is wrong. 2) Someone is doing it to the object right now. 3) Any example: copy/coffee, contact/contract, repeated word, wrong question word.');
  [['1', 'A question starts with “Where”. What kind of answer do you need, and which word is almost never right?'], ['2', 'What does “is being cleaned” need to be true in a photo?'], ['3', 'Name one Part 2 trap and give an example.']].forEach((q, i) => {
    const y = 1.6 + i * 1.6;
    card(s, 0.6, y, 12.1, 1.35, i === 1 ? HX.goldT : HX.white);
    dot(s, 0.85, y + 0.3, 0.75, HX.navy, q[0], HX.white, 22);
    T(s, q[1], { x: 1.9, y, w: 10.6, h: 1.35, fontSize: 21, valign: 'middle' });
  });
}
K.dark('Next session: Listening Parts 3–4', 'Conversations and Talks · finish the Session 2 Study Hub before class\n\nThis course is independent and not affiliated with or endorsed by ETS. TOEIC is a registered trademark of ETS. All practice questions are original.',
  'CLOSE (1:58–2:00). Session 3 starts with the class’s Parts 1–2 error trends from the Study Hub.');

K.save();
