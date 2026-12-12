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
      await expect(
        page.locator("#chapter-foundation a[href$='.jpeg']").first(),
      ).toHaveAttribute("href", /techengio/);
    });

    for (const height of [900, 420]) {
      test(`chapter links and history at 1440 × ${height}`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: 1440, height });
        await page.goto("/journey/");
        const nav = page.getByRole("navigation", {
          name: "Chapter navigation",
        });
        const current = nav.locator('[aria-current="step"]');
        if (javaScriptEnabled) await expect(current).toHaveText("The Numbers");
        else await expect(nav.locator("[aria-current]")).toHaveCount(0);
        await nav.getByText("Groww").click();
        await expect(page).toHaveURL(/#chapter-groww$/);
        await expect(page.locator("#groww-heading")).toBeInViewport();
        if (javaScriptEnabled) {
          await expect(current).toHaveText("Groww");
          await nav.getByText("Next").click();
          await expect(current).toHaveText("Next");
          await page.goBack();
          await expect(current).toHaveText("Groww");
          await page.goForward();
          await expect(current).toHaveText("Next");
        } else {
          await expect(nav.locator("[aria-current]")).toHaveCount(0);
        }
      });
    }
  });
}

test.describe("Published facts without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the startup total includes paying users", async ({ page }) => {
    await page.goto("/ventures/");
    await expect(
      page
        .getByRole("main")
        .getByText(
          "My startups reached 2,000+ users, including 20+ paying users.",
        ),
    ).toBeVisible();
  });

  test("only the ONDC result has a month", async ({ page }) => {
    await page.goto("/journey/#chapter-ventures");
    const dostana = page.getByRole("article").filter({ hasText: "Dostana.AI" });
    await expect(dostana.getByRole("listitem")).toHaveText([
      "ONDC Build for Bharat, Next-gen Ventures: national runner-up, May 2024",
      "Tata Imagination Challenge: national winner, 2024",
    ]);
  });
});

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
  const image = await dialog.locator("img").boundingBox();
  const close = await dialog
    .getByRole("button", { name: "Close" })
    .boundingBox();
  expect(close!.y + close!.height).toBeLessThanOrEqual(image!.y);
  for (const control of [
    dialog.getByRole("button", { name: "Previous image" }),
    dialog.getByText("1 / 2"),
    dialog.getByRole("button", { name: "Next image" }),
  ]) {
    const box = await control.boundingBox();
    expect(box!.y).toBeGreaterThanOrEqual(image!.y + image!.height);
  }
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toContainText("2 / 2");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("1 / 2");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(first).toBeFocused();
});

test("the hero leads with personal work and keeps both Groww results in Experience", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.locator(".hero");
  await expect(hero).not.toContainText(/Groww|EzHomeo|CTO/i);
  await expect(hero.getByRole("link", { name: "Rippling" })).toHaveAttribute(
    "href",
    "/experience/#rippling",
  );
  await hero
    .getByRole("link", { name: /2,000\+ users across my startups/ })
    .click();
  await expect(page.locator("main")).toContainText(
    "2,000+ users, including 20+ paying users",
  );
  await page.goBack();
  await hero
    .getByRole("link", { name: "Spring Boot library", exact: true })
    .click();
  await expect(page.locator("#spring-multi-data-source")).toBeInViewport();
  await expect(page.locator("#spring-multi-data-source")).toContainText(
    "Maven Central",
  );
  await page.goBack();
  await page.getByRole("link", { name: /300K\+ successful UPI/ }).click();
  await expect(page.locator("#groww-upi")).toBeInViewport();
  await expect(page.locator("#groww-upi")).toContainText(
    "300,000+ successful UPI transactions per day",
  );
  await expect(page.locator("#groww-market-data")).toContainText(
    "under 10 ms of latency",
  );
});

test("home illustration follows the hero grid without cropping either strand", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [
    [320, 640],
    [390, 844],
    [600, 900],
    [717, 512],
    [832, 900],
    [833, 900],
    [884, 1104],
    [896, 900],
    [897, 900],
    [1024, 768],
    [1280, 800],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await test.step(`${width} × ${height}`, async () => {
      const rect = (selector: string) =>
        page
          .locator(selector)
          .evaluate((el) => el.getBoundingClientRect().toJSON());
      const hero = await rect(".hero");
      const copy = await rect(".hero > div");
      const art = await rect(".plate svg");
      expect((await rect(".byline img")).top).toBeGreaterThanOrEqual(
        (await rect(".masthead")).bottom,
      );
      expect(art.right).toBeCloseTo(hero.right, 0);
      if (width <= 832) {
        expect(art.left).toBeCloseTo(copy.left, 0);
        expect(art.top).toBeGreaterThan(copy.bottom);
      } else {
        expect(art.left).toBeGreaterThan(copy.right);
        expect(art.top).toBeLessThan(copy.bottom);
      }
      const startup = await rect(".startups");
      const caption = await rect(".open-source");
      const cropped = await page.locator(".plate g path").evaluateAll(
        (paths, { art, startup, caption }) =>
          paths
            .filter((element) => {
              const path = element as SVGPathElement;
              const box = path.getBoundingClientRect();
              const start = path.getPointAtLength(0);
              const end = path.getPointAtLength(path.getTotalLength());
              return (
                box.left <= art.left ||
                box.right >= art.right ||
                box.top <= art.top ||
                box.bottom >= art.bottom ||
                start.matrixTransform(path.getScreenCTM()!).y <=
                  startup.bottom ||
                end.matrixTransform(path.getScreenCTM()!).y >= caption.top
              );
            })
            .map((path) => path.getAttribute("d")),
        { art, startup, caption },
      );
      expect(cropped).toEqual([]);
    });
  }
  expect(
    await page
      .locator(".plate")
      .evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).toBe(0);
});

test("the strands draw and the numbers settle only on first view", async ({
  page,
}) => {
  await page.setViewportSize({ width: 717, height: 400 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const plate = page.locator(".plate");
  const animations = () =>
    plate.evaluate((el) =>
      Array.from(
        new Set(
          el
            .getAnimations({ subtree: true })
            .map((animation) => (animation as CSSAnimation).animationName),
        ),
      ).sort(),
    );
  await expect(plate).not.toBeInViewport();
  expect(await animations()).toEqual(["draw-strands", "settle"]);
  await plate.scrollIntoViewIfNeeded();
  await expect.poll(animations).toEqual([]);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(plate).not.toBeInViewport();
  await plate.scrollIntoViewIfNeeded();
  expect(await animations()).toEqual([]);
});
