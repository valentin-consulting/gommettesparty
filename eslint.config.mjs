import eslint from '@eslint/js'
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended'
import unusedImports from 'eslint-plugin-unused-imports'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'
import tseslint from 'typescript-eslint'

const reactHooksConfig = reactHooks.configs.flat.recommended
const reactRefreshConfig = reactRefresh.configs.vite

export default tseslint.config(
  {
    ignores: ['**/dist/**', '**/dist-types/**', '**/node_modules/**'],
  },
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    plugins: {
      'unused-imports': unusedImports,
    },
    rules: {
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': 'error',
    },
  },
  {
    files: ['workspace/back/**/*.ts'],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    files: [
      'workspace/front/vite.config.ts',
      'workspace/console/vite.config.ts',
    ],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    files: [
      'workspace/front/src/**/*.{ts,tsx}',
      'workspace/console/src/**/*.{ts,tsx}',
    ],
    languageOptions: {
      globals: globals.browser,
    },
    plugins: {
      ...reactHooksConfig.plugins,
      ...reactRefreshConfig.plugins,
    },
    rules: {
      ...reactHooksConfig.rules,
      ...reactRefreshConfig.rules,
    },
  },
  eslintPluginPrettierRecommended,
)
