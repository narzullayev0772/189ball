# 189 — landing page

Marketing page for the 189 mobile app (`189ball.uz`). Static site: Next.js 16, React 19, Tailwind 4.
Spec: `../docs/specs/2026-10-02-landing.md`.

Built on the [launch-ui](https://github.com/launch-ui/launch-ui) template (MIT, see `LICENSE.md`).

## Commands

- Dev: `pnpm dev` (http://localhost:3002)
- Lint: `pnpm lint`
- Type-check: `pnpm typecheck`
- Build: `pnpm build` → static files in `out/` (`/` is `uz`, `/ru/` is `ru`)

## Where things live

- `config/site.ts` — store, Telegram and legal URLs. An empty store URL shows the button as "coming soon";
  an empty legal URL hides the link.
- `locales/uz.ts`, `locales/ru.ts` — all page text. `ru` is typed against `uz`.
- `components/sections/` — one file per page section; `components/phone/` — the drawn app screens.

Every claim on the page is a rule from `../docs/product/domain.md`. Do not add numbers, reviews or logos that
are not real.
