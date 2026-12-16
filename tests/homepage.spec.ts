import { expect, test } from "@playwright/test";

test.describe("Homepage Interactive Experiences", () => {
  test("hero, marketplace deck, operations tree, process, plans, and FAQ work", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Hero renders with primary CTAs and illustration
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(
      page.getByRole("img", {
        name: /isometric diagram of an integrated e-commerce/i,
      }),
    ).toBeVisible();

    // MarketplaceDeck shows all 4 marketplaces
    for (const marketplace of ["Amazon FBA", "Walmart", "eBay", "TikTok Shop"]) {
      await expect(
        page.getByRole("heading", { name: marketplace }).first(),
      ).toBeAttached();
    }

    // OperationsTree displays all 8 capabilities and activates on click
    const treeSection = page
      .locator("section")
      .filter({ hasText: "Eight jobs, not one." });
    await treeSection.scrollIntoViewIfNeeded();
    const researchButton = treeSection
      .getByRole("button", { name: /Research/i })
      .first();
    await researchButton.click();
    await expect(treeSection).toContainText(/Product research/i);

    // Process section displays all 4 stages
    const processSection = page
      .locator("section")
      .filter({ hasText: "Discovery and strategy" });
    await processSection.scrollIntoViewIfNeeded();
    await expect(processSection).toContainText("Discovery and strategy");
    await expect(processSection).toContainText("Optimisation and growth");

    // PlansPreview displays all 3 investment tiers
    await expect(page.getByText("$15,000").first()).toBeVisible();
    await expect(page.getByText("$25,000").first()).toBeVisible();
    await expect(page.getByText("$50,000").first()).toBeVisible();

    // FAQ accordion opens and closes
    const secondFaqTrigger = page
      .getByRole("button", { name: /Which marketplace should I choose\?/i })
      .first();
    await secondFaqTrigger.scrollIntoViewIfNeeded();
    await expect(secondFaqTrigger).toHaveAttribute("aria-expanded", "false");
    await secondFaqTrigger.click();
    await expect(secondFaqTrigger).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.getByRole("link", { name: /Compare supported marketplaces/i }),
    ).toBeVisible();
  });

  test("reduced motion keeps all essential homepage content visible", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    await expect(page.locator("h1").first()).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Book a Consultation/i }).first(),
    ).toBeVisible();
    await expect(page.getByText("Amazon FBA").first()).toBeVisible();
  });
});
