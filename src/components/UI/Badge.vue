<template>
    <span class="badge" :class="{ tinted: color }" :style="color ? { '--badge-color': color } : undefined">
        {{ label }}
    </span>
</template>

<script setup lang="ts">
defineProps<{
    label: string
    /** Optional accent colour: tints the border, text and background */
    color?: string
}>()
</script>

<style lang="scss" scoped src="./Badge.vue.scss"></style>
