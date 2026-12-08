<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Site must stay fully static (GitHub Pages / Vercel): every route is prerendered from `vite.config.ts` `pages`, built from `content/`; no server functions, no runtime data. Why: user hosts on GitHub Pages.
- Content lives as Markdown in `content/` and is loaded by `src/lib/content.ts` via `import.meta.glob`; adding a file must never need code changes. Why: user writes posts/characters in Markdown, separate from the look.
- Site images live in `public/` and are referenced through `assetUrl()` (respects `BASE_PATH`), not Lovable CDN assets. Why: the CDN path only works on Lovable hosting.
- Router uses `basepath: BASE_URL` and `trailingSlash: "preserve"`. Why: GitHub Pages project subpaths and folder-style URLs; "never" caused prerender redirect loops.
- All colours/fonts/textures are tokens in `src/styles.css`. Why: the look must be swappable without touching content.
- Build output folders are pinned in `vite.config.ts` (`nitro.output`), and the static site is `dist/client`. Why: outside Lovable the default is `.output/`, which broke the GitHub Pages workflow.
