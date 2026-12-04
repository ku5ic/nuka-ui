"use strict";

// CLAUDE.md file size limits: over 200 lines needs an "Exceeds 200 lines:"
// comment at the top explaining why; over 300 lines is never allowed.
const SOFT_LIMIT = 200;
const HARD_LIMIT = 300;
const JUSTIFICATION = /^\s*Exceeds 200 lines:/;

module.exports = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      softLimit:
        "{{lines}} lines: over 200 needs a top comment starting 'Exceeds 200 lines:' that says why it can't be split. See CLAUDE.md.",
      hardLimit:
        "{{lines}} lines: over the 300-line hard limit. Split the file. See CLAUDE.md.",
    },
  },
  create(context) {
    return {
      Program(node) {
        const all = context.sourceCode.lines;
        // A trailing newline adds an empty last entry; wc -l doesn't count it.
        const lines = all.at(-1) === "" ? all.length - 1 : all.length;
        if (lines > HARD_LIMIT) {
          context.report({ node, messageId: "hardLimit", data: { lines } });
          return;
        }
        if (lines <= SOFT_LIMIT) return;
        const [first] = context.sourceCode.getAllComments();
        const justified =
          first != null &&
          first.loc.start.line <= 3 &&
          JUSTIFICATION.test(first.value);
        if (!justified) {
          context.report({ node, messageId: "softLimit", data: { lines } });
        }
      },
    };
  },
};
