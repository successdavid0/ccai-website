import { test, expect } from "@playwright/test";

// The sheet menu trigger is mobile-only (md:hidden), so these run on the
// "mobile" project (375×812). Skipped on desktop.
test.describe("mobile header menu", () => {
  test("opens, traps focus, closes on Escape and returns focus", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "mobile viewport only");
    await page.goto("/");

    const trigger = page.getByRole("button", { name: "Open menu" });
    await expect(trigger).toBeVisible();
    await trigger.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // Focus moved into the sheet (Radix focus trap).
    const focusInside = await dialog.evaluate((el) =>
      el.contains(document.activeElement),
    );
    expect(focusInside).toBe(true);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    // Focus returned to the trigger.
    await expect(trigger).toBeFocused();
  });

  test("selecting a link closes the sheet and navigates", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "mobile viewport only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await dialog.getByRole("link", { name: "Admissions" }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/admissions$/);
  });
});
