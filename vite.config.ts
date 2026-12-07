import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import dts from "vite-plugin-dts";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DARK_THEME_RULE =
  /(?:\/\*[^*]*\*+(?:[^/*][^*]*\*+)*\/\s*)?\[data-theme="dark"\][^{]*\{[^}]*\}\s*/g;

const assetFileNames = (assetInfo: { names: string[] }) => {
  const name = assetInfo.names[0];
  if (name?.endsWith(".css")) return "bundle.css";
  return name ?? "asset";
};

const sharedOutputOptions = {
  assetFileNames,
  globals: {
    react: "React",
    "react-dom": "ReactDOM",
  },
};

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    dts({
      tsconfigPath: "./tsconfig.build.json",
      outDirs: ["dist"],
      entryRoot: "src",
    }),
    {
      name: "copy-styles",
      closeBundle() {
        mkdirSync(resolve(__dirname, "dist"), { recursive: true });

        let compiled = "";
        try {
          compiled = readFileSync(
            resolve(__dirname, "dist/bundle.css"),
            "utf-8",
          );
        } catch {
          // bundle.css may not exist in non-lib builds (e.g. Storybook)
        }

        const animations = readFileSync(
          resolve(__dirname, "src/styles/animations.css"),
          "utf-8",
        );

        const tokens = readFileSync(
          resolve(__dirname, "src/styles/tokens.css"),
          "utf-8",
        );
        writeFileSync(
          resolve(__dirname, "dist/styles.css"),
          ["/* @nuka-ui/core styles */", compiled, tokens, animations]
            .filter(Boolean)
            .join("\n\n"),
          "utf-8",
        );

        // Single-theme stylesheet: tokens.css without its dark-theme rules and their lead comments.
        const root = tokens.replace(DARK_THEME_RULE, "");
        writeFileSync(
          resolve(__dirname, "dist/styles-root.css"),
          ["/* @nuka-ui/core styles/root */", compiled, root, animations]
            .filter(Boolean)
            .join("\n\n"),
          "utf-8",
        );

        const theme = readFileSync(
          resolve(__dirname, "src/styles/theme.css"),
          "utf-8",
        );

        // sources.css resolves from src/styles/ but ships at dist/, which mirrors src/.
        const sources = readFileSync(
          resolve(__dirname, "src/styles/sources.css"),
          "utf-8",
        ).replaceAll('"../', '"./');

        writeFileSync(
          resolve(__dirname, "dist/tailwind.css"),
          [theme, sources].join("\n"),
          "utf-8",
        );
      },
    },
  ],
  resolve: {
    alias: {
      "@nuka": resolve(__dirname, "./src/"),
    },
  },
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, "src/index.ts"),
        styles: resolve(__dirname, "src/styles/bundle.css"),
      },
      name: "NukaUI",
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: [
        {
          format: "es",
          preserveModules: true,
          preserveModulesRoot: "src",
          entryFileNames: "[name].js",
          ...sharedOutputOptions,
        },
        {
          format: "cjs",
          preserveModules: true,
          preserveModulesRoot: "src",
          entryFileNames: "[name].cjs",
          ...sharedOutputOptions,
        },
      ],
    },
    cssCodeSplit: true,
    sourcemap: true,
  },
});
