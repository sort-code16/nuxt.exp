---
applyTo: "server/api/**/*.{js,ts}"
---

# Additional Server API Conventions

## Purpose

Adds endpoint workflow and policy guidance that complements the shared server API instructions.

## Endpoint Changes

- When asked to create or change an endpoint, modify only that endpoint's handler file. If the request seems to require changes elsewhere, ask first.
- Before creating or changing a route, inspect the closest endpoint, relevant helpers, and callers.
- For an existing route, preserve its URL, method, response shape, and error contract unless asked to change them. For a new route, follow the request and caller; do not assume a shared response envelope.

## Authorization and Errors

- Require `event.context.session` only for protected operations.
- Handle expected errors explicitly and do not expose internal details for unexpected failures.

## Framework Configuration

- Respect `nitro.ignore` in `nuxt.config.ts`; ignored files are not active endpoints or implementation examples.
