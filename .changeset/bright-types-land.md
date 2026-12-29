---
"@arphi/tsconfig": major
---

Adds support for TypeScript v7 and drops support for TypeScript v5.9.

This package now requires TypeScript v6 or v7. If you are using TypeScript v5.9, upgrade it before updating this package.

The following options have been removed from the configuration:

- `importsNotUsedAsValues`: TypeScript v7 no longer recognizes it and stopped with an `Unknown compiler option` error. The `verbatimModuleSyntax` option, which was already enabled, replaces it.
- `allowSyntheticDefaultImports`, `alwaysStrict` and `esModuleInterop`: these options are deprecated, and TypeScript v6 and v7 already enable the same behavior by default.

If you are already using TypeScript v6, no action is required.
