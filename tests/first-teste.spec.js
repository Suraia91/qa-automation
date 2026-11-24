
const { test, expect } = require("@playwright/test");

test("A página inicial do Playwright apresenta o título correto", async ({ page }) => {
await page.goto('https://playwright.dev/', {
    waitUntil: 'commit',
    timeout: 15000
});
    await expect(page).toHaveTitle(/Playwright/);
});
