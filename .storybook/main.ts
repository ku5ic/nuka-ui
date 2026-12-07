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
    "@storybook/addon-vitest",
  ],
  framework: "@storybook/react-vite",
  async viteFinal(config) {
    config.resolve ??= {};
    config.resolve.alias = {
      ...config.resolve.alias,
      "@nuka": resolve(__dirname, "../src"),
    };
    // These write the library's dist/; under Storybook's resolution the .d.ts imports become pnpm store paths.
    const plugins = config.plugins?.flat(Infinity) ?? [];
    const isLibBuildPlugin = (plugin: (typeof plugins)[number]) =>
      Boolean(plugin && "name" in plugin && LIB_BUILD_PLUGINS.has(plugin.name));
    const dropped = new Set(
      plugins
        .filter(isLibBuildPlugin)
        .map((plugin) => plugin && "name" in plugin && plugin.name),
    );
    // Storybook's Vitest plugin passes a config without vite.config.ts, so none
    // found is fine; one without the other means a plugin was renamed.
    if (dropped.size > 0 && dropped.size < LIB_BUILD_PLUGINS.size) {
      throw new Error(
        `[storybook] expected to drop the ${[...LIB_BUILD_PLUGINS].join(" and ")} Vite plugins, found only ${[...dropped].join(", ")}; a renamed plugin would let Storybook rewrite dist/.`,
      );
    }
    config.plugins = plugins.filter((plugin) => !isLibBuildPlugin(plugin));
    return config;
  },
};

export default config;
