module.exports = {
  root: true,
  ignorePatterns: ['**/dist/**', '**/.rspack/**'],
  overrides: [
    {
      files: ['apps/api/**/*.ts'],
      extends: ['./packages/eslint-config/node.cjs'],
      parserOptions: {
        tsconfigRootDir: __dirname,
        project: ['./apps/api/tsconfig.json'],
      },
    },
    {
      files: ['apps/extension/**/*.{ts,tsx}', 'apps/extension/rspack.config.ts'],
      extends: ['./packages/eslint-config/react.cjs'],
      parserOptions: {
        tsconfigRootDir: __dirname,
        project: ['./apps/extension/tsconfig.json'],
      },
    },
    {
      files: ['packages/shared/**/*.ts'],
      extends: ['./packages/eslint-config/base.cjs'],
      parserOptions: {
        tsconfigRootDir: __dirname,
        project: ['./packages/shared/tsconfig.json'],
      },
    },
  ],
};

