import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./",
  testMatch: "tests.spec.js",
  fullyParallel: false,
  forbidOnly: false,
  retries: 0,
  workers: 1,
  reporter: [["html"], ["json", { outputFile: "test-results.json" }], ["list"]],
  use: {
    baseURL: "https://tamil.changathi.com/",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    headless: false,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  timeout: 180000,
  expect: {
    timeout: 10000,
  },
});
