<script setup lang="ts">
interface ISelectOption {
    label: string;
    value: string;
    disabled?: boolean;
}

interface ISelectProps {
    modelValue?: string;
    value?: string;
    options?: ISelectOption[];
    placeholder?: string;
    required?: boolean;
    invalid?: boolean;
    label?: string;
    hint?: string;
}

const {
    modelValue,
    value,
    options = [],
    placeholder = '',
    required = false,
    invalid = false,
    label = '',
    hint = '',
} = defineProps<ISelectProps>();

interface ISelectEmits {
    'update:modelValue': [value: string];
    blur: [event: FocusEvent];
    focus: [event: FocusEvent];
}

const emit = defineEmits<ISelectEmits>();

defineOptions({
    inheritAttrs: false,
});

const attrs = useAttrs();
const generatedID = useId();

const currentValue = computed(() => modelValue ?? value ?? '');

const fieldID = computed(() => (
    typeof attrs.id === 'string' && attrs.id ? attrs.id : generatedID
));

const fieldAttrs = computed(() => {
    const {
        id,
        'aria-describedby': _,
        ...rest
    } = attrs as Record<string, unknown>;

    return rest;
});

const describedBy = computed(() => {
    const inputDescribedBy = typeof attrs['aria-describedby'] === 'string'
        ? attrs['aria-describedby']
        : undefined;

    const hintID = hint ? `${fieldID.value}-hint` : undefined;
    const descriptions = [inputDescribedBy, hintID].filter(Boolean);

    return descriptions.length ? descriptions.join(' ') : undefined;
});
</script>

<template>
    <div class="nexp-select">
        <label
            v-if="label"
            :for="fieldID"
            class="nexp-select__label"
        >
            <span class="nexp-select__label-text">{{ label }}</span>

            <span
                v-if="required"
                class="nexp-select__required-indicator"
                aria-hidden="true"
            >
                *
            </span>
        </label>

        <select
            :id="fieldID"
            :value="currentValue"
            :required="required"
            :aria-required="required || undefined"
            :aria-invalid="invalid || undefined"
            :aria-describedby="describedBy"
            class="nexp-select__field"
            v-bind="fieldAttrs"
            @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
            @blur="emit('blur', $event)"
            @focus="emit('focus', $event)"
        >
            <option v-if="placeholder" value="">
                {{ placeholder }}
            </option>

            <option
                v-for="option in options"
                :key="option.value"
                :value="option.value"
                :disabled="option.disabled"
            >
                {{ option.label }}
            </option>
        </select>

        <p
            v-if="hint"
            :id="`${fieldID}-hint`"
            class="nexp-select__hint"
        >
            {{ hint }}
        </p>
    </div>
</template>

<style scoped lang="scss">
.nexp-select {
    display: flex;
    flex-direction: column;
    gap: 8px;

    &__label {
        display: inline-flex;
        align-items: center;
        gap: 4px;
    }

    &__required-indicator {
        color: #f00;
    }

    &__field {
        background-color: #fff;
        border: 1px solid currentColor;
        padding: 4px 8px;

        &:focus {
            outline: 2px solid #00f;
            outline-offset: 2px;
        }

        &[aria-invalid='true'] {
            border-color: #f00;
        }

        &:disabled {
            background-color: #eee;
            color: #666;
            border-color: #ddd;
            cursor: not-allowed;
        }
    }

    &__hint {
        line-height: 1.2;
        font-size: 12px;
        color: #808080;
    }
}
</style>
