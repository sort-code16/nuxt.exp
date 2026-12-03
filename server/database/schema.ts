import { sql } from 'drizzle-orm';
import { int, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { USER_ROLES } from '../../shared/types/users';

export const boardsTable = sqliteTable('boards', {
    id: int().primaryKey({ autoIncrement: true }),
    name: text().notNull(),
});

export const usersTable = sqliteTable('users', {
    id: int().primaryKey({ autoIncrement: true }),
    email: text().notNull().unique(),
    username: text().notNull(),
    password: text().notNull(),
    role: text({ enum: USER_ROLES }).notNull().default(USER_ROLES[3]),
    createdAt: int({ mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
    updatedAt: int({ mode: 'timestamp' }),
});
