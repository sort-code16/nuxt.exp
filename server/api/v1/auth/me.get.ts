export default defineEventHandler(async (event) => {
    if (!event.context.session) return null;

    const { id } = event.context.session;

    let user;

    try {
        user = await usersRepository.getUserById(id);
    } catch (error) {
        console.error(`[Turso crash at ${event.path}]: `, error);

        throw createError({
            status: 500,
            statusText: 'Internal Server Error',
            message: 'An unexpected server error occurred.',
        });
    }

    if (!user) {
        clearAuthCookie(event);

        return null;
    }

    const { password: _, ...data } = user;

    return data;
});
