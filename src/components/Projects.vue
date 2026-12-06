<script setup lang="ts">
import { projectSections } from '@/data/projects'
</script>

<template>
    <h1 id="projects">Projects</h1>

    <template v-for="s in projectSections" :key="s.kind === 'group' ? s.group.id : s.project.id">
        <section v-if="s.kind === 'group'" :id="s.group.id" class="project-group project-anchor" :aria-labelledby="`${s.group.id}-title`">
            <h2 :id="`${s.group.id}-title`" class="group-title">{{ s.group.title }}</h2>
            <div v-for="p in s.group.projects" :id="p.id" :key="p.id" class="project-anchor">
                <component :is="p.component" />
            </div>
        </section>
        <div v-else :id="s.project.id" class="project-anchor">
            <component :is="s.project.component" />
        </div>
    </template>
</template>

<style lang="scss" scoped src="./Projects.vue.scss"></style>
