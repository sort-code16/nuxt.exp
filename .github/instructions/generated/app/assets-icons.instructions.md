---
applyTo: "app/assets/icons/*.svg"
---

# Icons Conventions

## Purpose
Defines evidence-backed conventions for `app/assets/icons`.

## Baseline Conventions
- **MUST** use lowercase kebab-case `.svg` filenames describing the glyph (e.g. `arrow-left.svg`, `search-x.svg`).
- **MUST** use a single root `<svg>` with exactly: `xmlns="http://www.w3.org/2000/svg"`, `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- **MUST** draw stroke-only outlines on the 24x24 grid; inherit fill/stroke from the root and do not set them on child elements.
- **MUST** use only flat direct children (`path`, `circle`, `line`, `rect`) with no wrapper groups.
- **MUST** indent root attributes and children with 4 spaces, one element per line, self-closing tags as `<path ... />`; wrap only long `d` values onto continuation lines.

## Strip / Avoid
- **MUST STRIP / AVOID** `width`, `height`, `class`, `id`, `style`, `title`, ARIA attributes, comments, `<g>`, `<defs>`, `<use>`, and filled shapes.
- **MUST STRIP / AVOID** hardcoded colors; use `currentColor` via the root `stroke`.

## Canonical Example
Source: `app/assets/icons/chevron-down.svg`

```svg
<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
>
    <path d="m6 9 6 6 6-6" />
</svg>
```
