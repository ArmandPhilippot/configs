---
"@arphi/eslint-config": patch
---

Updates the ESLint plugins and parsers to their latest versions.

`eslint-plugin-unicorn` no longer enables the following rules in the preset used by this configuration:

- [`unicorn/no-async-promise-finally`](https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-async-promise-finally.md)
- [`unicorn/no-top-level-side-effects`](https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-top-level-side-effects.md)

If you want to keep them, enable them in your configuration:

```diff
import arphi from "@arphi/eslint-config";

export default arphi({
  overrides: {
    unicorn: {
+      "unicorn/no-async-promise-finally": "error",
+      "unicorn/no-top-level-side-effects": "error",
    },
  },
});
```
