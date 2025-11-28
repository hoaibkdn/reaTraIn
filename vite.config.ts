import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ command, mode }) => {
  const isTest = command === "serve" && mode === "test" || process.env.VITEST;
  
  return {
    plugins: [
      tailwindcss(),
      // Only apply React Router plugin when not running tests
      ...(isTest ? [] : [reactRouter()]),
      tsconfigPaths(),
    ],
    test: {
      globals: true,
      environment: "jsdom",
      setupFiles: "./test-setup.ts",
      // Exclude test files from being processed by other plugins
      include: ["**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
      coverage: {
        provider: "v8",
        reporter: ["text", "json", "html"],
        exclude: [
          "node_modules/",
          "test-setup.ts",
          "**/*.config.*",
          "**/*.d.ts",
          "**/routes/**",
          "build/",
          ".react-router/",
        ],
      },
    },
  };
});
