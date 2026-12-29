---
"@arphi/stylelint-config": major
---

Drops support for Stylelint v17.

This package now requires Stylelint v18.0.0 or higher. Stylelint v18 requires Node.js `^22.22.2`, `^24.15.0` or `>=26.0.0`, so check your Node.js version before upgrading.

The new [`value-no-invalid`](https://stylelint.io/user-guide/rules/value-no-invalid/) rule is now enabled by default. It takes over the checks for invalid values and math expressions from `declaration-property-value-no-unknown`. If you do not wish to use it, disable it in your project:

```diff
export default {
  extends: "@arphi/stylelint-config",
+  rules: {
+    "value-no-invalid": null
+  }
};
```

The `declaration-property-value-no-unknown` rule now also checks values that use custom properties. You may see new errors for declarations such as `top: var(--foo)` when `--foo` contains a color.

Stylelint has removed the `declaration-block-single-line-max-declarations` rule, and this configuration does the same. If you want to keep its behavior, install [`@stylistic/stylelint-plugin`](https://www.npmjs.com/package/@stylistic/stylelint-plugin) and configure its equivalent rule in your project:

```diff
export default {
  extends: "@arphi/stylelint-config",
+  plugins: ["@stylistic/stylelint-plugin"],
+  rules: {
+    "@stylistic/declaration-block-single-line-max-declarations": 1
+  }
};
```

Read more about v18 changes in the [Stylelint migration guide](https://stylelint.io/migration-guide/to-18/).
