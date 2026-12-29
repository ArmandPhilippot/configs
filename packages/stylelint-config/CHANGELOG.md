# @arphi/stylelint-config

## 3.0.0

### Major Changes

- ac16f89: Drops support for Stylelint v17.
  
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

## 2.0.1

### Patch Changes

- f36ae3e: Narrows the supported Stylelint range so a future major version isn't silently accepted.
  
  The `stylelint` requirement was `>=17.8.0` with no upper bound, so it also matched Stylelint 18+ even though this config has never been tested against it. It's now capped to `^17.8.0` (any 17.x).

## 2.0.0

### Major Changes

- 426ff33: Drops support for Stylelint v16.

  The minimal supported version of Stylelint is now v17.8.0, which was released on 2026-04-15.

  If you are using Stylelint v16, please upgrade to v17.8.0 or later. If you are unable to upgrade, you can continue using `@arphi/stylelint-config` by pinning the previous version in your `package.json`:

  ```json
  {
    "devDependencies": {
      "@arphi/stylelint-config": "1.0.4"
    }
  }
  ```

### Minor Changes

- 426ff33: Enables the [`selector-no-deprecated` rule](https://stylelint.io/user-guide/rules/selector-no-deprecated/), which disallows the use of deprecated selectors in CSS.

## 1.0.4

### Patch Changes

- 756f8e5: Adds support for Stylelint v17.

  No rules have been removed or added. If you're interested in the new `display-notation` rule added in v17, you must add it yourself in you configuration file.

  ```js
  /** @type {import('stylelint').Config} */
  export default {
    extends: ["@arphi/stylelint-config"],
    rules: {
      "display-notation": "full",
    },
  };
  ```

## 1.0.3

### Patch Changes

- 09ab7b0: Bumps `stylelint` from `>=16.25.0` to `>=16.26.1`.

## 1.0.2

### Patch Changes

- 17f5b79: This package is now published using [OIDC trusted publishing](https://docs.npmjs.com/trusted-publishers).

## 1.0.1

### Patch Changes

- 28dcc42: Bump dependencies.

## 1.0.0

### Major Changes

- abc9b14: Releases the first version of my shareable Stylelint configuration.
