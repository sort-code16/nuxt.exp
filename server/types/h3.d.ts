declare module 'h3' {
    interface H3EventContext {
        session?: JWTPayloadType | null;
    }
}

export {};
