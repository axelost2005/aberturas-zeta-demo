/**
 * Capturas vía CDP con emulación de dispositivo real.
 * node scripts/shots.mjs <url> <carpeta> [ancho:alto:nombre ...]
 */
import { writeFile, mkdir } from 'node:fs/promises';
import { spawn } from 'node:child_process';

const URL_ = process.argv[2];
const OUT = process.argv[3];
const SPECS = (process.argv.slice(4).length
  ? process.argv.slice(4)
  : ['390:844:movil:1', '1440:900:escritorio:1']
).map((s) => {
  const [w, h, name, full] = s.split(':');
  return { w: +w, h: +h, name, full: full === '1' };
});

const PORT = 9333;
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const child = spawn(
  CHROME,
  [
    '--headless',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    `--remote-debugging-port=${PORT}`,
    '--user-data-dir=' + process.env.TEMP + '/zeta-shot-profile',
    'about:blank',
  ],
  { stdio: 'ignore' }
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let list;
for (let i = 0; i < 40; i++) {
  try {
    list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    if (list.length) break;
  } catch {}
  await sleep(300);
}
const page = list.find((t) => t.type === 'page') || list[0];
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  }
};
const send = (method, params = {}) =>
  new Promise((res) => {
    const i = ++id;
    pending.set(i, res);
    ws.send(JSON.stringify({ id: i, method, params }));
  });

await send('Page.enable');
await mkdir(OUT, { recursive: true });

for (const s of SPECS) {
  await send('Emulation.setDeviceMetricsOverride', {
    width: s.w,
    height: s.h,
    deviceScaleFactor: 2,
    mobile: s.w < 900,
    screenWidth: s.w,
    screenHeight: s.h,
  });
  if (s.w < 900) await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  await send('Page.navigate', { url: URL_ });
  await sleep(2200);
  // Recorre la página para disparar lazy-loading y los reveals.
  await send('Runtime.evaluate', {
    expression: `(async()=>{const H=document.body.scrollHeight;for(let y=0;y<H;y+=400){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,45));}window.scrollTo(0,0);await new Promise(r=>setTimeout(r,600));})()`,
    awaitPromise: true,
  });
  // Para la captura de página completa se fuerza el estado final de los reveals.
  if (s.full) {
    await send('Runtime.evaluate', {
      expression: `document.querySelectorAll('.reveal').forEach(e=>e.classList.add('is-in'))`,
    });
  }
  await sleep(900);
  const r = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: s.full,
    ...(s.full ? {} : {}),
  });
  await writeFile(`${OUT}/${s.name}.png`, Buffer.from(r.result.data, 'base64'));
  console.log(`${s.name}.png (${s.w}x${s.h}${s.full ? ', página completa' : ''})`);
}

ws.close();
child.kill();
process.exit(0);
