---
"@arphi/eslint-config": major
---

Drops support for TypeScript v5.9.

This package now requires TypeScript v6. `@vitest/eslint-plugin`, used by the Tests preset, already requires it.

If you are using TypeScript v5.9, upgrade it before updating this package:

```sh
npm install --save-dev typescript@6
```
