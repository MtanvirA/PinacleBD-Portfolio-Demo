import { expect, test } from "@playwright/test";

const CASE_STUDY_SLUGS = [
  "from-30k-start-to-1-2m-amazon-sales",
  "from-20k-start-to-717k-amazon-sales",
];

const BLOG_SLUGS = [
  "what-a-marketplace-suspension-actually-looks-like",
  "how-we-choose-a-product-before-any-money-moves",
  "four-questions-to-ask-any-store-automation-company",
  "amazon-walmart-ebay-or-tiktok-shop-how-the-choice-is-made",
  "why-we-report-gross-net-and-your-share-separately",
];

test.describe("Internal Content Pages, Case Studies & Blog", () => {
  test("About, Services, and Process pages render with key sections", async ({
    page,
  }) => {
    await page.goto("/about");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByText("Faysal Kabir")).toBeVisible();
    await expect(page.getByText("Ziaul Islam (Jony)")).toBeVisible();
    await expect(page.getByText("Rakib Hasan Mun")).toBeVisible();

    await page.goto("/services");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByText("Amazon FBA").first()).toBeVisible();
    await expect(page.getByText("TikTok Shop").first()).toBeVisible();

    await page.goto("/process");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByText("Discovery and strategy").first()).toBeVisible();
  });

  test("Case studies index and both detail pages render with financial disclaimers", async ({
    page,
  }) => {
    await page.goto("/case-studies");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByText("$1.2M").first()).toBeVisible();
    await expect(page.getByText("$717K").first()).toBeVisible();

    for (const slug of CASE_STUDY_SLUGS) {
      const resp = await page.goto(`/case-studies/${slug}`);
      expect(resp?.status()).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.getByText(/not net profit/i).first()).toBeVisible();
    }

    const invalidResp = await page.goto("/case-studies/does-not-exist");
    expect(invalidResp?.status()).toBe(404);
  });

  test("Blog search, category filtering, empty state, reset, and all 5 articles work", async ({
    page,
  }) => {
    await page.goto("/blog");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByText(/Pending Source Capture/i)).toBeVisible();

    // Search for a nonexistent term -> empty state + reset
    const searchInput = page.getByRole("searchbox", { name: /search articles/i });
    await searchInput.fill("xyznonexistentterm999");
    await expect(page.getByText(/No articles match/i)).toBeVisible();
    await page.getByRole("button", { name: /Reset filters/i }).click();
    await expect(searchInput).toHaveValue("");

    // Category filter updates visible articles
    await page.getByRole("button", { name: "Operations" }).click();
    await expect(
      page.getByText(/What a Marketplace Suspension Actually Looks Like/i).first(),
    ).toBeVisible();

    // All 5 complete articles return 200 and render TOC
    for (const slug of BLOG_SLUGS) {
      const resp = await page.goto(`/blog/${slug}`);
      expect(resp?.status()).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
      await expect(
        page.getByRole("navigation", { name: "Table of contents" }),
      ).toBeVisible();
    }

    // Invalid and pending 6th article slugs return 404
    const invalidBlogResp = await page.goto("/blog/does-not-exist");
    expect(invalidBlogResp?.status()).toBe(404);
    const pendingBlogResp = await page.goto(
      "/blog/what-happens-in-the-first-ninety-days",
    );
    expect(pendingBlogResp?.status()).toBe(404);
  });
});
