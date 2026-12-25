import js from '@eslint/js';
import globals from 'globals';

export default [
	js.configs.recommended,
	{
		files: ['template/pandora.js'],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'script',
			globals: globals.browser
		},
		rules: {
			'no-unused-vars': 'error',
			'no-empty': ['error', { allowEmptyCatch: true }]
		}
	},
	{
		files: ['scripts/*.mjs'],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: globals.node
		}
	}
];
