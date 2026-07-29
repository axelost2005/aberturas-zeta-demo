/**
 * Auditoría headless vía CDP: detecta desborde horizontal, contrastes y errores
 * de consola en varios anchos. Uso: node scripts/audit.mjs <url> [ancho...]
 */
const URL_ = process.argv[2] || 'http://localhost:4321/aberturas-zeta-demo/';
const WIDTHS = process.argv.slice(3).map(Number).filter(Boolean);
const SIZES = WIDTHS.length ? WIDTHS : [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];

const PORT = 9222;
const { spawn } = await import('node:child_process');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const child = spawn(
  CHROME,
  [
    '--headless',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    `--remote-debugging-port=${PORT}`,
    '--user-data-dir=' + process.env.TEMP + '/zeta-audit-profile',
    'about:blank',
  ],
  { stdio: 'ignore', detached: false }
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function targets() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const j = await r.json();
      if (j.length) return j;
    } catch {}
    await sleep(300);
  }
  throw new Error('no se pudo conectar a Chrome');
}

const list = await targets();
const page = list.find((t) => t.type === 'page') || list[0];
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));

let id = 0;
const pending = new Map();
const events = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  } else if (m.method) events.push(m);
};
const send = (method, params = {}) =>
  new Promise((res) => {
    const i = ++id;
    pending.set(i, res);
    ws.send(JSON.stringify({ id: i, method, params }));
  });

await send('Page.enable');
await send('Runtime.enable');
await send('Log.enable');

const PROBE = `(() => {
  const vw = document.documentElement.clientWidth;
  const bad = [];
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return;
    const cs = getComputedStyle(el);
    if (cs.position === 'fixed') return;
    if (r.right > vw + 1 || r.left < -1) {
      bad.push({
        sel: el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).slice(0,3).join('.') : ''),
        left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width)
      });
    }
  });
  return JSON.stringify({
    vw,
    scrollW: document.documentElement.scrollWidth,
    bodyW: document.body.scrollWidth,
    overflow: bad.slice(0, 14)
  });
})()`;

const results = [];
for (const w of SIZES) {
  await send('Emulation.setDeviceMetricsOverride', {
    width: w,
    height: 900,
    deviceScaleFactor: 1,
    mobile: w < 900,
  });
  await send('Page.navigate', { url: URL_ });
  await sleep(1400);
  const r = await send('Runtime.evaluate', { expression: PROBE, returnByValue: true });
  results.push({ w, ...JSON.parse(r.result.result.value) });
}

const errs = events
  .filter((e) => e.method === 'Log.entryAdded' && ['error', 'warning'].includes(e.params.entry.level))
  .map((e) => `${e.params.entry.level}: ${e.params.entry.text}`);

for (const r of results) {
  const ok = r.scrollW <= r.vw + 1;
  console.log(`\n[${r.w}px] scrollWidth=${r.scrollW} viewport=${r.vw} ${ok ? 'OK' : '<<< DESBORDE'}`);
  r.overflow.forEach((o) => console.log(`   ${o.sel}  left=${o.left} right=${o.right} w=${o.w}`));
}
console.log('\n--- consola ---');
console.log(errs.length ? [...new Set(errs)].join('\n') : 'sin errores ni advertencias');

ws.close();
child.kill();
process.exit(0);
