// Shared look for every TOEIC session deck (the Session 1 design).
// const K = require('./deck-kit')({ n: 2, title: '…', sections: { 'Welcome': ['F5B700'], 'Part 1': ['2563EB', '01'] } });
// Then use K.section, K.content, K.dark, K.T, K.card, K.chip, K.dot, K.paras, K.table, K.optionList, K.HX, K.IMG, K.pres
// and finish with await K.save().
const path = require('path');
const pptxgen = require('pptxgenjs');

const SKILL = process.env.PPTX_SKILL || ['/mnt/skills/public/pptx'].find(p => { try { require.resolve(p + '/scripts/apply_theme.js'); return true } catch (e) { return false } });
const { applyTheme } = require(SKILL + '/scripts/apply_theme.js');

module.exports = function deck(cfg) {
const OUT = path.join(__dirname, '..', 'decks', `TOEIC-Session-${cfg.n}.pptx`);
const IMG = path.join(__dirname, '..', 'decks', 'img');
const THEME = {
  name: 'TOEIC Prep', headFontFace: 'Calibri', bodyFontFace: 'Calibri',
  colors: { dk1: '1B2A4A', lt1: 'FFFFFF', dk2: '3E4C66', lt2: 'F3F5FA', accent1: '2563EB', accent2: '7C3AED', accent3: '0F8A7E', accent4: 'D9480F', accent5: 'F5B700', accent6: '2F9E44', hlink: '2563EB', folHlink: '7C3AED' }
};
const HX = { navy: '1B2A4A', ink: '3E4C66', mute: '6B7690', soft: 'FFFFFF', bg: 'F4F6FB', zeb: 'EEF1F8', line: 'E3E7F0',
  L: '2563EB', Lt: 'E3ECFD', R: '7C3AED', Rt: 'EEE7FD', S: '0F8A7E', St: 'DDF3F0', W: 'D9480F', Wt: 'FCE6DC',
  gold: 'F5B700', goldT: 'FFF4CC', ok: '2F9E44', okT: 'E2F4E5', bad: 'C92A2A', white: 'FFFFFF' };
const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = `TOEIC Session ${cfg.n}: ${cfg.title}`;
pres.author = 'Ms. Maria · Learnovate Qatar';
pres.company = 'Learnovate Qatar';
const C = pres.SchemeColor;
const FOOT = 'TOEIC Prep Course · Elevate with Ms. Maria · Learnovate Qatar';
pres.defineSlideMaster({ title: 'DARK', background: { color: HX.navy }, objects: [
  { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 2.3, w: 9.6, h: 1.6, fontSize: 44, bold: true, color: C.background1, valign: 'bottom', align: 'left' }, text: '' } },
  { placeholder: { options: { name: 'body', type: 'body', x: 0.8, y: 4.05, w: 9.6, h: 1.6, fontSize: 20, color: 'C9D3E8', valign: 'top', align: 'left' }, text: '' } },
  { text: { text: FOOT, options: { x: 0.8, y: 6.75, w: 9, h: 0.4, fontSize: 11, color: 'AEB8CE' } } }] });
pres.defineSlideMaster({ title: 'CONTENT', background: { color: HX.bg }, margin: [0.5, 0.6, 0.6, 0.6], objects: [
  { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.52, w: 12.1, h: 0.8, fontSize: 32, bold: true, color: C.text1, valign: 'middle', align: 'left' }, text: '' } },
  { text: { text: FOOT, options: { x: 0.6, y: 6.95, w: 9, h: 0.35, fontSize: 10, color: HX.mute } } }],
  slideNumber: { x: 12.2, y: 6.95, w: 0.5, h: 0.35, fontSize: 10, color: HX.mute, align: 'right' } });
const SECCOL = {}, SECNO = {};
Object.entries(cfg.sections || {}).forEach(([k, v]) => { SECCOL[k] = v[0]; if (v[1]) SECNO[k] = v[1]; });
// ---------- helpers ----------
let sec = '';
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
// the title slide every session opens with
function cover(subtitle, notes, img) {
  const s = pres.addSlide({ masterName: 'DARK', sectionTitle: sec });
  blobs(s); if (notes) s.addNotes(notes);
  chip(s, 0.8, 1.05, `SESSION ${String(cfg.n).padStart(2, '0')} OF 12`, HX.gold, HX.navy, 2.2);
  T(s, cfg.title, { x: 0.8, y: 1.7, w: img ? 6.4 : 10, h: 2.6, fontSize: 42, bold: true, color: HX.white, valign: 'top', margin: 0 });
  T(s, subtitle || 'TOEIC Prep Course', { x: 0.8, y: 4.45, w: 6.4, h: 0.45, fontSize: 20, bold: true, color: 'C9D3E8', margin: 0 });
  T(s, 'Elevate with Ms. Maria · Learnovate Qatar', { x: 0.8, y: 4.9, w: 6.4, h: 0.45, fontSize: 18, color: 'C9D3E8', margin: 0 });
  ['Listening', 'Reading', 'Speaking', 'Writing'].forEach((t, i) => chip(s, 0.8 + i * 1.55, 5.65, t, [HX.L, HX.R, HX.S, HX.W][i], HX.white, 1.42));
  if (img) { card(s, 7.45, 1.35, 5.2, 3.6, HX.white); s.addImage({ path: img.path, x: 7.6, y: 1.5, w: 4.9, h: img.h || 3.19, altText: img.alt }); }
  return s;
}
async function save() { await pres.writeFile({ fileName: OUT }); await applyTheme(OUT, THEME); console.log('Wrote ' + OUT); return OUT; }
return { pres, HX, IMG, OUT, section, content, dark, cover, blobs, T, card, chip, dot, paras, table, optionList, save, path };
};
