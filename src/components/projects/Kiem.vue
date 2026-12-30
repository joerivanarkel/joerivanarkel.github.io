<script lang="ts">
import type { ProjectMeta } from '@/types/project'
import icon from '@/assets/projects/kiem/icon.png'
import phone from '@/assets/projects/kiem/phone.webp'
import phoneDark from '@/assets/projects/kiem/phone-dark.webp'
import plants from '@/assets/projects/kiem/plants.webp'

export const meta: ProjectMeta = {
    title: 'Kiem',
    date: '2026-12',
    order: 1,
    icon,
    images: [
        { src: phone, alt: 'Garden with today\'s habits, a habit with its calendar, and statistics on a phone', caption: 'The garden with today\'s habits, the history of one habit, and statistics' },
        { src: plants, alt: 'Four plants growing from seed to grand old tree, and wilted', caption: 'Four of the 15 plants, from seed to grand old tree, and wilted on the right' },
        { src: phoneDark, alt: 'The same three screens in dark mode', caption: 'In dark mode, night falls over the garden' },
    ],
}
</script>

<script setup lang="ts">
import ProjectCard from '@/components/ProjectCard.vue'
import GithubLink from '@/components/Links/GithubLink.vue'
import Badge from '@/components/UI/Badge.vue'
import LanguageBadge from '@/components/UI/LanguageBadge.vue'
</script>

<template>
    <ProjectCard :title="meta.title" underTitle="Android app & website" :date="meta.date" :images="meta.images" :icon="meta.icon">
        <template #summary>
            <p>A habit tracker where every habit is a plant: check it off and it grows, miss it and it wilts.</p>
        </template>

        <template #details>
            <p>
                Every new habit starts as the same seed, and what grows from it is a surprise: one of 15 plants, each
                with 20 stages from seed to grand old tree. One miss wilts the plant, further misses in a row cost a
                stage, and one check-off revives it. Habits can be daily, on fixed weekdays or a number of times per
                week, and can count towards a goal, such as eight glasses of water.
            </p>
            <p>
                Streaks and growth are always calculated from the history and never stored, so correcting a day
                corrects everything. The plants are drawn in code: a script generates every stage of every plant as
                SVG, both healthy and wilted.
            </p>
            <p>
                One Blazor UI runs in a .NET MAUI Blazor Hybrid app for Android and in a Blazor WebAssembly website that
                works offline. The Android app adds reminders and home screen widgets, so a habit can be checked off
                without opening it. Data stays on the device, in SQLite or the browser's storage, and can be moved with
                an export. The app is in English and Dutch, and Playwright tests the website in a real browser.
            </p>
        </template>

        <template #badges>
            <LanguageBadge label="C#" />
            <Badge label=".NET MAUI" />
            <Badge label="Blazor" />
            <Badge label="WebAssembly" />
            <Badge label="Android" />
            <Badge label="SQLite" />
            <Badge label="GitHub Actions" />
            <Badge label="Playwright" />
            <Badge label="AI-assisted with Claude" color="#D97757" />
        </template>

        <template #links>
            <GithubLink link="https://github.com/joerivanarkel/kiem" />
        </template>
    </ProjectCard>
</template>
