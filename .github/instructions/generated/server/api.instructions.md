---
applyTo: "server/api/**/*.{js,ts}"
---

# Server API Conventions

## Purpose

Defines evidence-backed conventions for `server/api` endpoints.

## Baseline Conventions

- **MUST** name route files with the HTTP method suffix (`.get` or `.post`) and default-export a `defineEventHandler`.
- **MUST** use 4-space indentation.
- **WHEN** validating request bodies with schemas, use `readValidatedBody(event, schema.safeParse)` and return 422 errors with `z.flattenError(...).fieldErrors`.
- **WHEN** catching repository failures, log `event.path` context and return a generic 500 response.

## Strip / Avoid

- **MUST STRIP / AVOID** the `password` field from authentication user records before returning them.

## Canonical Example

Source: `server/api/v1/auth/login.post.ts`

```ts
import { z } from 'zod';

export default defineEventHandler(async (event) => {
    const validatedBodyResult = await readValidatedBody(event, loginSchema.safeParse);

    if (!validatedBodyResult.success) {
        console.error(`[API error at ${event.path}]: `, z.prettifyError(validatedBodyResult.error));

        throw createError({
            status: 422, // 422 Unprocessable Entity
            statusText: 'Validation Error',
            message: 'Validation failed for the provided data.',
            data: z.flattenError(validatedBodyResult.error).fieldErrors,
        });
    }

    const { email, password } = validatedBodyResult.data;

    let user;

    try {
        user = await usersRepository.getUserByEmail(email);
    } catch (error) {
        console.error(`[Turso crash at ${event.path}]: `, error);

        throw createError({
            status: 500,
            statusText: 'Internal Server Error',
            message: 'An unexpected server error occurred.',
        });
    }

    if (!(user && verifyPassword(password, user.password))) {
        throw createError({
            status: 401,
            statusText: 'Unauthorized',
            message: 'Wrong credentials.',
        });
    }

    const { password: _, ...data } = user;

    setAuthCookie(event, {
        id: data.id,
        role: data.role,
    });

    return { data };
});
```
