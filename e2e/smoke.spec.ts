import { test, expect } from "@playwright/test";

// Minimal smoke test proving the dev server boots and the home page renders.
// Richer flows (application, admin, /status) arrive with their tasks (PRD 7.7).
test("home page responds", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBeLessThan(400);
});
