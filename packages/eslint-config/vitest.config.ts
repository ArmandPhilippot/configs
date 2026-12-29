import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    /*
     * The first test of a file loads the ESLint plugins and starts TypeScript,
     * which can exceed the default timeout (5 seconds) on CI runners.
     */
    testTimeout: 20_000,
  },
});
