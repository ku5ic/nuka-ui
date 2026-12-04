"use strict";

const requireUseClient = require("./rules/require-use-client");
const noSubTouchTargetSizes = require("./rules/no-sub-touch-target-sizes");
const filenameCase = require("./rules/filename-case");
const fileSize = require("./rules/file-size");

module.exports = {
  rules: {
    "require-use-client": requireUseClient,
    "no-sub-touch-target-sizes": noSubTouchTargetSizes,
    "filename-case": filenameCase,
    "file-size": fileSize,
  },
};
