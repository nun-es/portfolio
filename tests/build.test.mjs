import { projects } from "../src/data/projects.js";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  mkdtemp,
  readFile,
  rm,
  stat,
  writeFile,
  symlink,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { after, before, describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const routes = ["", "resumo/", ...projects.map(({ slug }) => `projetos/${slug}/`)];

describe("Proteção do diretório de publicação", () => {
  let temporary;

  before(async () => {
    temporary = await mkdtemp(join(tmpdir(), "portfolio-output-test-"));
  });

  after(async () => {
    await rm(temporary, { recursive: true, force: true });
  });

  function build(output, siteUrl = "https://portfolio-cm5v.vercel.app/") {
    return execFileSync(process.execPath, ["scripts/build.mjs"], {
      cwd: root,
      env: { ...process.env, OUTPUT_DIR: output, SITE_URL: siteUrl },
      stdio: "pipe",
    });
  }

  it("preserva uma pasta de saída que já contém arquivos do usuário", async () => {
    const personalFile = join(temporary, "notas.txt");
    await writeFile(personalFile, "Conteúdo que não pertence ao build.");
    assert.throws(() => build(temporary), /não pertencem a um build/);
    assert.equal(
      await readFile(personalFile, "utf8"),
      "Conteúdo que não pertence ao build.",
    );
  });

  it("recusa substituir o código-fonte e links simbólicos", async () => {
    assert.throws(() => build(join(root, "src")), /pasta dedicada ao build/);
    const alias = join(temporary, "alias");
    await symlink(join(root, "assets"), alias, "dir");
    assert.throws(() => build(alias), /sem link simbólico/);
  });

  it("reconstrói uma publicação própria e preserva a anterior quando a configuração é inválida", async () => {
    const output = join(temporary, "publicacao");
    build(output);
    const initialPage = await readFile(join(output, "index.html"), "utf8");
    assert.throws(
      () => build(output, "file:///tmp/portfolio/"),
      /URL HTTP\(S\) pública/,
    );
    assert.equal(
      await readFile(join(output, "index.html"), "utf8"),
      initialPage,
    );
    build(output, "https://example.com/portfolio/");
    assert.match(
      await readFile(join(output, "index.html"), "utf8"),
      /https:\/\/example.com\/portfolio\//,
    );
  });
});

for (const siteUrl of [
  "https://portfolio-cm5v.vercel.app/",
  "https://example.com/portfolio/",
]) {
  describe(`Publicação estática em ${siteUrl}`, () => {
    let output;
    const pages = new Map();

    before(async () => {
      output = await mkdtemp(join(tmpdir(), "portfolio-build-test-"));
      execFileSync(process.execPath, ["scripts/build.mjs"], {
        cwd: root,
        env: { ...process.env, SITE_URL: siteUrl, OUTPUT_DIR: output },
        stdio: "pipe",
      });
      for (const route of routes) {
        pages.set(
          route,
          await readFile(join(output, route, "index.html"), "utf8"),
        );
      }
    });

    after(async () => {
      if (output) await rm(output, { recursive: true, force: true });
    });

    it("entrega conteúdo e metadados de cada página sem depender de JavaScript", () => {
      const titles = new Set();
      for (const [route, html] of pages) {
        assert.match(html, /<html\b[^>]*lang="pt-BR"/i);
        assert.equal((html.match(/<main\b/gi) || []).length, 1, route);
        assert.equal((html.match(/<h1\b/gi) || []).length, 1, route);
        assert.match(html, /<meta\s+name="description"\s+content="[^"]{40,}"/i);
        assert.match(
          html,
          /<meta\s+property="og:image"\s+content="https:\/\/[^" ]+"/i,
        );
        assert.match(html, /<meta\s+name="twitter:card"/i);
        const canonical = html.match(
          /<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i,
        )?.[1];
        assert.equal(
          canonical,
          new URL(route, siteUrl).href,
          `Canonical incorreto em ${route}`,
        );
        assert.match(html, /<script\s+type="application\/ld\+json"/i);
        const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
        assert.ok(title, `Título ausente em ${route}`);
        titles.add(title);
        for (const structuredData of html.matchAll(
          /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi,
        )) {
          assert.doesNotThrow(
            () => JSON.parse(structuredData[1]),
            `JSON-LD inválido em ${route}`,
          );
        }
      }
      assert.equal(
        titles.size,
        routes.length,
        "As páginas precisam de títulos distintos.",
      );
      assert.match(pages.get(""), /Java/);
      assert.match(pages.get(""), /Spring Boot/);
    });

    it("publica o perfil confirmado e preserva a prioridade do conteúdo", () => {
      const home = pages.get("");
      const commercialProject = pages.get("projetos/gestao-estoque-ordens-servico/");
      assert.match(commercialProject, /Repositório privado por se tratar de um produto comercial/);
      assert.match(commercialProject, /id="documentacao"/);
      assert.match(commercialProject, /Modelo de dados conceitual/);
      assert.match(home, /linkedin.com\/in\/igorn-unes/);
      assert.match(home, /Tecnólogo em Análise e Desenvolvimento de Sistemas/);
      assert.match(home, /Dezembro de 2025 — Atual/);
      assert.match(home, /Mobit Tecnologia/);
      assert.doesNotMatch(
        home,
        /class="recommendation"|RECOMENDAÇÃO PROFISSIONAL/,
      );
      assert.doesNotMatch(
        home,
        /Crato|Buscando inserção no mercado|Disponível para estágio/,
      );
      const sections = [
        "sobre",
        "experiencia",
        "projetos",
        "competencias",
        "formacao",
        "destaques",
        "contato",
      ];
      const positions = sections.map((id) => home.indexOf(`id="${id}"`));
      assert.ok(
        positions.every(
          (position, index) =>
            position >= 0 && (!index || position > positions[index - 1]),
        ),
      );
      for (const slug of ["minimq", "avaliacao-projetos-integradores"]) {
        const html = pages.get(`projetos/${slug}/`);
        assert.doesNotMatch(
          html,
          /github.com\/nun-es\/(?:minimq|avaliacao-projetos-integradores)/,
        );
        assert.doesNotMatch(html, /id="decisoes"|id="qualidade"/);
      }
    });

    it("gera links, imagens e fragmentos internos que apontam para destinos existentes", async () => {
      const base = new URL(siteUrl);
      for (const [route, html] of pages) {
        const currentUrl = new URL(route, base);
        for (const match of html.matchAll(/\b(?:href|src)="([^"\s]+)"/g)) {
          const target = new URL(match[1].replaceAll("&amp;", "&"), currentUrl);
          if (
            target.origin !== base.origin ||
            !["https:", "http:"].includes(target.protocol)
          )
            continue;
          assert.ok(
            target.pathname.startsWith(base.pathname),
            `Link fora do subpath: ${target.href}`,
          );
          const localPath = decodeURIComponent(
            target.pathname.slice(base.pathname.length),
          );
          const filePath = join(
            output,
            localPath,
            target.pathname.endsWith("/") ? "index.html" : "",
          );
          assert.ok(
            (await stat(filePath)).isFile(),
            `Destino não encontrado: ${target.href}`,
          );
          if (
            target.hash &&
            (filePath.endsWith(".html") || target.pathname.endsWith("/"))
          ) {
            const targetHtml = await readFile(filePath, "utf8");
            const id = decodeURIComponent(target.hash.slice(1));
            assert.ok(
              targetHtml.includes(`id="${id}"`),
              `Âncora não encontrada: ${target.href}`,
            );
          }
        }
        const previewUrl = new URL(
          html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i)[1],
        );
        assert.equal(previewUrl.origin, base.origin);
        assert.ok(
          (
            await stat(
              join(output, previewUrl.pathname.slice(base.pathname.length)),
            )
          ).isFile(),
        );
      }
    });

    it("gera sitemap, robots e uma página 404 real", async () => {
      const sitemap = await readFile(join(output, "sitemap.xml"), "utf8");
      const robots = await readFile(join(output, "robots.txt"), "utf8");
      const notFound = await readFile(join(output, "404.html"), "utf8");
      for (const route of routes)
        assert.ok(
          sitemap.includes(`<loc>${new URL(route, siteUrl).href}</loc>`),
        );
      assert.ok(!sitemap.includes("404"));
      assert.ok(
        robots.includes(`Sitemap: ${new URL("sitemap.xml", siteUrl).href}`),
      );
      assert.match(notFound, /noindex/);
      assert.match(notFound, /404/);
    });
  });
}
