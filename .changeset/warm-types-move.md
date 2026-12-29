---
"@arphi/eslint-config": major
---

Drops support for TypeScript v5.9.

This package now requires TypeScript v6. `@vitest/eslint-plugin`, used by the Tests preset, already requires it.

If you are using TypeScript v5.9, upgrade it before updating this package:

```sh
npm install --save-dev typescript@6
```

TypeScript v7 is not supported on its own yet, because `typescript-eslint` still needs TypeScript v6. If you want to type-check your project with TypeScript v7, install both versions side by side:

```sh
npm install --save-dev typescript@6 @typescript/native@npm:typescript@7
```
