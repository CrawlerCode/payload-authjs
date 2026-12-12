import { expect, test } from "@playwright/test";
import { MOCKATOO_URL } from "@mockatoo/connect-authjs";

const email = process.env.MOCKATOO_TEST_EMAIL;
const password = process.env.MOCKATOO_TEST_PASSWORD;

test("Sign in with GitHub opens the mock login", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page.locator("#email")).toBeVisible();
  expect(page.url()).toMatch(new RegExp(`^${new URL(MOCKATOO_URL).origin}`));
});

test("signs in with GitHub and creates the Payload user", async ({ page }) => {
  test.skip(!email || !password, "MOCKATOO_TEST_EMAIL and MOCKATOO_TEST_PASSWORD are not set");
  await page.goto("/");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.locator("#email").fill(email!);
  await page.locator("#password").fill(password!);
  await page.getByRole("button", { name: "Log in with password" }).click();
  await page.getByRole("button", { name: "Authorize" }).click();
  await page.waitForURL("http://localhost:3000/");
  const session = await page.locator("pre").nth(1).innerText();
  expect(session.toLowerCase()).toContain(email!.toLowerCase());
});
