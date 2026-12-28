# Session 1 teacher guide data (read by tools/teacher_guide.py)
TITLE = 'Know the TOEIC Test and Take Your Diagnostic'
QUICK = '''<div class="grid2">
    <div class="card"><h3>The two tests</h3><table><tr><th></th><th>L&amp;R</th><th>S&amp;W</th></tr>
      <tr><td>Questions</td><td>200</td><td>11 + 8</td></tr><tr><td>Time</td><td>≈45 + 75 min</td><td>≈20 + 60 min</td></tr>
      <tr><td>Scores</td><td>5–495 each, 10–990</td><td>0–200 each</td></tr></table></div>
    <div class="card"><h3>Listening (100)</h3><p>P1 Photos <b>6</b> (A–D) · P2 Q-R <b>25</b> (<b>A–C</b>) · P3 Conversations <b>39</b> (13×3) · P4 Talks <b>30</b> (10×3). Plays <b>once</b>.</p></div>
    <div class="card"><h3>Reading (100 · 75 min)</h3><p>P5 <b>30</b> · P6 <b>16</b> (4 texts × 4) · P7 single <b>29</b> + multiple <b>25</b>. One clock. Plan <b>10 / 10 / 50 / 5</b>.</p></div>
    <div class="card"><h3>Speaking (11)</h3><p>Q1–2 read aloud 45/45 · Q3–4 picture 45/30 · Q5–7 3 s / 15-15-30 · Q8–10 info 45 read + 3 s / 15-15-30 (Q10 twice) · Q11 opinion 45/60. Rated 0–3, Q11 0–5.</p></div>
    <div class="card"><h3>Writing (8)</h3><p>Q1–5 picture sentences, 8 min total, 0–3 · Q6–7 e-mail, 10 min each, 0–4 · Q8 essay, 30 min, 300+ words, 0–5.</p></div>
    <div class="card"><h3>Five error causes</h3><p><b>D</b>istractor · <b>V</b>ocabulary · <b>G</b>rammar · <b>T</b>iming · <b>I</b>nference. Every miss in the Study Hub is logged with one.</p></div></div>
    <div class="box"><b>Three things to repeat all class</b><ol><li>No penalty for guessing: never leave a blank.</li><li>Listening plays once: read ahead, then listen.</li><li>The right answer usually <i>paraphrases</i>; a word you heard or read is often a trap.</li></ol></div>'''
PLAN = [('0:00–0:20', 'Welcome, warm-up, map the two tests', '1–11', 'Live tab → Test Map'), ('0:20–0:40', 'How TOEIC is scored + quick check', '12–16', '—'),
  ('0:40–1:08', 'Try Listening & Reading Parts 1–7', '17–31', 'Test Screen Simulator'), ('1:08–1:22', 'Try Speaking & Writing tasks', '32–39', '—'),
  ('1:22–1:45', 'Five error causes + Error Log demo', '40–44', 'Error Log (test student)'), ('1:45–2:00', 'Targets, homework, exit ticket', '45–49', 'Score Goal Planner · Study Hub')]
CHECK = ['Laptop on Chrome or Edge; speakers tested (Study Hub → Listening Check → 🔊 Sound check)', 'Deck open in PowerPoint with <b>Presenter View</b> (notes on your screen)', 'Site open in a second tab: Session 1 → Live tab, signed in as teacher', 'A test student code ready for the Error Log demo', 'Students have their access codes (Teacher portal → Copy message)', 'Session 1 is set to <b>Open</b> in the batch schedule', 'Board markers: write WHO · ACTION · OBJECTS · PLACE before Part 1', 'Handbook link ready to share: Syllabus page → Examinee Handbook']
AFTER = ['Send the access-code message to anyone who missed it.', 'Remind students to finish all six Study Hub tasks before Session 2.', 'Check the Teacher portal for Speaking recordings and the e-mails.']
KEY = [
 ('Quick check (slides 15–16)', [('1', 'FALSE', 'Part 2 has three choices, A–C.'), ('2', 'FALSE', 'Every recording plays once.'), ('3', 'FALSE', 'No penalty for wrong answers: always guess.'), ('4', 'FALSE', 'One 75-minute clock for all of Reading.'), ('5', 'TRUE', 'Question 8 needs 300+ words in 30 minutes.')]),
 ('Part 1 · Photographs (slides 18–19)', [('1', 'B', 'He’s sitting at a table. The whiteboard, cup and papers are visible, but he is not writing, drinking or putting anything away.')]),
 ('Part 2 · Question-Response (slides 20–21)', [('1', 'B', '“Where” → a place: “Just put them on my desk.” A = yes/no + “paid” trap; C = a time.')]),
 ('Part 3 · Conversations (slides 22–23)', [('1', 'B', 'A place for a meeting: “Did you book the meeting room…?”'), ('2', 'A', 'A room is unavailable: “the large room is closed.” “Lights” in C is a trap.'), ('3', 'D', 'Call a café: “I’ll call them now and reserve a table.”')]),
 ('Part 4 · Talks (slides 24–25)', [('1', 'B', 'An airport: flight + gate.'), ('2', 'C', 'Work is being done: “maintenance work.”'), ('3', 'A', 'People with young children: “small children… board first.”')]),
 ('Part 5 · Incomplete Sentences (slides 26–27)', [('1', 'B', 'punctually: an adverb describes the verb “arrive”.'), ('2', 'C', 'for + a length of time (fifteen years).'), ('3', 'A', 'keep: “Please” + base form.')]),
 ('Part 6 · Text Completion (slides 28–29)', [('1', 'B', 'because of + noun phrase (the national holiday).'), ('2', 'A', 'Orders placed online will be shipped on Monday: the only sentence about the closure.'), ('3', 'A', 'contact: “please” + base form.')]),
 ('Part 7 · Reading Comprehension (slides 30–31)', [('1', 'B', 'To give instructions for a visit.'), ('2', 'C', 'A form of photo ID. The parking pass (A) is a distractor.'), ('3', 'D', 'It will start after Ms. Novak signs in (inference).')]),
 ('Writing Q1–5 · possible answers (slides 36–37)', [('1', '—', 'The man is sitting at a table in a meeting room.'), ('2', '—', 'There is a white cup next to his papers.'), ('3', '—', 'He is looking at the papers because he has a meeting soon.')]),
 ('Name the cause (slides 42–43)', [('1 Layla', 'Distractor', 'chose a repeated idea (“paid” invoices).'), ('2 Faisal', 'Vocabulary', 'did not know “maintenance” = work being done.'), ('3 Noor', 'Grammar', 'adjective instead of the adverb “punctually”.'), ('4 Ahmed', 'Timing', 'left questions blank at the end.'), ('5 Sara', 'Inference', 'the answer was implied, not written.')]),
 ('Exit ticket (slide 48)', [('1', '—', '100 questions, 4 parts, about 45 minutes.'), ('2', '—', 'Never: there is no penalty, so always guess.'), ('3', '—', 'Any two of Distractor, Vocabulary, Grammar, Timing, Inference, with a correct example.')]),
]

FAQ = [
 ('Is the TOEIC pass or fail?', 'No. The employer or university sets the score it needs.'),
 ('Can I take only Listening & Reading?', 'Yes. They are two separate tests with separate scores. Check which one your employer asks for.'),
 ('Does a wrong answer lose points?', 'No. The score counts correct answers only, so answer every question.'),
 ('Can I listen again?', 'No. Every recording plays once, in class practice and on the real test.'),
 ('Why is my practice score “estimated”?', 'ETS uses a different conversion table for each test form and does not publish them. Our percentages and mock estimates show progress, not an official score.'),
 ('How long is my score valid?', 'ETS does not report or re-issue scores more than two years old.'),
 ('Which ID do I need in Qatar?', 'Qatari citizens: Qatari ID or passport. Other GCC citizens: GCC national ID (with name, photo, date of birth, signature) or passport. Everyone else: passport (the QID does not replace it). See the handbook, Section 6.'),
 ('Where do I register?', 'Through the ETS Preferred Network (EPN) office for Qatar: ets.org/epn_directory.html or etsglobal.org with the country set to Qatar.'),
]

