import { defineVitestConfig } from '@nuxt/test-utils/config';

export default defineVitestConfig({
    test: {
        environment: 'nuxt',

        include: [
            '{app,server,shared}/**/*.{test,spec}.{ts,js}',
        ],
    },
});
