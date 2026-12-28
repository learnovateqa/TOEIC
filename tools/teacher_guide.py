"""Builds the teacher guide for one session, in A4 and iPad-landscape editions:
downloads/TOEIC-Session-N-Teacher-Guide.pdf and ...-iPad.pdf

Slide titles and speaker notes are read from decks/TOEIC-Session-N.pptx, so the guide
always matches the slides. The session's quick study, plan, checklist, answer key and FAQ
live in tools/guides/sessionN.py. Run:  python3 tools/teacher_guide.py N
The PDFs contain answers: they are git-ignored and never published on the site.
"""
import html, importlib.util, json, os, re, subprocess, sys
from pptx import Presentation

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TMP = os.path.join(ROOT, 'downloads', '_tg.html')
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

def build(S, ipad=False):
    sec = lambda n, h, body: f'<section class="sec" id="p{n}"><div class="eyebrow">Part {n}</div><h2>{h}</h2>{body}</section>'
    quick = D.QUICK
    plan = '<table><tr><th>Time</th><th>Block</th><th>Slides</th><th>Site tool</th></tr>' + ''.join(f'<tr><td>{a}</td><td>{E(b)}</td><td>{c}</td><td>{E(d)}</td></tr>' for a, b, c, d in D.PLAN) + '</table>'
    check = '<ul class="check">' + ''.join(f'<li>{x}</li>' for x in D.CHECK) + '</ul>'
    slides_html = ''.join(f'<div class="sl" id="s{s["n"]}"><div class="sl-n">{s["n"]}</div><div><h4>{E(s["title"])}</h4><p>{fmt_notes(s["notes"]) or "<span class=muted>Show the slide.</span>"}</p></div></div>' for s in S)
    key = ''.join(f'<div class="kb"><h4>{E(h)}</h4><table>{"".join(f"<tr><td class=q>{E(q)}</td><td class=a>{E(a)}</td><td>{E(w)}</td></tr>" for q,a,w in rows)}</table></div>' for h, rows in D.KEY)
    toc = ('<div><div class="toc"><a href="#before">Before class &amp; plan</a><a href="#p1">1 · Quick study</a><a href="#p2">2 · Slide by slide</a><a href="#p3">3 · Answer key</a><a href="#p4">4 · Student questions</a></div>'
           '<p class="muted">Jump to a slide:</p><div class="jump">' + ''.join(f'<a href="#s{x["n"]}">{x["n"]}</a>' for x in S) + '</div></div>') if ipad else ''
    faq = ''.join(f'<div class="faq"><b>{E(q)}</b><p>{E(a)}</p></div>' for q, a in D.FAQ)
    return f'''<!doctype html><html><head><meta charset="utf-8"><title>Session {D.N} Teacher Guide</title><style>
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
    <div class="cov"><div class="hero"><div class="eyebrow">Teacher guide · Session {D.N} of 12</div><h1>{E(D.TITLE)}</h1><p>Quick study, timing, what to say on every slide, and all the answers. TOEIC Prep Course · Elevate with Ms. Maria · Learnovate Qatar.</p></div>{toc}</div>
    <div class="two{' brk' if ipad else ''}"><div><h2 id="before">Before class (10 minutes)</h2>{check}</div>
    <div><h2>Run of show · 2 hours</h2>{plan}</div></div>
    {sec(1, 'Quick study: the facts you will teach', quick)}
    {sec(2, 'Slide by slide: what to say and do', '<p class="muted">Times in green match the plan. Answers are highlighted. This text is also in the PowerPoint speaker notes.</p>' + '<div class="flow">' + slides_html + '</div>')}
    {sec(3, 'Answer key with reasons', '<div class="flow">' + key + '</div>')}
    {sec(4, 'Questions students often ask', faq + '<div class="box"><b>After class</b><ol>' + ''.join(f'<li>{x}</li>' for x in D.AFTER) + '</ol></div><p class="muted" style="font-size:8pt">Independent course material; not affiliated with or endorsed by ETS. TOEIC is a registered trademark of ETS. All practice items are original.</p>')}
    </body></html>'''

def pdf(S, ipad):
    open(TMP, 'w').write(build(S, ipad))
    out = OUT_IPAD if ipad else OUT
    size = "width:'240mm',height:'180mm'" if ipad else "format:'A4'"
    mg = "{top:'11mm',bottom:'13mm',left:'14mm',right:'14mm'}" if ipad else "{top:'14mm',bottom:'16mm',left:'14mm',right:'14mm'}"
    js = f"""const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://{TMP}');
      await p.pdf({{path:{json.dumps(out)},{size},printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',
      footerTemplate:'<div style="width:100%;font-size:8pt;color:#6B7690;padding:0 12mm;display:flex;justify-content:space-between"><span>Session {D.N} Teacher Guide · TOEIC Prep Course</span><span><span class=pageNumber></span> / <span class=totalPages></span></span></div>',
      margin:{mg}}});await b.close()}})()"""
    subprocess.run(['node', '-e', js], check=True)
    os.remove(TMP)
    print('Wrote', out)

def load(n):
    spec = importlib.util.spec_from_file_location(f'session{n}', os.path.join(ROOT, 'tools', 'guides', f'session{n}.py'))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); m.N = n; return m

if __name__ == '__main__':
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 1
    D = load(n)
    DECK = os.path.join(ROOT, 'decks', f'TOEIC-Session-{n}.pptx')
    OUT = os.path.join(ROOT, 'downloads', f'TOEIC-Session-{n}-Teacher-Guide.pdf')
    OUT_IPAD = os.path.join(ROOT, 'downloads', f'TOEIC-Session-{n}-Teacher-Guide-iPad.pdf')
    S = slides()
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    pdf(S, False); pdf(S, True)
