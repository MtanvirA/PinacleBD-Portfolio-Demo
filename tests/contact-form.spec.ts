import { expect, test } from "@playwright/test";

test.describe("Contact Form Validation & Honest Email Handoff", () => {
  test("validates required fields, rejects invalid email, and prepares honest mailto handoff", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/contact");

    // Empty submit triggers validation errors
    const submitBtn = page.getByRole("button", { name: /Prepare inquiry/i });
    await submitBtn.click();
    await expect(page.getByText(/Please enter your full name\./i)).toBeVisible();
    await expect(
      page.getByText(/Please enter your email address\./i),
    ).toBeVisible();
    await expect(
      page.getByText(/Please describe your goals/i),
    ).toBeVisible();

    // Invalid email is rejected
    await page.getByLabel(/Full name/i).fill("Test Owner");
    await page.getByLabel(/Email address/i).fill("not-an-email");
    await page
      .getByLabel(/Message/i)
      .fill("Interested in discussing an Amazon FBA store setup.");
    await submitBtn.click();
    await expect(
      page.getByText(/Please enter a valid email address/i),
    ).toBeVisible();

    // Valid inquiry prepares honest handoff without claiming automatic delivery
    await page.getByLabel(/Email address/i).fill("owner@example.com");
    await page.getByLabel(/Phone number/i).fill("+1 555 234 5678");
    await page.getByLabel(/Preferred marketplace/i).selectOption("Amazon FBA");
    await page
      .getByLabel(/Type of inquiry/i)
      .selectOption("Marketplace management");
    await submitBtn.click();

    const statusPanel = page.getByRole("status");
    await expect(statusPanel).toBeVisible();
    await expect(statusPanel).toContainText(
      /Your email application has been prompted to open/i,
    );
    await expect(statusPanel).toContainText(/Not sent automatically/i);
    await expect(statusPanel).toContainText("ceo@pinnaclebd.ltd");
    await expect(statusPanel).toContainText("Test Owner");
    await expect(statusPanel).toContainText("Amazon FBA");
    await expect(statusPanel).not.toContainText(/message has been sent/i);

    // Copy inquiry works
    await page
      .getByRole("button", { name: /Copy inquiry/i })
      .first()
      .click();
    await expect(page.getByText(/Inquiry text copied\./i)).toBeVisible();

    // Verify no inquiry data is persisted in localStorage or sessionStorage
    const storageCounts = await page.evaluate(() => ({
      local: window.localStorage.length,
      session: window.sessionStorage.length,
    }));
    expect(storageCounts.local).toBe(0);
    expect(storageCounts.session).toBe(0);
  });
});
