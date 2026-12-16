import { expect, test } from "@playwright/test";

test.describe("Navigation and Technical Endpoints", () => {
  test("homepage loads and header links navigate cleanly with active state", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Pinnacle BD/);

    const navRoutes = [
      { label: "About", path: "/about" },
      { label: "Services", path: "/services" },
      { label: "Process", path: "/process" },
      { label: "Case Studies", path: "/case-studies" },
      { label: "Insights", path: "/blog" },
      { label: "Contact", path: "/contact" },
    ];

    for (const item of navRoutes) {
      const link = page
        .locator("header nav")
        .getByRole("link", { name: item.label, exact: true });
      await link.click();
      await expect(page).toHaveURL(new RegExp(`${item.path}$`));
      await expect(page.locator("h1").first()).toBeVisible();
    }
  });

  test("header primary CTA routes to /contact", async ({ page }) => {
    await page.goto("/");
    await page
      .locator("header")
      .getByRole("link", { name: /Book a Consultation/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.locator("#consultation-form")).toBeVisible();
  });

  test("mobile navigation drawer opens and closes via button and Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuButton = page.getByRole("button", { name: /open navigation menu/i });
    await expect(menuButton).toBeVisible();
    await menuButton.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("link", { name: "Services", exact: true }),
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    // Reopen and close via close button
    await menuButton.click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: /close/i }).click();
    await expect(dialog).toBeHidden();
  });

  test("technical endpoints and custom 404 page respond accurately", async ({
    page,
    request,
  }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain("Sitemap:");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const sitemapXml = await sitemap.text();
    expect(sitemapXml).toContain("/contact");
    expect(sitemapXml).toContain("/case-studies/from-30k-start-to-1-2m-amazon-sales");
    expect(sitemapXml).toContain("/blog/what-a-marketplace-suspension-actually-looks-like");

    const icon = await request.get("/icon.svg");
    expect(icon.status()).toBe(200);

    const notFoundResp = await page.goto("/non-existent-route-check");
    expect(notFoundResp?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText(/could not be found/i);
  });
});
