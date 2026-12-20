// One-time helper: renders icon and splash sources (family-tree emblem in assets/emblem.svg,
// brand green #0f4a35 and gold #d9a21b). Then: npx @capacitor/assets generate --android
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const A = path.join(__dirname, '..', 'assets');
const F = path.join(__dirname, '..', 'web-extra', 'fonts');
const fontCss = fs.readFileSync(path.join(F, 'fonts.css'), 'utf8').replace(/https:\/\/localhost\/fonts\//g, 'file://' + F + '/');
const svg = fs.readFileSync(path.join(A, 'emblem.svg'), 'utf8');
const BG = 'radial-gradient(ellipse 80% 70% at 50% 35%,#17654a 0%,#0f4a35 60%,#0b3a29 100%)';
const emb = (w) => svg.replace('<svg ', `<svg width="${w}" height="${w}" `);
const page = (size, body, bg) => `<!doctype html><html dir="rtl"><head><style>${fontCss}
 html,body{margin:0;width:${size}px;height:${size}px;overflow:hidden;background:${bg}}
 .c{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center}
 h1{margin:${size * 0.01}px 0 0;font:700 ${size * 0.06}px 'Noto Kufi Arabic',sans-serif;color:#fff}</style></head>
 <body><div class="c">${body}</div></body></html>`;
(async () => {
  const b = await chromium.launch();
  const jobs = [
    ['icon-only.png', 1024, emb(760), BG],
    ['icon-foreground.png', 1024, emb(600), 'transparent'],
    ['icon-background.png', 1024, '', BG],
    ['splash.png', 2732, emb(640) + '<h1>شجرة العائلات</h1>', BG],
  ];
  for (const [name, size, body, bg] of jobs) {
    const p = await b.newPage({ viewport: { width: size, height: size } });
    await p.setContent(page(size, body, bg));
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(A, name), omitBackground: bg === 'transparent' });
    await p.close();
  }
  await b.close();
})();
