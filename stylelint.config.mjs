import { configs, defineStylisticOverride } from '@stylistic/stylelint-plugin';

export default {
    extends: [
        'stylelint-config-standard-scss',
        '@stylistic/stylelint-plugin/recommended', // enables '@stylistic/stylelint-plugin' under the hood (no need to use the `plugins` property)
    ],

    overrides: [
        // Apply stylistic rules using the SCSS syntax namespace
        defineStylisticOverride({
            syntax: 'scss',
            files: ['**/*.{css,scss,vue}'],
            rules: {
                ...configs.recommendedRules,
                indentation: 4,
                'string-quotes': 'single',
                'number-leading-zero': 'never',
                'selector-list-comma-newline-after': 'always-multi-line',
                'block-opening-brace-newline-after': 'always-multi-line',
                'block-closing-brace-newline-before': 'always-multi-line',
                'block-opening-brace-space-after': 'always-single-line',
                'block-closing-brace-space-before': 'always-single-line',
                'declaration-colon-space-after': 'always-single-line',
                'declaration-block-trailing-semicolon': null,
                'declaration-block-single-line-max-declarations': null,
                'declaration-block-semicolon-newline-after': 'always-multi-line',
            },
        }),

        {
            files: ['**/*.vue'],
            customSyntax: 'postcss-html',
        },
    ],

    rules: {
        /**
         * Vue & CSS conventions
         */
        'selector-pseudo-class-no-unknown': [
            true,
            { ignorePseudoClasses: ['deep'] }, // 'slotted', 'global'
        ],

        'alpha-value-notation': 'number',
        'value-keyword-case': ['lower', { camelCaseSvgKeywords: true }],

        'custom-property-empty-line-before': [
            'always',
            {
                ignore: [
                    'after-comment',
                    'after-custom-property',
                    'first-nested',
                    'inside-single-line-block',
                ],
            },
        ],

        /**
         * SCSS conventions
         */
        'scss/double-slash-comment-empty-line-before': [
            'never',
            { ignore: ['between-comments', 'inside-block'] },
        ],

        /**
         * Stylistic overrides for inline `style="..."` and plain CSS `<style>` blocks
         */
        '@stylistic/indentation': 4,
        '@stylistic/declaration-block-trailing-semicolon': null,
        '@stylistic/declaration-block-single-line-max-declarations': null,
        '@stylistic/declaration-block-semicolon-newline-after': 'always-multi-line',
    },
};
