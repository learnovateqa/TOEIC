"""Builds downloads/TOEIC-Session-1-Teacher-Guide.pdf from the Session 1 deck.

Slide titles and speaker notes are read from decks/TOEIC-Session-1.pptx, so the guide
always matches the slides. Run:  python3 tools/teacher_guide_s1.py
(needs python-pptx and the pre-installed Playwright for the PDF step).
"""
import html, json, os, re, subprocess, sys
from pptx import Presentation

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DECK = os.path.join(ROOT, 'decks', 'TOEIC-Session-1.pptx')
OUT = os.path.join(ROOT, 'downloads', 'TOEIC-Session-1-Teacher-Guide.pdf')
TMP = os.path.join(ROOT, 'downloads', '_tg.html')
OUT_IPAD = os.path.join(ROOT, 'downloads', 'TOEIC-Session-1-Teacher-Guide-iPad.pdf')
# iPad edition: pages shaped like an iPad held sideways (landscape 4:3), larger type
IPAD_CSS = '''
@page{size:240mm 180mm;margin:11mm 14mm 13mm}
body{font-size:13pt;line-height:1.5}h1{font-size:26pt}h2{font-size:19pt}h3{font-size:14pt}h4{font-size:13.5pt}
table{font-size:12pt}.card table{font-size:11.5pt}th,td{padding:2.2mm 2.6mm}
.grid2{grid-template-columns:1fr 1fr 1fr}.jump a{width:11mm;height:11mm}
.cov{display:grid;grid-template-columns:1.15fr 1fr;gap:7mm;align-items:start}.cov .hero{margin:0}.toc{margin-top:0}
.two{display:grid;grid-template-columns:1fr 1.15fr;gap:8mm;align-items:start}.two h2{margin-top:0}
.flow{column-count:2;column-gap:9mm}.jump{gap:1.6mm}.jump a{width:8.5mm!important;height:8.5mm!important;font-size:9pt}.cov .hero h1{font-size:22pt}.toc a{padding:2.6mm 4mm}.two table,.two .check{font-size:11pt}.two td,.two th{padding:1.5mm 2mm}.two .check li{margin-bottom:1.2mm}.grid2 .card{font-size:11.5pt}.grid2 .card table{font-size:10.5pt}.flow .sl,.flow .kb{break-inside:avoid}.sl{padding:3mm 0}.card{padding:4mm 5mm}
.sl{gap:4mm;padding:4mm 0}.sl-n{width:11mm;height:11mm;font-size:12pt}
mark{font-size:13.5pt;padding:.3mm 1.4mm}.kb td.q{width:22mm}.kb td.a{width:28mm;font-size:13pt}
.check li{padding-left:8mm}.check li::before{width:4.6mm;height:4.6mm;top:.3em}.faq{padding:3.5mm 4.5mm}
'''
E = html.escape

EYEBROW = re.compile(r'^(BLOCK \d+ · |WELCOME$|SESSION \d+ OF)')
def slides():
    out = []
    for i, s in enumerate(Presentation(DECK).slides, 1):
        lines = []
        for sh in s.shapes:
            if sh.has_text_frame:
                for p in sh.text_frame.paragraphs:
                    t = ''.join(r.text for r in p.runs).strip()
                    if t: lines.append(t)
        title = next((l for l in lines if not EYEBROW.match(l) and not re.fullmatch(r'\d+', l) and 'Elevate with Ms. Maria · Learnovate Qatar' not in l), f'Slide {i}')
        if title.startswith('SESSION'): title = lines[1] if len(lines) > 1 else title
        notes = s.notes_slide.notes_text_frame.text.strip() if s.has_notes_slide else ''
        out.append({'n': i, 'title': title, 'notes': notes})
    return out

def fmt_notes(t):
    t = E(t)
    t = re.sub(r'^([A-Z][A-Z0-9 &’\'/–\-]{2,}) \(([0-9:–]+)\)\.', r'<b class="when">\1 · \2</b>', t)
    t = re.sub(r'^([A-Z][A-Z0-9 &’\'/–\-]{2,})\.', r'<b class="when">\1</b>', t)
    t = re.sub(r'(Answers?:[^.]*\.)', r'<mark>\1</mark>', t)
    t = re.sub(r'([A-Z ]+ANSWERS?: [A-D, ]+\.|ANSWER\. [A-D]\.)', r'<mark>\1</mark>', t)
    return t.replace('\n', '<br>')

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

def build(S, ipad=False):
    sec = lambda n, h, body: f'<section class="sec" id="p{n}"><div class="eyebrow">Part {n}</div><h2>{h}</h2>{body}</section>'
    quick = '''<div class="grid2">
    <div class="card"><h3>The two tests</h3><table><tr><th></th><th>L&amp;R</th><th>S&amp;W</th></tr>
      <tr><td>Questions</td><td>200</td><td>11 + 8</td></tr><tr><td>Time</td><td>≈45 + 75 min</td><td>≈20 + 60 min</td></tr>
      <tr><td>Scores</td><td>5–495 each, 10–990</td><td>0–200 each</td></tr></table></div>
    <div class="card"><h3>Listening (100)</h3><p>P1 Photos <b>6</b> (A–D) · P2 Q-R <b>25</b> (<b>A–C</b>) · P3 Conversations <b>39</b> (13×3) · P4 Talks <b>30</b> (10×3). Plays <b>once</b>.</p></div>
    <div class="card"><h3>Reading (100 · 75 min)</h3><p>P5 <b>30</b> · P6 <b>16</b> (4 texts × 4) · P7 single <b>29</b> + multiple <b>25</b>. One clock. Plan <b>10 / 10 / 50 / 5</b>.</p></div>
    <div class="card"><h3>Speaking (11)</h3><p>Q1–2 read aloud 45/45 · Q3–4 picture 45/30 · Q5–7 3 s / 15-15-30 · Q8–10 info 45 read + 3 s / 15-15-30 (Q10 twice) · Q11 opinion 45/60. Rated 0–3, Q11 0–5.</p></div>
    <div class="card"><h3>Writing (8)</h3><p>Q1–5 picture sentences, 8 min total, 0–3 · Q6–7 e-mail, 10 min each, 0–4 · Q8 essay, 30 min, 300+ words, 0–5.</p></div>
    <div class="card"><h3>Five error causes</h3><p><b>D</b>istractor · <b>V</b>ocabulary · <b>G</b>rammar · <b>T</b>iming · <b>I</b>nference. Every miss in the Study Hub is logged with one.</p></div></div>
    <div class="box"><b>Three things to repeat all class</b><ol><li>No penalty for guessing: never leave a blank.</li><li>Listening plays once: read ahead, then listen.</li><li>The right answer usually <i>paraphrases</i>; a word you heard or read is often a trap.</li></ol></div>'''
    plan = '''<table><tr><th>Time</th><th>Block</th><th>Slides</th><th>Site tool</th></tr>
    <tr><td>0:00–0:20</td><td>Welcome, warm-up, map the two tests</td><td>1–11</td><td>Live tab → Test Map</td></tr>
    <tr><td>0:20–0:40</td><td>How TOEIC is scored + quick check</td><td>12–16</td><td>—</td></tr>
    <tr><td>0:40–1:08</td><td>Try Listening &amp; Reading Parts 1–7</td><td>17–31</td><td>Test Screen Simulator</td></tr>
    <tr><td>1:08–1:22</td><td>Try Speaking &amp; Writing tasks</td><td>32–39</td><td>—</td></tr>
    <tr><td>1:22–1:45</td><td>Five error causes + Error Log demo</td><td>40–44</td><td>Error Log (test student)</td></tr>
    <tr><td>1:45–2:00</td><td>Targets, homework, exit ticket</td><td>45–49</td><td>Score Goal Planner · Study Hub</td></tr></table>'''
    check = '''<ul class="check"><li>Laptop on Chrome or Edge; speakers tested (Study Hub → Listening Check → 🔊 Sound check)</li><li>Deck open in PowerPoint with <b>Presenter View</b> (notes on your screen)</li><li>Site open in a second tab: Session 1 → Live tab, signed in as teacher</li><li>A test student code ready for the Error Log demo</li><li>Students have their access codes (Teacher portal → Copy message)</li><li>Session 1 is set to <b>Open</b> in the batch schedule</li><li>Board markers: write WHO · ACTION · OBJECTS · PLACE before Part 1</li><li>Handbook link ready to share: Syllabus page → Examinee Handbook</li></ul>'''
    slides_html = ''.join(f'<div class="sl" id="s{s["n"]}"><div class="sl-n">{s["n"]}</div><div><h4>{E(s["title"])}</h4><p>{fmt_notes(s["notes"]) or "<span class=muted>Show the slide.</span>"}</p></div></div>' for s in S)
    key = ''.join(f'<div class="kb"><h4>{E(h)}</h4><table>{"".join(f"<tr><td class=q>{E(q)}</td><td class=a>{E(a)}</td><td>{E(w)}</td></tr>" for q,a,w in rows)}</table></div>' for h, rows in KEY)
    toc = ('<div><div class="toc"><a href="#before">Before class &amp; plan</a><a href="#p1">1 · Quick study</a><a href="#p2">2 · Slide by slide</a><a href="#p3">3 · Answer key</a><a href="#p4">4 · Student questions</a></div>'
           '<p class="muted">Jump to a slide:</p><div class="jump">' + ''.join(f'<a href="#s{x["n"]}">{x["n"]}</a>' for x in S) + '</div></div>') if ipad else ''
    faq = ''.join(f'<div class="faq"><b>{E(q)}</b><p>{E(a)}</p></div>' for q, a in FAQ)
    return f'''<!doctype html><html><head><meta charset="utf-8"><title>Session 1 Teacher Guide</title><style>
    @page{{size:A4;margin:14mm 14mm 16mm}}*{{box-sizing:border-box}}body{{font-family:"Inter","Segoe UI",Helvetica,Arial,sans-serif;color:#1B2A4A;font-size:9.8pt;line-height:1.45;margin:0}}
    h1{{font-size:24pt;margin:0}}h2{{font-size:16pt;margin:1mm 0 3mm}}h3{{font-size:11pt;margin:0 0 1.5mm}}h4{{font-size:10.5pt;margin:0 0 1mm}}p{{margin:0 0 2mm}}
    .eyebrow{{font-size:8pt;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6B7690}}.sec{{page-break-before:always}}
    .hero{{background:#14213D;color:#fff;border-radius:4mm;padding:9mm 10mm;margin-bottom:5mm}}.hero .eyebrow{{color:#F5B700}}.hero p{{color:#C9D3E8;margin:3mm 0 0}}
    table{{width:100%;border-collapse:collapse;margin:1mm 0 3mm;font-size:9.2pt}}th{{background:#14213D;color:#fff;text-align:left;padding:1.6mm 2mm}}td{{padding:1.5mm 2mm;border-bottom:1px solid #E3E7F0;vertical-align:top}}
    .grid2{{display:grid;grid-template-columns:1fr 1fr;gap:3mm}}.card{{background:#F4F6FB;border-radius:3mm;padding:3mm 3.5mm;page-break-inside:avoid}}.card table{{font-size:8.8pt}}.card th{{background:#3E4C66}}
    .box{{background:#FFF4CC;border-radius:3mm;padding:3mm 4mm;margin:4mm 0;page-break-inside:avoid}}.box ol{{margin:1mm 0 0;padding-left:5mm}}
    .sl{{display:flex;gap:3mm;padding:2.4mm 0;border-bottom:1px solid #E3E7F0;page-break-inside:avoid}}.sl-n{{flex:none;width:8mm;height:8mm;border-radius:50%;background:#14213D;color:#fff;display:grid;place-items:center;font-weight:700;font-size:9pt}}
    .when{{color:#0F8A7E;margin-right:1.5mm}}mark{{background:#E2F4E5;color:#1B5E20;font-weight:700;padding:0 .8mm;border-radius:1mm}}.muted{{color:#6B7690}}
    .kb{{page-break-inside:avoid;margin-bottom:2mm}}.kb td.q{{width:16mm;font-weight:700}}.kb td.a{{width:20mm;font-weight:800;color:#2F9E44}}
    .faq{{background:#F4F6FB;border-radius:3mm;padding:2.5mm 3.5mm;margin:0 0 2.5mm;page-break-inside:avoid}}.faq p{{margin:1mm 0 0}}
    .check{{padding:0}}.check li{{list-style:none;display:block;position:relative;padding-left:6.5mm;margin:0 0 2mm}}.check li::before{{content:"";position:absolute;left:0;top:.35em;width:3.6mm;height:3.6mm;border:1.4px solid #14213D;border-radius:.8mm}}
    .toc{{display:grid;gap:2.5mm;margin:4mm 0}}.toc a,.jump a{{text-decoration:none;color:#1B2A4A}}
    .toc a{{display:block;background:#F4F6FB;border-radius:3mm;padding:3.5mm 4mm;font-weight:700;font-size:12pt}}
    .jump{{display:flex;flex-wrap:wrap;gap:2mm;margin-bottom:4mm}}.jump a{{width:10mm;height:10mm;border-radius:50%;background:#14213D;color:#fff;display:grid;place-items:center;font-weight:700;font-size:9.5pt}}
    .brk{{page-break-before:always}}
    {IPAD_CSS if ipad else ''}
    </style></head><body>
    <div class="cov"><div class="hero"><div class="eyebrow">Teacher guide · Session 1 of 12</div><h1>Know the TOEIC Test and Take Your Diagnostic</h1><p>Quick study, timing, what to say on every slide, and all the answers. TOEIC Prep Course · Elevate with Ms. Maria · Learnovate Qatar.</p></div>{toc}</div>
    <div class="two{' brk' if ipad else ''}"><div><h2 id="before">Before class (10 minutes)</h2>{check}</div>
    <div><h2>Run of show · 2 hours</h2>{plan}</div></div>
    {sec(1, 'Quick study: the facts you will teach', quick)}
    {sec(2, 'Slide by slide: what to say and do', '<p class="muted">Times in green match the plan. Answers are highlighted. This text is also in the PowerPoint speaker notes.</p>' + '<div class="flow">' + slides_html + '</div>')}
    {sec(3, 'Answer key with reasons', '<div class="flow">' + key + '</div>')}
    {sec(4, 'Questions students often ask', faq + '<div class="box"><b>After class</b><ol><li>Send the access-code message to anyone who missed it.</li><li>Remind students to finish all six Study Hub tasks before Session 2.</li><li>Check the Teacher portal for Speaking recordings and the e-mails.</li></ol></div><p class="muted" style="font-size:8pt">Independent course material; not affiliated with or endorsed by ETS. TOEIC is a registered trademark of ETS. All practice items are original.</p>')}
    </body></html>'''

def pdf(S, ipad):
    open(TMP, 'w').write(build(S, ipad))
    out = OUT_IPAD if ipad else OUT
    size = "width:'240mm',height:'180mm'" if ipad else "format:'A4'"
    mg = "{top:'11mm',bottom:'13mm',left:'14mm',right:'14mm'}" if ipad else "{top:'14mm',bottom:'16mm',left:'14mm',right:'14mm'}"
    js = f"""const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://{TMP}');
      await p.pdf({{path:{json.dumps(out)},{size},printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',
      footerTemplate:'<div style="width:100%;font-size:8pt;color:#6B7690;padding:0 12mm;display:flex;justify-content:space-between"><span>Session 1 Teacher Guide · TOEIC Prep Course</span><span><span class=pageNumber></span> / <span class=totalPages></span></span></div>',
      margin:{mg}}});await b.close()}})()"""
    subprocess.run(['node', '-e', js], check=True)
    os.remove(TMP)
    print('Wrote', out)

if __name__ == '__main__':
    S = slides()
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    pdf(S, False); pdf(S, True)
    sys.exit(0)
    open(TMP, 'w').write(build(S))
    js = f"""const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://{TMP}');
      await p.pdf({{path:{json.dumps(OUT)},format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',
      footerTemplate:'<div style="width:100%;font-size:7.5pt;color:#6B7690;padding:0 14mm;display:flex;justify-content:space-between"><span>Session 1 Teacher Guide · TOEIC Prep Course</span><span><span class=pageNumber></span> / <span class=totalPages></span></span></div>',
      margin:{{top:'14mm',bottom:'16mm',left:'14mm',right:'14mm'}}}});await b.close()}})()"""
    subprocess.run(['node', '-e', js], check=True)
    os.remove(TMP)
    print('Wrote', OUT, '·', len(S), 'slides')
