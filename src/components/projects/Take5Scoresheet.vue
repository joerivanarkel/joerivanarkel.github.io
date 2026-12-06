<script lang="ts">
import type { ProjectMeta } from '@/types/project'
import icon from '@/assets/projects/take5-scoresheet/icon.png'
import phoneGame from '@/assets/projects/take5-scoresheet/phone-game.webp'
import phoneResult from '@/assets/projects/take5-scoresheet/phone-result.webp'
import desktopStandings from '@/assets/projects/take5-scoresheet/desktop-standings.webp'
import desktopResult from '@/assets/projects/take5-scoresheet/desktop-result.webp'

export const meta: ProjectMeta = {
    title: 'Take 5 Scoresheet',
    date: '2026-12',
    group: 'Scoresheets',
    order: 1,
    icon,
    images: [
        { src: phoneGame, alt: 'Setup, entering bull\'s heads and standings on a phone', caption: 'Set up players, enter each round\'s bull\'s heads, see the standings with insights' },
        { src: phoneResult, alt: 'Home screen in Dutch and game result on a phone', caption: 'Sessions track games won; the result shows how the totals rose toward 66' },
        { src: desktopStandings, alt: 'Standings with insights and the round heatmap on desktop', caption: 'Standings on desktop: chance to win, rounds until the end and a heatmap of every round' },
        { src: desktopResult, alt: 'Game result with chart, awards and stats on desktop', caption: 'Result on desktop: chart with the 66 limit, awards and stats per player' },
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
            <p>Scorekeeping app for the card game Take 5 (6 nimmt!), for Android and the browser.</p>
        </template>

        <template #details>
            <p>
                A scoresheet for the card game Take 5, also sold as 6 nimmt!. After each round players enter
                the bull's heads they took; the app keeps the running totals, shows the standings after every
                round and ends the game after the round in which someone reaches 66. The lowest total wins, and
                sessions keep track of who won the most games over an evening.
            </p>
            <p>
                The standings show insights such as the chance to win (from a simulation of the rest of the
                game), how many rounds are left, clean rounds and cold streaks. The result screen has a chart of
                how the totals rose toward the limit, awards, stats per player and a heatmap of every round.
                English and Dutch. An unofficial app, not affiliated with the game's publishers.
            </p>
            <p>
                It is built the same way as Flip 7 Scoresheet: one Blazor UI runs in a .NET MAUI Blazor Hybrid
                app that GitHub Actions builds into an APK, and in a Blazor WebAssembly website on GitHub Pages
                that works offline.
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
            <GithubLink link="https://github.com/joerivanarkel/Take5Scoresheet" />
            <WebsiteLink link="https://joerivanarkel.github.io/Take5Scoresheet/" />
            <DownloadLink link="https://github.com/joerivanarkel/Take5Scoresheet/releases/latest" label="Android APK" />
        </template>
    </ProjectCard>
</template>
