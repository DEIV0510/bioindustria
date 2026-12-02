// Optimiza las fotografías de Bio Industria (Desktop\MATERIAL-CLIENTES\bio-industria\web-actual:
// fotos reales de Morano Gruppo, prefijo «gruppo_»). Solo cambia formato y
// tamaño: no recorta ni retoca.
// Salida: public/img/<nombre>-<ancho>.{avif,webp,jpg} + src/data/images.json
// (dimensiones, anchos, color de fondo y huella ?v=).
//
// Uso: npm run images  [carpeta de originales]
import sharp from 'sharp';
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.argv[2] || join(homedir(), 'Desktop', 'MATERIAL-CLIENTES', 'bio-industria', 'web-actual');
const OUT = join(root, 'public', 'img');
mkdirSync(OUT, { recursive: true });

// Versión corta del contenido: va como ?v= en las URL, así un celular que guardó
// una versión anterior con el mismo nombre (caché de 30 días) descarga la nueva.
const hash = (buf) => createHash('md5').update(buf).digest('hex').slice(0, 8);

// nombre → [archivo original, tipo]. Tipos: hero (pantalla completa), foto.
const PHOTOS = {
  // Portada: fruto de palma y aceite (la misma foto de la portada de bioindustria.org)
  fruto: ['gruppo_2025_12_92da8a_e405100a3cb44699bd90ce3f1e629e14mv2-scaled.avif', 'hero'],
  envasado: ['gruppo_2026_08_WhatsApp-Image-2026-07-17-at-22.26.07-2.jpeg', 'foto'],
  // Quiénes somos: planta del grupo
  'planta-aerea': ['gruppo_2026_08_WhatsApp-Image-2026-08-06-at-23.03.28.jpeg', 'foto'],
  // Líneas de negocio (exportación: fotos enviadas por el cliente el 2026-12-02)
  exportacion: ['2026-12-02_exportacion-montacargas-el-tesoro.jpeg', 'foto'],
  contenedor: ['2026-12-02_contenedor-cajas.jpeg', 'foto'],
  // Calidad y presentaciones: recorte de las botellas de la pieza gráfica del
  // cliente (2026-12-02), sin su texto; los datos de la pieza van como texto.
  presentaciones: ['2026-12-02_botellas-presentaciones-recorte.png', 'foto'],
  'linea-llenado': ['gruppo_2026_08_WhatsApp-Image-2026-08-06-at-22.52.16-scaled.jpeg', 'foto'],
  // Aceite El Tesoro: etiqueta nueva (enviada por el cliente el 2026-11-11), completa
  'el-tesoro': ['gruppo_el-tesoro-etiqueta-nueva-2026-11.jpeg', 'foto'],
  // Propósito
  racimo: ['gruppo_2025_02_WhatsApp-Image-2025-02-26-at-13.05.59-3-scaled.jpeg', 'hero'],
};
const WIDTHS = { hero: [960, 1440, 1920], foto: [640, 960, 1280] };

const manifest = {};
for (const [name, [file, kind]] of Object.entries(PHOTOS)) {
  const input = join(SRC, file);
  if (!existsSync(input)) throw new Error(`Falta el original: ${file}`);
  const meta = await sharp(input).rotate().metadata();
  const { width, height } = meta.autoOrient ?? meta;
  const widths = [...new Set(WIDTHS[kind].map((w) => Math.min(w, width)))];
  const { dominant } = await sharp(input).stats();
  const color = `#${[dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  for (const w of widths) {
    const pipe = sharp(input).rotate().resize({ width: w, withoutEnlargement: true });
    await pipe.clone().avif({ quality: 50, effort: 6 }).toFile(join(OUT, `${name}-${w}.avif`));
    await pipe.clone().webp({ quality: 74, effort: 6 }).toFile(join(OUT, `${name}-${w}.webp`));
    await pipe.clone().jpeg({ quality: 78, mozjpeg: true, progressive: true }).toFile(join(OUT, `${name}-${w}.jpg`));
  }
  manifest[name] = { width, height, widths, color, v: hash(readFileSync(input)) };
  console.log(name, `${width}×${height}`, widths.join('/'));
}

// Imagen para redes (1200×630): foto del fruto + sombra verde oscura + logotipo.
const lock = await sharp(join(root, 'public', 'brand', 'bio-reverse.png')).resize({ height: 330 }).png().toBuffer();
const lockMeta = await sharp(lock).metadata();
const shade = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0E1710" stop-opacity=".94"/><stop offset=".6" stop-color="#0E1710" stop-opacity=".78"/><stop offset="1" stop-color="#0E1710" stop-opacity=".3"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`
);
await sharp(join(SRC, PHOTOS.fruto[0]))
  .resize(1200, 630, { fit: 'cover' })
  .composite([
    { input: shade, top: 0, left: 0 },
    { input: lock, top: Math.round((630 - lockMeta.height) / 2), left: 90 },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(join(OUT, 'og-bio-industria.jpg'));

// Sellos de certificación (los de la página «Certificaciones» de la web anterior).
// Sin recortar ni retocar: solo WebP (con transparencia si la tienen).
const SEALS = {
  'sello-iscc': 'cert-iscc.png',
  'sello-iscc-2': 'cert-2.jpg',
  'sello-rspo': 'cert-rspo.png',
  'sello-kosher': 'cert-kosher.png',
};
const seals = {};
for (const [name, file] of Object.entries(SEALS)) {
  const input = join(SRC, file);
  if (!existsSync(input)) throw new Error(`Falta el sello: ${file}`);
  const buf = await sharp(input).trim({ threshold: 4 }).webp({ quality: 92, alphaQuality: 100 }).toBuffer();
  const m = await sharp(buf).metadata();
  writeFileSync(join(OUT, `${name}.webp`), buf);
  seals[name] = { width: m.width, height: m.height, v: hash(buf) };
  console.log(name, `${m.width}×${m.height}`);
}

writeFileSync(join(root, 'src', 'data', 'images.json'), JSON.stringify(manifest, null, 2) + '\n');
writeFileSync(join(root, 'src', 'data', 'seals.json'), JSON.stringify(seals, null, 2) + '\n');
console.log(`${Object.keys(manifest).length} fotos → src/data/images.json; ${Object.keys(seals).length} sellos → src/data/seals.json`);
