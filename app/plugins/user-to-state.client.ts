/**
 * Hydrates user state once on client after SSR for cached routes defined in `nuxt.config.ts`.
 * NOTE: Avoid on pages after middleware that already calls `fetchUser()`.
 */
export default defineNuxtPlugin(async () => {
    const { public: { cachedRoutes } } = useRuntimeConfig();

    if (!cachedRoutes.includes(useRoute().path)) return;

    await useAuth().fetchUser();

    // Ensure the page came from SSR rather than an SPA fallback or `ssr: false` route
    /* if (useNuxtApp().payload.serverRendered) {
        await useAuth().fetchUser();
    } */
});
