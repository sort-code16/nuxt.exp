import { z } from 'zod';

export default defineEventHandler(async (event) => {
    if (!event.context.session) {
        throw createError({
            status: 401,
            statusText: 'Unauthorized',
            message: 'Wrong credentials.', // authentication is required
        });
    }

    const validatedBodyResult = await readValidatedBody(event, updateProfileSchema.safeParse);

    if (!validatedBodyResult.success) {
        throw createError({
            status: 422,
            statusText: 'Validation Error',
            message: 'Validation failed for the provided data.',
            data: z.flattenError(validatedBodyResult.error).fieldErrors,
        });
    }

    const { id } = event.context.session;
    const { email, username } = validatedBodyResult.data;

    if (email) {
        let isEmailTaken;

        try {
            isEmailTaken = await usersRepository.isUserExistByEmail(email);
        } catch (error) {
            console.error(`[Turso crash at ${event.path} (finding user by email)]: `, error);

            throw createError({
                status: 500,
                statusText: 'Internal Server Error',
                message: 'An unexpected server error occurred.',
            });
        }

        if (isEmailTaken) {
            throw createError({
                status: 422,
                statusText: 'Validation Error',
                message: 'Validation failed for the provided data.',
                data: { email: ['Please enter a different email address.'] },
            });
        }
    }

    let user;

    try {
        user = await usersRepository.updateUser(id, {
            ...(email && { email }),
            username,
            updatedAt: new Date(),
        });
    } catch (error) {
        console.error(`[Turso crash at ${event.path} (updating user by id)]: `, error);

        throw createError({
            status: 500,
            statusText: 'Internal Server Error',
            message: 'An unexpected server error occurred.',
        });
    }

    if (!user) {
        clearAuthCookie(event);

        throw createError({
            status: 404,
            statusText: 'Not Found',
            message: 'User not found.', // the authenticated account no longer exists
        });
    }

    const { password: _, ...data } = user;

    return { data };
});
