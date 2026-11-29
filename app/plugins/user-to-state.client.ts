/**
 * Hydrates user state once on client after SSR for cached routes defined in `nuxt.config.ts`
 */
export default defineNuxtPlugin(async () => {
    const cachedPaths = ['/'];

    if (!cachedPaths.includes(useRoute().path)) return;

    // Ensure the page came from SSR rather than an SPA fallback or `ssr: false` route
    if (useNuxtApp().payload.serverRendered) {
        await useAuth().fetchUser();
    }
});
