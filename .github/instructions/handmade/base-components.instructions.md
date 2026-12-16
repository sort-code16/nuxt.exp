---
applyTo: "app/components/base/*.vue"
---

# Additional Base Component Conventions

## Purpose

Defines guidance specific to base components that complements the shared base-component instructions.

## Flat Directory Conventions

- **WHEN** a Vue component is directly inside `app/components/base`, destructure props with defaults from `defineProps` and use tuple-valued call signatures for typed `defineEmits`.

## Accessibility

- **MUST** link hints, tooltips, and errors to unique IDs with `aria-describedby`; use appropriate ARIA roles and mark decorative indicators `aria-hidden="true"`.
- Preserve native HTML semantics and provide associated labels and accessible names.

## Strip / Avoid

- **MUST STRIP / AVOID** `withDefaults()` and utility CSS classes.

## Portability

- **MUST** include locally any browser-default reset styles a component depends on, regardless of project-wide resets, so it remains portable across projects.

## Consistency

- **MUST** check neighboring components before introducing a new API or styling pattern.
