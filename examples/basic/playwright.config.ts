import { defineConfig } from "@playwright/test";

// Without a Mockatoo test account, tests run against the local GitHub mock from @mockatoo/mockatoo;
// with MOCKATOO_TEST_EMAIL / MOCKATOO_TEST_PASSWORD they run against hosted Mockatoo.
const localMock = !process.env.MOCKATOO_TEST_EMAIL;
if (localMock) {
  process.env.MOCKATOO_URL = "http://127.0.0.1:4010";
  process.env.MOCKATOO_TEST_EMAIL = "test@example.com";
  process.env.MOCKATOO_TEST_PASSWORD = "local";
}

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: "http://localhost:3000",
  },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }],
  webServer: [
    ...(localMock
      ? [
          {
            command: "npx -y @mockatoo/mockatoo@0.4.0 local --port 4010",
            port: 4010,
            reuseExistingServer: false,
          },
        ]
      : []),
    {
      command: "pnpm dev",
      url: "http://localhost:3000",
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
    },
  ],
});
