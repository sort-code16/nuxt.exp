<template>
    <footer class="app-footer">
        <span class="app-footer__copyright">
            &copy; 2026 nuxt.exp
        </span>

        <AppAuthControls />
    </footer>
</template>

<style scoped lang="scss">
.app-footer {
    border-top: 4px solid #000;
    padding: 12px 24px;
    flex: 0 0 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
}
</style>
