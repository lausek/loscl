import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

/** Runs every story as a browser test, with its play function and the accessibility checks. */
const stories = (theme: "light" | "dark") => ({
  extends: "./vite.config.ts",
  plugins: [storybookTest({ configDir: ".storybook" })],
  test: {
    name: theme,
    env: { VITE_THEME: theme },
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: "chromium" as const }],
    },
  },
});

export default defineConfig({
  test: { projects: [stories("light"), stories("dark")] },
});
