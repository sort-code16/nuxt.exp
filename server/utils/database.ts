import { drizzle } from 'drizzle-orm/libsql';
import * as schema from '#server/database/schema';

export const tables = schema;

let _db: ReturnType<typeof drizzle<typeof schema>> | null = null;

export function useDrizzle() {
    if (!_db) {
        const { databaseUrl, databaseToken } = useRuntimeConfig();

        // if (!databaseUrl) {
        //     throw new Error('`NUXT_DATABASE_URL` not found in .env');
        // }

        _db = drizzle({
            schema,
            casing: 'snake_case', // keep in sync with drizzle.config.ts
            connection: {
                url: databaseUrl,
                authToken: databaseToken,
            },
        });
    }

    return _db;
}
