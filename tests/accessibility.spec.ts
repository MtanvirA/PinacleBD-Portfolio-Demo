import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const AUDIT_ROUTES = [
  "/",
  "/about",
  "/services",
  "/process",
  "/case-studies",
  "/case-studies/from-30k-start-to-1-2m-amazon-sales",
  "/blog",
  "/blog/what-a-marketplace-suspension-actually-looks-like",
  "/contact",
];

test.describe("WCAG 2.2 AA Accessibility Audit", () => {
  for (const route of AUDIT_ROUTES) {
    test(`zero critical or serious axe violations on ${route}`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route);
      await page.waitForLoadState("networkidle");

      // Verify single visible h1 and main landmark
      await expect(page.locator("main")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveCount(1);

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();

      const seriousOrCritical = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious",
      );

      expect(
        seriousOrCritical,
        `Serious/critical violations on ${route}: ${JSON.stringify(
          seriousOrCritical.map((v) => ({
            id: v.id,
            impact: v.impact,
            nodes: v.nodes.length,
          })),
        )}`,
      ).toEqual([]);
    });
  }
});
