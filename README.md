# Simplificia

Sitio de sistemas a medida para empresas de Argentina, construido con React, TypeScript y Vite.

## Desarrollo

Entorno del proyecto: **Node 26.15.1 LTS** y **npm 12.2.3**. La versión de Node está fijada en `.nvmrc` y `.node-version`; `package.json` declara los requisitos de ambos.

```sh
npm ci
npm run dev
```

La web se sirve en `http://localhost:3000`.

```sh
npm run build
npm run typecheck
npm run check:seo
npm run preview
```

El build de producción se genera en `dist/`. La portada no necesita claves de IA ni acceso a la base de datos del sistema de logística.

## SEO e indexación

`npm run build` compila el cliente, genera un render de React en Node y escribe HTML completo para `/`, `/fidelizacion`, `/solicitud-tarjeta` y la página 404. El cliente hidrata ese HTML. No se necesita un navegador ni un servidor de renderizado en producción.

- `seo.ts` centraliza títulos, descripciones, canonical, Open Graph, Twitter y datos estructurados. El HTML inicial y los cambios de ruta usan los mismos metadatos.
- `scripts/prerender.tsx` genera las páginas, `sitemap.xml`, `index.md`, `fidelizacion.md` y el alias `llm.txt` de `llms.txt`.
- `public/robots.txt` permite el rastreo del sitio público y deja fuera las utilidades de WhatsApp y las APIs. No sustituye controles de acceso.
- `public/llms.txt` sigue la propuesta de descripción de sitios para herramientas de IA. La versión Markdown de la portada obtiene precios y plazos de los mismos datos que las cards.
- `/solicitud-tarjeta` y la página de error llevan `noindex`. El sitemap incluye únicamente la portada y fidelización.
- `vercel.json` usa URLs limpias para los HTML generados. No se debe volver a añadir un fallback global a `index.html`: convertiría rutas inexistentes en respuestas 200 y serviría metadatos de portada en otras páginas.

Después de publicar, se puede enviar `https://www.simplificia.com.ar/sitemap.xml` en Google Search Console y solicitar la indexación de la portada. Ni los metadatos ni `llms.txt` garantizan posiciones, indexación o menciones en respuestas de IA.

## Portada de sistemas

- `components/SystemLanding.tsx`: navegación, portada, soluciones, caso de logística, proceso, preguntas frecuentes y contacto.
- `components/system-landing.css`: estilos propios, paleta, tipografía, animaciones y adaptación a móvil. Los estilos se limitan a `.system-site` para mantener las páginas existentes.
- `components/whatsapp.ts`: número de contacto y mensajes.
- `App.tsx` e `index.html`: rutas y metadatos.

La sección de logística es una demostración ilustrativa de funciones construidas en el proyecto de logística. Las pestañas muestran un ejemplo con datos ficticios; no acceden al sistema privado, no guardan operaciones ni envían mensajes.

El formulario de contacto valida nombre, empresa y consulta. Abre WhatsApp con el texto preparado para que el visitante lo revise y envíe. No almacena esos datos en la web ni afirma que el mensaje ya fue enviado.

## Páginas existentes

Las rutas `/fidelizacion` y `/solicitud-tarjeta` se conservan y se accede a fidelización desde el pie de la nueva portada. Los servicios y APIs existentes permanecen en sus directorios.

La portada usa las fuentes Bricolage Grotesque y DM Sans de Google Fonts, con fuentes de respaldo. Tailwind 4 se compila con Vite; no se carga el compilador por CDN. Las páginas de fidelización y auditoría se cargan bajo demanda.

## Criterios visuales

- Usar Phosphor Icons en estilo duotono, mediante `components/SiteIcon.tsx`. Importar los iconos por módulo para incluir únicamente los que se usan.
- Usar flechas horizontales o iconos de acción específicos. No usar flechas diagonales hacia arriba.
- No usar pills ni cápsulas decorativas. Presentar categorías, etiquetas y estados con texto y separadores simples.
