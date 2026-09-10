import { readFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { resumePage } from "../src/templates/resume.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const site = new URL(process.env.SITE_URL || "https://portfolio-cm5v.vercel.app/");
site.pathname = `${site.pathname.replace(/\/+$/, "")}/`;
let html = resumePage({ siteUrl: site.href, base: site.pathname });
let css = (await Promise.all(["site", "professional"].map((name) =>
  readFile(resolve(root, `assets/css/${name}.css`), "utf8"),
))).join("\n");
for (const name of ["dm-sans-latin", "ibm-plex-mono-latin"]) {
  const font = await readFile(resolve(root, `assets/fonts/${name}.woff2`));
  css = css.replace(`../fonts/${name}.woff2`, `data:font/woff2;base64,${font.toString("base64")}`);
}
// Render the same template offline, with embedded fonts and absolute PDF links.
html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<link\b[^>]*>/gi, "")
  .replace(/href="(\/[^"\s]*)"/g, (_match, path) => `href="${new URL(path, site).href}"`)
  .replace("</head>", `<style>${css}</style></head>`);

const output = resolve(root, "assets/documents/igor-nunes-curriculo.pdf");
await mkdir(dirname(output), { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.route("**/*", (route) => route.abort());
  await page.setContent(html);
  // eslint-disable-next-line no-undef
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: output, format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
  console.log("Currículo gerado em assets/documents/igor-nunes-curriculo.pdf.");
} finally {
  await browser.close();
}
