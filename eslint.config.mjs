import hooks from 'eslint-plugin-react-hooks';

export default [
  { ignores: ['node_modules/**', 'static/global-page/dist/**', 'coverage/**'] },
  {
    files: ['**/*.{js,jsx,mjs}'],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { 'react-hooks': hooks },
    rules: {
      // Core ESLint does not track JSX tag references. Allow PascalCase component
      // bindings; hooks rules still validate React call order and dependencies.
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^[A-Z]' }],
      'no-console': 'error', 'no-eval': 'error', 'no-implied-eval': 'error',
      'no-restricted-syntax': ['error', {
        selector: 'JSXAttribute[name.name="dangerouslySetInnerHTML"]',
        message: 'Render untrusted content as text, never raw HTML.',
      }],
      'react-hooks/rules-of-hooks': 'error', 'react-hooks/exhaustive-deps': 'error',
    },
  },
];
