import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/journey/",
  "/experience/",
  "/projects/",
  "/ventures/",
  "/education/",
  "/achievements/",
  "/recommendations/",
];

for (const javaScriptEnabled of [false, true]) {
  test.describe(`JavaScript ${javaScriptEnabled ? "on" : "off"}`, () => {
    test.use({
      javaScriptEnabled,
      contextOptions: { reducedMotion: "reduce" },
    });
    test("all pages fit a narrow viewport and retain navigation and contact", async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      for (const route of routes) {
        await page.goto(route);
        for (const width of [320, 390, 768, 1440]) {
          await page.setViewportSize({ width, height: 844 });
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth),
            `${route} at ${width}`,
          ).toBe(width);
          await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
        }
        await page.setViewportSize({ width: 390, height: 844 });
        const nav = page.getByRole("navigation", { name: "Main navigation" });
        if (javaScriptEnabled)
          await nav.getByRole("button", { name: "Open menu" }).click();
        for (const path of routes)
          await expect(nav.locator(`a[href="${path}"]`).last()).toBeVisible();
        await expect(
          page.locator('footer a[href="mailto:dhiman.seal@hotmail.com"]'),
        ).toBeVisible();
      }
      expect(errors).toEqual([]);
    });

    test("journey has one complete set of chapters and nonzero numbers at every breakpoint", async ({
      page,
    }) => {
      await page.goto("/journey/");
      const metrics = page.locator("#chapter-hero li strong");
      for (const width of [1440, 390, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await expect(metrics).toHaveCount(6);
        expect(
          (await metrics.allTextContents()).every(
            (value) => parseInt(value, 10) > 0,
          ),
        ).toBe(true);
        await expect(page.locator("#chapter-groww article")).toHaveCount(3);
      }
      const nav = page.getByRole("navigation", { name: "Chapter navigation" });
      if (javaScriptEnabled)
        await expect(nav.getByText("The Numbers")).toHaveAttribute(
          "aria-current",
          "step",
        );
      await nav.getByText("Groww").click();
      await expect(page).toHaveURL(/#chapter-groww$/);
      await expect(page.locator("#groww-heading")).toBeInViewport();
      if (javaScriptEnabled) {
        await expect(nav.getByText("Groww")).toHaveAttribute(
          "aria-current",
          "step",
        );
        await nav.getByText("Next").click();
        await expect(nav.getByText("Next")).toHaveAttribute(
          "aria-current",
          "step",
        );
      }
      await expect(
        page.locator("#chapter-foundation a[href$='.jpeg']").first(),
      ).toHaveAttribute("href", /techengio/);
    });
  });
}

test("keyboard users can leave the mobile menu and return to the gallery opener", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/education/");
  const menu = page.getByRole("button", { name: "Open menu" });
  await menu.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  const first = page.locator("main a[href$='.jpeg']").first();
  await first.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toContainText("2 / 2");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("1 / 2");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(first).toBeFocused();
});

test("the two figures link to different evidence, without requiring animation", async ({
  page,
}) => {
  for (const fragment of ["groww-upi", "groww-market-data"]) {
    await page.goto("/");
    await page.locator(`figure a[href$="#${fragment}"]`).click();
    await expect(page.locator("#" + fragment)).toBeInViewport();
    await expect(page.locator("#" + fragment)).toContainText(
      fragment === "groww-upi" ? "UPI" : "Option Greeks",
    );
  }
});
