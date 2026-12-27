export const USER_ROLES = ['owner', 'moderator', 'author', 'guest'] as const;

export type UserRoleType = (typeof USER_ROLES)[number];

export interface SafeUserType {
    readonly id: number;
    readonly email: string;
    readonly username: string;
    readonly role: UserRoleType;
    readonly createdAt: string;
    readonly updatedAt: string | null;
}
