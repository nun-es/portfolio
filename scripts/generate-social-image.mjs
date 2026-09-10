import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
let svg = await readFile(resolve(root, "assets/images/og-image.svg"), "utf8");
for (const name of ["dm-sans-latin", "ibm-plex-mono-latin"]) {
  const font = await readFile(resolve(root, `assets/fonts/${name}.woff2`));
  svg = svg.replace(
    `../fonts/${name}.woff2`,
    `data:font/woff2;base64,${font.toString("base64")}`,
  );
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(
    `<html lang="pt-BR"><head><meta charset="utf-8"><title>Imagem de compartilhamento</title><style>body{margin:0}svg{display:block}</style></head><body>${svg}</body></html>`,
  );
  // This callback executes in Chromium, rather than the Node.js build process.
  // eslint-disable-next-line no-undef
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: resolve(root, "assets/images/og-image.png") });
  console.log(
    "Imagem Open Graph gerada em assets/images/og-image.png (1200 × 630).",
  );
} finally {
  await browser.close();
}
