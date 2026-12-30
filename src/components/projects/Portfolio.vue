<script lang="ts">
import type { ProjectMeta } from '@/types/project'
import home from '@/assets/projects/portfolio/home.webp'
import popup from '@/assets/projects/portfolio/popup.webp'
import light from '@/assets/projects/portfolio/light.webp'

export const meta: ProjectMeta = {
    title: 'Portfolio',
    date: '2024-01',
    images: [
        { src: home, alt: 'Introduction and the first project in dark mode', caption: 'The page in dark mode, with every project in the sidebar' },
        { src: popup, alt: 'Popup with the details, screenshots and badges of a project', caption: 'Every project opens in a popup with details, screenshots and links' },
        { src: light, alt: 'Project cards in light mode', caption: 'The project cards in light mode' },
    ],
}
</script>

<script setup lang="ts">
import ProjectCard from '@/components/ProjectCard.vue'
import GithubLink from '@/components/Links/GithubLink.vue'
import WebsiteLink from '@/components/Links/WebsiteLink.vue'
import Badge from '@/components/UI/Badge.vue'
import LanguageBadge from '@/components/UI/LanguageBadge.vue'
</script>

<template>
    <ProjectCard :title="meta.title" underTitle="Front-end" :date="meta.date" :images="meta.images">
        <template #summary>
            <p>The portfolio you are looking at: a Vue 3 + Vite site on GitHub Pages.</p>
        </template>

        <template #details>
            <p>
                The portfolio you are currently looking at: a single page built with Vue 3, TypeScript and SCSS, with
                Vite as the bundler. It follows the light or dark mode of your device, and you can switch it yourself.
            </p>
            <p>
                Every project is one drop-in file with its own title, date, text and screenshots. The page finds these
                files by itself, sorts them by date and builds the sidebar from the same list, so adding a project
                means adding one file. The popup and the image gallery work with the keyboard too.
            </p>
            <p>
                GitHub Actions builds every push. What lands on <code>main</code> is pushed to the
                <code>gh-pages</code> branch and served by GitHub Pages.
            </p>
        </template>

        <template #badges>
            <LanguageBadge label="Vue" />
            <LanguageBadge label="TypeScript" />
            <LanguageBadge label="SCSS" />
            <Badge label="Vite" />
            <Badge label="GitHub Actions" />
            <Badge label="GitHub Pages" />
            <Badge label="AI-assisted with Claude" color="#D97757" />
        </template>

        <template #links>
            <GithubLink link="https://github.com/joerivanarkel/joerivanarkel.github.io" />
            <WebsiteLink link="https://joerivanarkel.github.io/" />
        </template>
    </ProjectCard>
</template>
