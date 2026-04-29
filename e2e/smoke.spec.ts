import { expect, test } from "@playwright/test";

test("login page loads", async ({ page }) => {
  await page.goto("http://localhost:3000/id/login");
  await expect(page).toHaveTitle(/RentalOps/);
});
