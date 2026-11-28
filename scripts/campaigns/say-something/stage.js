// stage.js: the frame every page in this folder shares. A canvas of W×H (at a pixel ratio), the fonts loaded,
// window.renderFrame(t) for render.py, and a live preview when the page is opened by a person.
export const FONTS_CSS = `
@font-face{font-family:"Anybody";src:url(../../../content/work/say-something/fonts/anybody.woff2) format("woff2");font-weight:500 900;font-stretch:50% 150%}
@font-face{font-family:"Atkinson";src:url(../../../content/work/say-something/fonts/atkinson.woff2) format("woff2");font-weight:400 700}
@font-face{font-family:"JetBrains Mono";src:url(../../../site/fonts/jetbrains-mono.woff2) format("woff2");font-weight:400}
html,body{margin:0;background:#120f2e}canvas{display:block;max-width:100%;height:auto}`;

/**
 * draw(ctx, t) paints one frame at W×H (the canvas is scaled by ratio underneath). setup(ctx) runs once, after the
 * fonts, for measuring. Returns the context.
 */
export async function stage({ W, H, ratio = 1, fps = 60, duration = 0, draw, setup }) {
  const style = document.createElement('style');
  style.textContent = FONTS_CSS;
  document.head.append(style);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio);
  document.body.append(canvas);
  const ctx = canvas.getContext('2d');
  await Promise.all(['900 100px Anybody', '700 100px Anybody', '600 40px Atkinson', '800 40px Atkinson', '400 40px "JetBrains Mono"']
    .map((f) => document.fonts.load(f)));
  if (setup) setup(ctx);
  const frame = (t) => {
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    draw(ctx, t);
  };
  window.W = W; window.H = H; window.FPS = fps; window.DURATION = duration;
  window.renderFrame = (t) => { frame(t); return canvas.toDataURL('image/png'); };
  window.ready = true;
  if (!navigator.webdriver) {
    const q = new URLSearchParams(location.search);
    if (q.has('t')) frame(parseFloat(q.get('t')));
    else if (duration) { const t0 = performance.now(); const tick = () => { frame(((performance.now() - t0) / 1000) % duration); requestAnimationFrame(tick); }; tick(); }
    else frame(0);
  }
  return ctx;
}
