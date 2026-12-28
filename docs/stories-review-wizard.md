# Review Wizard — Jira Stories

Six stories covering the core journey of the **Review wizard** (`final-letter.astro`,
breadcrumb "Review"): the page an assigned reviewer enters from the permit's **Start
review** / **Open review** action to review the application, set special conditions,
finalize the permit letter, and approve the permit.

- **Story 1** — Gate the Review wizard to assigned reviewers while Under review
- **Story 2** — Review and correct the application record on step ①
- **Story 3** — Curate special conditions in the step ① working panel
- **Story 4** — Complete a supporting review from the Review wizard
- **Story 5** — Finalize the permit letter on step ②
- **Story 6** — Approve the permit and lock the letter on step ③

The wizard has three steps: **Review & conditions** (step ①), **Finalize the
letter** (step ②), and **Review & send** (step ③). The permit's **lead** is the
**Responsible analyst (RA)** or a **System Admin** acting on the permit. A
**Supporting analyst (SA)** works on step ① only.

These stories describe the core flow. Related work is already written and only
cross-referenced here:

- District contacts on the letter → [`stories-final-letter-district-contacts.md`](stories-final-letter-district-contacts.md)
- Section headers and step banners on steps ②–③ → [`stories-finalize-letter-step-chrome.md`](stories-finalize-letter-step-chrome.md)
- Keyboard, screen-reader, and wording fixes → [`stories-review-wizard-ui-review.md`](stories-review-wizard-ui-review.md)
- Documents tab and document viewer → [`stories-document-viewer.md`](stories-document-viewer.md)
- Comments and @-mentions → [`stories-comment-mentions.md`](stories-comment-mentions.md)
- Annual report due-date admin setting → [`stories-templates-and-defaults.md`](stories-templates-and-defaults.md) Story 9

Each story names the epic requirements it covers (**Epic requirements**, R-numbers
in `.scratch/review-wizard/requirements/epic.md`). The
Documents tab (R31–R33) and the Comments tab (R42–R43) are covered by the stories
linked above. R29, R30 and R44 are a later release.

**Already built?** The requirements decided after these six stories were built are
ticketed as change stories in
[`stories-review-wizard-changes.md`](stories-review-wizard-changes.md) and
[`stories-letter-signer.md`](stories-letter-signer.md). This file is the current
full description.

Role names follow [`permissions-matrix.md`](permissions-matrix.md). Email IDs (EM-I,
EM-L) refer to [`email-copy-notifications.md`](email-copy-notifications.md).

---

## Story 1 — Gate the Review wizard to assigned reviewers while Under review

**Story Title**
Gate the Review wizard to assigned reviewers while Under review

---

**Description**

As a Responsible analyst or Supporting analyst on a permit,
I want to open the Review wizard only when the permit is in review and I'm on its
analysis team,
So that only the people accountable for the review can change what the permit and
its letter say.

The wizard is one guided journey. The lead walks all three steps. A Supporting
analyst sees only step ①. The primary action changes with the step and the
viewer's permit-role.

**Roles affected:** System Admin, HQ Technical Reviewer, District Lead Technical
Reviewer, District Assistant Technical Reviewer (each as RA, SA, or Not assigned),
Researcher

**Epic requirements:** R1, R3–R5, R8–R16

**Out of scope:** Start review itself and the permit header's action model (see
`stories-permit-detail-page.md` Story 2). The Request changes and Reject permit
dialogs themselves: this story only adds a second way to open them.

**Prototype:**
- [Review wizard](https://newspaceracer.github.io/carbon-spoke/final-letter/) — view as HQ Technical Reviewer (RA on the multi-district sample permit); click **Start review** on the permit first

---

**Acceptance Criteria**

**Access & permissions**
- The wizard opens only when all three are true: the permit status is **Under
  review**, the RA has clicked **Start review**, and the viewer is the permit's RA,
  an SA on it, or a System Admin.
- Everyone else who opens the wizard URL is redirected to the permit detail page.
  That includes a Not-assigned reviewer, a Researcher, and anyone viewing a permit
  in any other status (Waiting for review, Returned to submitter, Out for
  signature, Active, and so on).

**Happy path**
- A progress indicator at the top shows the three steps: **Review & conditions**,
  **Finalize the letter**, **Review & send**.
- The page head shows "Step N of 3", the step title, and its subtitle.
- **Back** appears on steps ② and ③ and returns to the previous step. **Cancel**
  returns to the permit detail page without changing anything.
- The lead can jump to any step by selecting it in the progress indicator.

**UI & field details**
- The primary button's label depends on the step and the viewer:

  | Step | Lead (RA / System Admin) | Supporting analyst |
  |---|---|---|
  | ① Review & conditions | **Finalize review** | **Complete review** |
  | ② Finalize the letter | **Finalize letter** | — |
  | ③ Review & send | **Approve permit** | — |

- The permit header's primary button shows the same label as the footer button and
  does the same thing, in both the full header and the compact header that appears
  on scroll.
- For the lead, the footer also shows **Request changes** and **Reject permit** on
  every step. Each opens the same dialog as the same action in the permit header's
  menu. A Supporting analyst sees neither.
- For a Supporting analyst, the progress indicator shows only step ①, and the page
  head reads "Supporting review" in place of "Step N of 3".

**State & status transitions**
- The wizard reopens on the last step the viewer used on that permit. A Supporting
  analyst always opens on step ①.
- Moving between steps changes no status, permit-role, record type, or district
  span.
- When two reviewers change the same item, the later save replaces the earlier
  one. No warning is shown.
- Changes the lead makes are recorded the way the system already records changes
  to a permit. The wizard adds no new kind of log.

**Edge cases & constraints**
- When a step changes, the page scrolls to the top and focus moves to the step
  title.
- If a park change flips the district span and the viewer is no longer eligible to
  be RA (see Story 2), the viewer loses lead access. On the next load they get the
  view for their new permit-role, or the redirect if they're Not assigned.

---

**Testing notes**

- **Test 1 — Status gate:** As the RA, start review and open the wizard. Set the
  permit to Out for signature, then reload the wizard URL. Expect a redirect to the
  permit detail page. Repeat for Returned to submitter.
- **Test 2 — Not assigned:** As a District Assistant Technical Reviewer not on the
  analysis team, open the wizard URL. Expect a redirect.
- **Test 3 — Resume:** As the RA, go to step ②, leave, and reopen. Expect step ②.
- **Test 4 — Footer decisions:** As the RA, click **Request changes** in the footer
  on each step. Expect the same dialog the header menu opens. As an SA, expect no
  **Request changes** or **Reject permit** button.

---

**Open questions**
None — story appears complete.

---

## Story 2 — Review and correct the application record on step ①

**Story Title**
Review and correct the application record on step ①

---

**Description**

As a Responsible analyst,
I want to read the submitted application and correct the details the permit will
carry, right where I'm reviewing it,
So that the letter is built from accurate data and I don't have to hand-edit the
PDF later.

Step ① shows the application record (the **Form** and **Documents** tabs) on the
left and a sticky **Working panel** on the right. The applicant's identity is fixed
from the submission. Only the details the permit carries can be edited.

**Roles affected:** System Admin, Responsible analyst, Supporting analyst (any
eligible reviewer role), Researcher (receives issues)

**Epic requirements:** R2, R3, R17–R28, R72

**Out of scope:** The Documents tab (`stories-document-viewer.md`). Sending issues
to the researcher, which happens through the header's **Request changes** (see
`stories-permit-detail-page.md`). The Working panel's Special conditions tab is
Story 3.

**Prototype:**
- [Review wizard — step ①](https://newspaceracer.github.io/carbon-spoke/final-letter/) — view as HQ Technical Reviewer, then as District Assistant Technical Reviewer (SA)

---

**Acceptance Criteria**

**Access & permissions**
- The RA and System Admin can edit the project title, category, authorized parks
  (per district), and collected specimens inline on the record.
- For a Supporting analyst, the record is read-only. Every input is disabled and
  every add/edit/remove control is hidden. Section expand/collapse, **Expand all**
  / **Collapse all**, and **View CV** stay available.
- Every other answer on the record is read-only for everyone, including the
  research team, institution, participants, and submitted dates. Only the four
  items above have an edit control.

**Happy path**
- The RA edits a field. The change saves automatically. The save indicator shows
  "Saving…", then "Saved", and a **Changes saved** toast confirms each burst of
  edits.
- If a save fails, the indicator reads "Couldn't save" with a way to try again.
  The change stays on screen and no success toast shows.
- Each Research team person card has a **View CV** button. It opens that person's
  CV in the Documents tab.
- The four editable items follow the application form's rules for the same
  fields: the same accepted values, required fields, limits, and messages. The
  wizard adds no rule and relaxes none. The control itself may differ.
- **Add specimen** opens a dialog with **Species**, **Quantity**, **Size**, and
  **Condition**, all required as on the application form. An empty field shows
  the form's message (e.g. "Enter a species") and nothing is saved. Saving adds a
  row. Editing a row opens the same dialog prefilled.

**State & status transitions**
- Edits to authorized parks update the permit's district span right away. Two or
  more districts make it **Multi-district**, one makes it **Single-district**.
- After the outgoing RA confirms a span flip, their page reloads into what they
  may now see: the Supporting analyst view of step ① if they belong to a district
  still on the permit, or the permit detail page with a notice if they don't.
- If the span flips, the RA is reassigned to an eligible reviewer. Single-district
  → a District Lead Technical Reviewer becomes RA. Multi-district → an HQ Technical
  Reviewer becomes RA.

**UI & field details**
- A change that empties a district's last park, or adds a park from a new
  district, opens a confirmation modal before applying:
  - Heading: **Drop this district from the permit?**
  - Body names the districts dropped or added. When the span flips, it adds the
    new permit type and names the new RA, e.g. "It changes this to a
    single-district permit. [Name] becomes the Responsible analyst." If the
    person confirming is the outgoing RA, it ends "You will no longer be the
    Responsible analyst."
  - Buttons: **Keep park** (cancels and restores the previous parks) · **Remove
    park** (danger, applies the change).
- Any assigned reviewer can flag an **Issue** for the researcher on a record
  section. They can flag the whole section, or select text and click **Issue** to
  quote it. Issues are flaggable only while the permit is Under review.

**Edge cases & constraints**
- Removing a district also removes its district contacts and its district-owned
  special conditions from the permit.
- Park edits made here and on step ② are the same data. A change on either step
  shows on the other.

---

**Open questions**
None — story appears complete.

---

## Story 3 — Curate special conditions in the step ① working panel

**Story Title**
Curate special conditions in the Review wizard's working panel

---

**Description**

As a Responsible analyst or Supporting analyst,
I want to add, write, reorder, edit, and remove the permit's special conditions
beside the application,
So that the conditions match what the researcher actually proposed, and the letter
prints them without rework.

Conditions are grouped by owner: **Headquarters**, then each district on the
permit. Defaults and park- or activity-scoped conditions attach automatically
from the catalog (see `stories-special-conditions.md` and the auto-apply rules on
the catalog). This story covers curating the permit's own list.

**Roles affected:** System Admin, HQ Technical Reviewer, District Lead Technical
Reviewer, District Assistant Technical Reviewer (as RA or SA)

**Epic requirements:** R34–R41

**Out of scope:** Managing the catalog itself (`/special-conditions`). The read-only
Conditions view on the permit detail page.

**Prototype:**
- [Review wizard — Special conditions tab](https://newspaceracer.github.io/carbon-spoke/final-letter/) — view as HQ Technical Reviewer (RA), then as District Assistant Technical Reviewer (SA)

---

**Acceptance Criteria**

**Access & permissions**
- The RA and System Admin can edit every owner section.
- A Supporting analyst can edit only their own section. A district SA edits their
  district's section, and an HQ Technical Reviewer SA edits **Headquarters**. Other
  sections are read-only for them, with no **Add condition**, **Move up**, **Move
  down**, edit, or **Remove condition** controls.

**Happy path**
- Each owner section is a collapsible accordion with its applied conditions,
  numbered within the section in the order they print on the letter.
- **Add condition** opens a dialog with a content switcher: **From catalog** or
  **Write manually**. Only one path shows at a time.
  - **From catalog**: **Saved conditions** multi-select lists that owner's catalog
    items not already on the permit.
  - **Write manually**: a rich-text **Condition text** field (bold, italics, lists,
    links), plus the checkbox **Also save to the catalog for reuse**.
- **Save condition** adds the condition(s) to the end of that section.
- Editing a condition opens the same dialog with only the text field. It changes
  the wording on this permit only.
- **Move up** / **Move down** reorder within a section. A condition can't move
  into another owner's section.
- Sections appear in reader order: the viewer's own district first, then
  Headquarters, then the other districts.

**UI & field details**
- The **Special conditions** tab shows a count badge with the total applied.
- **Expand all** / **Collapse all** open and close every section. A section the
  viewer collapsed stays collapsed after edits.
- The HQ reporting condition shows its due date filled in from the step ②
  **Annual report due** date.

**State & status transitions**
- Changes save immediately and show on the permit detail's Conditions view and in
  the step ② letter preview.

---

**Open questions**
None — story appears complete.

---

## Story 4 — Complete a supporting review from the Review wizard

**Story Title**
Complete a supporting review from the Review wizard

---

**Description**

As a Supporting analyst,
I want to mark my review complete when I've finished my part,
So that the Responsible analyst knows I'm done adding conditions and comments.

**Roles affected:** Supporting analyst (any eligible reviewer role), Responsible
analyst (notified)

**Epic requirements:** R45–R48

**Out of scope:** Confirming and requesting changes to district contacts in the
completion modal (`stories-final-letter-district-contacts.md` Story 1). **Reopen
review**, which is on the permit header (`stories-permit-detail-page.md`
Story 2).

**Prototype:**
- [Review wizard — Complete review](https://newspaceracer.github.io/carbon-spoke/final-letter/) — view as District Assistant Technical Reviewer

---

**Acceptance Criteria**

**Access & permissions**
- Only a Supporting analyst sees **Complete review**. The RA and System Admin see
  **Finalize review** instead (Story 1).

**Happy path**
- The SA clicks **Complete review**. The district-contacts confirmation modal
  opens.
- The SA confirms. The system records the SA's review as complete, with who and
  when, and returns them to the permit detail page.
- The SA's row on the analysis team shows the review as complete on both the
  permit detail page and the wizard.

**Notifications**
- The RA receives **EM-L** with [Action] = "completed" and [Next step] = "They're
  done adding conditions and comments." EM-L is always sent.

**State & status transitions**
- Completing a review changes no permit status.
- The completion stays when the researcher resubmits. Only the SA's own **Reopen
  review** clears it.

---

**Testing notes**

- **Environment note:** All emails in the QA environment route to a shared ESA
  inbox. Notify the ESA team before testing so the email can be forwarded for
  verification. Do not test against real user email addresses in QA.

---

**Open questions**
None — story appears complete.

---

## Story 5 — Finalize the permit letter on step ②

**Story Title**
Finalize the permit letter's dates, parks, and signer

---

**Description**

As a Responsible analyst,
I want to set everything that prints on the permit letter while it regenerates
live beside me,
So that the letter is right before it's issued, and nobody edits the PDF by hand.

Everything on the letter comes from a field. The letterhead (Governor and
Director) comes from the template and isn't edited per permit.

**Roles affected:** System Admin, Responsible analyst

**Epic requirements:** R49–R52, R60–R65, R70, R72 (district contacts, R53–R59, are
in `stories-final-letter-district-contacts.md`)

**Out of scope:** District contacts (`stories-final-letter-district-contacts.md`).
Section headers and banners (`stories-finalize-letter-step-chrome.md`). The admin
setting that seeds the report due date (`stories-templates-and-defaults.md`
Story 9). Who appears in the HQ signer list and who a district's signer is (set on Templates & defaults and District management).

**Prototype:**
- [Review wizard — Finalize the letter](https://newspaceracer.github.io/carbon-spoke/final-letter/) — view as HQ Technical Reviewer, click **Finalize review**

---

**Acceptance Criteria**

**Access & permissions**
- Only the lead (RA or System Admin) reaches step ②.

**Happy path**
- The left column shows these field groups in order: **Addressed to**
  (read-only, from the application), **Permit window**, **Annual report due**,
  **Authorized parks**, **District contacts**, **Signature**.
- The right column shows the live letter, labeled "Final letter — updates as you
  go". Every field change re-renders it immediately.
- **Finalize letter** advances to step ③.

**UI & field details**
- **Letter date**: a single **Date on the letter**, hint "Defaults to today." The
  lead can change it. It prints at the top of the letter.
- **Permit window**: a date range with **Permit start** and **Permit end**
  (mm/dd/yyyy), prefilled from the requested dates. The application form's rules
  for requested dates apply here too. In addition: the end is on or after the
  start, the start isn't in the past, and the window is at most 12 months. A date
  that breaks a rule shows a message at the field and isn't saved.
- **Annual report due**: a single **Due date**, hint "Defaults to 30 days after the
  permit ends." It follows the end date until the RA picks a date. After that, the
  RA's date is kept. It can't be earlier than the permit end.
- **Authorized parks**: a filterable **Add parks** multi-select ("Search by park or
  district name") over every park, plus a **Park | District** table with a remove
  action per row. Empty state: "No parks authorized yet — add one above." Hint:
  "Same parks as Study areas. Changes update the letter's contact list and permit
  type." Dropping or adding a district uses the Story 2 confirmation.
- **Signature**: a contact tile for the signer, the person who signs the final
  letter. Their name and job title print on it.
  - **Multi-district** permit: an HQ signer, defaulting to the admin-configured
    default. **Change signer** lists the HQ signers.
  - **Single-district** permit: the district's signer, defaulting to the district
    lead unless the district set another member or an external person. **Change
    signer** lists that district's members.
  - When the permit type changes, the signer changes to the new type's default.
  - **Change signer** opens a modal with a searchable list ("Search signers by
    name…") and **Save**.
- The letter's three body paragraphs can be edited directly in the preview. Hint:
  "Select a body paragraph to edit its wording. Dates, parks, and conditions fill
  in automatically."
- **Restore default wording** appears only when at least one paragraph has been
  edited. It resets every edited paragraph, and the **Default wording restored**
  toast offers **Undo**.

**Edge cases & constraints**
- Pasted paragraph text keeps only bold, italics, and line breaks. All other
  markup and attributes are stripped.
- A paragraph that hasn't been edited keeps tracking live values (dates, permit
  type, project title, report due).
- **Finalize letter** is blocked while no park is authorized at all.
- **Finalize letter** is blocked while any district with authorized parks has no
  contact. A warning toast reads "Add a contact for [District]" / "Every district
  with authorized parks needs a contact on the letter." The page scrolls to that
  district's contacts.
- Advancing to step ③ locks nothing. The RA can come **Back** and edit until the
  permit is approved.

---

**Open questions**
None — story appears complete.

---

## Story 6 — Approve the permit and lock the letter on step ③

**Story Title**
Approve the permit and lock the letter for signature

---

**Description**

As a Responsible analyst,
I want to review the finished package and approve the permit,
So that the letter is fixed exactly as approved and is ready to sign offline.

There's no in-system signing (DocuSign was dropped). Approving locks the letter
and moves the permit to **Out for signature**. The RA then downloads the letter,
gets it signed, and uploads the signed copy from the permit header. That makes the
permit **Active** (covered in `stories-permit-detail-page.md`). The action is named **Approve permit** (it was "Send for signature").

**Roles affected:** System Admin, Responsible analyst, Supporting analyst
(notified, warned about), Researcher (no change until Active)

**Epic requirements:** R66–R69, R71

**Out of scope:** Uploading the signed letter and activation. Pulling an approved
letter back to Under review: there's no recall from Out for signature (follow-up,
not yet ticketed).

**Prototype:**
- [Review wizard — Review & send](https://newspaceracer.github.io/carbon-spoke/final-letter/) — view as HQ Technical Reviewer, advance to step ③

---

**Acceptance Criteria**

**Access & permissions**
- Only the lead (RA or System Admin) reaches step ③ and can approve.

**Happy path**
- Step ③ shows a recap of what's being issued: permit type and category, **Valid**
  dates, **Annual report due**, **Authorized parks** count, and **Special
  conditions** count. Below the recap is the full letter, read-only.
- **Approve permit** opens the confirmation modal. **Approve permit** in the modal
  approves the permit and returns the RA to the permit detail page.

**UI & field details**
- The step ③ footer button and the header's primary button read **Approve
  permit** (was "Send for signature").
- The step ③ subtitle no longer says "send for signature". It reads "The full
  package, then approve the permit."
- Confirmation modal:
  - Label: **Permit [Permit #]**
  - Heading: **Approve this permit?**
  - Body: "The letter locks and the permit moves to Out for signature. Next,
    download the letter, get it signed, and upload the signed copy."
  - Buttons: **Keep editing** (secondary, closes the modal) · **Approve permit**
    (primary)
- If any Supporting analyst on the analysis team hasn't completed their review, a
  low-contrast warning appears in the modal. Title: "[N] review(s) not complete".
  Subtitle: their names, comma-separated. It warns but doesn't block.
- If any district-contact change requests are still unanswered, the modal also
  warns how many. It doesn't block. On approval, unanswered requests close as
  declined.

**State & status transitions**
- Status: **Under review → Out for signature**.
- The letter is frozen exactly as shown, including the letter date the RA set,
  and the approval date and approving user are recorded. The permit detail's letter tab shows this frozen copy. It never re-derives
  from later data.
- The district contact set locks.
- The wizard closes to everyone, the RA and System Admin included (Story 1). The
  step ② contact editor has no locked, read-only state: after approval the contact
  set is read on the permit detail page. The permit header offers **Upload
  signed letter | Download unsigned letter** to the RA and System Admin.
- No permit-role, record type, or district span changes.

**Notifications**
- The RA and every Supporting analyst receive **EM-I** (status change, [Status] =
  "Out for signature"). Recipients can opt out under the Profile setting "Status
  changes".
- The researcher, PI, and PICOF get no email at approval. Their first notice is
  **EM-C** when the permit becomes Active.

**Edge cases & constraints**
- Approval is blocked while no park is authorized, or while any district with
  authorized parks has no contact.
  The same toast and redirect as Story 5 apply.

---

**Testing notes**

- **Environment note:** All emails in the QA environment route to a shared ESA
  inbox. Notify the ESA team before testing so the email can be forwarded for
  verification. Do not test against real user email addresses in QA.
- **Test 1 — Open reviews warn:** Leave one SA's review incomplete. Approve. Expect
  the warning naming that SA, and that approval still goes through.
- **Test 2 — Frozen letter:** Approve. Then, as System Admin, change the permit's
  data elsewhere. Expect the letter tab to still show the approved letter.

---

**Open questions**
None — story appears complete.
