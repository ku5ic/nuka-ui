"use strict";

const { describe, it } = require("node:test");
const { RuleTester } = require("eslint");
const tsParser = require("@typescript-eslint/parser");
const rule = require("./filename-case");

RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

const ruleTester = new RuleTester({
  languageOptions: {
    parser: tsParser,
    parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  },
});

const CODE = "export const x = 1;";

ruleTester.run("filename-case", rule, {
  valid: [
    { name: "PascalCase component", filename: "src/components/Foo/Foo.tsx", code: CODE },
    { name: "PascalCase with dotted suffix", filename: "src/components/Foo/Foo.variants.ts", code: CODE },
    { name: "camelCase hook", filename: "src/hooks/useFoo.ts", code: CODE },
    { name: "camelCase test", filename: "src/hooks/useFoo.test.ts", code: CODE },
    { name: "single lowercase word", filename: "src/utils/cn.ts", code: CODE },
    { name: "declaration file", filename: "src/testTypes.d.ts", code: CODE },
  ],
  invalid: [
    {
      name: "kebab-case hook",
      filename: "src/hooks/use-foo.ts",
      code: CODE,
      errors: [{ messageId: "badCase", data: { name: "use-foo" } }],
    },
    {
      name: "kebab-case test",
      filename: "tests/dist/public-api.test.ts",
      code: CODE,
      errors: [{ messageId: "badCase", data: { name: "public-api" } }],
    },
    {
      name: "leading underscore",
      filename: "src/utils/_tailwind-safelist.ts",
      code: CODE,
      errors: [{ messageId: "badCase", data: { name: "_tailwind-safelist" } }],
    },
    {
      name: "snake_case",
      filename: "src/utils/foo_bar.ts",
      code: CODE,
      errors: [{ messageId: "badCase", data: { name: "foo_bar" } }],
    },
  ],
});
