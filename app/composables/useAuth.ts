import { FetchError } from 'ofetch';

export default function useAuth() {
    const { danger } = useNotifications();

    const user = useState<SafeUserType | null>('auth:user', () => null);
    const loading = useState<boolean>('auth:loading', () => false);

    const updateUser = (data: SafeUserType | null) => user.value = data;

    const fetchUser = async () => {
        loading.value = true;

        try {
            // `useRequestFetch()` forwards client cookies on SSR; behaves like regular `$fetch` on the client
            user.value = await useRequestFetch()('/api/v1/auth/me');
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

            updateUser(null);
        } finally {
            loading.value = false;
        }
    };

    const login = async (credentials: LoginSchemaType) => {
        const response = await $fetch('/api/v1/auth/login', {
            method: 'POST',
            body: credentials,
        });

        updateUser(response.data);

        return response;
    };

    const register = async (credentials: RegisterSchemaType) => {
        const response = await $fetch('/api/v1/auth/register', {
            method: 'POST',
            body: credentials,
        });

        return response;
    };

    const logout = async () => {
        await $fetch('/api/v1/auth/logout', { method: 'POST' });

        updateUser(null);

        return navigateTo('/login'); // , { replace: true }
    };

    return {
        user: readonly(user),
        loading: readonly(loading),
        isLoggedIn: computed(() => !!user.value),

        updateUser,
        fetchUser,
        login,
        register,
        logout,
    };
};
