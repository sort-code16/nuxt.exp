import type { JwtPayload } from 'jsonwebtoken';

export type SessionPayloadType = Pick<SafeUserType, 'id' | 'role'>;
export type JWTPayloadType = JwtPayload & SessionPayloadType;
