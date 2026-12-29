# @arphi/tsconfig

## 2.0.0

### Major Changes

- 67b62c0: Adds support for TypeScript v7 and drops support for TypeScript v5.9.
  
  This package now requires TypeScript v6 or v7. If you are using TypeScript v5.9, upgrade it before updating this package.
  
  The following options have been removed from the configuration:
  
  - `importsNotUsedAsValues`: TypeScript v7 no longer recognizes it and stopped with an `Unknown compiler option` error. The `verbatimModuleSyntax` option, which was already enabled, replaces it.
  - `allowSyntheticDefaultImports`, `alwaysStrict` and `esModuleInterop`: these options are deprecated, and TypeScript v6 and v7 already enable the same behavior by default.
  
  If you are already using TypeScript v6, no action is required.

## 1.0.2

### Patch Changes

- f36ae3e: Declares a peer requirement.
  
  Previously, installing this package would silently assume any version instead of enforcing the peer requirement. Now, it requires `typescript` to be `^5.9.0 || ^6.0.0`.
  
  The config itself hasn't changed. This just lets package managers warn you if your installed TypeScript falls outside the range this config has actually been verified against.

## 1.0.1

### Patch Changes

- 17f5b79: This package is now published using [OIDC trusted publishing](https://docs.npmjs.com/trusted-publishers).

## 1.0.0

### Major Changes

- 16285ce: Releases the first version of my shareable Typescript configuration.
