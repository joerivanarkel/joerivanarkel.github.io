import type { Component } from 'vue'
import type { ProjectMeta } from '@/types/project'

interface ProjectModule {
    default: Component
    meta?: ProjectMeta
}

export interface ProjectEntry {
    /** Anchor id, derived from the file name (e.g. VanarkelNet.vue -> vanarkel-net) */
    id: string
    path: string
    component: Component
    meta: ProjectMeta
}

// Every .vue file in ./components/projects is picked up automatically.
// Files starting with "_" are ignored (e.g. _Template.vue).
const modules = import.meta.glob<ProjectModule>(
    ['../components/projects/*.vue', '!../components/projects/_*.vue'],
    { eager: true }
)

function toId(path: string): string {
    const name = path.split('/').pop()!.replace(/\.vue$/, '')
    return name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
}

/** All projects, newest first (ties broken by meta.order, higher first). */
export const projects: ProjectEntry[] = Object.entries(modules)
    .flatMap(([path, mod]) => {
        if (!mod.meta) {
            console.warn(`[projects] ${path} does not export "meta"; skipping it.`)
            return []
        }
        return [{ id: toId(path), path, component: mod.default, meta: mod.meta }]
    })
    .sort((a, b) =>
        b.meta.date.localeCompare(a.meta.date) ||
        (b.meta.order ?? 0) - (a.meta.order ?? 0)
    )

export interface ProjectGroup {
    /** Anchor id, derived from the group name (e.g. "Scoresheets" -> group-scoresheets) */
    id: string
    title: string
    /** Members, newest first */
    projects: ProjectEntry[]
}

/** One item on the page: a single project, or a group of projects that share meta.group. */
export type ProjectSection =
    | { kind: 'project'; project: ProjectEntry }
    | { kind: 'group'; group: ProjectGroup }

function toGroupId(title: string): string {
    return 'group-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

/**
 * The page and TOC layout: projects in date order, except that projects with the same
 * meta.group are gathered into one section, placed where its newest member would be.
 */
export const projectSections: ProjectSection[] = projects.reduce<ProjectSection[]>((sections, p) => {
    const title = p.meta.group
    if (!title) return [...sections, { kind: 'project', project: p }]
    const existing = sections.find(s => s.kind === 'group' && s.group.title === title)
    if (existing?.kind === 'group') {
        existing.group.projects.push(p)
        return sections
    }
    return [...sections, { kind: 'group', group: { id: toGroupId(title), title, projects: [p] } }]
}, [])
