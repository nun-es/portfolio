import { projects } from "../../src/data/projects.js";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const projectRoutes = [...projects.map(({ slug }) => `/projetos/${slug}/`), "/resumo/"];

test("o preview serve assets e diretórios sem expor arquivos fora da publicação", async ({
  request,
}) => {
  const style = await request.get("/assets/css/site.css");
  expect(style.status()).toBe(200);
  expect(style.headers()["content-type"]).toContain("text/css");
  const redirect = await request.get("/projetos/task-manager", {
    maxRedirects: 0,
  });
  expect(redirect.status()).toBe(308);
  expect(redirect.headers().location).toBe("/projetos/task-manager/");
  expect((await request.head("/")).status()).toBe(200);
  expect((await request.post("/")).status()).toBe(405);
  expect((await request.get("/%2e%2e%2fpackage.json")).status()).toBe(403);
  expect((await request.get("/package.json")).status()).toBe(404);
});

test("a home apresenta o foco profissional e mantém conteúdo acessível sem JavaScript", async ({
  browser,
  baseURL,
  viewport,
  isMobile,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport,
    isMobile,
  });
  const page = await context.newPage();
  await page.goto(baseURL);
  await expect(page).toHaveTitle(/Igor Nunes/);
  await expect(page.locator("main h1")).toBeVisible();
  for (const id of [
    "projetos",
    "experiencia",
    "competencias",
    "sobre",
    "contato",
  ]) {
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
  await context.close();
});

test("home, projetos e página 404 funcionam sem erros de execução ou overflow", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const route of ["/", ...projectRoutes]) {
    const response = await page.goto(route);
    expect(response.status()).toBe(200);
    await expect(page.locator("main h1")).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.width + 1);
  }
  const missing = await page.goto("/pagina-inexistente/");
  expect(missing.status()).toBe(404);
  await expect(page.locator("main h1")).toBeVisible();
  expect(errors).toEqual([]);
});

test("o layout acomoda celular compacto, tablet, notebook e monitor amplo", async ({
  page,
}) => {
  test.slow(); // Visits every route at four viewport widths.
  for (const width of [320, 768, 1024, 1536]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", ...projectRoutes]) {
      const response = await page.goto(route);
      expect(response.status()).toBe(200);
      const contentWidth = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      expect(
        contentWidth,
        `${route} com viewport de ${width}px`,
      ).toBeLessThanOrEqual(width + 1);
    }
  }
});

test("os projetos são acessíveis a partir da home e têm retorno para a página inicial", async ({
  page,
}) => {
  for (const route of projectRoutes) {
    await page.goto("/");
    await page.locator(`a[href$="${route}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`${route}$`));
    await expect(page.locator("main h1")).toBeVisible();
    await page.locator("header a").first().click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("#projetos")).toBeVisible();
  }
});

test("o primeiro atalho de teclado leva diretamente ao conteúdo", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Pular para o conteúdo" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("o indicador de navegação acompanha âncoras, rolagem reversa e o fim da página", async ({
  page,
}) => {
  await page.goto("/");
  for (const id of [
    "projetos",
    "experiencia",
    "competencias",
    "sobre",
    "contato",
    "sobre",
    "projetos",
  ]) {
    await page
      .locator(`#${id}`)
      .evaluate((section) =>
        section.scrollIntoView({ block: "start", behavior: "instant" }),
      );
    await expect(
      page.locator(`.site-nav [data-section="${id}"]`),
    ).toHaveAttribute("aria-current", "location");
  }
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  await expect(
    page.locator('.site-nav [data-section="contato"]'),
  ).toHaveAttribute("aria-current", "location");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator(".site-nav [aria-current]")).toHaveCount(0);
});

test("a preferência de tema persiste e os dois temas atendem ao axe", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Ativar tema escuro" }).click();
  await expect(
    page.getByRole("button", { name: "Ativar tema claro" }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Ativar tema claro" }),
  ).toBeVisible();
  const dark = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(dark.violations).toEqual([]);
  await page.getByRole("button", { name: "Ativar tema claro" }).click();
  await expect(
    page.getByRole("button", { name: "Ativar tema escuro" }),
  ).toBeVisible();
});

test("menu mobile funciona com teclado, fecha com Escape e navega por seção", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "Navegação compacta disponível em telas menores.");
  await page.goto("/");
  const menu = page.locator("#site-menu");
  const toggle = page.getByRole("button", { name: "Abrir menu" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link").first()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(menu.getByRole("link").nth(1)).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await menu.getByRole("link", { name: "Projetos", exact: true }).click();
  await expect(page).toHaveURL(/#projetos$/);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("copiar e-mail transfere o endereço exibido para a área de transferência", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const mailto = await page
    .locator('a[href^="mailto:"]')
    .first()
    .getAttribute("href");
  await page
    .getByRole("button", { name: "Copiar e-mail", exact: true })
    .click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe(mailto.slice("mailto:".length));
});

test("o contato oferece alternativa quando a área de transferência é bloqueada", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    });
  });
  await page.goto("/");
  const email = await page
    .locator(".contact-email > span:last-child")
    .textContent();
  await page
    .getByRole("button", { name: "Copiar e-mail", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText(
    "Não foi possível copiar automaticamente",
  );
  await expect
    .poll(() => page.evaluate(() => window.getSelection().toString()))
    .toBe(email);
});

for (const colorScheme of ["light", "dark"]) {
  for (const route of ["/", ...projectRoutes, "/pagina-inexistente/"]) {
    test(`acessibilidade WCAG no tema ${colorScheme} na página ${route}`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme });
      await page.addInitScript(
        (theme) => localStorage.setItem("portfolio-theme", theme),
        colorScheme,
      );
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
}
