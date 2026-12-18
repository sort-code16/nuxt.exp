<script setup lang="ts">
export type ChipsColorType = 'blue' | 'green' | 'red' | 'orange' | 'brown' | 'violet';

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
@use 'sass:list';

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

    $chips-themes: (
        'blue': (lightblue, navy),
        'green': (honeydew, darkgreen),
        'red': (mistyrose, darkred),
        'orange': (bisque, #a04000),
        'brown': (wheat, saddlebrown),
        'violet': (lavender, purple),
    );

    @each $name, $colors in $chips-themes {
        &--#{$name} {
            --nexp-chips-bg: #{list.nth($colors, 1)};
            --nexp-chips-color: #{list.nth($colors, 2)};
        }
    }
}
</style>
