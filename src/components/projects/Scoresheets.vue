<script lang="ts">
import type { ProjectMeta } from '@/types/project'
import icon from '@/assets/projects/scoresheets/icon.png'
import phoneGames from '@/assets/projects/scoresheets/phone-games.webp'
import phoneDark from '@/assets/projects/scoresheets/phone-dark.webp'
import desktopStandings from '@/assets/projects/scoresheets/desktop-standings.webp'
import desktopResult from '@/assets/projects/scoresheets/desktop-result.webp'

export const meta: ProjectMeta = {
    title: 'Scoresheets',
    date: '2026-12',
    icon,
    images: [
        { src: phoneGames, alt: 'Game picker, Wizard bids and Take 5 standings on a phone', caption: 'Pick a game, enter each round (Wizard: bids first, then tricks) and see the standings with insights' },
        { src: phoneDark, alt: 'Flip 7, Slingz and Wizard standings in dark mode on a phone', caption: 'Every game has its own colours, in light and dark mode' },
        { src: desktopStandings, alt: 'Flip 7 standings with insights and the round heatmap on desktop', caption: 'Standings on desktop: progress toward the target, insights and a heatmap of every round' },
        { src: desktopResult, alt: 'Wizard result with chart, awards and stats on desktop', caption: 'A Wizard result: chart of the totals (below zero too), awards and stats per player' },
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
            <p>Scorekeeping app for card games (Flip 7, Take 5, Slingz and Wizard), for Android and the browser.</p>
        </template>

        <template #details>
            <p>
                One app to keep score at the table: pick a game, add the players, and enter each round. The app
                keeps the running totals, shows the standings after every round, ends the game the way that game
                ends and counts who won the most games over an evening. Flip 7 (highest score wins at 200), Take 5
                (fewest bull's heads), Slingz (fewest bolts) and Wizard (bid your tricks, a fixed number of rounds)
                are supported.
            </p>
            <p>
                Each game is a small rules definition on a shared framework: who wins, when the game ends, what is
                typed per round, what is checked and which insights and awards it has. The screens, statistics and
                win-chance simulation are generic, so a new game needs no new screens. Wizard's two-step entry
                (bids before the round, tricks after) and negative scores came from the same definitions.
            </p>
            <p>
                Every game has its own colours, in light and dark mode, and the app is in English and Dutch. It
                started as two separate apps, Flip 7 Scoresheet and Take 5 Scoresheet, which were merged into this
                one. One Blazor UI runs in a .NET MAUI Blazor Hybrid app that GitHub Actions builds into an APK,
                and in a Blazor WebAssembly website on GitHub Pages that works offline. Playwright plays every game
                through at phone, tablet and desktop size. An unofficial app, not affiliated with the games'
                publishers.
            </p>
        </template>

        <template #badges>
            <LanguageBadge label="C#" />
            <Badge label=".NET MAUI" />
            <Badge label="Blazor" />
            <Badge label="WebAssembly" />
            <Badge label="Android" />
            <Badge label="GitHub Actions" />
            <Badge label="Playwright" />
            <Badge label="AI-assisted with Claude" color="#D97757" />
        </template>

        <template #links>
            <GithubLink link="https://github.com/joerivanarkel/Scoresheets" />
            <WebsiteLink link="https://joerivanarkel.github.io/Scoresheets/" />
            <DownloadLink link="https://github.com/joerivanarkel/Scoresheets/releases/latest" label="Android APK" />
        </template>
    </ProjectCard>
</template>
