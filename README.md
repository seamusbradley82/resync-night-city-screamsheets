# RESYNC [@_@]

*Corp narrative: desynced. Truth: resynced.* An in-universe cyberpunk news feed run by @_Sync: screamsheets (news stories) and the freelancers players can call on. Fully static: every page is prerendered to plain HTML.

## Writing content

All content is Markdown in `content/`, separate from the look.

| What | Where | Template |
| --- | --- | --- |
| Screamsheet (story) | `content/screamsheets/YYYY-MM-DD-slug.md` | `templates/screamsheet.md` |
| Freelancer | `content/freelancers/slug.md` | `templates/freelancer.md` |
| About page | `content/about.md` | – |

**Add a screamsheet:** copy `templates/screamsheet.md` into `content/screamsheets/`, name it e.g. `2077-12-01-my-story.md` (the date prefix is dropped from the URL → `/screamsheets/my-story`), fill in the frontmatter, write the story. Tags get their own pages automatically.

**Add a freelancer:** copy `templates/freelancer.md` into `content/freelancers/`, put the portrait in `public/portraits/`, fill in the frontmatter (stats are any key/value list, so other game systems work), write the profile below it. Set `featured: true` on the one to show on the home page.

No code changes needed: rebuild and the new pages appear.

## The look

Colours, fonts and textures live in `src/styles.css` (the "RESYNC theme" block). Change them there to reskin the site.

## Develop

```sh
bun install
bun run dev
```

## Deploy

`bun run build` writes the static site to `dist/client/`.

### GitHub Pages

1. Push to GitHub. In **Settings → Pages**, set *Source* to **GitHub Actions**.
2. The included `.github/workflows/deploy-pages.yml` builds on every push to `main` with `BASE_PATH=/<repo-name>/` and publishes `dist/client`. Using a custom domain or a `<user>.github.io` repo? Set `BASE_PATH: /` in the workflow.

### Vercel

Import the repo, then set **Framework preset:** Other, **Build command:** `bun run build`, **Output directory:** `dist/client`. Leave `BASE_PATH` unset.
