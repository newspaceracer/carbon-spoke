# Requirements adapter

Read by the `prototype-to-epic` skill (it lives in the sibling repo, at
`~/Documents/GitHub/firma2-design/.claude/skills/prototype-to-epic/`; it is not
installed in this repo). It holds every path and convention that is specific to
this repo. Created 2026-12-27.

## Prototype
- Routes: `src/pages/`
- Routes that are not the product: `/` (`index.astro`, the spoke's index), `/landing`
- Components: `src/components/` (`application/` and `record/` are the shared application-record sections)
- Data and logic: `src/data/`, `src/lib/`
- Registry of prototypes: none (some pages export a `prototype` object; nothing collects them)
- Experiments (never baselined): `src/pages/prototypes/`, `src/pages/review-layouts.astro`, and any behavior behind a query flag (`?comments=anchored`, `?parks=all`)
- Deployed prototype: https://newspaceracer.github.io/carbon-spoke/
- How to run it: `npm run dev` (Astro dev server, port varies). `npm run build && npm run preview` serves the static build.
- Usual prototype artifacts: `localStorage` stores keyed per permit (`permit-*-${id}`); invented seed data in `src/data/`; simulated email (`src/lib/notifications.ts`, no mail is sent); the demo identity switcher and the per-permit permit-role control (`demo-identity`, `demo-permit-role-${id}`); one sample permit behind every permit route.

## Unfinished screens
- none named by the user yet. Features marked `exploring` in the system map may be.

## Context documents
- Glossary: none
- Decision records: `docs/decisions-roles-permissions.md`
- Navigation model: `src/components/PermitNav.astro` (items carry `data-roles`); route access in `docs/permissions-matrix.md` §4
- Actors: `docs/permissions-matrix.md` §1
- Roles and permissions: `docs/permissions-matrix.md`
- Actor vocabulary for requirements: System Admin, HQ Technical Reviewer, District Lead Technical Reviewer, District Assistant Technical Reviewer, Researcher; and per permit: Responsible analyst (RA), Supporting analyst (SA), Not assigned. "Lead" in the review wizard means the RA or a System Admin acting on the permit. "Agent" is retired everywhere.
- Feature specs: none in the skill's sense. The written record per feature is `docs/stories-<feature>.md` (Jira stories in the NRD house style, with acceptance criteria and their own Open questions). They are cited as `stories-<feature> S<n>`.
- Other domain docs: `docs/email-copy-notifications.md` (email IDs EM-A…), `docs/usability-test-reviewer-admin.md`
- Session transcripts (backup only): `~/.claude/projects/-Users-mauricio-Documents-GitHub-carbon-spoke/*.jsonl`

## Output
- Per feature (`<out>`): `.scratch/<feature>/requirements/`
- Committed there: `inventory.md`, `screen-map.md`, `terms.md`, `coverage.md`, `changelog.md`, `manifest.json`. Not committed (ignored by git): `epic.md`.
- Private companion: none
- System map: `.scratch/system-map.md`
- Open questions: `.scratch/open-questions.md`
- Public repo: yes (and the deployed prototype is public). Nothing client-sensitive goes in `<out>` or `src/`; all people and permits are invented.

## Conventions
- Status strings: `needs-triage` (drafted), `needs-info` (has open questions)
- Release values: `first`, `later`; `undecided` only while its question is open
- Snapshots: off
- Tracker: Jira, project CSPS. The user pastes the epic by hand; nothing is posted from here, so the `epic-export` skill and its `fetch` are not used. `<out>/epic.md` is the draft the user copies.
- Stories are also wanted (user, 2026-12-27). The skill writes the epic only; after the epic is checked, Jira stories are cut from it with this repo's `scp-domain-story-writing-skill` and written to `docs/stories-<feature>.md`, replacing or updating the file already there. Each story cites the epic's requirement numbers it covers.
