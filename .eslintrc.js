// see: https://eslint.org/docs/user-guide/configuring
module.exports = {
	/**
	 * parse typescript files
	 * @package `npm i @typescript-eslint/parser`
	 * @see https://eslint.org/docs/user-guide/configuring#specifying-parser
	 */
	parser: '@typescript-eslint/parser',

	parserOptions: {
		ecmaVersion: 2021, // version of ECMAScript syntax
		sourceType: 'module', // modular code using `import` and `export`
	},

	// see: https://eslint.org/docs/user-guide/configuring#specifying-environments
	env: {
		/** recognize browser natives is okay */
		browser: true,
		/** recognize modular coding with import/export/require ... */
		node: true,
		/** recognize Promises and Stuff in Node */
		es6: true,
	},
	extends: [
		/**
		 * use recommended rules for .ts files
		 * @package `npm i @typescript-eslint/eslint-plugin,`
		 */
		'plugin:@typescript-eslint/recommended',
		/**
		 * use recommended rules for .js files
		 * @package `npm i eslint`
		 */
		'eslint:recommended',
	],
	rules: {

		/** javascript doesn't have return-types, so please don't spam in js files! */
		'@typescript-eslint/explicit-function-return-type': 'off',

		/** describing general functions or during test, using *any* is extremely helpful */
		'@typescript-eslint/no-explicit-any': 'off',

		'@typescript-eslint/no-use-before-define': 'off',
		/**
		 * - warn, when indentation is not done with 4 chars
		 * - indent switch cases once
		 * @see https://eslint.org/docs/rules/indent
		 */
		'indent': [ 'warn', "tab", { SwitchCase: 1 } ],
		/** enforce semicolon use */
		'semi': [ 'error', 'always' ],
		/** ignore unused variables, vscode greys them out anyway */
		'no-unused-vars': [ 'warn', { argsIgnorePattern: "^_" } ],
		'no-redeclare': 'warn',
		/** prevent assignments in conditional expressions, e.g. `if( x = 0 )` */
		'no-cond-assign': [ 'error', 'always' ],
		/** we want to log! */
		'no-console': 'off',
		/** always compare with exact compare `===` */
		'eqeqeq': 'warn',
		/** enabling declaration of variables to use them and later initialize/assign them */
		'prefer-const': [ 'warn', { ignoreReadBeforeAssign: true } ],

		/**
		 * STYLISTIC ISSUES
		 * @see https://eslint.org/docs/rules/#stylistic-issues
		 */
		'array-bracket-spacing': [ 'warn', 'always' ],
		'brace-style': [ 'warn', '1tbs', { allowSingleLine: true } ],
		// 'capitalized-comments': [ 'warn', 'never' ]
		'comma-dangle': [ 'warn', 'always-multiline' ],
		'comma-spacing': [ 'warn', { before: false, after: true } ],
		'comma-style': [ 'warn', 'last' ],
		'computed-property-spacing': [ 'warn', 'always' ],
		'consistent-this': [ 'warn', 'self' ],
		'eol-last': [ 'warn', 'always' ],
		'function-call-argument-newline': 'off', // [ 'warn', 'consistent' ],
		'func-call-spacing': [ 'warn', 'never' ],
		'function-paren-newline': [ 'warn', 'consistent' ],
		'key-spacing': [ 'warn', { beforeColon: false, mode: 'minimum' } ],
		'keyword-spacing': [ 'warn', { before: true, after: true, overrides: {
			if: { after: false }, for: { after: false },
			while: { after: false },
			switch: { after: false }, case: { after: false },
			try: { after: false }, catch: { after: false },
		} } ],
		'lines-around-comment': [ 'warn', { beforeBlockComment: false } ],
		'lines-between-class-members': [ 'off', 'always' ],
		'max-len': [ 'warn', { code: 90, ignoreComments: true } ],
		'no-multi-spaces': 'off',
		'quotes': 'off',
		'quote-props': [ 'warn', 'consistent-as-needed' ],
		'space-in-parens': [ 'warn', "always", { "exceptions": ["empty"] } ],
		'space-infix-ops': 'warn',
		'space-before-blocks': [ 'warn', 'always' ],
	},
};
