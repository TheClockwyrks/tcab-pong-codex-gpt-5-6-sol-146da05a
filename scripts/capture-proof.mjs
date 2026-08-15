import { chromium } from 'playwright';
import { mkdir, rename } from 'node:fs/promises';

await mkdir('proof', { recursive: true });
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', e => errors.push(e.message));
await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });
await page.screenshot({ path: 'proof/title.png' });

await page.evaluate(() => {
  __carom.reset({ seed: 42 });
  __carom.startMatch('versus');
  __carom.serve();
  __carom.setPaddle('left', { cy: 360, vy: 0 });
  __carom.setPaddle('right', { cy: 360, vy: 0 });
  __carom.setBall(0, { x: 350, y: 360, vx: 700, vy: 22, spin: 360 });
  __carom.step(40);
});
await page.screenshot({ path: 'proof/gameplay.png' });

await page.evaluate(() => {
  __carom.setScore(10, 3);
  __carom.setBall(0, { x: 1278, y: 360, vx: 900, vy: 0, spin: 0 });
  __carom.step(1);
});
await page.screenshot({ path: 'proof/game-over.png' });

const videoContext = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  recordVideo: { dir: 'proof/.video', size: { width: 1280, height: 720 } }
});
const videoPage = await videoContext.newPage();
await videoPage.goto('http://localhost:4173', { waitUntil: 'networkidle' });
await videoPage.evaluate(() => {
  __carom.reset({ seed: 7 });
  __carom.startMatch('versus');
  __carom.serve();
  __carom.setPaddle('left', { cy: 360, vy: 0 });
  __carom.setPaddle('right', { cy: 360, vy: 0 });
  __carom.setBall(0, { x: 640, y: 360, vx: 700, vy: 0, spin: 0 });
  __carom.setAutoStep(true);
});
await videoPage.waitForTimeout(6500);
const video = videoPage.video();
await videoContext.close();
await rename(await video.path(), 'proof/rally.webm');
await browser.close();
if (errors.length) throw new Error(`Browser errors:\n${errors.join('\n')}`);
console.log('Proof captured without browser errors.');
