<script lang="ts">
import type { ProjectMeta } from '@/types/project'

import icon from '@/assets/projects/minesweeper/icon.webp'
import home from '@/assets/projects/minesweeper/home.webp'
import game from '@/assets/projects/minesweeper/game.webp'
import win from '@/assets/projects/minesweeper/win.webp'
import scores from '@/assets/projects/minesweeper/scores.webp'

export const meta: ProjectMeta = {
    title: 'MineSweeper',
    date: '2022-08',
    icon,
    images: [
        { src: home, alt: 'Start page with the Easy, Medium and Hard presets', caption: 'Pick a difficulty or set your own board size and number of mines' },
        { src: game, alt: 'An 8 by 8 game in progress with flagged mines', caption: 'A game in progress: mine counter, timer and flags' },
        { src: win, alt: 'Win screen with moves and time', caption: 'Clear the minefield to save your score' },
        { src: scores, alt: 'High score table', caption: 'High scores' },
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
    <ProjectCard :title="meta.title" underTitle="Game" :date="meta.date" :images="meta.images" :icon="meta.icon">
        <template #summary>
            <p>Classic MineSweeper built with C# and Blazor.</p>
        </template>

        <template #details>
        <p>
            A classic MineSweeper game implementation built with C# and Blazor.
            Features a clean UI, customizable difficulty levels, and timer functionality.
            This project was created to practice Blazor development and game logic implementation.
        </p>
        </template>

        <template #badges>
            <LanguageBadge label="C#" />
            <Badge label="Blazor" />
            <Badge label=".NET" />
            <Badge label="GitHub Pages" />
        </template>

        <template #links>
            <GithubLink link="https://github.com/joerivanarkel/MineSweeper" />
            <WebsiteLink link="https://joerivanarkel.github.io/MineSweeper/" />
        </template>
    </ProjectCard>
</template>
