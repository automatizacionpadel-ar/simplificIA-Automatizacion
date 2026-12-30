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
npm run preview
```

El build de producción se genera en `dist/`. La portada no necesita claves de IA ni acceso a la base de datos del sistema de logística.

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
