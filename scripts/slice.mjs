import sharp from 'sharp';
const src = process.argv[2], out = process.argv[3], h = parseInt(process.argv[4]||'1000',10);
const m = await sharp(src).metadata();
const n = Math.ceil(m.height / h);
for (let i = 0; i < n; i++) {
  const top = i * h, hh = Math.min(h, m.height - top);
  await sharp(src).extract({ left: 0, top, width: m.width, height: hh })
    .resize({ width: Math.min(m.width, 1100) }).png().toFile(`${out}-${String(i+1).padStart(2,'0')}.png`);
}
console.log('slices:', n, 'size:', m.width, m.height);
