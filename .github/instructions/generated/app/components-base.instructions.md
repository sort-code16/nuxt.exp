---
applyTo: "app/components/base/**/*.vue"
---

# Base Components Conventions

## Purpose
Defines evidence-backed conventions for `app/components/base`.

## Baseline Conventions
- **MUST** use PascalCase filenames without a `Base` prefix.
- **WHEN** adding or updating components, prefer `<script setup lang="ts">` with an `I<Name>Props` interface; type emitted events with an `I<Name>Emits` interface.
- **MUST** order SFC blocks as script, template, then `<style scoped lang="scss">`, using 4-space indentation.
- **MUST** prefix root classes with `nexp-` and use nested BEM selectors in scoped SCSS.
- **WHEN** wrapping native controls, disable attribute inheritance, forward attributes, preserve caller IDs, and merge `aria-describedby` IDs.
- **WHEN** composing base components, use the `Base` prefix.

## Strip / Avoid
- **WHEN** modifying `ConfirmationDialog.vue` or `Dialog.vue`, do not copy their untyped legacy prop patterns.

## Canonical Example
Source: `app/components/base/FieldValidationWrapper.vue`

```vue
<script setup lang="ts">
interface IFieldValidationWrapperProps {
    error?: string;
}

defineProps<IFieldValidationWrapperProps>();

const errorMessageID = useId();
</script>

<template>
    <div class="nexp-field-validation-wrapper">
        <slot :describedBy="error ? errorMessageID : undefined" />

        <p
            v-if="error"
            :id="errorMessageID"
            class="nexp-field-validation-wrapper__error-message"
            role="alert"
        >
            {{ error }}
        </p>
    </div>
</template>

<style scoped lang="scss">
.nexp-field-validation-wrapper {
    &__error-message {
        margin-top: 8px;
        line-height: 1.2;
        font-size: 12px;
        color: #f00;
    }
}
</style>
```
