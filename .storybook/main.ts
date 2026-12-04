import { resolve } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import type { StorybookConfig } from "@storybook/react-vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const LIB_BUILD_PLUGINS = new Set(["unplugin-dts", "copy-styles"]);

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: [
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-themes",
    "@storybook/addon-vitest"
  ],
  framework: "@storybook/react-vite",
  async viteFinal(config) {
    config.resolve ??= {};
    config.resolve.alias = {
      ...config.resolve.alias,
      "@nuka": resolve(__dirname, "../src"),
    };
    // These write the library's dist/; under Storybook's resolution the .d.ts imports become pnpm store paths.
    config.plugins = config.plugins
      ?.flat(Infinity)
      .filter(
        (plugin) =>
          !(plugin && "name" in plugin && LIB_BUILD_PLUGINS.has(plugin.name)),
      );
    return config;
  },
};

export default config;
