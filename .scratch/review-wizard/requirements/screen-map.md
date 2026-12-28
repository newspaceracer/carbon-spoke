# Screen map — review-wizard

Approved: 2026-12-27 (user: "yes, on the eight screens")

Each row is one screen the build team makes: a page, or a panel, dialog or sheet with its own job. The numbers are IDs, not a build order: how the screens are built and in what order is the build team's.

## Goals

| Actor | Goal |
|---|---|
| Responsible analyst (or System Admin acting on the permit) | Check a submitted application against its documents and correct what the permit will carry |
| Responsible analyst | Set the special conditions the permit is issued under |
| Responsible analyst | Get the permit letter right (dates, parks, contacts, signer, wording) without editing a PDF by hand |
| Responsible analyst | Decide: approve the permit, send it back for changes, or reject it |
| Supporting analyst | Add their district's (or Headquarters') conditions and comments, confirm their district's letter contacts, and tell the RA they are done |
| Any assigned reviewer | Discuss the application with the team and flag what the researcher must fix |

## Screens

| # | Screen | Prototype route | Prototype status | Release | Inventory items |
|---|---|---|---|---|---|
| 01 | Review wizard frame | `/final-letter/` | Done | first | SCR-1, STA-1, STA-2, STA-3, STA-4, STA-5, ACN-1, ACN-2, ACN-3, ACN-4, ACN-5, RUL-1, RUL-3, RUL-4, RUL-42 |
| 02 | Step ① Application record, Form tab | `/final-letter/` | Done | first | SCR-2, SCR-7, SCR-8, SCR-9, SCR-10, OBJ-2, OBJ-3, OBJ-7, OBJ-9, STA-6, STA-7, STA-8, STA-9, STA-10, ACN-6, ACN-7, ACN-8, ACN-10, ACN-11, ACN-12, ACN-13, ACN-15, ACN-32, RUL-5, RUL-6, RUL-7, RUL-8, RUL-9, RUL-10, RUL-11, RUL-12, RUL-13, RUL-37 |
| 03 | Step ① Application record, Documents tab | `/final-letter/` → Documents | Done | first | SCR-3, OBJ-12, STA-11, ACN-9, RUL-39 |
| 04 | Step ① Special conditions tab | `/final-letter/` | Done | first | SCR-4, SCR-6, OBJ-4, STA-12, ACN-16, ACN-17, RUL-14, RUL-15, RUL-16, RUL-17, RUL-18, RUL-19 |
| 05 | Step ① Comments tab | `/final-letter/` → Comments | Done | first | SCR-5, OBJ-8, STA-13, ACN-14, ACN-18, ACN-19, ACN-20, RUL-38 |
| 06 | Complete supporting review dialog | `/final-letter/` as an SA → Complete review | Done | first | SCR-11, OBJ-6, OBJ-10, STA-17, STA-18, ACN-21, ACN-27, RUL-23, RUL-36 |
| 07 | Step ② Finalize the letter | `/final-letter/` → Finalize review | Done | first | SCR-12, SCR-13, SCR-14, OBJ-1, OBJ-5, STA-14, STA-15, STA-16, STA-19, STA-22, ACN-22, ACN-23, ACN-24, ACN-25, ACN-26, ACN-28, ACN-29, ACN-30, RUL-20, RUL-21, RUL-22, RUL-24, RUL-25, RUL-26, RUL-27, RUL-28, RUL-29, RUL-30, RUL-31, RUL-32, RUL-33, RUL-47 |
| 08 | Step ③ Review & send | `/final-letter/` → Finalize letter | Done | first | SCR-15, SCR-16, OBJ-11, STA-21, ACN-31, RUL-34, RUL-35, RUL-40 |

Later items on first-release screens (Q-7): 02 — STA-8, STA-10, ACN-32; 05 — STA-13, ACN-19, ACN-20. Their requirements end with `(Later)`.

Prototype status is one of: Done, In progress (say what is still expected to change), Not prototyped.

## Whole feature

Rules that hold on every screen. They become the epic's Requirements for the whole feature.

- RUL-48 — the lead's edits follow the application form's rules
- ACT-1, ACT-2, ACT-3, ACT-4, RUL-2 — who the lead, the SA and everyone else are
- RUL-43 — every change saves when it is made
- RUL-44, RUL-45, RUL-46 — two people editing at once; the lead's edits are logged; text limits
- RUL-41 — reduced motion is honored; focus is kept after a row is removed; plus the keyboard and screen-reader requirements already written in `stories-review-wizard-ui-review` S1
- No source names an accessibility standard for this feature beyond the house WCAG 2.2 contract in the `design-principles` skill; the epic cites that.

## Open questions by screen

| # | Open questions |
|---|---|
| Whole | Q-8, Q-9, Q-14, Q-15, Q-20 |
| 02 | Step ① Application record, Form tab |
| 07 | Step ② Finalize the letter |
| 08 | Step ③ Review & send |

## Dependencies on other features

| Needs | Owned by | Used by screens |
|---|---|---|
| Start review / Open review; the header's primary button; Request changes and Reject permit dialogs (SCR-17) | permit-detail | 01 |
| Analysis team roster and review status | permit-detail | 06, 08 |
| Comment thread, @-mentions | permit-detail | 05 |
| Issue dialog, issue cards, the return and resubmit round trip | permit-detail | 02 |
| Document viewer | permit-detail | 03 |
| Condition catalog and auto-apply | special-conditions | 04 |
| District members and point-of-contact parks | district-administration | 06, 07 |
| Signer list and default, report-due rule, letter template | templates-and-defaults | 07 |
| Emails EM-F, EM-G, EM-I, EM-L | `docs/email-copy-notifications.md` | 02, 06, 08 |

## Out of scope

| Item | Why |
|---|---|
| SCR-18 anchored comments (per-section threads, header panel, Resolve / Reopen) | later release (Q-6) |
| STA-20 "Contacts locked" on step ② | struck in interview (Q-3) |
| Edit controls on record items other than title, category, parks, specimens | not requirements (Q-4) |
| Second signer, in-system signing | gone (Q-5) |
| Every row under Prototype artifacts in the inventory | prototype artifact |

## Placements I was least sure of

- The district-change confirmation (SCR-8, RUL-8 to RUL-12) is under screen 02, where a person first meets it; it also opens from screen 07's parks list. The alternative is its own screen.
- Flagging issues (ACN-15, RUL-37) is under screen 02 although permit-detail owns the issue dialog and everything after an issue is sent. The alternative is to leave issues to permit-detail entirely.
- Letter contacts are split: the lead's editor on 07, the SA's requests on 06. The alternative is one "Letter contacts" screen.
- Screens 02 to 05 are four tabs of one step. The alternative is one screen for step ①; I kept them apart because each has its own job and its own rules.

## Orphans

- none


2026-12-27: after writing, RUL-2 moved to Whole feature, ACN-14 moved from 02 to 05, and RUL-43 to RUL-46 were added under Whole feature. No scope added or dropped.

2026-12-27: the prototype was brought in line with Q-1 to Q-4, C-4, Q-17 and Q-18 (user's request); screens 01, 04, 07, 08 are now Done.
2026-12-27: RUL-48 added under Whole feature (user: wizard edits are functionally the same as the application form). No scope change.
2026-12-27: the remaining decided behaviours were built in the prototype (date rules, failed save, no-parks block, unanswered-requests warning, outgoing analyst); screen 02 is now Done.
