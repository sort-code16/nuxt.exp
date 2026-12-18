---
name: add-lucide-icon-svg
disable-model-invocation: true

description: >-
  Retrieve, add, or update Lucide SVG icons in a project.
  Use when the user requests adding a Lucide icon by name,
  downloading an icon from lucide.dev, or adapting a Lucide
  SVG to project-specific conventions.

argument-hint: "[icon-name]"
---

## Workflow

1. **Inspect.** If the icon name is missing or ambiguous, ask the user to clarify. Read applicable repository guidance (`AGENTS.md`, `.github/copilot-instructions.md`, and matching `*.instructions.md` files) and inspect existing icons in `app/assets/icons/`. Follow instructions over examples. If no instructions apply, follow a consistent existing convention; if none exists, keep the official SVG markup unchanged. Ask the user if applicable instructions conflict and the conflict cannot be resolved.
2. **Retrieve.** Get the SVG from https://lucide.dev/icons/ or, if needed, the official repository at https://github.com/lucide-icons/lucide (`icons/<name>.svg`). If neither source can be reached, stop and report it; do not use unofficial sources or recreate the icon.
3. **Adapt and save.** Save to `app/assets/icons/`, using the project filename convention or, absent one, the official icon name in lowercase kebab-case with a `.svg` extension. Preserve the source `viewBox` and geometry; only apply changes required by instructions or a consistent convention.
4. **Protect existing files.** Inspect a same-name file before writing. Do not overwrite unless the user explicitly requested that update or replacement; otherwise ask first. Do not change unrelated files.
5. **Verify.** Confirm the output path and applicable conventions. Validate SVG/XML with an available validator and compare geometry with the source. If no instructions or consistent examples exist, confirm the markup was left unchanged. Report checks that could not be performed; do not claim they passed.

## Final response

Report the icon name, source, output path, transformations, and verification result; note any deviations or incomplete checks.
