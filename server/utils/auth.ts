import jwt from 'jsonwebtoken';
import type { H3Event } from 'h3';

export type JWTUserPayloadType = jwt.JwtPayload & SafeUserDatabaseType;

const TOKEN_COOKIE_NAME = 'access_token';

export function setAuthCookie(event: H3Event, user: SafeUserDatabaseType) {
    const { jwtSecret } = useRuntimeConfig();

    const token = jwt.sign(user, jwtSecret, { expiresIn: '3d' });

    setCookie(event, TOKEN_COOKIE_NAME, token, {
        httpOnly: true,
        secure: !import.meta.dev,
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 3, // 3 days
        path: '/',
    });
};

export function clearAuthCookie(event: H3Event) {
    deleteCookie(event, TOKEN_COOKIE_NAME);
};

export function getUserFromAuthCookie(event: H3Event) {
    const token = getCookie(event, TOKEN_COOKIE_NAME);

    if (!token) return null;

    try {
        const { jwtSecret } = useRuntimeConfig();

        return jwt.verify(token, jwtSecret) as JWTUserPayloadType;
    } catch {
        clearAuthCookie(event);

        return null;
    }
};
