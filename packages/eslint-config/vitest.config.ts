import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    // Share one worker so that the plugins and TypeScript are only loaded once.
    isolate: false,
    maxWorkers: 1,
    /*
     * The first test of a file loads the ESLint plugins and starts TypeScript,
     * which can exceed the default timeout (5 seconds) on CI runners.
     */
    testTimeout: 20_000,
  },
});
