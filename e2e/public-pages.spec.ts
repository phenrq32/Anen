import { expect, test } from "@playwright/test";

// Páginas públicas para o lançamento: início, política de privacidade e termos, sem sessão.
test("início público com cadastro e entrada; ligações legais no rodapé", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("no mesmo lugar");
  await expect(page.getByRole("link", { name: "Começar grátis" }).first()).toHaveAttribute("href", "/criar-conta");
  await page.getByRole("contentinfo").getByRole("link", { name: "Privacidade" }).click();
  await expect(page).toHaveURL(/\/privacidade$/);
  await expect(page.getByRole("heading", { level: 1, name: "Política de privacidade" })).toBeVisible();
  await expect(page.getByText("InfinitePay", { exact: false }).first()).toBeVisible();
  await page.getByRole("contentinfo").getByRole("link", { name: "Termos" }).click();
  await expect(page).toHaveURL(/\/termos$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Termos");
});

test("o cadastro liga aos termos e à política de privacidade", async ({ page }) => {
  await page.goto("/criar-conta");
  await expect(page.locator('a[href="/termos"]').first()).toBeVisible();
  await expect(page.locator('a[href="/privacidade"]').first()).toBeVisible();
});

test("robots só deixa indexar as páginas públicas", async ({ request }) => {
  const body = await (await request.get("/robots.txt")).text();
  expect(body).toContain("Allow: /privacidade");
  expect(body).toContain("Disallow: /");
});
