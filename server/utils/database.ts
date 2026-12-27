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

// export type BoardDatabaseType = typeof tables.boardsTable.$inferSelect;

// TODO: Check why `typeof tables.usersTable.$inferSelect` returns `Date` type when TS is waiting `string`
export type UserDatabaseType = typeof tables.usersTable.$inferSelect;
export type SafeUserDatabaseType = Omit<UserDatabaseType, 'password'>;

// keep the shared 'SafeUserType' aligned with the database shape without exposing the password
const _checkSafeUserTypeConsistency: SafeUserDatabaseType extends SafeUserType
    ? SafeUserType extends SafeUserDatabaseType
        ? true
        : never
    : never = true;
