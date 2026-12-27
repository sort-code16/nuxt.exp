<script setup lang="ts">
const route = useRoute();
const { user, logout } = useAuth();

const isLoginPage = computed(() => route.path === '/login');
const isProfilePage = computed(() => route.path === '/profile');
</script>

<template>
    <div class="app-auth-controls">
        <template v-if="user">
            <span class="nexp-me-2">
                Hi,
                <span v-if="isProfilePage">{{ user.username }}</span>
                <NuxtLink v-else to="/profile">{{ user.username }}</NuxtLink>
            </span>

            <BaseButton type="button" level="reject" @click="logout">
                <BaseIcon name="log-out" class="nexp-me-1" />
                <span>Log out</span>
            </BaseButton>
        </template>

        <NuxtLink
            v-else
            :to="isLoginPage ? '/register' : '/login'"
            custom
            v-slot="{ navigate }"
        >
            <BaseButton type="button" level="link" @click="navigate">
                {{ isLoginPage ? 'Register' : 'Log in' }}
            </BaseButton>
        </NuxtLink>
    </div>
</template>

<style scoped lang="scss">
@use '~/assets/scss/mixins' as m;

.app-auth-controls {
    @include m.nexp-link-base;
}
</style>
