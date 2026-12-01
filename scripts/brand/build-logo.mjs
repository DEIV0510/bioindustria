// Piezas de marca a partir del logotipo oficial de Bio Industria
// (_material/logo-bio-industria.png: «BIO» verde arriba e «INDUSTRIA» negro
// abajo, fondo transparente). No se redibuja nada: se recorta y, para fondos
// oscuros, el negro pasa a blanco (el verde se queda).
//
//   public/brand/bio.png / bio-reverse.png             logotipo completo (cabecera, pie)
//   public/brand/bio-mark.png / bio-mark-reverse.png   solo «BIO» (pantalla de carga, iconos)
//   public/brand/bio-word-reverse.png                  solo «INDUSTRIA» (pantalla de carga)
//   public/favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
//   src/data/brand.json                                medidas de cada pieza
//
// Uso: npm run brand
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SRC = join(root, '_material', 'logo-bio-industria.png');
const OUT = join(root, 'public', 'brand');
mkdirSync(OUT, { recursive: true });

const base = await sharp(SRC).ensureAlpha().trim({ threshold: 1 }).raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = base.info;
const px = base.data;

/** Copia con el negro (y sus bordes suavizados) cambiado a blanco. */
function reverse() {
  const out = Buffer.from(px);
  for (let i = 0; i < out.length; i += 4) {
    const [r, g, b] = [out[i], out[i + 1], out[i + 2]];
    const neutral = Math.max(r, g, b) - Math.min(r, g, b) < 40;
    if (neutral && Math.max(r, g, b) < 140) {
      out[i] = 255;
      out[i + 1] = 255;
      out[i + 2] = 255;
    }
  }
  return out;
}
const raw = (buf) => sharp(buf, { raw: { width: W, height: H, channels: 4 } });

// «BIO» y «INDUSTRIA»: el hueco horizontal (filas sin tinta) más alto entre los dos.
const inkRow = (y) => {
  for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3] > 24) return true;
  return false;
};
let gapStart = -1;
let best = { start: 0, len: 0 };
for (let y = 0; y < H; y++) {
  if (!inkRow(y)) {
    if (gapStart < 0) gapStart = y;
  } else if (gapStart >= 0) {
    if (y - gapStart > best.len) best = { start: gapStart, len: y - gapStart };
    gapStart = -1;
  }
}
if (best.len < 4) throw new Error('No se encontró el hueco entre «BIO» e «INDUSTRIA»');
const markBox = { left: 0, top: 0, width: W, height: best.start };
const wordBox = { left: 0, top: best.start + best.len, width: W, height: H - best.start - best.len };

const brand = {};
async function save(name, buf, region) {
  let out = await raw(buf).png().toBuffer();
  if (region) out = await sharp(out).extract(region).png().toBuffer();
  out = await sharp(out).trim({ threshold: 1 }).png().toBuffer();
  // A la web le basta con 640 px de ancho (el logo se muestra a ~150 px).
  out = await sharp(out).resize({ width: 640, withoutEnlargement: true }).png({ compressionLevel: 9 }).toBuffer();
  const m = await sharp(out).metadata();
  writeFileSync(join(OUT, `${name}.png`), out);
  brand[name] = { width: m.width, height: m.height };
  console.log(name, `${m.width}×${m.height}`);
  return out;
}

const dark = reverse();
await save('bio', px);
await save('bio-reverse', dark);
const mark = await save('bio-mark', px, markBox);
await save('bio-mark-reverse', dark, markBox);
await save('bio-word-reverse', dark, wordBox);

// Iconos: «BIO» centrado sobre blanco.
async function icon(size, file, pad = 0.14) {
  const inner = Math.round(size * (1 - pad * 2));
  const m = await sharp(mark).resize({ width: inner, height: inner, fit: 'inside' }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#ffffff' } })
    .composite([{ input: m, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toFile(join(root, 'public', file));
}
await icon(32, 'favicon-32.png', 0.04);
await icon(180, 'apple-touch-icon.png');
await icon(192, 'icon-192.png');
await icon(512, 'icon-512.png');

// Logotipo de Morano Gruppo (apilado, el mismo de moranogruppo.com).
for (const n of ['gruppo-v', 'gruppo-v-reverse']) {
  const m = await sharp(join(OUT, `${n}.png`)).metadata();
  brand[n] = { width: m.width, height: m.height };
}

writeFileSync(join(root, 'src', 'data', 'brand.json'), JSON.stringify(brand, null, 2) + '\n');
console.log('→ public/brand, iconos y src/data/brand.json');
