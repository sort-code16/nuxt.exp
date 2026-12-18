---
name: directory-convention-extraction
description: Recursively analyze a directory and optional contrast file; return evidence-based findings and final instruction content.
argument-hint: "[directory-path] [contrast-file-path]"
---

# Directory Convention Extraction

Analyze the target recursively and prepare findings plus final instruction content. After explicit user approval, save only the generated instruction file at the derived output path; never modify analyzed source files or unrelated files.

## Input and Scope

- Require `directory-path`; accept an optional `contrast-file-path`.
- If given only a candidate file, use its parent as target and the file as contrast. Do not inspect outside the target except that explicit contrast and the generated output path when checking for an existing instruction.
- Analyze all relevant files recursively; do not sample.
- Include nested directories, `index` files, tests/specs, and metadata when relevant. Exclude only clear dependency directories, build output, and generated artifacts by default; report excluded paths/groups and reasons.
- Read all baseline and contrast files when possible. Report unreadable or context-limited files; never claim full coverage when analysis is partial.
- Group evidence by applicable file type/role and subtree. Do not infer rules from framework defaults or generic best practices.

## Evidence and Contrast

Assess frequency only among applicable files; report count and denominator.
Mark scope separately as **target-wide** or **subtree-specific**:

- **Strong**: at least 90%, supported by 3+ independent files.
- **Common**: repeated in 2+ files but below the Strong threshold.
- **Exception**: deviation from a supported pattern; do not generalize.
- **Insufficient**: fewer than 2 examples or unclear applicability; do not encode as a rule.

For contrast, distinguish baseline rules missing from the candidate, candidate-only patterns, conflicts, and legitimate file/subtree differences.

Do not promote exceptions or candidate-only patterns into rules.

## Instruction Output

Return two separate outputs:

1. **Analysis report for the chat only:** file counts by subtree/extension; findings with evidence, strength, and scope; contrast results; exclusions or unreadable files and reasons; confidence limits; and proposed output path. Do not copy this analysis metadata into the instruction file.
2. **Final instruction content:** under 80 lines, containing only actionable, reusable conventions, necessary scope-specific exceptions, and the `Canonical Example`. Do not include file counts, evidence denominators, confidence ratings, or analysis methodology.

Always include `Canonical Example` from an actual baseline file, with its repository-relative source path. Use the smallest useful excerpt by default; when the user explicitly requests a complete file example, include the full source file without omitting blocks or content. Do not invent or silently combine patterns. If evidence cannot support an example, retain the section and state that no canonical example can be extracted.

Set `applyTo` to match the analyzed file depth. For a flat target with no nested directories, use a direct-child glob such as `app/assets/icons/*.svg`. Use a recursive glob such as `app/components/base/**/*.vue` only when applicable files are nested below the target.

## Approval and Saving

- Derive the output path as `.github/instructions/generated/<first-segment>/<remaining-segments-kebab>.instructions.md`.
- Example: `app/assets/icons` -> `.github/instructions/generated/app/assets-icons.instructions.md`.
- Before writing, inspect any existing instruction at that generated path. Present the complete proposed content or diff and request explicit approval; analysis or preview requests are not approval.
- After approval, create the parent directory if needed and create/update only that generated instruction file. Do not modify the analyzed baseline, source files, or unrelated instructions.

Use this structure:

````markdown
---
applyTo: "<repository-relative glob matching the analyzed files>"
---

# <Directory Name> Conventions

## Purpose
Defines evidence-backed conventions for `<directory>`.

## Baseline Conventions
- **MUST** <supported convention>

## Strip / Avoid
- **MUST STRIP / AVOID** <supported deviation>
- **WHEN** <condition>, <exception>

## Canonical Example
Source: `<repository-relative/source-file>`

```<language>
<representative excerpt, or complete source file when requested>
```
````

