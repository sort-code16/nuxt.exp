import { FetchError } from 'ofetch';

export default function useAuth() {
    const { danger } = useNotifications();

    const user = useState<SafeUserType | null>('auth:user', () => null);
    const loading = useState<boolean>('auth:loading', () => false);

    function clearUser() {
        user.value = null;
    }

    const fetchUserSSR = async () => {
        // Use `useFetch` instead of `$fetch` so client cookies are automatically forwarded during SSR
        const { data, error } = await useFetch('/api/v1/auth/me');

        if (error.value) {
            console.error('Error while getting data: ', error.value);
            clearUser();

            return;
        }

        user.value = data.value;
    };

    // NOTE: For client side updates only
    const fetchUser = async (strictCookieForwarding = false) => {
        // if (user.value) return;

        loading.value = true;

        try {
            user.value = await $fetch('/api/v1/auth/me', {
                // ...(strictCookieForwarding && { headers: useRequestHeaders(['cookie']) } as object | false || {}),
                ...(strictCookieForwarding
                    ? { headers: useRequestHeaders(['cookie']) }
                    : {}
                ),
            });
        } catch (e) {
            if (e instanceof FetchError) {
                if (import.meta.client) { // prevent double execution on hard reload, as this is called in both middleware and plugin
                    danger(
                        e.data?.message || e.message || 'An unexpected error occurred',
                        e.status ? `Error ${e.status}` : '',
                    );
                }
            }

            console.error('Error while getting data: ', e);
            clearUser();
        } finally {
            loading.value = false;
        }
    };

    const login = async (credentials: LoginSchemaType) => {
        const response = await $fetch('/api/v1/auth/login', {
            method: 'POST',
            body: credentials,
        });

        user.value = response.data;

        return response;
    };

    const register = async (credentials: RegisterSchemaType) => {
        const response = await $fetch('/api/v1/auth/register', {
            method: 'POST',
            body: credentials,
        });

        // user.value = response.data;

        return response;
    };

    const logout = async () => {
        await $fetch('/api/v1/auth/logout', { method: 'POST' });

        clearUser();

        return navigateTo('/login'); // , { replace: true }
    };

    return {
        user,
        loading,
        isLoggedIn: computed(() => !!user.value),

        fetchUserSSR,
        fetchUser,
        login,
        register,
        logout,
    };
};
