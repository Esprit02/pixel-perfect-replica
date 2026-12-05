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
- Colours, fonts, glows and animations are tokens/utilities in `src/styles.css`; components use them, never hard-coded colours. Why: one place controls the dark and light themes.
- Dark is the default theme (`dark` class on `<html>`); `src/hooks/use-theme.ts` is the only place that switches it. Why: the brand is dark-first.
- Service and catalogue content lives in `src/data/`; pages read from it. Why: sample entries can be swapped for real data in one place.
- Public pages wrap their content in `SiteLayout`; dashboard pages are children of `src/routes/dashboard.tsx`. Why: one header/footer and one sidebar.
- Purchase actions go through `usePurchase` in `src/components/dashboard/parts.tsx`. Why: a single point to wire real payments, and no page fakes a success.
