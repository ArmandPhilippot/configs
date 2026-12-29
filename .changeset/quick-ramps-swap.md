---
"@arphi/eslint-config": major
---

Replaces `eslint-plugin-jsx-a11y` with [`eslint-plugin-jsx-a11y-x`](https://github.com/eslint-community/eslint-plugin-jsx-a11y-x) in the Astro and React presets.

The new plugin is a maintained fork with fewer dependencies and official support for ESLint 10. If you don't use the Astro or React preset, no action is required.

If you use one of these presets, replace the plugin in your project:

```sh
npm uninstall eslint-plugin-jsx-a11y
npm install --save-dev eslint-plugin-jsx-a11y-x
```

The Astro preset now also requires `eslint-plugin-astro` v3.2.0 or higher.

The rules are now prefixed with `jsx-a11y-x/` instead of `jsx-a11y/`. Update the prefix in your overrides, in your `eslint-disable` comments and in the `settings` of your ESLint configuration:

```diff
import arphi from "@arphi/eslint-config";

export default arphi({
  react: true,
  overrides: {
    react: {
-      "jsx-a11y/no-autofocus": "off",
+      "jsx-a11y-x/no-autofocus": "off",
    },
  },
});
```

If you silenced the ESLint 10 peer dependency warning for `eslint-plugin-jsx-a11y` in your package manager configuration, you can remove that workaround.
