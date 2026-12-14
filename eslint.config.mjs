import js from '@eslint/js';
import prettier from 'eslint-plugin-prettier';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['node_modules', 'dist', 'coverage', 'reports', '.stryker-tmp'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    plugins: { prettier },
    rules: {
      'no-console': 'error',
      'no-restricted-globals': 'error',
      '@typescript-eslint/explicit-function-return-type': 'error',
      'prettier/prettier': ['error', { singleQuote: true, printWidth: 120, semi: true }],
    },
  },
);
