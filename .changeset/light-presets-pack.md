---
"@arphi/eslint-config": major
---

Makes the plugins of the React and Tests presets optional.

`@eslint-react/eslint-plugin` and `@vitest/eslint-plugin` are no longer installed with this package. This makes the installation lighter for projects that don't use these presets.

If you use the React preset, install its plugins:

```sh
npm install --save-dev @eslint-react/eslint-plugin eslint-plugin-jsx-a11y-x
```

If you use the Tests preset, install its plugins:

```sh
npm install --save-dev @vitest/eslint-plugin eslint-plugin-no-only-tests
```
