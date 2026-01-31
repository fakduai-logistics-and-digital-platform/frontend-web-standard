module.exports = {
  plugins: [
    'regex',
  ],
  extends: [
    '@antfu/eslint-config-vue',
  ],
  rules: {
    'no-console': 'off',
    'no-debugger': 'off',
  },
  overrides: [
    {
      files: ['*.vue'],
      rules: {
        'valid-appcardcode-code-prop': 'error',
        'valid-appcardcode-demo-sfc': 'error',
      },
    },
  ],
}
