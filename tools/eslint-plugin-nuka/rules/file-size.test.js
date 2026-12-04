"use strict";

const { describe, it } = require("node:test");
const { RuleTester } = require("eslint");
const tsParser = require("@typescript-eslint/parser");
const rule = require("./file-size");

RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

const ruleTester = new RuleTester({
  languageOptions: {
    parser: tsParser,
    parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  },
});

const FILE = "src/components/Foo/Foo.tsx";
const lines = (n) => Array.from({ length: n }, (_, i) => `const v${i} = ${i};`);

ruleTester.run("file-size", rule, {
  valid: [
    { name: "200 lines, no comment", filename: FILE, code: lines(200).join("\n") },
    {
      name: "200 lines ending in a newline",
      filename: FILE,
      code: lines(200).join("\n") + "\n",
    },
    {
      name: "250 lines with the Exceeds comment",
      filename: FILE,
      code: ["// Exceeds 200 lines: one component and its handlers.", ...lines(249)].join("\n"),
    },
    {
      name: "Exceeds comment after the use client directive",
      filename: FILE,
      code: ['"use client";', "// Exceeds 200 lines: reason.", ...lines(248)].join("\n"),
    },
  ],
  invalid: [
    {
      name: "201 lines without the comment",
      filename: FILE,
      code: lines(201).join("\n"),
      errors: [{ messageId: "softLimit" }],
    },
    {
      name: "301 lines, even with the comment",
      filename: FILE,
      code: ["// Exceeds 200 lines: reason.", ...lines(300)].join("\n"),
      errors: [{ messageId: "hardLimit" }],
    },
  ],
});
