import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";

const read = (file) => readFile(`dist/${file}`, "utf8");
const origin = "https://www.simplificia.com.ar";
const pages = [
  ["index.html", "/", true],
  ["fidelizacion.html", "/fidelizacion", true],
  ["solicitud-tarjeta.html", "/solicitud-tarjeta", false],
  ["404.html", "/404", false],
];

for (const [file, pathname, indexable] of pages) {
  const html = await read(file);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${file}: un H1`);
  assert.match(
    html,
    /<div id="root">[\s\S]*<main\b/,
    `${file}: contenido sin JavaScript`,
  );
  const canonical = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  assert.equal(canonical.length, file === "404.html" ? 0 : 1);
  if (canonical.length) assert.equal(canonical[0][1], origin + pathname);
  const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1];
  assert.ok(robots);
  assert.equal(robots.includes("noindex"), !indexable);
  assert.ok(
    html.includes(`<meta property="og:url" content="${origin}${pathname}">`),
  );
  const schemas = [
    ...html.matchAll(
      /<script id="site-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    ),
  ];
  assert.equal(schemas.length, 1);
  const graph = JSON.parse(schemas[0][1])["@graph"];
  assert.ok(graph.some((node) => node["@type"] === "Organization"));
  for (const [, asset] of html.matchAll(
    /(?:src|href)="(\/assets\/[^"?#]+)"/g,
  )) {
    await access(`dist${asset}`);
  }
  console.log(`SEO: ${pathname} — HTML, metadatos, schema y assets correctos`);
}

const home = await read("index.html");
assert.match(
  home,
  /Desarrollamos sistemas a medida para empresas en Argentina\./,
);
assert.equal((home.match(/<h3 id="pricing-[^"]+-title">/g) ?? []).length, 3);
const sitemap = await read("sitemap.xml");
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (match) => match[1],
);
assert.deepEqual(sitemapUrls, [origin + "/", origin + "/fidelizacion"]);
assert.match(
  await read("robots.txt"),
  /Sitemap: https:\/\/www\.simplificia\.com\.ar\/sitemap\.xml/,
);
const llms = await read("llms.txt");
assert.equal(llms, await read("llm.txt"));
assert.match(llms, /^# Simplificia\n/);
const markdown = await read("index.md");
const prices = [
  ...home.matchAll(
    /<p class="s-pricing-price"><span>USD<\/span>\s*<strong>([^<]+)<\/strong>/g,
  ),
];
assert.equal(prices.length, 3);
for (const [, price] of prices) {
  assert.ok(markdown.includes(price), `Markdown actualizado: ${price}`);
}
console.log("SEO: sitemap, robots, llms.txt, llm.txt y Markdown correctos");
