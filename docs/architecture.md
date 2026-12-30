# Architecture

Single-page portfolio: Vue 3 + TypeScript + Vite + SCSS, deployed to GitHub Pages.

## Layout

- `src/main.ts`: entry point, mounts `App.vue`.
- `src/App.vue`: `MenuBar` (sidebar) + `AboutMe` + `Projects`.
- Vite root is `src/` (see `vite.config.ts`); build output goes to `dist/`. The `@` alias points to `src/`.
- Component styles live next to the component as `Name.vue.scss` and are included with `<style lang="scss" scoped src="./Name.vue.scss">`.
- Global styles are in `src/styles/`. Theme colours are CSS custom properties in `_root.scss` (dark default, `[data-theme="light"]` override). Use `var(--...)` so both themes work.

## Projects system

Projects are drop-in components, not data in a central list.

| Piece | Role |
| --- | --- |
| `src/components/projects/*.vue` | One file per project. Exports `meta` and renders a `ProjectCard`. |
| `src/data/projects.ts` | Globs the folder (`import.meta.glob`, eager), skips `_*.vue`, derives each anchor id from the file name, sorts by `meta.date` descending then `meta.order`. Exports `projects`. |
| `src/components/Projects.vue` | Renders every entry, wrapped in a `<div :id>` anchor. |
| `src/components/MenuBar.vue` | Builds the sidebar TOC (sub-list under "Projects") from the same `projects` list. |
| `src/components/ProjectCard.vue` | Card summary; click opens a `UI/Modal` with details, `UI/ImageGallery`, badges and links. |
| `src/types/project.ts` | `ProjectMeta` and `ProjectImage` types. |
| `src/data/languages.ts` | Language name to badge colour, used by `UI/LanguageBadge`. |

Because the page and the TOC both read `projects`, adding or removing a file updates both. See [adding-a-project.md](adding-a-project.md).

## UI components

- `UI/Modal.vue`: teleported dialog. Esc, backdrop click and the close button close it; it locks body scroll, moves focus in, traps Tab and restores focus on close.
- `UI/ImageGallery.vue`: thumbnail grid plus lightbox (arrow keys, Esc closes only the lightbox).
- `UI/Badge.vue`, `UI/LanguageBadge.vue`, `Links/GithubLink.vue`, `Links/WebsiteLink.vue`, `Links/DownloadLink.vue`: small building blocks used inside project slots.
- `ProjectCard` shows an optional `icon` (square app icon) next to the title. An optional `iconLight` replaces it in light mode (CSS swap on `[data-theme="light"]`).

## Build and deploy

- `npm run dev` serves on port 8080.
- `npm run build` runs `vue-tsc` (strict, unused imports are errors) then `vite build`.
- `.github/workflows/main.yml` builds every push on every branch. Only a push to `main` is deployed, with `xRealNeon/VuePagesAction`, which pushes the build to the `gh-pages` branch.

## Package updates

`.github/workflows/renovate.yml` runs [Renovate](https://docs.renovatebot.com) every night and keeps one PR, from the branch `renovate/all`, with every npm and GitHub Actions update. New releases are added to that same PR; after a merge the next updates open a new one. Run it by hand from the **Actions** tab. Don't push to that branch: Renovate then stops updating it. Settings are in `.github/renovate.json5`.

The PR is built but not deployed. The build doesn't run the deploy job, so check that the site still goes live after merging an update of an action in that job.

One-time setup: create a [fine-grained token](https://github.com/settings/personal-access-tokens/new) for only this repository, with read and write on *Contents*, *Pull requests*, *Workflows*, *Issues* and *Commit statuses* and read on *Dependabot alerts*, and save it as the repository secret `RENOVATE_TOKEN`. When the token expires, the workflow fails until you replace it.

## Known loose ends

- `vite.config.ts` aliases `~bootstrap`, but bootstrap is not a dependency.
- `Links/SocialLinks.vue` and `UI/SocialLinks.vue` look duplicated.
- The workflow's `reponame` is `Portfolio`, which does not match this repo.
