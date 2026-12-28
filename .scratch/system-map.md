# System map

Updated: 2026-12-27

The level above a feature: what the features are, what they share, and who owns each shared thing. A behavior has one owner; other features depend on it.

**The `map` stage has not been run.** Only `review-wizard` was added, by its harvest. The other rows are names taken from `docs/stories-*.md` so the wizard's dependencies have an owner to point at; their routes, actors and state are unverified.

## Features

| Slug | Goal | Actors | Routes | Spec | State |
|---|---|---|---|---|---|
| review-wizard | An assigned reviewer reviews a submitted application, sets its special conditions, finalizes the permit letter and approves the permit, in one guided journey | RA, SA, System Admin | `/final-letter` | `docs/stories-review-wizard.md` S1–S6; `stories-final-letter-district-contacts` S1–S2; `stories-finalize-letter-step-chrome` S1; `stories-review-wizard-ui-review` S1–S2 | exploring |
| permit-detail (unmapped) | Read-only permit record, header actions, alerts | all | `/permit` | `docs/stories-permit-detail-page.md` | exploring |
| special-conditions (unmapped) | Catalog of reusable conditions and their auto-apply rules | reviewers | `/special-conditions` | `docs/stories-special-conditions.md` | exploring |
| district-administration (unmapped) | District members, point-of-contact parks | System Admin, HQ, District Lead | `/manage-district` | `docs/stories-district-administration.md` | exploring |
| templates-and-defaults (unmapped) | Site-wide templates and defaults (default signer, report due rule) | System Admin | `/admin/templates` | `docs/stories-templates-and-defaults.md` | exploring |

## Cross-cutting specs

| Spec | Applies to | Becomes |
|---|---|---|
| `docs/permissions-matrix.md` §5 (IR permission model) | every reviewer surface | requirements for the whole feature |
| `docs/stories-comment-mentions.md` | every comment composer | requirements for the whole feature (owned by permit-detail) |

## Not features

| Route | Kind (experiment, alternative, redirect, stub, static-site artifact) | Relates to feature | Note |
|---|---|---|---|
| `/review-layouts` | experiment | review-wizard | four layout studies; B3 (docked documents) is the one built into `/final-letter` |
| `/prototypes/application-review`, `/prototypes/application-record` | experiment | review-wizard, permit-detail | where the issue round trip and anchored comments were first tried |

## Shared objects

| Object | Lifecycle owned by | Read by |
|---|---|---|
| Permit (status, type, authorized parks, window) | permit-detail; review-wizard changes parks, type, window and moves Under review → Out for signature | every permit surface |
| Permit special condition (applied) | review-wizard | permit-detail (Conditions tab), the letter |
| Catalog condition | special-conditions | review-wizard (picker, auto-apply) |
| Review comment, reply | permit-detail | review-wizard (same thread) |
| Issue for the researcher | permit-detail (Request changes sends them) | review-wizard (flags them), researcher revise flow |
| Analysis team (RA, SAs, review-complete marks) | permit-detail | review-wizard (writes a mark, reads open reviews) |
| Permit letter (frozen copy) | review-wizard creates it at approval | permit-detail (letter tab) |
| District member / point of contact | district-administration | review-wizard (letter contacts) |

## Shared surfaces

| Surface | Owned by | Used by |
|---|---|---|
| Permit header (`PermitHeader.astro`): identity banner, primary action, Request changes and Reject permit dialogs | permit-detail | review-wizard (`context="finalize"`) |
| Application record sections (`ApplicationReview.astro`, `components/application/*`) | permit-detail | review-wizard (editable), permit-detail (read-only) |
| Conditions editor (`ConditionsEditor.astro`, `lib/conditions-editor.ts`) | review-wizard | `/prototypes/application-review` |
| Document viewer (`DocumentViewer.astro`) | permit-detail (`stories-document-viewer`) | review-wizard |
| Issue dialog and cards (`IssueModal.astro`, `lib/issue-ui.ts`) | permit-detail | review-wizard |

## Shared rules

| Rule | Owned by | Obeyed by | Source |
|---|---|---|---|
| Who may be RA or SA by role and permit type | permit-detail | review-wizard | `permissions-matrix.md` §2 |
| A change of district span re-derives the permit type and reassigns the RA | review-wizard (it is where parks are edited) | permit-detail | `permissions-matrix.md` §8.1 |
| A supporting review never blocks the RA's decision | permit-detail | review-wizard | `permissions-matrix.md` §5.3 notes |
| The annual report is due 30 days after the permit ends | templates-and-defaults | review-wizard | `lib/final-report.ts`, `stories-templates-and-defaults` S9 |
| No analyst is shown to a researcher | permit-detail | review-wizard (letter prints the signer and district contacts only) | user decision |

## Waiting on answers

Open questions that change this map, by ID (the questions themselves live in the open-questions file): Q-5, Q-6
