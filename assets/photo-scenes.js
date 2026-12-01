// Realistic photos for Part 1 practice. Each one replaces the drawing with the same key,
// so the questions and the Error Log stay the same. Photos are AI-generated, original images.
(function () {
  const S = window.SCENES = window.SCENES || {}, ALT = window.SCENE_ALT = window.SCENE_ALT || {};
  const P = (key, file, alt) => { S[key] = `<img src="assets/photos/${file}" alt="${alt.replace(/"/g, '&quot;')}" loading="lazy">`; ALT[key] = alt; };
  P('p_typing', 'p_typing.jpg', 'An office. A woman sits at a desk and types on a laptop. A plant stands beside the desk and a window is behind her.');
})();
