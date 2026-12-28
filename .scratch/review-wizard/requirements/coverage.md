# Coverage — review-wizard

Checked: 2026-12-27
Screens: 8 · Requirements: 71 (highest number ever used: R71) · Open questions cited: 4

## How this was verified

By `scripts/coverage.py`, which parses the inventory, the screen map and the epic. An item counts as covered only when the epic's Trace table gives it to a requirement; a `relies on` citation does not count. An item with no covering requirement must be excluded by the map (dependencies on other features, out of scope) or struck in the inventory. A spec decision is covered through the inventory items that name it as their source.

Not checked by script: whether a requirement states its inventory item correctly, glossary use, and whether a requirement only repeats what the prototype link shows. Those are for the cold read and the reviewer.

## Result

| Kind | Items | Covered by a requirement | Excluded with a reason | Unmapped |
|---|---|---|---|---|
| Screens (SCR) | 18 | 17 | 1 | 0 |
| States (STA) | 22 | 21 | 1 | 0 |
| Actions (ACN) | 32 | 32 | 0 | 0 |
| Rules (RUL) | 46 | 46 | 0 | 0 |
| Objects (OBJ) | 12 | 12 | 0 | 0 |
| Actors (ACT) | 4 | 4 | 0 | 0 |
| Spec decisions | 0 | 0 | 0 | 0 |

Screens, states, actions and rules together: 116 covered, 2 excluded, 0 unmapped, of 118.

## Screens

| Item | Statement | Covered by | Or excluded because |
|---|---|---|---|
| SCR-1 | Wizard frame: permit header, breadcrumb (Permits › permit # › Review), progress indicator, step heading, footer actions | R9 (Review wizard frame) |  |
| SCR-2 | Step ① Review & conditions — Application record, **Form** tab | R17 (Step ① Application record, Form tab) |  |
| SCR-3 | Step ① — Application record, **Documents** tab | R31, R33 (Step ① Application record, Documents tab) |  |
| SCR-4 | Step ① — Working panel, **Special conditions** tab | R35 (Step ① Special conditions tab) |  |
| SCR-5 | Step ① — Working panel, **Comments** tab | R42 (Step ① Comments tab) |  |
| SCR-6 | Add / edit condition dialog | R38 (Step ① Special conditions tab) |  |
| SCR-7 | Study areas dialog (staged park editing on step ①) | R21 (Step ① Application record, Form tab) |  |
| SCR-8 | Change of district span confirmation | R23 (Step ① Application record, Form tab) |  |
| SCR-9 | Specimen dialog (add / edit) | R27 (Step ① Application record, Form tab) |  |
| SCR-10 | Issue dialog | R28 (Step ① Application record, Form tab) |  |
| SCR-11 | Complete supporting review dialog (confirm the district contacts) | R45 (Complete supporting review dialog) |  |
| SCR-12 | Step ② Finalize the letter — fields and live letter | R49, R62 (Step ② Finalize the letter) |  |
| SCR-13 | Contact dialog (add / edit a letter contact) | R53 (Step ② Finalize the letter) |  |
| SCR-14 | Change signer dialog | R60 (Step ② Finalize the letter) |  |
| SCR-15 | Step ③ Review & send — recap and full letter | R66 (Step ③ Review & send) |  |
| SCR-16 | Approval confirmation dialog | R67 (Step ③ Review & send) |  |
| SCR-17 | Request changes dialog, Reject permit dialog (owned by permit-detail) | R12 (Review wizard frame) |  |
| SCR-18 | Comments header panel and per-section threads (`?comments=anchored`) | | out of scope: later release (Q-6) |

## States

| Item | Statement | Covered by | Or excluded because |
|---|---|---|---|
| STA-1 | Review not started, or viewer not assigned | R8 (Review wizard frame) |  |
| STA-2 | Permit not Under review | R8 (Review wizard frame) |  |
| STA-3 | Viewer is an SA | R10 (Review wizard frame) |  |
| STA-4 | Returning viewer | R13 (Review wizard frame) |  |
| STA-5 | Step change | R14 (Review wizard frame) |  |
| STA-6 | Lead | R17 (Step ① Application record, Form tab) |  |
| STA-7 | SA | R18 (Step ① Application record, Form tab) |  |
| STA-8 | Section has comments on passages | R30 (Step ① Application record, Form tab) |  |
| STA-9 | Text selected in the record | R28 (Step ① Application record, Form tab) |  |
| STA-10 | Working panel hidden | R29 (Step ① Application record, Form tab) |  |
| STA-11 | Opened from View CV | R32 (Step ① Application record, Documents tab) |  |
| STA-12 | Count | R40 (Step ① Special conditions tab) |  |
| STA-13 | Passage changed since the comment | R44 (Step ① Comments tab) |  |
| STA-14 | A paragraph was edited | R63 (Step ② Finalize the letter) |  |
| STA-15 | No parks authorized | R52 (Step ② Finalize the letter) |  |
| STA-16 | Lead | R55 (Step ② Finalize the letter) |  |
| STA-17 | SA, own district | R45 (Complete supporting review dialog) |  |
| STA-18 | SA, another district | R45 (Complete supporting review dialog) |  |
| STA-19 | District has no contact | R59 (Step ② Finalize the letter) |  |
| STA-20 | (struck) | | struck in the inventory: Q-3 |
| STA-21 | An SA has not completed their review | R68 (Step ③ Review & send) |  |
| STA-22 | A contact's scope covers no park on the permit | R56 (Step ② Finalize the letter) |  |

## Actions

| Item | Statement | Covered by | Or excluded because |
|---|---|---|---|
| ACN-1 | Progress indicator step | R9 (Review wizard frame) |  |
| ACN-2 | **Back** (steps ② and ③) | R9 (Review wizard frame) |  |
| ACN-3 | **Cancel** | R16 (Review wizard frame) |  |
| ACN-4 | Primary button (footer and header, same label and action) | R11 (Review wizard frame) |  |
| ACN-5 | **Request changes**, **Reject permit** in the footer (lead only) | R12 (Review wizard frame) |  |
| ACN-6 | Edit a record item | R19 (Step ① Application record, Form tab) |  |
| ACN-7 | **Expand all** / **Collapse all**; section headers | R20 (Step ① Application record, Form tab) |  |
| ACN-8 | "Needs a closer look" link | R20 (Step ① Application record, Form tab) |  |
| ACN-9 | **View CV** on a person | R32 (Step ① Application record, Documents tab) |  |
| ACN-10 | Pick parks, **Save** | R21 (Step ① Application record, Form tab) |  |
| ACN-11 | **Remove park** (confirm) / **Keep park** | R23 (Step ① Application record, Form tab) |  |
| ACN-12 | **Add specimen** / **Save specimen** | R27 (Step ① Application record, Form tab) |  |
| ACN-13 | Remove specimen | R27 (Step ① Application record, Form tab) |  |
| ACN-14 | Select text → **Comment** (or ⌘/Ctrl+Alt+M) | R43 (Step ① Comments tab) |  |
| ACN-15 | Select text → **Issue**; **Add issue for the researcher** per section | R28 (Step ① Application record, Form tab) |  |
| ACN-16 | **Add condition** → From catalog / Write manually → **Save condition** | R38 (Step ① Special conditions tab) |  |
| ACN-17 | Edit, **Move up**, **Move down**, **Remove condition** | R39 (Step ① Special conditions tab) |  |
| ACN-18 | **Add comment** (or ⌘/Ctrl+Enter) | R42 (Step ① Comments tab) |  |
| ACN-19 | **Reply** | R44 (Step ① Comments tab) |  |
| ACN-20 | **Show in record** on a quoted comment; a marker or highlighted passage in the record | R44 (Step ① Comments tab) |  |
| ACN-21 | **Confirm & complete review** | R47 (Complete supporting review dialog) |  |
| ACN-22 | Permit window, Annual report due date pickers | R50 (Step ② Finalize the letter) |  |
| ACN-23 | **Add parks** multi-select; remove a park | R52 (Step ② Finalize the letter) |  |
| ACN-24 | **Save** on a contact (lead) | R53 (Step ② Finalize the letter) |  |
| ACN-25 | Remove a contact (lead) | R55 (Step ② Finalize the letter) |  |
| ACN-26 | **Accept** / **Decline** a change request | R57 (Step ② Finalize the letter) |  |
| ACN-27 | SA changes a person or scope, **Request to add**, request removal, **Withdraw** | R46 (Complete supporting review dialog) |  |
| ACN-28 | **Save** | R60 (Step ② Finalize the letter) |  |
| ACN-29 | Edit a body paragraph in the letter | R61 (Step ② Finalize the letter) |  |
| ACN-30 | **Restore default wording** | R64 (Step ② Finalize the letter) |  |
| ACN-31 | Confirm approval | R69 (Step ③ Review & send) |  |
| ACN-32 | Hide / Show working panel | R29 (Step ① Application record, Form tab) |  |

## Rules

| Item | Statement | Covered by | Or excluded because |
|---|---|---|---|
| RUL-1 | The wizard opens only when review has started and the viewer is the permit's RA, an SA on it, or a System Admin | R8 (Review wizard frame) |  |
| RUL-2 | A viewer acts as RA only with the Responsible permit-role and eligibility for it on this permit type; a System Admin … | R1 (whole feature) |  |
| RUL-3 | The wizard is closed in every status but Under review | R8 (Review wizard frame) |  |
| RUL-4 | Moving between steps changes no status and locks nothing; the lead can go back and edit until approval | R15 (Review wizard frame) |  |
| RUL-5 | Only the lead edits the application record; for an SA it is read-only | R17 (Step ① Application record, Form tab) |  |
| RUL-6 | Applicant identity (research team, institution, participants, submitted dates) is read-only for everyone; the lead … | R17 (Step ① Application record, Form tab) |  |
| RUL-7 | Permit type is derived: parks in two or more districts → Multi-district, one → Single-district | R22 (Step ① Application record, Form tab) |  |
| RUL-8 | A park change that empties a district or adds a district must be confirmed first; cancelling restores the previous parks | R23 (Step ① Application record, Form tab) |  |
| RUL-9 | Dropping a district removes its applied special conditions, its SAs from the analysis team, and its letter contacts no … | R24 (Step ① Application record, Form tab) |  |
| RUL-10 | A type flip reassigns the RA: multi → single, the remaining district's Lead; single → multi, an HQ Technical Reviewer. … | R25 (Step ① Application record, Form tab) |  |
| RUL-11 | The outgoing RA becomes an SA if still relevant to a district on the permit, else is removed; the confirmation names … | R25, R26 (Step ① Application record, Form tab) |  |
| RUL-12 | A system-reassigned RA cannot be chosen by the editor | R25 (Step ① Application record, Form tab) |  |
| RUL-13 | Parks edited on step ① and step ② are the same set | R19 (Step ① Application record, Form tab) |  |
| RUL-14 | Conditions are grouped by owner: Headquarters, then each district with authorized parks; numbered from 1 within each … | R35 (Step ① Special conditions tab) |  |
| RUL-15 | A condition cannot move to another owner's section | R39 (Step ① Special conditions tab) |  |
| RUL-16 | An SA edits only their own owner section (their district; an HQ reviewer edits Headquarters) | R36 (Step ① Special conditions tab) |  |
| RUL-17 | Owner sections are ordered for the reader: own district, Headquarters, other districts. The letter prints Headquarters … | R37 (Step ① Special conditions tab) |  |
| RUL-18 | Editing a condition changes its wording on this permit only; the catalog is unchanged unless "Also save to the catalog … | R39 (Step ① Special conditions tab) |  |
| RUL-19 | The HQ reporting condition shows the Annual report due date in place of its placeholder | R41 (Step ① Special conditions tab) |  |
| RUL-20 | Annual report due defaults to 30 days after the permit end and follows it until the lead picks a date; then the lead's … | R51 (Step ② Finalize the letter) |  |
| RUL-21 | Each district's letter contacts are picked only from that district's users; no free entry. A person appears once per … | R53 (Step ② Finalize the letter) |  |
| RUL-22 | Contacts are seeded once: the district lead for all parks, plus published members whose point-of-contact parks are on … | R54 (Step ② Finalize the letter) |  |
| RUL-23 | An SA can only request contact changes, and only for the district they belong to; requests do not change the letter … | R46 (Complete supporting review dialog) |  |
| RUL-24 | "Specific parks" with nothing checked is saved as all parks | R53 (Step ② Finalize the letter) |  |
| RUL-25 | On the letter, an all-parks contact is listed once per district; a park-specific contact is listed under each park it … | R58 (Step ② Finalize the letter) |  |
| RUL-26 | Finalize letter and approval are blocked while a district with authorized parks has no contact; a warning names the … | R59 (Step ② Finalize the letter) |  |
| RUL-27 | The signer is picked from the list of authorized signers; the administrator's default is preselected | R60 (Step ② Finalize the letter) |  |
| RUL-28 | Only the three body paragraphs of the letter can be reworded. Dates, parks, conditions, contacts and specimens come … | R61 (Step ② Finalize the letter) |  |
| RUL-29 | Pasted paragraph text keeps bold, italics and line breaks only | R63 (Step ② Finalize the letter) |  |
| RUL-30 | An unedited paragraph keeps following the live values; an edit emptied or equal to the default counts as unedited | R63 (Step ② Finalize the letter) |  |
| RUL-31 | The letterhead comes from the template and is not edited per permit | R61 (Step ② Finalize the letter) |  |
| RUL-32 | Steps ② and ③ always show the same letter | R49 (Step ② Finalize the letter) |  |
| RUL-33 | The Authorized collection section prints only when at least one specimen is authorized | R65 (Step ② Finalize the letter) |  |
| RUL-34 | Approval freezes the letter with the approval date and approving user, moves the permit to Out for signature, and locks … | R69, R70 (Step ③ Review & send) |  |
| RUL-35 | Unfinished supporting reviews warn at approval but never block it | R68 (Step ③ Review & send) |  |
| RUL-36 | Completing a supporting review changes no status, survives a researcher resubmit, and is cleared only by that … | R48 (Complete supporting review dialog) |  |
| RUL-37 | Issues can be flagged by any assigned reviewer, only while the permit is Under review | R28 (Step ① Application record, Form tab) |  |
| RUL-38 | Comments are shared with the permit detail page's thread; newest first | R42 (Step ① Comments tab) |  |
| RUL-39 | Documents are listed in review order: study proposal, study area map, permit details, résumés, signed forms; unknown … | R31 (Step ① Application record, Documents tab) |  |
| RUL-40 | At approval, the RA and every SA get EM-I; the researcher gets nothing until the permit is Active | R71 (Step ③ Review & send) |  |
| RUL-41 | Every programmatic scroll honors reduced motion; after a row is removed, focus returns to the same position in the list | R6 (whole feature) |  |
| RUL-42 | Request changes and Reject permit are offered to the lead in the wizard footer on every step, and open the dialogs the … | R12 (Review wizard frame) |  |
| RUL-43 | Every change saves when it is made; the lead sees "Saving…" then "Saved"; a failed save keeps the change on screen … | R2, R3 (whole feature) |  |
| RUL-44 | A second save of an item someone else just changed is refused, naming who changed it | R4 (whole feature) |  |
| RUL-45 | The lead's changes are recorded with who and when; the researcher never sees the analyst's name | R5 (whole feature) |  |
| RUL-46 | Text fields have a maximum length | R7 (whole feature) |  |

## Objects

| Item | Statement | Covered by | Or excluded because |
|---|---|---|---|
| OBJ-1 | Letter settings (per permit) | R50 (Step ② Finalize the letter) |  |
| OBJ-2 | Authorized parks | R19 (Step ① Application record, Form tab) |  |
| OBJ-3 | Permit type | R22 (Step ① Application record, Form tab) |  |
| OBJ-4 | Applied special condition | R34 (Step ① Special conditions tab) |  |
| OBJ-5 | Letter contact | R53 (Step ② Finalize the letter) |  |
| OBJ-6 | Contact change request | R46 (Complete supporting review dialog) |  |
| OBJ-7 | Authorized specimen | R27 (Step ① Application record, Form tab) |  |
| OBJ-8 | Comment | R42 (Step ① Comments tab) |  |
| OBJ-9 | Issue for the researcher | R28 (Step ① Application record, Form tab) |  |
| OBJ-10 | Supporting review mark | R47 (Complete supporting review dialog) |  |
| OBJ-11 | Approved letter | R69 (Step ③ Review & send) |  |
| OBJ-12 | Review document | R31 (Step ① Application record, Documents tab) |  |

## Actors

| Item | Statement | Covered by | Or excluded because |
|---|---|---|---|
| ACT-1 | Responsible analyst (RA) | R1 (whole feature) |  |
| ACT-2 | System Admin | R1 (whole feature) |  |
| ACT-3 | Supporting analyst (SA) | R1 (whole feature) |  |
| ACT-4 | Not-assigned reviewer, Researcher | R1 (whole feature) |  |

## Spec decisions

| Item | Statement | Covered by | Or excluded because |
|---|---|---|---|


## Requirements per screen

| # | Screen | Prototype status | Release | Requirements |
|---|---|---|---|---|
| | Whole feature | | | R1 … R7 (7) |
| 01 | Review wizard frame | Done | first | R8 … R16 (9) |
| 02 | Step ① Application record, Form tab | In progress | first | R17 … R30 (14) |
| 03 | Step ① Application record, Documents tab | Done | first | R31, R32, R33 |
| 04 | Step ① Special conditions tab | Done | first | R34 … R41 (8) |
| 05 | Step ① Comments tab | Done | first | R42, R43, R44 |
| 06 | Complete supporting review dialog | Done | first | R45 … R48 (4) |
| 07 | Step ② Finalize the letter | Done | first | R49 … R65 (17) |
| 08 | Step ③ Review & send | Done | first | R66 … R71 (6) |
| | **8 screens** | | | 71 |

Counts are signals, not limits: how the work is sized and ordered is the build team's.

## Findings

- **the epic still has a 'Built on proposals awaiting validation' line: it is not exported** (1)
- **requirement still tagged inferred or proposed: not validated, so the epic is not exported** (16)
  - R3 (proposed (Q-9))
  - R4 (proposed (Q-8))
  - R5 (proposed (Q-14))
  - R26 (decided, not built; proposed (Q-13))
  - R27 (shown; proposed (Q-23))
  - R38 (decided; proposed (Q-23))
  - R50 (decided; proposed (Q-10))
  - R51 (decided; proposed (Q-10))
  - R54 (shown; proposed (Q-21))
  - R55 (decided; proposed (Q-22))
  - R59 (decided; proposed (Q-11))
  - R62 (proposed (Q-17))
  - R66 (decided; proposed (Q-18))
  - R68 (decided; proposed (Q-12))
  - R69 (decided; proposed (Q-12))
  - R70 (proposed (Q-16))
- **requirement names an open question the epic's Open questions does not list** (14)
  - R3: Q-9
  - R4: Q-8
  - R5: Q-14
  - R26: Q-13
  - R27: Q-23
  - R38: Q-23
  - R54: Q-21
  - R55: Q-22
  - R59: Q-11
  - R62: Q-17
  - R66: Q-18
  - R68: Q-12
  - R69: Q-12
  - R70: Q-16

## Accepted by the user

None yet. Each finding the user accepts is listed here with the date.

## Added by hand

Findings the script cannot see (for example, a requirement that fixes the layout of an In progress screen). Kept when the script rewrites this file.
