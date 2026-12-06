export interface ProjectImage {
    src: string
    alt: string
    caption?: string
}

export interface ProjectMeta {
    /** Project name: shown on the card, in the popup and in the sidebar TOC */
    title: string
    /** ISO date used for sorting and display: YYYY-MM or YYYY-MM-DD */
    date: string
    /** Optional tiebreaker for projects with the same date (higher first) */
    order?: number
    /** Optional group name: projects with the same group are shown together under that heading (e.g. 'Scoresheets') */
    group?: string
    /** Optional square app icon shown next to the title on the card and in the popup */
    icon?: string
    /** Optional screenshots shown in the project popup */
    images?: ProjectImage[]
}
