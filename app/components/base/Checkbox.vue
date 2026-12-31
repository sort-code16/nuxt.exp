<script setup lang="ts">
interface ICheckboxProps {
    label: string;
}

defineProps<ICheckboxProps>();

const model = defineModel<boolean>({ required: true });

defineOptions({
    inheritAttrs: false,
});

const attrs = useAttrs();
const generatedID = useId();

const fieldID = computed(() => (
    typeof attrs.id === 'string' && attrs.id ? attrs.id : generatedID
));

const fieldAttrs = computed(() => {
    const {
        id,
        class: _cl,
        style: _st,
        ...rest
    } = attrs;

    return rest;
});
</script>

<template>
    <label class="nexp-checkbox" :class="attrs.class" :style="attrs.style">
        <input
            v-model="model"
            v-bind="fieldAttrs"
            :id="fieldID"
            type="checkbox"
            class="nexp-checkbox__input"
        />

        <span class="nexp-checkbox__label">
            <span>{{ label }}</span>

            <span
                class="nexp-checkbox__required-indicator"
                aria-hidden="true"
            >
                *
            </span>
        </span>
    </label>
</template>

<style scoped lang="scss">
.nexp-checkbox {
    $r: &;

    --nexp-checkbox-size: 18px;

    display: flex;
    flex-wrap: nowrap;
    gap: 8px;
    width: fit-content;
    cursor: pointer;

    &__input {
        appearance: none;
        margin: 0;
        cursor: inherit;
        block-size: var(--nexp-checkbox-size);
        inline-size: var(--nexp-checkbox-size);
        flex: 0 0 var(--nexp-checkbox-size);
        background-color: #fff;
        border: 1px solid #000;
        display: grid;
        place-content: center;

        &::before {
            content: '';
            inline-size: 8px;
            block-size: 1px;
            background-color: currentColor;
        }

        &:checked::before {
            block-size: 8px;
        }

        &:focus-visible {
            outline: 2px solid #00f;
            outline-offset: 2px;
        }

        &[aria-invalid='true'] {
            border-color: #f00;
        }
    }

    &:has(&__input:disabled) {
        cursor: not-allowed;
        color: #666;

        #{$r}__input {
            color: inherit;
            background-color: #eee;
            border-color: #ddd;
        }
    }

    &__label {
        display: inline-flex;
        gap: 4px;
        line-height: var(--nexp-checkbox-size);
    }

    &__required-indicator {
        display: none;
        color: #f00;
    }

    &:has(&__input:required) &__required-indicator {
        display: inline;
    }
}
</style>
