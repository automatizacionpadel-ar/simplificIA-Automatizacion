export const SITE_URL = "https://www.simplificia.com.ar";

export const PAGE_META = {
  landing: {
    path: "/",
    title: "Desarrollo de sistemas a medida en Argentina | Simplificia",
    description:
      "Desarrollo de sistemas y software a medida para empresas en Argentina. Organizá presupuestos, trabajos y cobros. Conocé ejemplos, precios y plazos.",
    index: true,
  },
  fidelizacion: {
    path: "/fidelizacion",
    title: "Tarjetas de fidelización digitales en Argentina | Simplificia",
    description:
      "Tarjetas de fidelización digitales para comercios en Argentina. Sellos y puntos en la billetera del celular, sin descargar una app. Conocé los planes.",
    index: true,
  },
  solicitud: {
    path: "/solicitud-tarjeta",
    title: "Solicitá tu tarjeta de fidelización digital | Simplificia",
    description:
      "Solicitá una tarjeta de fidelización digital para tu comercio. Completá los datos de tu empresa y consultá por el plan que necesitás.",
    index: false,
  },
  notfound: {
    path: "/404",
    title: "Página no encontrada | Simplificia",
    description:
      "Volvé al inicio para conocer los sistemas a medida de Simplificia.",
    index: false,
  },
} as const;

export type SeoPage = keyof typeof PAGE_META;

export function pageFromPath(pathname: string): SeoPage {
  const path = pathname.replace(/\/+$/, "") || "/";
  return (
    (Object.keys(PAGE_META) as SeoPage[]).find(
      (key) => PAGE_META[key].path === path,
    ) ?? "notfound"
  );
}

export function structuredData(page: SeoPage) {
  const meta = PAGE_META[page];
  const organization = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Simplificia",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/img/logo.png`,
    email: "info@simplificia.com.ar",
    telephone: "+5491133680235",
    sameAs: ["https://www.instagram.com/simplificia.ar"],
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Simplificia",
        url: `${SITE_URL}/`,
        inLanguage: "es-AR",
        publisher: { "@id": organization["@id"] },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}${meta.path}#webpage`,
        url: `${SITE_URL}${meta.path}`,
        name: meta.title,
        description: meta.description,
        inLanguage: "es-AR",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        ...(page === "landing" && {
          mainEntity: { "@id": `${SITE_URL}/#service` },
        }),
      },
      ...(page === "landing"
        ? [
            {
              "@type": "Service",
              "@id": `${SITE_URL}/#service`,
              name: "Desarrollo de sistemas a medida para empresas en Argentina",
              serviceType: "Desarrollo de software a medida",
              description: meta.description,
              url: `${SITE_URL}/`,
              provider: { "@id": organization["@id"] },
              areaServed: { "@type": "Country", name: "Argentina" },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Soluciones de software para empresas",
                itemListElement: [
                  "Gestión de clientes y presupuestos",
                  "Órdenes de trabajo y coordinación de equipos",
                  "Liquidaciones, cobros y reportes",
                  "Integraciones y automatización de procesos",
                ].map((name) => ({
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name },
                })),
              },
            },
          ]
        : []),
    ],
  };
}

const escapeAttribute = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

export function seoTags(page: SeoPage) {
  const meta = PAGE_META[page];
  const title = escapeAttribute(meta.title);
  const description = escapeAttribute(meta.description);
  const canonical = `${SITE_URL}${meta.path}`;
  const robots = meta.index
    ? "index, follow, max-image-preview:large"
    : "noindex, follow";
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta name="robots" content="${robots}">`,
    ...(page !== "notfound"
      ? [`<link rel="canonical" href="${canonical}">`]
      : []),
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="es_AR">',
    '<meta property="og:site_name" content="Simplificia">',
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${SITE_URL}/img/logo.png">`,
    '<meta property="og:image:alt" content="Simplificia, sistemas a medida para empresas en Argentina">',
    '<meta name="twitter:card" content="summary">',
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${SITE_URL}/img/logo.png">`,
    `<script id="site-schema" type="application/ld+json">${JSON.stringify(structuredData(page)).replaceAll("<", "\\u003c")}</script>`,
  ].join("\n");
}

export function applyPageMetadata(page: SeoPage) {
  // The same source supplies build-time HTML and client-side route changes.
  const template = document.createElement("template");
  template.innerHTML = seoTags(page);
  for (const element of template.content.children) {
    if (element.tagName === "TITLE") {
      document.title = element.textContent ?? "";
      continue;
    }
    let selector: string;
    if (element.id) selector = `#${element.id}`;
    else if (element.tagName === "LINK") selector = 'link[rel="canonical"]';
    else {
      const attribute = element.hasAttribute("name") ? "name" : "property";
      selector = `meta[${attribute}="${element.getAttribute(attribute)}"]`;
    }
    const existing = document.head.querySelector(selector);
    if (existing) existing.replaceWith(element.cloneNode(true));
    else document.head.append(element.cloneNode(true));
  }
  if (page === "notfound")
    document.head.querySelector('link[rel="canonical"]')?.remove();
}
