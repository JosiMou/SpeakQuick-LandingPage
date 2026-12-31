// Draws the covers of the articles and the pictures that show when somebody shares a link.
// npm run pictures   (needs Google Chrome, and scripts/keyboards.mjs to have run)
// Add a cover: a new entry in `covers`, 800 × 500. Keep what matters away from the top and bottom 40 pixels.
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const data = async (path, type) => `data:${type};base64,${(await readFile(new URL(path, root))).toString('base64')}`;
const [host, mono, windows, windowsDe, mac, logo] = await Promise.all([
  data('node_modules/@fontsource-variable/host-grotesk/files/host-grotesk-latin-wght-normal.woff2', 'font/woff2'),
  data('node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2', 'font/woff2'),
  data('src/assets/keyboards/windows.svg', 'image/svg+xml'),
  data('src/assets/keyboards/windows-de.svg', 'image/svg+xml'),
  data('src/assets/keyboards/mac.svg', 'image/svg+xml'),
  data('src/assets/logo-with-name-on-dark.svg', 'image/svg+xml'),
]);
// The socket and the cable are the ones from the landing page.
const cable = (await readFile(new URL('src/components/landing/Privacy.astro', root), 'utf8'))
  .match(/<svg viewBox="0 0 1440 760">([\s\S]*?)<\/svg>/)[1].replaceAll('{cable}', '"M1460 520C1290 760 1090 480 880 590C760 652 650 668 548 636"');

const css = `
@font-face { font-family: Host; src: url(${host}); font-weight: 300 800 }
@font-face { font-family: Mono; src: url(${mono}); font-weight: 100 800 }
* { box-sizing: border-box; margin: 0 } body { font-family: Host; color: #12100f; -webkit-font-smoothing: antialiased }
.cover { position: relative; overflow: hidden; width: 800px; height: 500px; background: #12100f }
.cover > * { position: absolute }
.glow { width: 900px; height: 700px; left: -60px; top: -60px; background: radial-gradient(50% 50%, #ff5b1a80, #ff5b1a2e 45%, #ff5b1a00) }
.slip { padding: 30px 28px 60px; background: linear-gradient(100deg, #fff, #faf6f1 45%, #eadccf); font: 400 16px/36px Mono; color: #2a1206; box-shadow: 0 30px 60px -10px #5a1a0480 }
.slip b { display: block; font: 600 26px/34px Host; letter-spacing: -.02em; margin-bottom: 8px } .slip p { display: flex; justify-content: space-between }
.slip hr { border: 0; height: 1.5px; margin: 10px 0; background: repeating-linear-gradient(90deg, #2a120680 0 6px, #0000 6px 11px) }
.slip .sum { font: 600 26px/40px Host; letter-spacing: -.02em }
.window { border-radius: 14px; overflow: hidden; background: #faf6f1; box-shadow: 0 40px 70px -20px #5a22106b, 0 8px 20px #5a22102e }
.window i { display: flex; align-items: center; justify-content: space-between; height: 46px; padding: 0 20px; background: #efe8e0; font: 500 15px Host; color: #4a423c }
.window p { padding: 26px 30px; font-size: 27px; line-height: 40px; letter-spacing: -.015em }
.cursor { display: inline-block; width: .55em; height: 1.35em; vertical-align: -.33em; margin: -.5em 0 0 .15em }
.bar { display: flex; align-items: center; gap: 18px; height: 66px; padding: 0 34px 0 28px; border-radius: 99px; color: #faf6f1; font-weight: 500; font-size: 20px; background: radial-gradient(circle 90px at 130px 50%, #ff5b1a80, #ff5b1a2b 50%, #ff5b1a00), #12100f; box-shadow: inset 0 0 0 1px #ffece033, 0 16px 34px #0000004d }
.share { position: relative; overflow: hidden; width: 1200px; height: 630px; background: radial-gradient(60% 60% at 70% 20%, #ead9c521, #ead9c500), #12100f; color: #faf6f1 }
.share > * { position: absolute } .share h1 { left: 64px; top: 128px; font-size: 104px; line-height: 100px; font-weight: 600; letter-spacing: -.045em; white-space: nowrap }`;
const cursor = `<svg class="cursor" viewBox="0 0 10.4 26" fill="none" stroke="#c2410c" stroke-width="2.6" stroke-linecap="round"><path d="M1.5 1.5H8.9M1.5 24.5H8.9M5.2 1.5V24.5"/></svg>`;
const wave = Array.from({ length: 25 }, (_, i) => `${i ? 'L' : 'M'}${i * 2.5} ${(12.5 - 6 * Math.sin((i * 2.5 / 40) * 2 * Math.PI)).toFixed(2)}`).join('');
const bar = (text) => `<div class="bar"><svg height="42" viewBox="-3 -3 82 31" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${wave}" stroke="#ECE4DC" stroke-width="4.5"/><path d="M73.5 1.2V23.8M69.75 1.2h7.5M69.75 23.8h7.5" stroke="#FF5B1A" stroke-width="3.5"/></svg>${text}</div>`;
const keys = (src, left) => `<div class="glow"></div><img src="${src}" style="width:2500px;left:${left}px;top:-245px">`;
const receipts = (t) => `<div style="inset:0;background:radial-gradient(70% 95% at 60% 38%,#ffa473,#f4682e 48%,#e35119)"></div>
  <div class="slip" style="left:128px;top:-70px;width:290px;height:700px;rotate:-5deg"><b style="opacity:.75">${t.other}</b>${t.months.map((m) => `<p>${m}<span>${t.fee}</span></p>`).join('')}</div>
  <div class="slip" style="left:428px;top:96px;width:300px;rotate:5deg"><b>SpeakQuick</b><p>${t.app}<span>${t.price}</span></p><p>${t.next}<span>${t.zero}</span></p><hr><p class="sum">${t.sum}<span>${t.price}</span></p></div>`;
const words = (t) => `<div style="inset:0;background:linear-gradient(170deg,#faf0e6,#f2d3b6 40%,#f0a070 85%,#e58049)"></div>
  <div class="window" style="left:110px;top:92px;width:580px;height:280px"><i>${t.title}<svg width="62" height="12" fill="none" stroke="#6b625b" stroke-width="1.2"><path d="M1 6.5H10M27 2H35.5V10.5H27ZM52 2L60.5 10.5M60.5 2L52 10.5"/></svg></i><p>${t.text}&nbsp;${cursor}</p></div>
  <div style="left:304px;top:338px">${bar('Listening')}</div>`;

const covers = {
  'keys-windows': keys(windows, 90), 'keys-windows-de': keys(windowsDe, 90), 'keys-mac': keys(mac, 170),
  receipt: receipts({ other: 'Another app', months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], fee: '$15', app: 'The app', price: '€38', next: 'Every month', zero: '€0', sum: 'Altogether' }),
  'receipt-de': receipts({ other: 'Andere App', months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'], fee: '15 $', app: 'Die App', price: '38 €', next: 'Jeden Monat', zero: '0 €', sum: 'Zusammen' }),
  unplugged: `<div style="inset:0;background:radial-gradient(60% 70% at 55% 55%,#ead9c538,#ead9c500)"></div><svg width="800" height="500" viewBox="50 380 640 400" fill="#000">${cable}</svg>`,
  words: words({ title: 'Notes', text: 'Ask Mira about the photos. Book the van for Friday, and tell Paul the cellar is dry again.' }),
  'words-de': words({ title: 'Notizen', text: 'Mira nach den Fotos fragen. Den Transporter für Freitag buchen und Paul sagen, dass der Keller wieder trocken ist.' }),
};
const share = (title, keyboard) => `<div class="share"><img src="${logo}" style="left:64px;top:52px;height:34px"><h1>${title}</h1><div class="glow" style="left:-300px;top:260px"></div><img src="${keyboard}" style="left:-30px;top:352px;width:1260px"><div style="left:812px;top:236px">${bar('Listening')}</div></div>`;

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1200, height: 700 } });
const draw = async (html, selector) => {
  await page.setContent(`<style>${css}</style>${html}`);
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((one) => one.decode())]));
  return sharp(await page.locator(selector).screenshot());
};
for (const [name, html] of Object.entries(covers))
  await (await draw(`<div class="cover">${html}</div>`, '.cover')).jpeg({ quality: 88, mozjpeg: true }).toFile(new URL(`src/assets/covers/${name}.jpg`, root).pathname);
for (const [name, title, keyboard] of [['og-image', 'Type with<br>your voice.', windows], ['og-image-de', 'Sprich, statt<br>zu tippen.', windowsDe]])
  await (await draw(share(title, keyboard), '.share')).resize(1200).png({ palette: true, quality: 90 }).toFile(new URL(`public/${name}.png`, root).pathname);
await browser.close();
