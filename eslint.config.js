import globals from 'globals';
import lit from 'eslint-plugin-lit';
import prettier from 'eslint-config-prettier';

export default [
  {
    // 1. Configuración de archivos y entorno
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser, // Esto sustituye a env: { browser: true }
        ...globals.es2021,
      },
    },
    // 2. Plugins y reglas
    plugins: {
      lit,
    },
    rules: {
      ...lit.configs.recommended.rules,
      'no-unused-vars': 'warn',
    },
  },
  // 3. Prettier siempre al final para evitar conflictos
  prettier,
];
