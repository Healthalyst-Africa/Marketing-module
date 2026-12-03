@AGENTS.md

# Working in this repository

The rules above are the engineering standard. This page is what a new joiner,
human or Claude, needs on day one. Keep it under a page and review changes to it
like code. The organisation's lifecycle is in the
[engineering handbook](https://github.com/Healthalyst-Africa/.github/tree/main/engineering).

## How work flows

1. A change starts as a GitHub issue from the **Change request** form.
2. `/ai-native-sdlc:write-intent`, `/ai-native-sdlc:write-spec` and, in
   plan mode, `/ai-native-sdlc:write-plan` write
   `docs/changes/<issue-number>-<slug>/{intent,spec,plan}.md`. Each needs a
   person's acceptance before the next. Small fixes and copy changes skip to
   the plan.
3. Nothing is built without an accepted `plan.md`. If the work departs from
   it, update `plan.md` in the same commit.
4. `/ai-native-sdlc:verify-change` proves the work, then a pull request goes
   into `dev`. `main` only takes `dev` and is what Vercel deploys to
   okrenahealth.com.

Architecture decisions go in `docs/adrs/`. Read `docs/incidents/` before
diagnosing a failure.

## Commands

| Purpose                 | Command                                          | Healthy result                    |
| ----------------------- | ------------------------------------------------ | --------------------------------- |
| Types for one workspace | `pnpm --filter @okrenahealth/<name> check-types` | Exit code 0, no errors            |
| Lint                    | `pnpm lint`                                      | `Tasks: N successful, N total`    |
| Repository scripts      | `pnpm test-scripts`                              | `fail 0`                          |
| Every gate              | `pnpm test-all`                                  | Exit code 0 after the build       |
| Dev server              | `.claude/launch.json`: port 3000                 | Page loads with no console errors |

## Verifying your work

The website has no automated tests; `AGENTS.md` explains why. Run the
narrowest checks for what changed, then `pnpm test-all`, and paste the result
lines before reporting done. For page changes, open each changed page at
desktop and mobile widths, check the console and network panel, and take a
screenshot of each new or changed page (see **Screenshots**). Never report a
check you did not run. `pnpm test-scripts` covers only the repository's own
scripts under `scripts/` and `evals/`; run it when you change them.

## Screenshots

Screenshots are for stakeholders, who are not technical, and live in Slack,
never in git.

- Save them outside the repository, in
  `${TMPDIR:-/tmp}/okrena-screenshots/<change-name>/`, at desktop and mobile
  widths. Never commit them; `docs/screenshots/` is ignored.
- After the pull request opens, post them to Slack channel
  `#healthalyst-development-frontend` (ID `C0C9MDS92DN`) with a short
  plain-English message: what changed on the website for visitors, which
  page, and the pull request link. No code, file names or jargon.
- Then delete the local copies. Without a Slack connection in the session,
  leave them in that folder and tell the person where they are.

## Things Claude gets wrong

- Pull requests target `dev`, never `main`.
- Screenshots go to Slack, never into the repository.
- Applications never import `@okrenahealth/ui/primitives/*`; reusable visuals
  live in `packages/ui` and are consumed through `@okrenahealth/ui` exports.
- Buttons are `ActionButton`; button-styled navigation is `ActionLink`.
- Primitives are styled through their variants, never class strings at the
  call site.
- No abbreviations in names except `cn`, `ctx` and `FAQ`.
- This is a public marketing site: no patient data, credentials or internal
  product details in copy, code or screenshots.
