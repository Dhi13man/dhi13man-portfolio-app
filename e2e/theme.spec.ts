import { expect, test } from "@playwright/test";

const paper = "rgb(250, 249, 243)";
const ink = "rgb(19, 30, 50)";

for (const javaScriptEnabled of [true, false]) {
  test.describe(`Theme with JavaScript ${javaScriptEnabled ? "on" : "off"}`, () => {
    test.use({ javaScriptEnabled, colorScheme: "dark" });

    test("tracks system changes without an override", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator("body")).toHaveCSS("background-color", ink);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.getByRole("combobox", { name: "Theme" })).toBeVisible({
        visible: javaScriptEnabled,
      });
      await page.emulateMedia({ colorScheme: "light" });
      await expect(page.locator("body")).toHaveCSS("background-color", paper);
    });
  });
}

test("restores the override before hydration and can return to system", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  const theme = page.getByRole("combobox", { name: "Theme" });
  await page.goto("/");
  await theme.selectOption("dark");
  await expect(page.locator("body")).toHaveCSS("background-color", ink);

  await page.route("**/*.js", (route) => route.abort());
  await page.goto("/projects/");
  await expect(page.locator("body")).toHaveCSS("background-color", ink);
  await expect(page.locator("select[aria-label=Theme]")).toHaveCSS(
    "visibility",
    "hidden",
  );
  await page.unroute("**/*.js");
  await page.reload();
  await expect(theme).toBeVisible();
  await expect(theme).toHaveValue("dark");
  await page.emulateMedia({ colorScheme: "dark" });
  await theme.selectOption("light");
  await page.reload();
  await expect(page.locator("body")).toHaveCSS("background-color", paper);
  await theme.selectOption("");
  await expect(page.locator("body")).toHaveCSS("background-color", ink);
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("body")).toHaveCSS("background-color", paper);
});
