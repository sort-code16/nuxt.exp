<script setup lang="ts">
export type ChipsColorType = 'gray' | 'blue' | 'green' | 'red' | 'orange' | 'brown' | 'violet';

export interface IChipsProps {
    label: string;
    color?: ChipsColorType;
}

const { label, color } = defineProps<IChipsProps>();
</script>

<template>
    <span class="nexp-chips" :class="{ [`nexp-chips--${color}`]: color }">
        {{ label }}
    </span>
</template>

<style scoped lang="scss">
.nexp-chips {
    --nexp-chips-bg: gainsboro;
    --nexp-chips-color: darkslategray;

    box-sizing: border-box;
    display: inline-block;
    max-width: 160px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    padding: 2px 4px;
    border: 1px solid var(--nexp-chips-color);
    background-color: var(--nexp-chips-bg);
    color: var(--nexp-chips-color);
    font-size: 12px;
    line-height: 1.2;
    vertical-align: middle;

    &--blue {
        --nexp-chips-bg: lightblue;
        --nexp-chips-color: navy;
    }

    &--green {
        --nexp-chips-bg: honeydew;
        --nexp-chips-color: darkgreen;
    }

    &--red {
        --nexp-chips-bg: mistyrose;
        --nexp-chips-color: darkred;
    }

    &--orange {
        --nexp-chips-bg: bisque;
        --nexp-chips-color: #a04000;
    }

    &--brown {
        --nexp-chips-bg: wheat;
        --nexp-chips-color: saddlebrown;
    }

    &--violet {
        --nexp-chips-bg: lavender;
        --nexp-chips-color: purple;
    }
}
</style>
