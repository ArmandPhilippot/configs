---
"@arphi/stylelint-config": major
---

Upgrades Stylelint to `18.3.0`.

This package now requires `18.3.0` or higher.

The new [`value-no-invalid`](https://stylelint.io/user-guide/rules/value-no-invalid/) rule is now enabled by default. If you do not whish to use it, disable it in your project:

```diff
export default {
  extends: "@arphi/stylelint-config",
+  rules: {
+    "value-no-invalid": false
+  }
};
```

Stylelint has removed the `declaration-block-single-line-max-declarations` rule, and this configuration does the same. If you were relying on it and want to keep its behavior, you must install [`@stylistic/stylelint-plugin`](https://www.npmjs.com/package/@stylistic/stylelint-plugin) and configured the `@stylistic/declaration-block-single-line-max-declarations` rule in your project:

```diff
export default {
  extends: "@arphi/stylelint-config",
+  rules: {
+    "@stylistic/declaration-block-single-line-max-declarations": 1
+  }
};
```

Read more about v18 changes in the [Stylelint migration guide](https://stylelint.io/migration-guide/to-18/).
