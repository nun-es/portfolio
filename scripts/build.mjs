import {
  mkdir,
  cp,
  writeFile,
  rm,
  lstat,
  readdir,
  readFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, resolve, relative, isAbsolute, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { projects } from "../src/data/projects.js";
import { homePage } from "../src/templates/home.js";
import { resumePage } from "../src/templates/resume.js";
import { projectPage, notFoundPage } from "../src/templates/project.js";
import { escape } from "../src/templates/shared.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, process.env.OUTPUT_DIR || "dist");
const outputMarker = ".portfolio-build";
const markerContent = "igor-nunes-portfolio\n";
// Only remove a dedicated output directory, never the repository or its source.
const outputRelative = relative(root, output);
if (
  !outputRelative ||
  outputRelative === ".." ||
  [
    "src",
    "assets",
    "scripts",
    "tests",
    ".git",
    ".agents",
    ".codex",
    "node_modules",
  ].some(
    (name) =>
      outputRelative === name || outputRelative.startsWith(`${name}${sep}`),
  ) ||
  root.startsWith(`${output}${sep}`)
) {
  throw new Error("OUTPUT_DIR deve apontar para uma pasta dedicada ao build.");
}
if (isAbsolute(outputRelative) || outputRelative.startsWith(`..${sep}`)) {
  const fromTemporary = relative(tmpdir(), output);
  if (
    !fromTemporary ||
    fromTemporary === ".." ||
    fromTemporary.startsWith(`..${sep}`) ||
    isAbsolute(fromTemporary)
  ) {
    throw new Error(
      "OUTPUT_DIR externo deve estar em uma subpasta do diretório temporário.",
    );
  }
}
const outputStat = await lstat(output).catch((error) => {
  if (error.code !== "ENOENT") throw error;
});
if (outputStat) {
  if (!outputStat.isDirectory() || outputStat.isSymbolicLink())
    throw new Error("OUTPUT_DIR deve ser uma pasta, sem link simbólico.");
  if (output !== resolve(root, "dist") && (await readdir(output)).length > 0) {
    const marker = await readFile(resolve(output, outputMarker), "utf8").catch(
      () => "",
    );
    if (marker !== markerContent)
      throw new Error(
        "OUTPUT_DIR contém arquivos que não pertencem a um build deste portfólio.",
      );
  }
}

const site = new URL(
  process.env.SITE_URL || "https://portfolio-cm5v.vercel.app/",
);
if (
  !["https:", "http:"].includes(site.protocol) ||
  site.username ||
  site.password ||
  site.search ||
  site.hash
)
  throw new Error(
    "SITE_URL deve ser uma URL HTTP(S) pública, sem query, fragmento ou credenciais.",
  );
site.pathname = `${site.pathname.replace(/\/+$/, "")}/`;
const config = { siteUrl: site.href, base: site.pathname };

const slugs = new Set();
for (const project of projects) {
  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) ||
    slugs.has(project.slug)
  )
    throw new Error(`Slug inválido ou duplicado: ${project.slug}`);
  slugs.add(project.slug);
}

// Render before replacing the output so a template failure preserves the last build.
const pages = [
  { path: "index.html", html: homePage(config) },
  { path: "resumo/index.html", html: resumePage(config) },
  ...projects.map((project) => ({
    path: `projetos/${project.slug}/index.html`,
    html: projectPage(project, config),
  })),
  { path: "404.html", html: notFoundPage(config) },
];
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await writeFile(resolve(output, outputMarker), markerContent);
await cp(resolve(root, "assets"), resolve(output, "assets"), {
  recursive: true,
});
for (const page of pages) {
  const destination = resolve(output, page.path);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, page.html);
}
const routes = ["", "resumo/", ...projects.map((project) => `projetos/${project.slug}/`)];
await writeFile(
  resolve(output, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((path) => `  <url><loc>${escape(new URL(path, site).href)}</loc></url>`).join("\n")}\n</urlset>\n`,
);
await writeFile(
  resolve(output, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap.xml", site).href}\n`,
);
console.log(
  `Build concluído: ${pages.length} páginas estáticas em ${outputRelative}.`,
);
