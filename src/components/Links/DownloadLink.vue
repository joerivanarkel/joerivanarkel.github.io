<!-- A download button, e.g. an APK on a GitHub releases page. Same look as WebsiteLink, with a label instead of the host name. -->
<script setup lang="ts">
import DownloadIcon from '@/components/Icons/DownloadIcon.vue'

const props = defineProps<{
    link: string
    label: string
}>()
</script>

<template>
    <a :href="props.link" target="_blank" rel="noopener noreferrer" class="download-link">
        <DownloadIcon width="16" height="16" class="download-icon" />
        <span class="download-label">{{ props.label }}</span>
    </a>
</template>

<style lang="scss" scoped src="./DownloadLink.vue.scss"></style>
