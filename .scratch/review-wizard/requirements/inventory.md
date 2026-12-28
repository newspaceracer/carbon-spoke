# Inventory — review-wizard

Harvested: 2026-12-27 · Prototype commit: c2e8605, plus uncommitted changes (line numbers refer to the files as read) · Spec: none; written record is `docs/stories-review-wizard.md` (untracked) and the three related story files
Covers: the whole wizard at `/final-letter` (steps ①–③, its dialogs, its footer). Shared files were read by region, as listed under Scope.

Tags: `shown` the prototype does it · `decided` a spec, decision record, reasoned code comment or interview says so (`decided, not built` when the prototype does not do it yet) · `inferred` the harvester's reading, to be confirmed.

Source shorthand: `fl:` = `final-letter.astro`; `S1`–`S6` = `stories-review-wizard.md` stories; `contacts S1/S2` = `stories-final-letter-district-contacts.md`; `chrome S1` = `stories-finalize-letter-step-chrome.md`; `uir S1/S2` = `stories-review-wizard-ui-review.md`; `matrix §n` = `permissions-matrix.md`.

## Scope

Owned files (watched for drift, read in full):
- `src/pages/final-letter.astro` (markup and script, lines 1–3330; the `<style>` block was not read: it holds layout only)
- `src/lib/review-complete.ts`
- `src/data/review-documents.ts`
- `docs/stories-review-wizard.md`

Shared files, watched (hold a block that exists only for this feature):
- `src/components/PermitHeader.astro` — the `context="finalize"` branches: the primary button's `permit:approve`, the `permit:request-changes` and `permit:reject` listeners, the Request changes and Reject permit dialogs (lines 277–320, 482–500, 623–720, 880–890). Read by search, not in full.
- `src/lib/permissions.ts` — lines 1–140 (eligibility, `actsAsResponsible`)
- `src/lib/conditions-editor.ts` — read by search (owner groups, add/edit/remove/reorder, `canEdit`)
- `docs/stories-final-letter-district-contacts.md`, `docs/stories-finalize-letter-step-chrome.md`, `docs/stories-review-wizard-ui-review.md` — titles, out-of-scope lines and open questions only

Shared files read (not watched):
- `src/lib/review-thread.ts` — comment, reply and issue stores; record section slugs
- `src/components/ApplicationReview.astro`, `src/components/application/*` — which record items carry an Edit button (by search)
- `docs/permissions-matrix.md` — §2, §5.1–5.3, §8, §9
- Not read: `src/lib/record-edit.ts`, `src/lib/issue-ui.ts`, `src/lib/text-anchors.ts`, `src/lib/comment-mentions.ts`, `src/components/DocumentViewer.astro`, `src/components/AnalysisTeam.astro`. Their behavior is recorded only as far as the wizard's own code shows it.

## Actors

| ID | Actor | Does what here | Source | Tag |
|---|---|---|---|---|
| ACT-1 | Responsible analyst (RA) | Walks all three steps: corrects the record, curates conditions, sets the letter, approves | fl:26-35, fl:972-982 | decided (S1) |
| ACT-2 | System Admin | Acts as the lead on any permit, whatever their permit-role | permissions.ts:102-106 | decided (matrix §5.2) |
| ACT-3 | Supporting analyst (SA) | Step ① only: reads the record, curates conditions, comments, flags issues, requests contact changes for their own district, completes their review | fl:30-35, fl:2272-2282 | decided (S1, S4) |
| ACT-4 | Not-assigned reviewer, Researcher | Cannot open the wizard; sent to the permit detail page | fl:983-985 | decided (S1) |

## Objects

| ID | Object | Fields shown | Lifecycle | Source | Tag |
|---|---|---|---|---|---|
| OBJ-1 | Letter settings (per permit) | Permit start, Permit end, Annual report due, signer, the three editable body paragraphs | Seeded from the application; edited through Under review; frozen at approval | fl:1026-1066 | shown |
| OBJ-2 | Authorized parks | Park, District | Seeded from the application's study areas; edited on steps ① and ②; drives permit type | fl:1146-1163 | shown |
| OBJ-3 | Permit type | Single-district / Multi-district | Derived from the districts that have authorized parks; never chosen | fl:1212-1220 | decided (matrix §8.1) |
| OBJ-4 | Applied special condition | Owner (Headquarters or a district), text, order within owner | Auto-attached from the catalog on first load; added, edited, reordered, removed | fl:1045-1048, conditions-editor.ts | shown |
| OBJ-5 | Letter contact | Person (a district user), park scope (all parks on this permit, or specific parks) | Seeded from the district roster; then user-owned; locked at approval | fl:909-912, fl:1011-1025 | decided (contacts S1) |
| OBJ-6 | Contact change request | Requester, kind (add / edit / remove), summary | Raised by an SA; accepted or declined by the lead, or withdrawn by the requester | fl:913-918, fl:1487-1516 | decided (contacts S1) |
| OBJ-7 | Authorized specimen | Species, Quantity, Portion, Condition | Seeded from the application; added, edited, removed by the lead | fl:1827-1896 | shown |
| OBJ-8 | Comment | Author, date, text, mentions, quoted passage (optional), replies | Posted; replied to. Shared with the permit detail page's thread | fl:2399, fl:2568-2618 | shown |
| OBJ-9 | Issue for the researcher | Record section, quoted passage (optional), text, author | Draft → sent (Request changes) → addressed / not addressed → resolved | review-thread.ts:9-20 | decided (code comment) |
| OBJ-10 | Supporting review mark | Reviewer, date completed | Set by Complete review; cleared only by the reviewer's Reopen review | review-complete.ts:1-5 | decided (S4) |
| OBJ-11 | Approved letter | The letter exactly as approved, approval date, approving user | Created at approval; never re-derived | fl:2239-2251 | decided (S6) |
| OBJ-12 | Review document | Short type label, file name, pages, size | Uploaded with the application; listed in a fixed review order | review-documents.ts | shown |

## Screens

| ID | Screen | Reached from | Source | Tag |
|---|---|---|---|---|
| SCR-1 | Wizard frame: permit header, breadcrumb (Permits › permit # › Review), progress indicator, step heading, footer actions | Permit detail → **Start review** / **Open review**; `/final-letter/` | fl:357-400, fl:684-697 | shown |
| SCR-2 | Step ① Review & conditions — Application record, **Form** tab | SCR-1, default step | fl:409-481 | shown |
| SCR-3 | Step ① — Application record, **Documents** tab | Tab; **View CV**; "Answered in study proposal" links | fl:486-497, fl:3118-3190 | shown |
| SCR-4 | Step ① — Working panel, **Special conditions** tab | Default tab of the working panel | fl:501-523 | shown |
| SCR-5 | Step ① — Working panel, **Comments** tab | Tab; **Comment** on a selection; a comment marker | fl:527-550 | shown |
| SCR-6 | Add / edit condition dialog | **Add condition**, edit on a condition | conditions-editor.ts:136-200 | shown |
| SCR-7 | Study areas dialog (staged park editing on step ①) | Edit on Study areas | fl:1382-1402 | shown |
| SCR-8 | Change of district span confirmation | Any park change that empties or adds a district | fl:724-737, fl:1320-1368 | decided (matrix §8.1) |
| SCR-9 | Specimen dialog (add / edit) | **Add a specimen type**, edit on a row | fl:745-767 | shown |
| SCR-10 | Issue dialog | **Add issue for the researcher**, **Issue** on a selection | fl:2967-3019 | shown |
| SCR-11 | Complete supporting review dialog (confirm the district contacts) | SA's **Complete review** | fl:832-846 | decided (contacts S1) |
| SCR-12 | Step ② Finalize the letter — fields and live letter | Lead's **Finalize review**; progress indicator | fl:556-665 | shown |
| SCR-13 | Contact dialog (add / edit a letter contact) | **Add contact**, edit on a contact | fl:803-826, fl:1704-1736 | shown |
| SCR-14 | Change signer dialog | **Change signer** | fl:773-796 | shown |
| SCR-15 | Step ③ Review & send — recap and full letter | Lead's **Finalize letter** | fl:668-679, fl:2176-2218 | shown |
| SCR-16 | Approval confirmation dialog | Step ③ primary action | fl:700-718 | shown |
| SCR-17 | Request changes dialog, Reject permit dialog (owned by permit-detail) | Header menu; footer **Request changes** / **Reject permit** | PermitHeader.astro:277-320, fl:693-694 | shown (uncommitted) |
| SCR-18 | Comments header panel and per-section threads (`?comments=anchored`) | Query flag only | fl:328-353, fl:2703-2899 | shown |

## States

| ID | Screen or element | State | What the user sees | Source | Tag |
|---|---|---|---|---|---|
| STA-1 | SCR-1 | Review not started, or viewer not assigned | Redirect to the permit detail page | fl:983-985 | shown |
| STA-2 | SCR-1 | Permit not Under review | Story: redirect. Prototype: the wizard still opens | S1; fl:983 | decided (interview 2026-12-27, Q-3) |
| STA-3 | SCR-1 | Viewer is an SA | Progress shows step ① only; heading reads "Supporting review"; primary action **Complete review**; no Request changes / Reject permit | fl:2275-2300 | decided (S1) |
| STA-4 | SCR-1 | Returning viewer | Opens on the last step they used; an SA always on step ① | fl:2283 | decided (S1) |
| STA-5 | SCR-1 | Step change | Page scrolls to top; focus moves to the step title | fl:2311-2316 | decided (S1) |
| STA-6 | SCR-2 | Lead | Title, category, authorized parks and specimens have an Edit control (narrowed by Q-4); save indicator "Saving…" → "Saved" and a **Changes saved** toast per burst | fl:3192-3218, ApplicationReview.astro:8 | decided (interview 2026-12-27, Q-4) |
| STA-7 | SCR-2 | SA | Inputs disabled; add / edit / remove hidden; Expand all, Collapse all, View CV, issue controls and the selection bar stay | fl:3298-3316 | decided (S2) |
| STA-8 | SCR-2 | Section has comments on passages | A count tag on the section header; a comment button with a count beside the item; passages highlighted | fl:2442-2504 | shown |
| STA-9 | SCR-2 | Text selected in the record | A small bar with **Comment** and **Issue** (Issue only while Under review) | fl:2901-2924 | shown |
| STA-10 | SCR-2 | Working panel hidden | Record takes the center; **Show working panel** appears; remembered per viewer | fl:3266-3292 | shown |
| STA-11 | SCR-3 | Opened from View CV | "Back to <section>" returns to the same spot in the Form tab | fl:3142-3178 | shown |
| STA-12 | SCR-4 | Count | The tab shows the number of applied conditions; hidden at zero | fl:1071-1077 | shown |
| STA-13 | SCR-5 | Passage changed since the comment | "This passage has changed since the comment was posted."; no Show in record | fl:2641-2645 | shown |
| STA-14 | SCR-12 | A paragraph was edited | The paragraph is marked as edited; **Restore default wording** appears | fl:1990-2011 | decided (S5) |
| STA-15 | SCR-12 | No parks authorized | "No parks authorized yet — add one above." | fl:610 | shown |
| STA-16 | SCR-12 contacts | Lead | Add contact, edit, remove; pending requests with Accept / Decline | fl:1601-1666 | decided (contacts S1) |
| STA-17 | SCR-11 contacts | SA, own district | Inline person and scope controls; "Request to add"; own pending requests with Withdraw | fl:1613-1646 | decided (contacts S1) |
| STA-18 | SCR-11 contacts | SA, another district | Read-only, "Not your district — managed by its reviewer." | fl:1649-1650 | shown |
| STA-19 | SCR-12 contacts | District has no contact | "No contacts on the letter for this district yet." | fl:1647 | shown |
| STA-20 | SCR-12 contacts | struck (Q-3) | | fl:1430, fl:623-629 | struck |
| STA-21 | SCR-16 | An SA has not completed their review | Warning "N review(s) not complete" with names; approval still allowed | fl:2226-2236 | decided (S6) |
| STA-22 | SCR-13 / SCR-11 | A contact's scope covers no park on the permit | "No parks on this permit — will not print" | fl:1458-1462 | shown |

## Actions

| ID | Screen | Action (control and label) | Result | Source | Tag |
|---|---|---|---|---|---|
| ACN-1 | SCR-1 | Progress indicator step | Lead jumps to that step | fl:2320 | decided (S1) |
| ACN-2 | SCR-1 | **Back** (steps ② and ③) | Previous step | fl:2321 | shown |
| ACN-3 | SCR-1 | **Cancel** | Permit detail page; nothing is undone (edits are already saved) | fl:687 | shown |
| ACN-4 | SCR-1 | Primary button (footer and header, same label and action) | ① lead **Finalize review** → step ②; ① SA **Complete review** → SCR-11; ② **Finalize letter** → step ③; ③ → SCR-16 | fl:2290-2378 | decided (S1) |
| ACN-5 | SCR-1 | **Request changes**, **Reject permit** in the footer (lead only) | Open the same dialogs as the header menu | fl:693-694, fl:2380-2389 | decided (interview 2026-12-27, Q-1) |
| ACN-6 | SCR-2 | Edit a record item | Saves at once; the letter and step ② recap follow | fl:1118-1144 | shown |
| ACN-7 | SCR-2 | **Expand all** / **Collapse all**; section headers | Open and close record sections | fl:3221-3237 | shown |
| ACN-8 | SCR-2 | "Needs a closer look" link | Opens the section holding the answer and scrolls to it | fl:3239-3251 | shown |
| ACN-9 | SCR-2 | **View CV** on a person | Opens that file in the Documents tab | fl:3160-3190 | decided (S2) |
| ACN-10 | SCR-7 | Pick parks, **Save** | Applies the selection; if a district is added or emptied, SCR-8 opens after this dialog closes | fl:1382-1402 | shown |
| ACN-11 | SCR-8 | **Remove park** (confirm) / **Keep park** | Confirm applies the change; any other close restores the previous parks | fl:1360-1368 | decided (S2) |
| ACN-12 | SCR-9 | **Add specimen** / **Save specimen** | Adds or replaces a row; Species is required | fl:1886-1896 | shown |
| ACN-13 | SCR-2 | Remove specimen | Row removed at once, no confirmation | fl:1879-1883 | shown |
| ACN-14 | SCR-2 | Select text → **Comment** (or ⌘/Ctrl+Alt+M) | Comments tab opens with the passage quoted above the composer | fl:2938-2965 | shown |
| ACN-15 | SCR-2 | Select text → **Issue**; **Add issue for the researcher** per section | Opens SCR-10; the issue is saved as a draft on that section | fl:2976-3019 | decided (S2) |
| ACN-16 | SCR-4 | **Add condition** → From catalog / Write manually → **Save condition** | Adds to the end of that owner's section | conditions-editor.ts:136-200 | decided (S3) |
| ACN-17 | SCR-4 | Edit, **Move up**, **Move down**, **Remove condition** | Text changes on this permit only; reorder within the owner; remove at once | conditions-editor.ts:96-110, 204-215 | decided (S3) |
| ACN-18 | SCR-5 | **Add comment** (or ⌘/Ctrl+Enter) | Posted at the top of the thread; toast "Comment posted", naming anyone mentioned | fl:3047-3065 | shown |
| ACN-19 | SCR-5 | **Reply** | Inline composer; reply shown under the comment; toast "Reply posted" | fl:2587-2618 | shown |
| ACN-20 | SCR-5 | **Show in record** on a quoted comment; a marker or highlighted passage in the record | Each jumps to the other and flashes it | fl:2506-2566 | shown |
| ACN-21 | SCR-11 | **Confirm & complete review** | Records the review complete (who, when), emails the RA (EM-L), returns to the permit | fl:2326-2346 | decided (S4) |
| ACN-22 | SCR-12 | Permit window, Annual report due date pickers | Letter updates; the report date follows the end date until the lead picks one | fl:1921-1936 | decided (S5) |
| ACN-23 | SCR-12 | **Add parks** multi-select; remove a park | Same data as step ①; a span change opens SCR-8 | fl:1370-1416 | decided (S5) |
| ACN-24 | SCR-13 | **Save** on a contact (lead) | Adds or changes the entry; letter updates | fl:1723-1736 | decided (contacts S1) |
| ACN-25 | SCR-12 | Remove a contact (lead) | Removed at once, no confirmation | fl:1761 | shown |
| ACN-26 | SCR-12 | **Accept** / **Decline** a change request | Accept applies it to the letter; toast "Change applied" / "Request declined" | fl:1508-1516 | decided (contacts S1) |
| ACN-27 | SCR-11 | SA changes a person or scope, **Request to add**, request removal, **Withdraw** | One pending request per entry and kind; toast "Change requested — pending your lead's approval"; the letter does not change | fl:1487-1507 | decided (contacts S1) |
| ACN-28 | SCR-14 | **Save** | Signer's name and classification print on the letter | fl:1817-1825 | decided (S5) |
| ACN-29 | SCR-12 | Edit a body paragraph in the letter | Saved when focus leaves; Escape abandons the edit | fl:2013-2037 | decided (S5) |
| ACN-30 | SCR-12 | **Restore default wording** | All three paragraphs reset; toast "Default wording restored" with **Undo** | fl:2039-2056 | decided (S5) |
| ACN-31 | SCR-16 | Confirm approval | Letter frozen; status → Out for signature; returns to the permit | fl:2237-2256 | decided (S6) |
| ACN-32 | SCR-2 | Hide / Show working panel | Toggles the panel; opening a panel tab or jumping to a comment re-opens it | fl:3266-3292 | shown |

## Rules

| ID | Rule | Source | Tag |
|---|---|---|---|
| RUL-1 | The wizard opens only when review has started and the viewer is the permit's RA, an SA on it, or a System Admin | fl:962-985 | decided (S1) |
| RUL-2 | A viewer acts as RA only with the Responsible permit-role and eligibility for it on this permit type; a System Admin always does | permissions.ts:98-106 | decided (matrix §2) |
| RUL-3 | The wizard is closed in every status but Under review | S1 | decided (Q-3) |
| RUL-4 | Moving between steps changes no status and locks nothing; the lead can go back and edit until approval | fl:2364-2372 | decided (S5) |
| RUL-5 | Only the lead edits the application record; for an SA it is read-only | fl:981, fl:3298 | decided (matrix §5.3) |
| RUL-6 | Applicant identity (research team, institution, participants, submitted dates) is read-only for everyone; the lead edits title, category, authorized parks, specimens | S2; fl:37-43 | decided (Q-4) |
| RUL-7 | Permit type is derived: parks in two or more districts → Multi-district, one → Single-district | fl:1212-1220 | decided (matrix §8.1) |
| RUL-8 | A park change that empties a district or adds a district must be confirmed first; cancelling restores the previous parks | fl:1320-1368 | decided (S2) |
| RUL-9 | Dropping a district removes its applied special conditions, its SAs from the analysis team, and its letter contacts no longer print | fl:1250-1263, fl:1302-1307 | decided (matrix §8.1) |
| RUL-10 | A type flip reassigns the RA: multi → single, the remaining district's Lead; single → multi, an HQ Technical Reviewer. The new and outgoing RA are emailed (EM-F, EM-G) | fl:1265-1296 | decided (matrix §8.1) |
| RUL-11 | The outgoing RA becomes an SA if still relevant to a district on the permit, else is removed; the confirmation names the new RA and says "you will no longer be the Responsible analyst" | matrix §8.1 | decided, not built |
| RUL-12 | A system-reassigned RA cannot be chosen by the editor | matrix §8.1 | decided |
| RUL-13 | Parks edited on step ① and step ② are the same set | fl:1146-1154 | decided (S2) |
| RUL-14 | Conditions are grouped by owner: Headquarters, then each district with authorized parks; numbered from 1 within each owner, in letter order | conditions-editor.ts:6-12, fl:2067-2080 | decided (S3) |
| RUL-15 | A condition cannot move to another owner's section | conditions-editor.ts:96 | decided (S3) |
| RUL-16 | An SA edits only their own owner section (their district; an HQ reviewer edits Headquarters) | S3 | decided (Q-2) |
| RUL-17 | Owner sections are ordered for the reader: own district, Headquarters, other districts. The letter prints Headquarters first | fl:1904-1905, fl:2069-2080 | decided (S3) |
| RUL-18 | Editing a condition changes its wording on this permit only; the catalog is unchanged unless "Also save to the catalog for reuse" is checked on a new one | conditions-editor.ts:178-195 | decided (S3) |
| RUL-19 | The HQ reporting condition shows the Annual report due date in place of its placeholder | fl:1910-1913, fl:2057-2060 | decided (S3) |
| RUL-20 | Annual report due defaults to 30 days after the permit end and follows it until the lead picks a date; then the lead's date is kept | fl:1029-1034, fl:1930 | decided (S5) |
| RUL-21 | Each district's letter contacts are picked only from that district's users; no free entry. A person appears once per district | fl:1463-1473, fl:798-802 | decided (contacts S1) |
| RUL-22 | Contacts are seeded once: the district lead for all parks, plus published members whose point-of-contact parks are on the permit. After that the list is the user's | fl:1011-1025 | shown; open in contacts S1 |
| RUL-23 | An SA can only request contact changes, and only for the district they belong to; requests do not change the letter until the lead accepts | fl:1432-1440, fl:1487-1507 | decided (contacts S1) |
| RUL-24 | "Specific parks" with nothing checked is saved as all parks | fl:1577-1586 | shown |
| RUL-25 | On the letter, an all-parks contact is listed once per district; a park-specific contact is listed under each park it covers | fl:2082-2115 | decided (contacts S1) |
| RUL-26 | Finalize letter and approval are blocked while a district with authorized parks has no contact; a warning names the district and the page moves to its contacts | fl:2347-2361 | decided (contacts S2) |
| RUL-27 | The signer follows the permit type: multi-district = an HQ signer (administrator's default preselected); single-district = the district's signer (district lead by default, or the member or external person the district set), changeable to another district member | user, 2026-12-28; data/letter-signers.ts; fl: validSigners | decided |
| RUL-28 | Only the three body paragraphs of the letter can be reworded. Dates, parks, conditions, contacts and specimens come from fields | fl:1056-1061 | decided (S5) |
| RUL-29 | Pasted paragraph text keeps bold, italics and line breaks only | fl:1967-1988 | decided (S5) |
| RUL-30 | An unedited paragraph keeps following the live values; an edit emptied or equal to the default counts as unedited | fl:1956-1965, fl:2021-2022 | decided (S5) |
| RUL-31 | The letterhead comes from the template and is not edited per permit | fl:52-54 | decided (S5) |
| RUL-32 | Steps ② and ③ always show the same letter | fl:1938-1941 | decided (code comment) |
| RUL-33 | The Authorized collection section prints only when at least one specimen is authorized | fl:2121-2129 | shown |
| RUL-34 | Approval freezes the letter with the approval date and approving user, moves the permit to Out for signature, and locks the contact set | fl:2237-2256 | decided (S6) |
| RUL-35 | Unfinished supporting reviews warn at approval but never block it | fl:711, fl:2226-2236 | decided (matrix §5.3) |
| RUL-36 | Completing a supporting review changes no status, survives a researcher resubmit, and is cleared only by that reviewer's Reopen review | review-complete.ts:1-5 | decided (S4) |
| RUL-37 | Issues can be flagged by any assigned reviewer, only while the permit is Under review | fl:2976-2977 | decided (S2) |
| RUL-38 | Comments are shared with the permit detail page's thread; newest first | fl:2391-2395, fl:547 | decided (code comment) |
| RUL-39 | Documents are listed in review order: study proposal, study area map, permit details, résumés, signed forms; unknown types last | review-documents.ts:28-37 | decided (code comment) |
| RUL-40 | At approval, the RA and every SA get EM-I; the researcher gets nothing until the permit is Active | S6 | decided, not built |
| RUL-41 | Every programmatic scroll honors reduced motion; after a row is removed, focus returns to the same position in the list | fl:875-900 | decided (uir S1) |
| RUL-42 | Request changes and Reject permit are offered to the lead in the wizard footer on every step, and open the dialogs the permit header owns | interview 2026-12-27, Q-1 | decided |
| RUL-43 | Every change saves when it is made; the lead sees "Saving…" then "Saved"; a failed save keeps the change on screen (failure: proposed, Q-9) | fl:3192-3218 | shown; open: Q-9 |
| RUL-44 | When two reviewers change the same item, the last save wins | Q-8 | decided (interview 2026-12-27, Q-8) |
| RUL-45 | The lead's changes are recorded with who and when; the researcher never sees the analyst's name | Q-14 | decided (interview 2026-12-27, Q-14) |
| RUL-46 | Text fields have a maximum length | Q-15 | inferred; open: Q-15 |
| RUL-47 | The lead sets the date printed on the letter; it starts as today | interview 2026-12-27, Q-16; fl: Letter date field | decided |
| RUL-48 | A value the lead edits in the wizard follows the same rules as the same field on the application form (functionally the same; the control may differ) | user, 2026-12-27; SpecimenDialog.astro, lib/specimen-fields.ts | decided |

## Prototype artifacts (not requirements)

| Artifact | Where | Stands in for |
|---|---|---|
| `localStorage` keys `permit-final-`, `permit-parks-`, `permit-conditions-`, `permit-comments-`, `permit-comment-replies-`, `permit-team-`, `permit-issues-`, `permit-letter-`, `permit-status-`, `permit-review-started-`, `permit-review-complete-`, `permit-finalize-step-` | fl:59-67, fl:956-960 | The permit's stored review data, shared by everyone on the permit |
| `demo-identity`, `demo-permit-role-${id}` | permissions.ts:87 | Sign-in and the analysis-team assignment |
| `currentUser` is always the seeded RA's name | fl:297 | The signed-in user as author of comments, replies, issues and the approval |
| Simulated email (`sendEmail`) | fl:1292-1295 | Real notifications |
| Random HQ reviewer on a single → multi flip | fl:1278-1280 | The production HQ tiebreak rule (matrix §9) |
| Four hard-coded signers and the default `sig-quintero` | fl:237-243 | The administrator's signer list and default |
| The letter is HTML; the frozen copy is saved HTML | fl:56-57, fl:2245 | A PDF generated once at approval from the same template |
| "Submitted Jul 9, 2026" header fact; today's date on the letter | fl:107, fl:1944 | The real submission date; the approval date |
| 800 ms "Saving…" delay and the toast | fl:3206-3216 | A real save with a real outcome |
| `final-letter-panel-hidden` | fl:3270 | A per-user display preference |
| One sample permit behind the route | `src/data/permit.ts` | Any permit by number |

## Sample data

| What | Name or value in the prototype | Where | Useful for |
|---|---|---|---|
| The permit | the single permit in `src/data/permit.ts` (multi-district sample) | `/final-letter/` | every screen |
| Lead view | Identity **HQ Technical Reviewer**, permit-role Responsible analyst; click **Start review** on `/permit/` first | S1 prototype note | SCR-1 to SCR-16 |
| SA view | Identity **District Assistant Technical Reviewer**, permit-role Supporting analyst | S2 prototype note | STA-3, STA-7, SCR-11 |
| Populated district | North Coast Redwoods (the only district with a full member record) | fl:142-143 | contacts, change requests |
| Signers | Dana Sarabia (default), J. Okafor, R. Mendez, Priya Anand | fl:237-242 | SCR-14 |
| Anchored comments | `/final-letter/?comments=anchored` | fl:2403 | SCR-18 |

## Conflicts

| ID | One source says | Another says | Resolution |
|---|---|---|---|
| C-1 | S1, Out of scope: "Request changes and Reject permit stay in the permit header's **Open review** menu and aren't part of the wizard." | Uncommitted prototype: the footer shows **Reject permit** and **Request changes** to the lead on every step (fl:689-694) | Prototype wins: in the footer (Q-1) |
| C-2 | S3: "A Supporting analyst can edit only their own section… Other sections are read-only for them" | Prototype: the conditions editor is mounted with no edit limit, so an SA edits every owner's section (fl:1903-1915) | Story wins: own section only; `decided, not built` (Q-2) |
| C-3 | S1: the wizard redirects in any status other than Under review; S6: "The wizard closes to everyone" | Prototype: no status check on entry (fl:983). Step ② has a "Contacts locked" state for Out for signature, and contacts S1 Test 4 expects to see it | Stories win: the wizard closes; STA-20 struck (Q-3) |
| C-4 | S6: primary action **Approve permit**, dialog "Approve this permit?", subtitle "The full package, then approve the permit." | Prototype: **Send for signature**, "Send this letter for signature?", "The full package, then send for signature" (fl:126, fl:704, fl:2293) | Story wins; the prototype now says Approve permit |
| C-5 | S2: applicant identity is read-only for everyone; the lead edits title, category, parks, specimens | Prototype: every record item has an Edit control for the lead, including participants, data-collection answers, document facts, and the PI and organization cards that feed the letter's address (ApplicationReview.astro:8, fl:1129-1141) | Story wins: four editable items (Q-4) |
| C-6 | matrix §3, §5.3 note, §8.2: two-signature activation, in-system DocuSign, a second signer | S6: "There's no in-system signing (DocuSign was dropped)"; the RA uploads the signed letter | S6 wins; the matrix is stale (Q-5) |
| C-7 | fl:287-288, fl:1371: "originally single-district permits can't gain other districts' parks" | fl:260-263, matrix §8.1: the lock is dropped; a permit may flip either way | The newer comment and the matrix win; the old comments are stale |
| C-8 | chrome S1 open question: the District contacts hint still describes the old primary / park-contact model | Prototype hint: "Each district lead is the primary contact; park contacts attach automatically." (fl:622) | open: Q-17 |

## Shown but uncommitted

| Item | Why it looks uncommitted | Release |
|---|---|---|
| Anchored comments: per-section threads, header Comments panel, Resolve / Reopen (SCR-18) | Behind `?comments=anchored`; the code calls it a design study | later (Q-6) |
| Footer **Request changes** / **Reject permit** | Uncommitted, and contradicts S1 | first (Q-1) |
| Hide / Show working panel | Not in any story | later (Q-7) |
| Replies to comments, comment markers, passage highlights | In the prototype; `stories-comment-mentions` was not checked for them | later (Q-7) |

## Out of scope for this harvest

- The Request changes and Reject permit dialogs themselves, the issue round trip after sending, Start review, Reopen review, signed-letter upload and activation: owned by permit-detail.
- The document viewer's own controls: `stories-document-viewer`.
- @-mention typeahead mechanics: `stories-comment-mentions`.
- The catalog and auto-apply rules: `stories-special-conditions`.
- Keyboard and screen-reader fixes already written as `uir S1/S2`: cited as whole-feature requirements, not re-harvested.

## Terms to define

- Lead (RA or System Admin acting on the permit)
- Working panel
- Owner (of a condition: Headquarters or a district)
- Park scope (of a letter contact)
- Change request (contacts)
- Issue (for the researcher) versus Comment (internal)
- District span / permit type
- Body paragraph (the three rewordable paragraphs)

## Dependencies on other features

| Needs | Owned by |
|---|---|
| Start review / Open review entry, the header's primary button, Request changes and Reject permit dialogs | permit-detail |
| Analysis team roster and its review status rows | permit-detail |
| The comment thread and @-mentions | permit-detail |
| The condition catalog and its auto-apply rules | special-conditions |
| District members and their point-of-contact parks | district-administration |
| Signer list, default signer, report-due rule, letter template | templates-and-defaults |
| Email templates EM-F, EM-G, EM-I, EM-L | `docs/email-copy-notifications.md` |

## Gaps (questions for the interview)

Filed in `.scratch/open-questions.md` as Q-8 to Q-22: two people editing at once; a failed save; validation of the permit window and report date; approving with no parks; approving with pending contact requests; what the outgoing RA sees after a flip; whether record edits are logged; limits on text; the letter's date; the recap's district count; the HQ tiebreak; permits already in review at launch; contacts after parks change; confirmation on removing the last all-parks contact.

## Interview

| Date | Question | Answer |
|---|---|---|
| 2026-12-27 | Q-1 Decisions in the footer? | Yes, for the lead, every step |
| 2026-12-27 | Q-2 SA conditions scope | Own owner section only |
| 2026-12-27 | Q-3 Wizard after approval | Closes; "Contacts locked" dropped |
| 2026-12-27 | Q-4 Editable record items | Title, category, parks, specimens only |
| 2026-12-27 | Q-5 Two-signature flow | Gone; matrix §3, §5.3, §8.2 stale |
| 2026-12-27 | Q-6 Anchored comments | Later |
| 2026-12-27 | Q-8 to Q-14, Q-16 to Q-18, Q-21 to Q-23 | Validated in one pass; see the open-questions file. Changed from the proposal: Q-8 (last save wins), Q-10 (four date rules), Q-14 (existing logging), Q-16 (lead picks the letter date) |
| 2026-12-27 | Q-7 Replies, markers and highlights, Hide working panel | All later: ACN-19, ACN-20, ACN-32, STA-8, STA-10, STA-13 |

## Open questions

IDs only; the questions live in the open-questions file.

- Q-15 — RUL-46
- Q-19 — RUL-10
- Q-20 — RUL-22

