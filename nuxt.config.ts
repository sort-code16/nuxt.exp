const routeRules = {
    '/': { swr: true }, // 3600 (1 hour)
    '/dialogs': { swr: true },
    '/projects': { swr: true },

    '/api/v1/projects': { swr: 120 }, // shorthand for `{ cache: { swr: true, maxAge: 60 } }` (2 minutes)
    // '/about': { isr: 600 },
    // '/dashboard': { ssr: false },
};

const cachedRoutes = Object.entries(routeRules)
    .filter(([path, rule]) => {
        // ignore API routes, as `user-to-state.client` plugin targets page routes
        if (path.startsWith('/api/')) return false;

        return Boolean(
            rule
            && typeof rule === 'object'
            && ('swr' in rule || 'isr' in rule || 'cache' in rule),
        );
    })
    .map(([path]) => path);

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    modules: [
        '@nuxtjs/stylelint-module',
        '@nuxt/eslint',
        '@nuxt/test-utils/module',
    ],

    $development: {
        app: {
            head: {
                templateParams: {
                    env: '[DEV]',
                },
            },
        },
    },

    devtools: { enabled: true },

    app: {
        head: {
            templateParams: {
                env: '',
                siteName: 'nuxt.exp',
                separator: '-',
            },

            link: [
                { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
                { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },

                {
                    rel: 'stylesheet',
                    href: 'https://fonts.googleapis.com/css2?family=Tourney:ital,wght@0,100..900;1,100..900&display=swap',
                },
            ],
        },
    },

    css: [
        '~/assets/css/reset.css',
        '~/assets/scss/main.scss',
    ],

    runtimeConfig: {
        // only server
        databaseUrl: '', // can be overridden by NUXT_DATABASE_URL environment variable
        databaseToken: '',
        jwtSecret: '',

        // server & client
        public: {
            supportAddress: '',
            formSubmitLink: '',

            cachedRoutes,
        },
    },

    ignore: [
        'app/pages/**/components/**/*.vue',
        '{app,shared}/**/*.{test,spec}.{ts,js}',
    ],

    routeRules,

    devServer: {
        // host: '0.0.0.0',
        port: 3000,
    },

    compatibilityDate: '2025-07-15',

    nitro: {
        experimental: {
            websocket: true,
        },

        ignore: [
            '**/_*',
            '**/_*/**',
            '**/*.{test,spec}.{ts,js}',
        ],
    },

    eslint: {
        config: {
            stylistic: true,
        },
    },

    stylelint: {
        lintOnStart: false,
    },
});
