import { readFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { resumePage } from "../src/templates/resume.js";
import { englishHtml } from "../src/i18n/translate-html.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const site = new URL(process.env.SITE_URL || "https://portfolio-cm5v.vercel.app/");
site.pathname = `${site.pathname.replace(/\/+$/, "")}/`;
let css = (await Promise.all(["site", "professional"].map((name) =>
  readFile(resolve(root, `assets/css/${name}.css`), "utf8"),
))).join("\n");
for (const name of ["dm-sans-latin", "ibm-plex-mono-latin"]) {
  const font = await readFile(resolve(root, `assets/fonts/${name}.woff2`));
  css = css.replace(`../fonts/${name}.woff2`, `data:font/woff2;base64,${font.toString("base64")}`);
}
function offline(html) {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<link\b[^>]*>/gi, "")
    .replace(/href="(\/[^"\s]*)"/g, (_match, path) => `href="${new URL(path, site).href}"`)
    .replace("</head>", `<style>${css}</style></head>`);
}

const config = { siteUrl: site.href, base: site.pathname };
const documents = [
  {
    name: "igor-nunes-curriculo.pdf",
    html: resumePage(config),
  },
  {
    name: "igor-nunes-resume-en.pdf",
    html: englishHtml(resumePage(config)),
  },
];
await mkdir(resolve(root, "assets/documents"), { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.route("**/*", (route) => route.abort());
  for (const document of documents) {
    await page.setContent(offline(document.html));
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: resolve(root, "assets/documents", document.name), format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
    console.log(`Currículo gerado em assets/documents/${document.name}.`);
  }
} finally {
  await browser.close();
}
