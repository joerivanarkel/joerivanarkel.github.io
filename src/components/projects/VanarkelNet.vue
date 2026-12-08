<script lang="ts">
import type { ProjectMeta } from '@/types/project'

// Logo and screenshots: add files to src/assets/projects/vanarkel-net/, import them and fill in `icon` / `images`.
export const meta: ProjectMeta = { title: 'Vanarkel.net', date: '2023-12' }
</script>

<script setup lang="ts">
import ProjectCard from '@/components/ProjectCard.vue'
import GithubLink from '@/components/Links/GithubLink.vue'
import WebsiteLink from '@/components/Links/WebsiteLink.vue'
import Badge from '@/components/UI/Badge.vue'
import LanguageBadge from '@/components/UI/LanguageBadge.vue'
</script>

<template>
    <ProjectCard :title="meta.title" underTitle="Front-end" :date="meta.date" :images="meta.images" :icon="meta.icon">
        <template #summary>
            <p>My personal website and blog. Started as a Lit app, since rewritten in Astro.</p>
        </template>

        <template #details>
            <p>
                Vanarkel.net is my personal website, used to showcase my
                projects and to blog about my experiences.
            </p>

            <p>
                <strong>History:</strong> the first version was a Lit Element
                application bundled with Vite and styled with SCSS. It was
                deployed on Azure Static Web Apps, using a custom GitHub Action
                that pushed the <code>dist</code> folder to the
                <code>gh-pages</code> branch.
            </p>

            <p>
                It has since been rewritten in Astro. The site is now mostly
                TypeScript and Astro components, with blog content written in
                MDX, diagrams in Mermaid and SCSS for styling.
            </p>
        </template>

        <template #badges>
            <LanguageBadge label="TypeScript" />
            <LanguageBadge label="Astro" />
            <LanguageBadge label="MDX" />
            <LanguageBadge label="HTML" />
            <LanguageBadge label="SCSS" />
            <LanguageBadge label="JavaScript" />
            <Badge label="Mermaid" />
        </template>

        <template #links>
            <GithubLink link="https://github.com/vanarkel/vanarkel.net" />
            <WebsiteLink link="https://www.vanarkel.net/" />
        </template>
    </ProjectCard>
</template>
