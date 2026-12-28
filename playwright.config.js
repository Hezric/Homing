import { defineConfig } from "@playwright/test";
const run = (process.env.HOMING_BROWSER_RUN ||= `${process.pid}-${Date.now()}`);
export default defineConfig({
  testDir: "./tests/browser",
  outputDir: process.env.HOMING_BROWSER_ARTIFACTS || `playwright-results/${run}`,
  globalSetup: "./tests/browser/global-setup.mjs",
  fullyParallel: true,
  workers: 5,
  use: {
    baseURL: process.env.HOMING_TEST_URL,
    viewport: { width: 400, height: 620 },
    reducedMotion: "reduce",
    headless: true,
    ...(process.env.HOMING_PW_WS ? { connectOptions: { wsEndpoint: process.env.HOMING_PW_WS } } : {}),
  },
});
