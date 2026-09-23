import { expect, test } from "@playwright/test";

for (const reducedMotion of ["no-preference", "reduce"]) {
  test(`o fundo reproduz automaticamente sem botão (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");
    const hero = page.locator(".hero-video");
    const contact = page.locator(".section-video");
    await expect(page.locator(".motion-toggle")).toHaveCount(0);
    await expect.poll(() => hero.evaluate((video) => video.currentTime)).toBeGreaterThan(0.5);
    await expect(hero).toHaveCSS("opacity", "1");
    await expect(contact).not.toHaveAttribute("src");
    await page.locator("#contato").scrollIntoViewIfNeeded();
    await expect.poll(() => contact.evaluate((video) => video.currentTime)).toBeGreaterThan(0.5);
    await expect.poll(() => hero.evaluate((video) => video.paused)).toBe(true);
  });
}
