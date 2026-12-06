<script lang="ts">
import type { ProjectMeta } from '@/types/project'

import index from '@/assets/projects/athena/index.webp'
import article from '@/assets/projects/athena/article.webp'
import language from '@/assets/projects/athena/language.webp'
import statesGeneral from '@/assets/projects/athena/states-general.webp'

export const meta: ProjectMeta = {
    title: 'Athena',
    date: '2026-05',
    images: [
        { src: index, alt: 'Encyclopedia index grouped by category', caption: 'The index of the encyclopedia' },
        { src: article, alt: 'Article about the deity Romis with an image and infobox', caption: 'An article with an infobox, pronunciation and wikilinks' },
        { src: language, alt: 'Language article with an orthography table and table of contents', caption: 'A language article: tables and an auto-generated table of contents' },
        { src: statesGeneral, alt: 'Article about the States-General with nested lists', caption: 'Longer articles with sections and sub-headings' },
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
    <ProjectCard :title="meta.title" underTitle="Static site generator" :date="meta.date" :images="meta.images">
        <template #summary>
            <p>A .NET static site generator that turns Markdown/YAML worldbuilding notes into a wiki-style encyclopedia.</p>
        </template>

        <template #details>
            <p>
                Athena turns a worldbuilding vault into a fast, wiki-style website, with no server or database.
                I built it to publish my own fantasy world, Ashunet on the continent of Iagoband, which I keep in Obsidian.
                The generated site is hosted for free on GitHub Pages.
            </p>
            <p>
                <strong>Content format:</strong> articles are plain <code>.athena</code> files, with YAML frontmatter
                for the infobox and metadata and a Markdown body for the text. Wikilinks, footnotes, IPA
                pronunciations, tables and a table of contents are all supported.
            </p>
            <p>
                <strong>Rendering:</strong> a .NET 9 CLI parses the files and renders each article with Blazor
                components on the server, with no browser runtime. Each page gets an infobox, an auto-generated
                table of contents, cross-links and a references section.
            </p>
            <p>
                <strong>Obsidian import:</strong> a Python converter takes my existing Obsidian notes and turns them
                into <code>.athena</code> files. It converts Obsidian callout infoboxes to structured YAML, resolves
                wikilinks to slugs, copies referenced images and removes plugin-only blocks. Running it on my vault
                produced about 150 articles.
            </p>
            <p>
                <strong>Deployment:</strong> a GitHub Actions workflow builds the solution and generates the site on
                every pull request, and merges deploy to GitHub Pages. The generator fails the build if an article
                doesn't parse, and warns about links to missing articles.
            </p>
        </template>

        <template #badges>
            <LanguageBadge label="C#" />
            <Badge label=".NET" />
            <Badge label="Blazor" />
            <Badge label="SSG" />
            <Badge label="GitHub Actions" />
            <Badge label="GitHub Pages" />
            <Badge label="AI-assisted with Claude" color="#D97757" />
        </template>

        <template #links>
            <GithubLink link="https://github.com/joerivanarkel/Athena" />
            <WebsiteLink link="https://joerivanarkel.github.io/Athena/" />
        </template>
    </ProjectCard>
</template>
