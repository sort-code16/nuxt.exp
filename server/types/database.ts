import type { Serialize } from 'nitropack/types';

export type UserDatabaseType = typeof tables.usersTable.$inferSelect;
export type SafeUserDatabaseType = Omit<UserDatabaseType, 'password'>;

// `Serialize` сonverts the type to its JSON-serialized form to match useFetch / $fetch responses (e.g., Date -> string)
type SerializedSafeUserDatabaseType = Serialize<SafeUserDatabaseType>;

// keep the shared 'SafeUserType' aligned with the database shape without exposing the password
const _checkSafeUserTypeConsistency: SerializedSafeUserDatabaseType extends SafeUserType
    ? SafeUserType extends SerializedSafeUserDatabaseType
        ? true
        : never
    : never = true;
