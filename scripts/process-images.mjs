/**
 * Normaliza los assets reales extraidos del sitio actual de Aberturas Zeta.
 * - Recorta el fondo blanco sobrante, reencuadra a una relacion fija y exporta AVIF/WebP.
 * - Genera el logo con esquinas transparentes (disco blanco intacto) para usarlo sobre claro y oscuro.
 */
import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const RAW = 'assets/raw';
const OUT = 'public/img';

/** Relacion de aspecto por familia de producto. */
const CATEGORIES = [
  { id: 'ventanas-corredizas', src: '74cd0c48.jpeg', ratio: [4, 3] },
  { id: 'mosquiteros', src: 'c176c929.jpg', ratio: [4, 3] },
  { id: 'rejas', src: '1845e742.jpg', ratio: [4, 3] },
  { id: 'persianas-pvc', src: 'abafdc06.jpg', ratio: [4, 3] },
  { id: 'aireadores', src: '617c7c51.jpeg', ratio: [4, 3] },
  { id: 'rajas-verticales', src: '464f8d05.jpg', ratio: [4, 3] },
  { id: 'placas-interior', src: '7ee88e0a.jpg', ratio: [4, 3] },
  { id: 'puertas-de-chapa', src: '44aaafce.jpg', ratio: [4, 3] },
  { id: 'puertas-de-aluminio', src: '354e4ec5.jpg', ratio: [4, 3] },
  { id: 'puertas-reja', src: 'd5d4224f.jpg', ratio: [4, 3] },
  { id: 'linea-modena', src: 'e52e3675.jpg', ratio: [4, 3] },
];

const GALLERY = [
  { id: 'g-corrediza', src: 'ventanas-corredizas-0.jpeg' },
  { id: 'g-puerta-chapa', src: 'puertas-de-chapa-0.jpeg' },
  { id: 'g-puerta-aluminio', src: 'puertas-de-aluminio-0.jpg' },
  { id: 'g-placa', src: 'placas-interior-0.jpeg' },
  { id: 'g-aireador', src: 'aireadores-0.jpeg' },
  { id: 'g-puerta-reja', src: 'puertas-reja-0.jpg' },
  { id: 'g-mosquitero', src: 'mosquiteros-2.jpg' },
  { id: 'g-raja', src: 'rajas-verticales-4.jpg' },
];

const BG = { r: 255, g: 255, b: 255, alpha: 1 };

async function normalize(srcFile, outId, w, h, padRatio = 0.07) {
  const base = sharp(join(RAW, srcFile)).trim({ threshold: 12 });
  const buf = await base.toBuffer();
  const pad = Math.round(Math.min(w, h) * padRatio);
  const pipeline = sharp(buf)
    .resize(w - pad * 2, h - pad * 2, { fit: 'contain', background: BG, withoutEnlargement: false })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: BG })
    .flatten({ background: BG });

  await pipeline.clone().avif({ quality: 62, effort: 6 }).toFile(join(OUT, `${outId}.avif`));
  await pipeline.clone().webp({ quality: 82 }).toFile(join(OUT, `${outId}.webp`));
  await pipeline.clone().jpeg({ quality: 84, mozjpeg: true }).toFile(join(OUT, `${outId}.jpg`));
}

async function buildLogo() {
  const size = 512;
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 1}" fill="#fff"/></svg>`
  );
  const disc = await sharp(join(RAW, 'd2ae5ad1.jpeg'))
    .resize(size, size, { fit: 'cover' })
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();

  await sharp(disc).resize(384, 384).png({ compressionLevel: 9 }).toFile(join(OUT, 'logo-zeta.png'));
  await sharp(disc).resize(384, 384).webp({ quality: 92 }).toFile(join(OUT, 'logo-zeta.webp'));
  // Version chica para el header y el pie, que lo muestran a 46 y 52 px.
  await sharp(disc).resize(128, 128).webp({ quality: 90 }).toFile(join(OUT, 'logo-zeta-128.webp'));
  // Favicons sobre disco blanco (mejor legibilidad en pestanas oscuras).
  await sharp(disc).resize(180, 180).png().toFile('public/apple-touch-icon.png');
  await sharp(disc).resize(32, 32).png().toFile('public/favicon-32.png');
  await sharp(disc).resize(192, 192).png().toFile('public/icon-192.png');
  await sharp(disc).resize(512, 512).png().toFile('public/icon-512.png');
}

async function buildOg() {
  const logo = await sharp(join(OUT, 'logo-zeta.png')).resize(196, 196).toBuffer();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs>
      <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="1200" height="630" fill="#0E1215"/>
    <rect width="1200" height="630" fill="url(#g)"/>
    <rect x="0" y="0" width="1200" height="6" fill="#1391D1"/>
    <text x="88" y="250" fill="#FFFFFF" font-family="Archivo, Arial, sans-serif" font-size="76" font-weight="700" letter-spacing="-2">Aberturas a medida,</text>
    <text x="88" y="336" fill="#FFFFFF" font-family="Archivo, Arial, sans-serif" font-size="76" font-weight="700" letter-spacing="-2">con la medida exacta.</text>
    <text x="88" y="402" fill="#9AA6AE" font-family="Archivo, Arial, sans-serif" font-size="29">Ventanas, puertas, rejas, mosquiteros y persianas.</text>
    <text x="88" y="444" fill="#9AA6AE" font-family="Archivo, Arial, sans-serif" font-size="29">Productos estandar y fabricacion a medida, con colocacion.</text>
    <text x="88" y="536" fill="#1391D1" font-family="IBM Plex Mono, monospace" font-size="24" letter-spacing="3">ABERTURAS ZETA — ROSARIO, SANTA FE</text>
  </svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: logo, top: 76, left: 916 }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile('public/og-aberturas-zeta.jpg');
}

await mkdir(OUT, { recursive: true });

for (const c of CATEGORIES) {
  await normalize(c.src, `cat-${c.id}`, 800, 600, 0.06);
  process.stdout.write(`cat-${c.id} `);
}
for (const g of GALLERY) {
  await normalize(g.src, g.id, 720, 900, 0.05);
  process.stdout.write(`${g.id} `);
}
await buildLogo();
await buildOg();

const files = await readdir(OUT);
console.log(`\n${files.length} archivos en ${OUT}`);
