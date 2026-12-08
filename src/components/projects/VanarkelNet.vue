<script lang="ts">
import type { ProjectMeta } from '@/types/project'
import icon from '@/assets/projects/vanarkel-net/icon.png'
import iconLight from '@/assets/projects/vanarkel-net/icon-light-mode.png'
import home from '@/assets/projects/vanarkel-net/home.webp'
import blog from '@/assets/projects/vanarkel-net/blog.webp'
import phone from '@/assets/projects/vanarkel-net/phone.webp'

export const meta: ProjectMeta = {
    title: 'Vanarkel.net',
    date: '2023-12',
    icon,
    iconLight,
    images: [
        { src: home, alt: 'Home page of Van Arkel.NET', caption: 'Home page' },
        { src: blog, alt: 'Blog overview with articles', caption: 'Blog' },
        { src: phone, alt: 'Home page on a phone', caption: 'On a phone' },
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
    <ProjectCard :title="meta.title" underTitle="Front-end" :date="meta.date" :images="meta.images" :icon="meta.icon" :iconLight="meta.iconLight">
        <template #summary>
            <p>The Van Arkel.NET website and blog. Started as a Lit app, since rewritten in Astro.</p>
        </template>

        <template #details>
            <p>
                Vanarkel.net is the website of Van Arkel.NET, a compact software
                agency specialised in C#, .NET and Azure. It presents the
                services and projects and hosts a blog with articles on .NET,
                Azure and architecture.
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
