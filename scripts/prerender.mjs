import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import {
  SITE_URL,
  SOCIAL_IMAGE_PATH,
  notFoundMeta,
  routeManifest,
} from "../src/data/routeManifest.js";

const distDir = resolve("dist");
const templatePath = resolve(distDir, "index.html");
const template = await readFile(templatePath, "utf8");
const socialImage = `${SITE_URL}${SOCIAL_IMAGE_PATH}`;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function insertIntoHead(html, tag) {
  return html.replace(/<\/head>/i, `  ${tag}\n</head>`);
}

function upsertMeta(html, attribute, key, value) {
  const escaped = escapeHtml(value);
  const pattern = new RegExp(
    `<meta\\s+[^>]*${attribute}=["']${key}["'][^>]*>`,
    "i"
  );
  const tag = `<meta ${attribute}="${key}" content="${escaped}" />`;

  return pattern.test(html) ? html.replace(pattern, tag) : insertIntoHead(html, tag);
}

function upsertCanonical(html, href) {
  const tag = `<link rel="canonical" href="${escapeHtml(href)}" />`;
  const pattern = /<link\s+[^>]*rel=["']canonical["'][^>]*>/i;
  return pattern.test(html) ? html.replace(pattern, tag) : insertIntoHead(html, tag);
}

function renderHtml(meta, pathname, indexable = true) {
  const canonical = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;
  let html = template;
  const title = `<title>${escapeHtml(meta.title)}</title>`;

  html = /<title>.*?<\/title>/is.test(html)
    ? html.replace(/<title>.*?<\/title>/is, title)
    : insertIntoHead(html, title);

  html = upsertMeta(html, "name", "description", meta.description);
  html = upsertMeta(
    html,
    "name",
    "robots",
    indexable ? "index,follow" : "noindex,follow"
  );
  html = upsertMeta(html, "property", "og:title", meta.title);
  html = upsertMeta(html, "property", "og:description", meta.description);
  html = upsertMeta(html, "property", "og:type", "website");
  html = upsertMeta(html, "property", "og:url", canonical);
  html = upsertMeta(html, "property", "og:image", socialImage);
  html = upsertMeta(html, "name", "twitter:card", "summary_large_image");
  html = upsertMeta(html, "name", "twitter:title", meta.title);
  html = upsertMeta(html, "name", "twitter:description", meta.description);
  html = upsertMeta(html, "name", "twitter:image", socialImage);
  html = upsertCanonical(html, canonical);

  return html;
}

for (const route of routeManifest) {
  if (route.path === "/") {
    await writeFile(templatePath, renderHtml(route, route.path), "utf8");
    continue;
  }

  const output = resolve(distDir, route.path.slice(1), "index.html");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, renderHtml(route, route.path), "utf8");
}

await writeFile(
  resolve(distDir, "404.html"),
  renderHtml(notFoundMeta, "/404", false),
  "utf8"
);

console.log(`Prerendered ${routeManifest.length} public routes plus 404.html.`);
