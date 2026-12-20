import { z } from 'zod';

export const updateProfileSchema = z.strictObject({
    email: registerSchema.shape.email.optional(),
    username: registerSchema.shape.username
        .unwrap()
        .min(1, 'Username cannot be empty.'),
});

export const deleteProfileSchema = z.strictObject({
    password: loginSchema.shape.password,
});

export type UpdateProfileSchemaType = z.infer<typeof updateProfileSchema>;
export type DeleteProfileSchemaType = z.infer<typeof deleteProfileSchema>;
