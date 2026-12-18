import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    out: './server/database/migrations',
    schema: './server/database/schema.ts',
    dialect: 'turso',
    casing: 'snake_case',
    dbCredentials: {
        url: process.env.DATABASE_URL!,
        authToken: process.env.DATABASE_TOKEN,
    },
});
