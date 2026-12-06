<script lang="ts">
import type { ProjectMeta } from '@/types/project'
import icon from '@/assets/projects/flip7-scoresheet/icon.png'
import phoneGame from '@/assets/projects/flip7-scoresheet/phone-game.webp'
import phoneResult from '@/assets/projects/flip7-scoresheet/phone-result.webp'
import desktopStandings from '@/assets/projects/flip7-scoresheet/desktop-standings.webp'
import desktopResult from '@/assets/projects/flip7-scoresheet/desktop-result.webp'

export const meta: ProjectMeta = {
    title: 'Flip 7 Scoresheet',
    date: '2026-12',
    group: 'Scoresheets',
    icon,
    images: [
        { src: phoneGame, alt: 'Setup, score entry and standings on a phone', caption: 'Set up players, enter each round, see the standings with insights' },
        { src: phoneResult, alt: 'Home screen and game result on a phone', caption: 'Sessions track games won; the result shows how the scores developed' },
        { src: desktopStandings, alt: 'Standings with insights and the round heatmap on desktop', caption: 'Standings on desktop: chance to win, pace and a heatmap of every round' },
        { src: desktopResult, alt: 'Game result with chart, awards and stats on desktop', caption: 'Result on desktop: score chart, awards and stats per player' },
    ],
}
</script>

<script setup lang="ts">
import ProjectCard from '@/components/ProjectCard.vue'
import GithubLink from '@/components/Links/GithubLink.vue'
import WebsiteLink from '@/components/Links/WebsiteLink.vue'
import DownloadLink from '@/components/Links/DownloadLink.vue'
import Badge from '@/components/UI/Badge.vue'
import LanguageBadge from '@/components/UI/LanguageBadge.vue'
</script>

<template>
    <ProjectCard :title="meta.title" underTitle="Android app & website" :date="meta.date" :images="meta.images" :icon="meta.icon">
        <template #summary>
            <p>Scorekeeping app for the card game Flip 7, for Android and the browser.</p>
        </template>

        <template #details>
            <p>
                A scoresheet for the push-your-luck card game Flip 7. Players add up their own cards and
                enter one number per round; the app keeps the running totals, shows the standings after
                every round and ends the game when someone reaches the target. Sessions keep track of who
                won the most games over an evening.
            </p>
            <p>
                The standings show insights such as the chance to win (from a simulation of the rest of the
                game), the pace to the target and hot or bust streaks. The result screen has a chart of how the
                scores developed, awards, stats per player and a heatmap of every round. English and Dutch.
            </p>
            <p>
                One Blazor UI runs in two hosts: a .NET MAUI Blazor Hybrid app that GitHub Actions builds
                into an APK, and a Blazor WebAssembly website on GitHub Pages that works offline.
            </p>
        </template>

        <template #badges>
            <LanguageBadge label="C#" />
            <Badge label=".NET MAUI" />
            <Badge label="Blazor" />
            <Badge label="WebAssembly" />
            <Badge label="Android" />
            <Badge label="GitHub Actions" />
            <Badge label="AI-assisted with Claude" color="#D97757" />
        </template>

        <template #links>
            <GithubLink link="https://github.com/joerivanarkel/Flip7Scoresheet" />
            <WebsiteLink link="https://joerivanarkel.github.io/Flip7Scoresheet/" />
            <DownloadLink link="https://github.com/joerivanarkel/Flip7Scoresheet/releases/latest" label="Android APK" />
        </template>
    </ProjectCard>
</template>
