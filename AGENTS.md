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

- The site is deployed as static files (cPanel): every page is prerendered via `pages` in `vite.config.ts`, so add no server functions, server routes or per-request logic. Why: the host cannot run server code.
- Blog posts live in `src/lib/posts.ts`; each new slug also needs an entry in `pages` in `vite.config.ts`. Why: unlisted paths are not written as HTML files.
- Site content is Hebrew, RTL (`<html lang="he" dir="rtl">`); use logical Tailwind classes (ps/pe/start/end) and wrap Latin VHS labels in `dir="ltr"`. Why: physical left/right classes flip incorrectly.
- Deployment: `.github/workflows/cpanel-build.yml` builds on push to `main` and `scripts/publish-cpanel-branch.sh` commits the built site (`.output/public` outside Lovable, `dist/client` inside it) plus the root `.cpanel.yml` to the `cpanel` branch, which cPanel pulls; never edit that branch by hand or force-push it. Why: cPanel cannot build, and its pull needs linear history.
