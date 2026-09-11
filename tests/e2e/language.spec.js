import { projects } from "../../src/data/projects.js";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("currículo online acompanha o seletor do cabeçalho", async ({ page }) => {
  await page.goto("/resumo/");
  await expect(page.getByRole("heading", { name: "Perfil profissional" })).toBeVisible();
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { name: "Professional profile" })).toBeVisible();
  await expect(page.getByRole("link", { name: /PDF · PT/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /PDF · EN/ })).toBeVisible();
  await page.getByRole("button", { name: "Português", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { name: "Perfil profissional" })).toBeVisible();
});

test("idioma e tema persistem de forma independente entre páginas", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("h1")).toContainText("Software Developer");
  await expect(
    page.getByRole("button", { name: "English", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /software developer with professional/,
  );
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByRole("status")).toHaveText("Email copied!");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await page.locator('a[href$="/projetos/task-manager/"]').first().click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(
    page.getByRole("heading", { name: "Context and objective" }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Switch to light mode" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Português", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(
    page.getByRole("button", { name: "Ativar tema claro" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Contexto e objetivo" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/projetos\/task-manager\/$/);
});

test("inglês mantém acessibilidade e layout em todas as páginas", async ({
  page,
}) => {
  test.slow(); // Audits every route and four viewport widths in one test.
  await page.addInitScript(() =>
    localStorage.setItem("portfolio-language", "en"),
  );
  for (const route of [
    "/",
    "/resumo/",
    ...projects.map(({ slug }) => `/projetos/${slug}/`),
    "/missing/",
  ]) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
      "content",
      "en_US",
    );
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(result.violations).toEqual([]);
    for (const width of [320, 768, 900, 1024]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width + 1);
    }
  }
});

test("tradução funciona sem storage e preserva o teclado", async ({
  page,
  isMobile,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error("Storage blocked");
    };
    Storage.prototype.setItem = () => {
      throw new Error("Storage blocked");
    };
  });
  await page.goto("/");
  const english = page.getByRole("button", { name: "English", exact: true });
  await english.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(english).toBeFocused();
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator(".site-nav a").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  }
  await page.getByRole("button", { name: "Português", exact: true }).click();
  await expect(page.locator("h1")).toContainText("Desenvolvedor de software");
});

test("falha no download mantém português e permite tentar novamente", async ({
  page,
}) => {
  await page.route("**/locales/en.js*", (route) => route.abort());
  await page.goto("/");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("status")).toContainText(
    "Não foi possível carregar",
  );
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await page.unroute("**/locales/en.js*");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("status")).toHaveText("");
});
