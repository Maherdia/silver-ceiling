import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { routeManifest } from "../src/data/routeManifest.js";

const distDir = resolve("dist");
const failures = [];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

for (const route of routeManifest) {
  const file =
    route.path === "/"
      ? resolve(distDir, "index.html")
      : resolve(distDir, route.path.slice(1), "index.html");

  try {
    await access(file);
    const html = await readFile(file, "utf8");

    const required = [
      `<title>${escapeHtml(route.title)}</title>`,
      escapeHtml(route.description),
      'rel="canonical"',
      'property="og:url"',
      'name="twitter:title"',
    ];

    for (const token of required) {
      if (!html.includes(token)) {
        failures.push(`${route.path}: missing ${token}`);
      }
    }
  } catch {
    failures.push(`${route.path}: missing prerendered HTML file`);
  }
}

try {
  const html = await readFile(resolve(distDir, "404.html"), "utf8");
  if (!html.includes('content="noindex,follow"')) {
    failures.push("404.html: missing noindex,follow");
  }
} catch {
  failures.push("404.html: missing file");
}

if (failures.length > 0) {
  console.error("Prerender validation failed:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log("Prerender validation passed.");
