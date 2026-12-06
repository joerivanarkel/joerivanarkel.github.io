<script setup lang="ts">
interface Props {
    width?: string | number
    height?: string | number
    class?: string
}

withDefaults(defineProps<Props>(), {
    width: '20',
    height: '20',
    class: ''
})
</script>

<template>
    <svg
        :width="width"
        :height="height"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        :class="class"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
    >
        <path d="M12 3v12m-5-5 5 5 5-5M4 19h16" />
    </svg>
</template>
