"use strict";

const path = require("node:path");

const PASCAL_OR_CAMEL = /^[A-Za-z][A-Za-z0-9]*$/;

module.exports = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      badCase:
        "File name '{{name}}' must be PascalCase or camelCase, with no '-' or '_'. The rule can't tell a component from a module; CLAUDE.md says which to use.",
    },
  },
  create(context) {
    // The name before the first dot, so Foo.variants.ts and useFoo.test.ts check "Foo" and "useFoo".
    const name = path.basename(context.filename).split(".")[0];
    return {
      Program(node) {
        if (!PASCAL_OR_CAMEL.test(name)) {
          context.report({ node, messageId: "badCase", data: { name } });
        }
      },
    };
  },
};
