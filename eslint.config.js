const { defineConfig } = require('eslint/config');
const expo = require('eslint-config-expo/flat');
const prettier = require('eslint-config-prettier');
const native = require('eslint-plugin-react-native');

module.exports = defineConfig([
  expo,
  prettier,
  { ignores: ['dist/**', '.expo/**', '.qa/**'] },
  {
    files: ['**/*.tsx'],
    plugins: { 'react-native': native },
    rules: {
      'react-native/no-raw-text': ['error', { skip: ['AppText'] }],
      'react-native/no-inline-styles': 'error',
      'react-native/no-color-literals': 'error',
    },
  },
]);
