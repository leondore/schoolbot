import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts", "test/**/*.test.ts"],
    // Evals make live calls and run by hand only, never under Vitest or in CI.
    exclude: ["evals/**", "**/*.eval.ts", "**/node_modules/**"],
    setupFiles: ["test/setup.ts"],
  },
});
