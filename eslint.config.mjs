// eslint.config.mjs
import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import globals from 'globals';
import prettierPlugin from 'eslint-plugin-prettier';

export default defineConfig([
    {
        files: ['**/*.{js,mjs,cjs}'],

        extends: [js.configs.recommended],
        languageOptions: {
            globals: globals.browser,
            parserOptions: { ecmaVersion: 12 },
        },
        plugins: {
            prettier: prettierPlugin,
        },
        rules: {
            'no-console': 'off',
            'prettier/prettier': 'error',
            'no-unused-vars': 'warn',
        },
    },
]);
