# Bio Industria S.A.S. — web corporativa

Rediseño de [bioindustria.org](https://www.bioindustria.org) con el texto que envió el cliente (2026-12-01): Bio Industria, empresa de Morano Gruppo especializada en envasado, marcas propias y exportación de aceites vegetales, con planta en el Parque Industrial Morano (Tucurinca, Magdalena). *From the Palm to the World.*

Web **estática** (Astro), en español. No necesita servidor ni base de datos: se publica en Vercel o en cualquier hosting subiendo la carpeta `dist/`. Misma familia visual que moranogruppo.com, moranoeurope.com y moranousa.com.

## Cómo se edita

| Qué | Archivo |
| --- | --- |
| Todos los textos (portada, líneas de negocio, cadena de valor, propósito, contacto, menú) | [src/lib/site.ts](src/lib/site.ts) |
| Portada (orden y estructura de secciones) | [src/pages/index.astro](src/pages/index.astro) |
| Fotos | originales en `Desktop\MATERIAL-CLIENTES\bio-industria\web-actual` → registrar en `scripts/build-images.mjs` → `npm run images` |
| Logotipo (fondo claro, fondo oscuro, «BIO» e «INDUSTRIA» por separado, iconos) | `_material/logo-bio-industria.png` → `npm run brand` |

## En local

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run check      # revisa tipos
```

## Decisiones

- Colores del logotipo: verde `#90c840` (solo como acento) sobre un negro con un toque de verde; esquinas rectas y marcos desplazados, como en las otras webs del grupo.
- Textos: los que envió el cliente. Certificaciones (ISCC EU/PLUS, RSPO Supply Chain, kosher): las de la página «Certificaciones» de la web vieja, con sus sellos y un resumen de sus textos (el cliente pidió agregarlas, 2026-12-01). No se pasan la lista de productos ni las noticias de la web vieja.
- Contacto: el de la web actual (+57 318 516 2999, sales@ y coo@bioindustria.org). Ubicación: la del texto nuevo (Parque Industrial Morano, Tucurinca, Magdalena); la web vieja decía «Cr 3 C 7, Parque Industrial Morano LT 1, Santa Marta».
- Aceite El Tesoro: la etiqueta nueva (2026-11) completa y vertical, sin recortes; enlace a aceiteeltesoro.com.
- Fotos: reales de Morano Gruppo (fruto de palma, línea de envasado, planta, exportación, racimo).
- El formulario abre el correo con el mensaje redactado para sales@bioindustria.org (la web no guarda datos).
- Las páginas viejas (`/services-1`, `/blank-1`, `/blank-2`) redirigen a la portada (`vercel.json`).
