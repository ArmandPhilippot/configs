declare type RuleModules = Record<string, import("eslint").Rule.RuleModule>;

declare module "eslint-plugin-no-only-tests" {
  const plugin: { rules: RuleModules };
  export = plugin;
}
