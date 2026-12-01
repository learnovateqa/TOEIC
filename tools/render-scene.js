// Renders a picture from assets/scenes.js to a PNG for the slide decks.
// Run: node tools/render-scene.js p_typing decks/img/p_typing.png
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const [key, out] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2 });
  await p.setContent('<html><body style="margin:0;background:#fff"><div id="s" style="width:1200px"></div></body></html>');
  for (const f of ['assets/scenes.js', 'assets/practice-scenes.js', 'tools/deck-scenes.js']) await p.addScriptTag({ path: path.join(__dirname, '..', f) });
  await p.evaluate(k => { document.getElementById('s').innerHTML = window.SCENES[k]; const s = document.querySelector('#s svg'); s.style.width = '1200px'; s.style.height = 'auto'; s.style.display = 'block'; }, key);
  await (await p.$('#s svg')).screenshot({ path: out });
  await b.close();
})();
