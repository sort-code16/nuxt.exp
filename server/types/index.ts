import type { JwtPayload } from 'jsonwebtoken';

export type SessionPayloadType = Pick<SafeUserDatabaseType, 'id' | 'role'>;
export type JWTPayloadType = JwtPayload & SessionPayloadType;
