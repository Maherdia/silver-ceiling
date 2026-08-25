import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

import {
  SITE_URL,
  routeManifest,
} from "../src/data/routeManifest.js";

test("public route manifest contains unique paths and metadata", () => {
  const paths = routeManifest.map((route) => route.path);
  assert.equal(new Set(paths).size, paths.length);

  for (const route of routeManifest) {
    assert.ok(route.title.length > 10);
    assert.ok(route.description.length > 50);
  }
});

test("robots and sitemap expose all public routes", async () => {
  const robots = await readFile(resolve("public/robots.txt"), "utf8");
  const sitemap = await readFile(resolve("public/sitemap.xml"), "utf8");

  assert.match(
    robots,
    /Sitemap:\s+https:\/\/silverceiling\.com\.sa\/sitemap\.xml/
  );
  for (const route of routeManifest) {
    const url = `${SITE_URL}${route.path === "/" ? "/" : route.path}`;
    assert.ok(sitemap.includes(`<loc>${url}</loc>`));
  }
});

test("production icons and social image exist", async () => {
  await Promise.all([
    access(resolve("public/favicon.png")),
    access(resolve("public/apple-touch-icon.png")),
    access(resolve("public/og-cover.webp")),
  ]);
});

test("built route HTML contains route-specific titles when dist exists", async (t) => {
  try {
    await access(resolve("dist/index.html"));
  } catch {
    t.skip("dist does not exist yet; run npm run build before this smoke check");
    return;
  }

  for (const route of routeManifest) {
    const file =
      route.path === "/"
        ? resolve("dist/index.html")
        : resolve("dist", route.path.slice(1), "index.html");
    const html = await readFile(file, "utf8");
    assert.ok(html.includes(`<title>${escapeHtml(route.title)}</title>`));
  }
});
