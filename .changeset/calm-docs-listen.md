---
"@arphi/eslint-config": patch
---

Fixes a crash in the JSDoc preset with `eslint-plugin-jsdoc` v65.6.3 and later.

ESLint stopped with `Cannot read properties of null (reading 'type')` when a file exported a function without a JSDoc comment. The missing comment is now reported by `jsdoc/require-jsdoc` as expected.
