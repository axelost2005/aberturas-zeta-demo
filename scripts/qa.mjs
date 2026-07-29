/**
 * QA funcional vía CDP: contraste de texto, nombres accesibles, áreas táctiles,
 * enlaces rotos, errores de consola y prueba end-to-end del cotizador.
 * node scripts/qa.mjs <url>
 */
import { spawn } from 'node:child_process';

const URL_ = process.argv[2] || 'http://localhost:4321/aberturas-zeta-demo/';
const PORT = 9444;
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const child = spawn(
  CHROME,
  [
    '--headless',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    `--remote-debugging-port=${PORT}`,
    '--user-data-dir=' + process.env.TEMP + '/zeta-qa-profile',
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
const ws = new WebSocket((list.find((t) => t.type === 'page') || list[0]).webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
const logs = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  } else if (m.method === 'Log.entryAdded' || m.method === 'Runtime.exceptionThrown') {
    logs.push(m);
  }
};
const send = (method, params = {}) =>
  new Promise((res) => {
    const i = ++id;
    pending.set(i, res);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
const evalJs = async (expression, awaitPromise = false) => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise });
  if (r.result?.exceptionDetails) return { __err: r.result.exceptionDetails.text };
  return r.result?.result?.value;
};

await send('Page.enable');
await send('Runtime.enable');
await send('Log.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: URL_ });
await sleep(2500);

const CHECKS = `(() => {
  const out = { contraste: [], sinNombre: [], enlaces: [], img: [], head: {} };

  const lum = (c) => {
    const [r,g,b] = c;
    const f = (v) => { v/=255; return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); };
    return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b);
  };
  const parse = (s) => { const m = s.match(/[\\d.]+/g); return m ? m.slice(0,4).map(Number) : null; };
  const bgOf = (el) => {
    let n = el;
    while (n && n !== document.documentElement) {
      const c = parse(getComputedStyle(n).backgroundColor);
      if (c && (c[3] === undefined || c[3] > 0.5)) return c;
      n = n.parentElement;
    }
    return [255,255,255];
  };
  const ratio = (a,b) => { const l1=lum(a), l2=lum(b); const [hi,lo]=l1>l2?[l1,l2]:[l2,l1]; return (hi+0.05)/(lo+0.05); };

  document.querySelectorAll('body *').forEach((el) => {
    const txt = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).map(n=>n.textContent.trim()).join(' ');
    if (!txt) return;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) return;
    const fg = parse(cs.color); if (!fg) return;
    const r = ratio(fg, bgOf(el));
    const px = parseFloat(cs.fontSize);
    const grande = px >= 24 || (px >= 18.66 && +cs.fontWeight >= 700);
    const min = grande ? 3 : 4.5;
    if (r < min) out.contraste.push({ t: txt.slice(0,44), r: +r.toFixed(2), min, px: Math.round(px), sel: el.tagName.toLowerCase()+'.'+String(el.className).split(' ')[0] });
  });

  document.querySelectorAll('a, button, [role="button"], input, select, textarea, summary').forEach((el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const name = (el.getAttribute('aria-label') || el.getAttribute('title') || el.innerText || el.value ||
      (el.labels && el.labels[0] && el.labels[0].innerText) || '').trim();
    if (!name) out.sinNombre.push(el.outerHTML.slice(0, 110));
  });

  document.querySelectorAll('a[href]').forEach((a) => {
    const h = a.getAttribute('href');
    if (h.startsWith('#') && h.length > 1 && !document.querySelector(h)) out.enlaces.push('ancla rota: ' + h);
    if (h === '#' || h === '') out.enlaces.push('href vacío: ' + a.innerText.trim().slice(0,40));
    if (a.target === '_blank' && !(a.rel || '').includes('noopener')) out.enlaces.push('sin noopener: ' + h.slice(0,50));
  });

  document.querySelectorAll('img').forEach((im) => {
    if (im.getAttribute('alt') === null) out.img.push('sin alt: ' + im.currentSrc);
    if (!im.getAttribute('width') || !im.getAttribute('height')) out.img.push('sin width/height: ' + im.src.split('/').pop());
    if (im.complete && im.naturalWidth === 0) out.img.push('no cargó: ' + im.src);
  });

  out.head = {
    title: document.title,
    desc: document.querySelector('meta[name=description]')?.content?.length,
    canonical: !!document.querySelector('link[rel=canonical]'),
    og: !!document.querySelector('meta[property="og:image"]'),
    h1: document.querySelectorAll('h1').length,
    jsonld: document.querySelectorAll('script[type="application/ld+json"]').length,
    lang: document.documentElement.lang,
  };
  return JSON.stringify(out);
})()`;

const res = JSON.parse(await evalJs(CHECKS));

console.log('=== CABECERA / SEO ===');
console.log(res.head);

console.log('\n=== CONTRASTE (< AA) ===');
console.log(res.contraste.length ? res.contraste : 'todo OK');

console.log('\n=== CONTROLES SIN NOMBRE ACCESIBLE ===');
console.log(res.sinNombre.length ? res.sinNombre : 'todo OK');

console.log('\n=== ENLACES ===');
console.log(res.enlaces.length ? [...new Set(res.enlaces)] : 'todo OK');

console.log('\n=== IMÁGENES ===');
console.log(res.img.length ? [...new Set(res.img)] : 'todo OK');

// --- prueba del cotizador ---
const FORM = `(() => {
  const f = document.querySelector('[data-form]');
  const r = {};
  // 1) enviar vacío -> debe bloquear y marcar errores
  f.nombre.value = ''; f.telefono.value = '';
  f.requestSubmit();
  r.bloqueaVacio = !document.querySelector('[data-err-form]').hidden;
  r.marcaNombre = f.nombre.getAttribute('aria-invalid') === 'true';
  // 2) teléfono corto
  f.nombre.value = 'Prueba'; f.telefono.value = '123';
  f.requestSubmit();
  r.bloqueaTelCorto = !document.querySelector('[data-err-form]').hidden;
  // 3) datos válidos -> arma el link
  f.nombre.value = 'Ana'; f.telefono.value = '3415551234';
  f.tipo.value = 'Puerta de chapa';
  f.tipo.dispatchEvent(new Event('change', { bubbles: true }));
  f.zona.value = 'Rosario';
  f.querySelector('input[value="Reja"]').checked = true;
  f.dispatchEvent(new Event('input', { bubbles: true }));
  r.medidasAuto = f.ancho.value + 'x' + f.alto.value;
  const abierto = [];
  const orig = window.open; window.open = (u) => { abierto.push(u); return null; };
  f.requestSubmit();
  window.open = orig;
  r.url = abierto[0] || null;
  r.mensaje = abierto[0] ? decodeURIComponent(abierto[0].split('text=')[1]) : null;
  r.hayPreview = !!document.querySelector('[data-preview] svg');
  return JSON.stringify(r);
})()`;
const form = JSON.parse(await evalJs(FORM));
console.log('\n=== COTIZADOR ===');
console.log('bloquea envío vacío:', form.bloqueaVacio, '| marca nombre:', form.marcaNombre);
console.log('bloquea teléfono corto:', form.bloqueaTelCorto);
console.log('medidas autocompletadas al elegir "Puerta de chapa":', form.medidasAuto);
console.log('vista previa dibujada:', form.hayPreview);
console.log('URL generada:', form.url?.slice(0, 60) + '...');
console.log('--- mensaje ---\n' + form.mensaje);

// --- teclado / menú móvil ---
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send('Page.navigate', { url: URL_ });
await sleep(1800);
const MENU = `(() => {
  const b = document.querySelector('[data-burger]');
  const s = document.querySelector('[data-sheet]');
  b.click();
  const abierto = !s.hidden && b.getAttribute('aria-expanded') === 'true' && document.body.style.overflow === 'hidden';
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  const cerrado = s.hidden && b.getAttribute('aria-expanded') === 'false' && document.body.style.overflow === '';
  const chicos = [...document.querySelectorAll('a, button')].filter(el => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || !el.offsetParent) return false;
    const r = el.getBoundingClientRect();
    return r.height > 0 && (r.height < 34 || r.width < 34);
  }).map(el => (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 30) + ' [' + Math.round(el.getBoundingClientRect().height) + 'px]');
  return JSON.stringify({ abierto, cerrado, chicos: [...new Set(chicos)].slice(0, 10), scrollW: document.documentElement.scrollWidth });
})()`;
const menu = JSON.parse(await evalJs(MENU));
console.log('\n=== MENÚ MÓVIL / TÁCTIL (390px) ===');
console.log('abre con click:', menu.abierto, '| cierra con Escape:', menu.cerrado);
console.log('scrollWidth:', menu.scrollW, '(debe ser 390)');
console.log('objetivos táctiles < 34px:', menu.chicos.length ? menu.chicos : 'ninguno');

console.log('\n=== CONSOLA ===');
const errs = logs
  .map((l) => l.params?.entry ? `${l.params.entry.level}: ${l.params.entry.text}` : `exception: ${l.params?.exceptionDetails?.text}`)
  .filter((t) => !/favicon/i.test(t));
console.log(errs.length ? [...new Set(errs)] : 'sin errores');

ws.close();
child.kill();
process.exit(0);
