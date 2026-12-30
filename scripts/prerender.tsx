import { readFile, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import App from "../App";
import { PAGE_META, SITE_URL, seoTags, type SeoPage } from "../seo";
import { projectOptions } from "../components/SystemPricing";

const outputDirectory = path.resolve("dist");
const template = await readFile(
  path.join(outputDirectory, "index.html"),
  "utf8",
);
const seoBlock = /<!-- SEO_START -->[\s\S]*?<!-- SEO_END -->/;
if (!seoBlock.test(template) || !template.includes('<div id="root"></div>')) {
  throw new Error("No se encontraron los puntos de inserción del prerender.");
}

function renderApp(initialPath: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    const output = new Writable({
      write(chunk, _encoding, next) {
        chunks.push(Buffer.from(chunk));
        next();
      },
      final(next) {
        resolve(Buffer.concat(chunks).toString("utf8"));
        next();
      },
    });
    output.on("error", reject);
    const { pipe } = renderToPipeableStream(<App initialPath={initialPath} />, {
      onAllReady() {
        pipe(output);
      },
      onShellError: reject,
      onError: reject,
    });
  });
}

for (const page of Object.keys(PAGE_META) as SeoPage[]) {
  const meta = PAGE_META[page];
  const rendered = await renderApp(meta.path);
  const html = template
    .replace(seoBlock, `<!-- SEO_START -->\n${seoTags(page)}\n<!-- SEO_END -->`)
    .replace('<div id="root"></div>', () => `<div id="root">${rendered}</div>`)
    .replace(
      'href="/index.md"',
      `href="${page === "fidelizacion" ? "/fidelizacion.md" : "/index.md"}"`,
    );
  const file = page === "landing" ? "index.html" : `${meta.path.slice(1)}.html`;
  await writeFile(path.join(outputDirectory, file), html);
  console.log(`Prerender: ${meta.path} → ${file}`);
}

const sitemapPages = Object.values(PAGE_META).filter((page) => page.index);
await writeFile(
  path.join(outputDirectory, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPages.map((page) => `  <url><loc>${SITE_URL}${page.path}</loc></url>`).join("\n")}\n</urlset>\n`,
);

const markdown = `# Simplificia: desarrollo de sistemas a medida para empresas en Argentina

${PAGE_META.landing.description}

Sitio oficial: ${SITE_URL}/

## Qué resolvemos

- Gestión de clientes, presupuestos y seguimiento comercial.
- Órdenes de trabajo, agenda, responsables y coordinación de equipos.
- Tarifas, liquidaciones, registro de cobros y reportes.
- Integraciones y automatización de tareas repetitivas, según cada proyecto.

Trabajamos con microempresas, pequeñas empresas y empresas medianas de Argentina.
El alcance depende del proceso que se necesita resolver, no solamente del tamaño de la empresa.

## Caso construido: logística

Sistema para registrar envíos, aplicar tarifas por empresa y zona, preparar liquidaciones y registrar pagos.
Incluye carga individual y por archivos, lectura de etiquetas con revisión, desgloses y comprobantes para compartir por WhatsApp.
La demostración pública contiene datos ficticios y no permite acceder a la operación privada de ningún cliente.

## Inversión orientativa

${projectOptions.map((option) => `### ${option.title}\n\nSugerido para ${option.audience}. Inversión inicial estimada: USD ${option.price}. Tiempo estimado: ${option.timeframe}.\n\n${option.description}\n\n${option.features.map((feature) => `- ${feature}`).join("\n")}\n\nEjemplo: ${option.example}`).join("\n\n")}

Valores orientativos en USD. El presupuesto final depende de las funciones, reglas del negocio y migración de datos.
Integraciones, infraestructura, servicios externos y mantenimiento se presupuestan según cada caso.
La propuesta detalla impuestos y condiciones de pago. Los plazos se confirman al acordar el alcance y contar con los accesos e información necesarios.

## Cómo trabajamos

1. Entendemos la operación y el proceso a mejorar.
2. Acordamos una primera versión con funciones, precio y plazos.
3. Construimos, probamos y acompañamos la puesta en marcha. Las ampliaciones se organizan por etapas.

## Contacto

- Email: info@simplificia.com.ar
- WhatsApp: https://wa.me/5491133680235
- Formulario: ${SITE_URL}/#contacto
- Instagram: https://www.instagram.com/simplificia.ar

## Otros servicios

[Tarjetas de fidelización digitales para comercios](${SITE_URL}/fidelizacion).
`;
await writeFile(path.join(outputDirectory, "index.md"), markdown);
await writeFile(
  path.join(outputDirectory, "fidelizacion.md"),
  `# Tarjetas de fidelización digitales | Simplificia\n\n${PAGE_META.fidelizacion.description}\n\nProducto complementario de Simplificia para comercios en Argentina.\n\n[Consultar funciones y planes vigentes](${SITE_URL}/fidelizacion).\n\n[Solicitar una tarjeta](${SITE_URL}/solicitud-tarjeta).\n\n[Servicio principal: desarrollo de sistemas a medida para empresas](${SITE_URL}/).\n`,
);
// Support the singular filename as well as the proposed /llms.txt convention.
await copyFile(
  path.join(outputDirectory, "llms.txt"),
  path.join(outputDirectory, "llm.txt"),
);
