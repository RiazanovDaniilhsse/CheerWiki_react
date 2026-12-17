import { test, expect } from "@playwright/test";

test("пользователь открывает каталог и элемент", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("link", { name: "Каталог", exact: true }).click();
  await expect(page).toHaveURL(/catalog/);
  await page.click(".card-link >> nth=0");
  await expect(page).toHaveURL(/element/);
  await expect(page.locator("h1")).toBeVisible();
});
