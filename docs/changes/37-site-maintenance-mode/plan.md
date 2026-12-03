# Site maintenance mode plan

Status: Accepted · Specification: none (a small change; the issue describes
it) · Date: 2026-12-01

The public website is hidden behind an "under development" holding page while
it is being updated. A server-only environment variable turns this on in
production only, so the team keeps working on the full site in Vercel preview
deployments and locally.

## Decisions

- **Switch:** `MAINTENANCE_MODE=on`, set only in Vercel's Production
  environment. Turning it off is removing the variable and redeploying; no
  code change.
- **Name on the page:** the current Healthalyst name and logo.
- **No bypass on production.** The team reviews work on preview deployments,
  so there is no secret link or cookie to manage.
- **Status code:** 503 Service Unavailable with `Retry-After`, `noindex` and
  `no-store`, so search engines treat the outage as temporary and do not index
  the holding page, and no cache keeps serving it after the switch is turned
  off.
- **API routes refuse too.** The contact, careers and FAQ assistant routes
  answer 503 in their usual `{ status, message }` shape, so no personal data
  is collected while the site is hidden.

## Files that change

| File                                                                                           | Change                                                                                                  |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `packages/ui/src/components/marketing-holding-page.tsx`                                        | New brand-neutral composition: brand, optional status, heading, description and up to two `ActionLink`s |
| `apps/okrenahealth-website/src/features/site-maintenance/config/site-maintenance.ts`           | The switch (`isSiteUnderMaintenance`), the route, the retry interval and the copy                       |
| `apps/okrenahealth-website/src/features/site-maintenance/components/site-maintenance-page.tsx` | Composes the holding page with the Healthalyst brand mark and the company WhatsApp line                 |
| `apps/okrenahealth-website/src/app/maintenance/page.tsx`                                       | Thin route; renders on each request and answers "not found" while the switch is off                     |
| `apps/okrenahealth-website/src/proxy.ts`                                                       | Next.js 16 proxy: rewrites every page to `/maintenance` and refuses API requests, both with 503         |
| `turbo.json`                                                                                   | `MAINTENANCE_MODE` in `globalEnv`, because Turborepo's strict mode filters undeclared variables         |
| `apps/okrenahealth-website/.env.example`, `apps/okrenahealth-website/README.md`                | Document the variable and how to turn maintenance mode on and off                                       |
| `AGENTS.md`                                                                                    | Lists the new `site-maintenance` feature                                                                |
| `docs/screenshots/site-maintenance-mode/`                                                      | Desktop and mobile screenshots of the holding page                                                      |

## Order of work

1. Add the shared composition and the website feature — proof:
   `pnpm --filter @okrenahealth/website check-types` and
   `pnpm --filter @okrenahealth/ui check-types` exit 0.
2. Add the proxy and declare the variable — proof: with `MAINTENANCE_MODE=on`,
   `/`, `/about`, `/careers`, an unknown path and `/control-panel` answer 503
   with the holding page; the API routes answer 503 JSON; `/logo.jpg` still
   answers 200.
3. Check the site is unchanged with the switch off — proof: `/` and
   `/careers` answer 200, `/maintenance` answers 404 and `/api/contact` keeps
   its own validation response.
4. Build without the variable and start the build with it — proof: the
   prerendered pages still answer 503, so the switch is read per request and
   not frozen into the build.

## Risks

- **Blocking files the holding page needs.** The proxy matcher skips built
  scripts and styles, optimised images, and image and font files. Checked by
  loading the page with every resource answering 200.
- **The switch frozen at build time.** The proxy runs on the Node.js runtime
  and the route calls `connection()`, so both read the variable per request.
  Checked by step 4. Vercel still needs a redeploy after the variable changes,
  because deployed functions keep the environment they started with.
- **A cached holding page after going live.** Responses carry
  `Cache-Control: no-store`.
- **Search ranking.** A long 503 can drop pages from search results. That is
  acceptable while the site is being updated; it recovers once the site is
  live again.

## Rejected alternatives

- **Vercel deployment protection** — shows Vercel's sign-in screen rather
  than a branded page, and leaves nothing for visitors to act on.
- **A switch in code** — hides preview deployments as well and needs a pull
  request and release to go live again.
- **A secret bypass link** — adds a secret and a cookie to manage when the
  team can review on preview deployments.
- **Rendering the holding page from the root layout** — leaves the API routes
  open and every page answering 200.

## Proof

`pnpm test-all` exits 0. In the browser, with the switch on, every checked
address shows the holding page with 503 and no other failed request, at
1280 × 800 and 375 × 812 with no horizontal scroll and 48 px tall actions.
Screenshots: `docs/screenshots/site-maintenance-mode/holding-page-desktop.jpg`
and `holding-page-mobile.jpg`.
