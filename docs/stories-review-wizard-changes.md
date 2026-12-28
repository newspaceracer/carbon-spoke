# Review Wizard — Change Stories (2026-12-28)

Five stories for requirements decided **after** the six stories in
[`stories-review-wizard.md`](stories-review-wizard.md) were built. Each story says
only what changes from the built behaviour. That file has been brought in line as
the current description; these are the tickets for the difference.

- **Story 1** — Add the decision actions to the wizard footer and limit record edits
- **Story 2** — Apply the application form's rules to the lead's edits
- **Story 3** — Show a failed save and settle same-time edits
- **Story 4** — Name the new Responsible analyst and move the outgoing one on a type change
- **Story 5** — Add the letter date, date rules, and approval checks

The signer changes are in [`stories-letter-signer.md`](stories-letter-signer.md).

Role names follow [`permissions-matrix.md`](permissions-matrix.md). **Epic
requirements** are R-numbers in `.scratch/review-wizard/requirements/epic.md`.
The **lead** is the Responsible analyst (RA) or a System Admin acting on the
permit.

The open questions listed were not put to the product owner before drafting; the
stories were written on request without that step.

---

## Story 1 — Add the decision actions to the wizard footer and limit record edits

**Story Title**
Add the decision actions to the wizard footer and limit record edits

---

**Description**

As a Responsible analyst,
I want Request changes and Reject permit within reach on every step, and edit
controls only on what I'm allowed to correct,
So that I can act on the application without leaving the wizard or changing an
answer that belongs to the researcher.

**What changes from what is built**
- Built: Request changes and Reject permit are only in the permit header's menu.
  New: the footer offers them too.
- Built: the lead has an edit control on every item of the application record.
  New: only four items are editable.
- Built: a Supporting analyst can add and edit special conditions in every
  owner's section. New: only in their own.

**Roles affected:** System Admin, HQ Technical Reviewer, District Lead Technical
Reviewer (as RA); District Lead and District Assistant Technical Reviewer (as SA)

**Epic requirements:** R1, R17, R36

**Out of scope:** The Request changes and Reject permit dialogs themselves. The
specimen and field rules (Story 2).

**Prototype:**
- [Review wizard — step ①](https://newspaceracer.github.io/carbon-spoke/final-letter/) — view as HQ Technical Reviewer (RA on the multi-district sample permit); click **Start review** on the permit first

---

**Acceptance Criteria**

**Access & permissions**
- For the lead, the wizard footer shows **Request changes** and **Reject permit**
  on every step. A Supporting analyst sees neither.
- The lead can change only the **project title**, the **project category**, the
  **authorized parks**, and the **specimens**. No other item on the record has an
  edit control, for anyone.
- A Supporting analyst can add, edit, and remove special conditions only in their
  own district's section (HQ's section for an HQ reviewer). Other owners'
  sections are read-only to them. The lead can edit every section.

**Happy path**
- Each footer action opens the same dialog as the same action in the permit
  header's menu.

**State & status transitions**
- Unchanged: Request changes moves the permit to **Returned to submitter**; Reject
  permit moves it to **Rejected**.

---

**Testing notes**

- **Test 1 — Footer decisions:** As the RA, click **Request changes** on each of
  the three steps. Expect the header menu's dialog each time. As an SA, expect no
  such buttons.
- **Test 2 — Four editable items:** As the RA on step ①, expect edit controls on
  project title, project category, and study area parks, plus the specimen
  controls, and nowhere else.
- **Test 3 — SA sections:** As an SA from one district, expect **Add condition**
  only in that district's section.

---

## Story 2 — Apply the application form's rules to the lead's edits

**Story Title**
Apply the application form's rules to the lead's edits

---

**Description**

As a Responsible analyst,
I want the fields I correct in the wizard to accept exactly what the application
form accepts,
So that a correction can never leave the record in a state the researcher could
not have submitted.

**What changes from what is built**
- Built: the wizard's specimen dialog requires only Species, calls the third
  field "Portion", and gives no message. New: it follows the form.
- Built: the project title can be saved empty. New: it can't.
- Built: the wizard offers its own list of six categories. New: the form's list.
- Built: neither the form nor the wizard checks the permit dates. New: both do,
  with the same rules.

**Roles affected:** System Admin, HQ Technical Reviewer, District Lead Technical
Reviewer (as RA); Researcher (the application form's requested dates)

**Epic requirements:** R27, R50, R72

**Out of scope:** Which items the lead may edit (Story 1). The letter date and the
report due date (Story 5).

**Prototype:**
- [Review wizard — step ①](https://newspaceracer.github.io/carbon-spoke/final-letter/) — view as HQ Technical Reviewer (RA)
- [Application form — Project information](https://newspaceracer.github.io/carbon-spoke/apply/) — view as Researcher

---

**Acceptance Criteria**

**Happy path**
- A value the lead can change in the wizard follows the same rules as the same
  field on the application form: the same accepted values, required fields,
  limits, and messages. The wizard adds no rule and relaxes none. The control
  itself may differ.
- **Specimens:** the dialog has **Species**, **Quantity**, **Size**, and
  **Condition**, all required. An empty field shows the form's message ("Enter a
  species", "Enter a quantity", "Enter a size", "Enter a condition") and nothing
  is saved.
- **Project title:** required, up to 200 characters with a counter. Saving it
  empty shows "Enter a project title".
- **Project category:** required; the options are the application form's list.
- **Permit dates**, on the form's requested dates and on the wizard's permit
  window alike:
  - a start in the past shows "Start date can't be in the past";
  - an end before the start shows "End date must be on or after the start date";
  - a window over 12 months shows "A permit can't be longer than 12 months".
- A date that breaks a rule shows its message at the field and is not saved. The
  letter keeps the last valid dates.

**Edge cases & constraints**
- A start date already on record is not flagged as past when only the end is
  changed.
- Two specimens may name the same species, as on the form.

---

**Testing notes**

- **Test 1 — Specimen:** In the wizard, add a specimen with only a species. Expect
  "Enter a quantity" and no new row. Repeat on the application form; expect the
  same.
- **Test 2 — Title and category:** Clear the title and save; expect the message.
  Open the category list in the wizard and on the form; expect the same options.
- **Test 3 — Dates:** Enter each bad date on the form and in the wizard. Expect
  the same message in both, and the letter unchanged.

---

**Open questions**
- [ ] A specimen's third field is "Size" on the form and in the wizard, but the
  printed letter's column says "Portion". Which word is right? (Left as is for
  now.)
- [ ] Are there maximum lengths for a specimen field, a condition, or a letter
  paragraph?

---

## Story 3 — Show a failed save and settle same-time edits

**Story Title**
Show a failed save and settle same-time edits

---

**Description**

As a reviewer working in the wizard,
I want to know when a change did not save,
So that I don't leave believing the permit says something it doesn't.

**What changes from what is built**
- Built: the save indicator only shows "Saving…" then "Saved". New: it has a
  failed state with a way to retry.
- Built: nothing is defined for two reviewers changing the same item. New: the
  last save wins.

**Roles affected:** System Admin, HQ Technical Reviewer, District Lead Technical
Reviewer, District Assistant Technical Reviewer (as RA or SA)

**Epic requirements:** R3, R4, R5

**Out of scope:** Showing who else is in the wizard. A new change log.

**Prototype:**
- [Review wizard — failed save](https://newspaceracer.github.io/carbon-spoke/final-letter/?save=fail) — view as HQ Technical Reviewer (RA); make any change to see the first save fail

---

**Acceptance Criteria**

**Happy path**
- When a save fails, the save indicator reads "Couldn't save" with **Try again**
  beside it. The change stays on screen and no success toast shows.
- **Try again** saves again. On success the indicator reads "Saved" and the
  **Changes saved** toast shows.

**Edge cases & constraints**
- When two reviewers change the same item, the later save replaces the earlier
  one. No warning is shown.
- Changes the lead makes are recorded the way the system already records changes
  to a permit. The wizard adds no new kind of log.

---

**Testing notes**

- **Test 1 — Failed save:** Force a save to fail. Expect "Couldn't save", **Try
  again**, the change still on screen, and no toast. Click **Try again**; expect
  "Saved".
- **Test 2 — Same-time edit:** In two sessions, change the same condition. Expect
  the second save to stand.

---

**Open questions**
- [ ] How does the system record changes to a permit today, and does that cover
  every field the lead edits in the wizard?

---

## Story 4 — Name the new Responsible analyst and move the outgoing one on a type change

**Story Title**
Name the new Responsible analyst and move the outgoing one on a type change

---

**Description**

As a Responsible analyst changing a permit's parks,
I want to be told who takes over before I confirm, and to land where I belong
afterwards,
So that I don't keep working on a permit I no longer lead.

**What changes from what is built**
- Built: the confirmation says a District Lead or an HQ reviewer becomes the RA,
  without a name. New: it names the person.
- Built: the outgoing RA stays in the lead's view until they reload. New: they
  are moved at once.

**Roles affected:** HQ Technical Reviewer and District Lead Technical Reviewer
(as outgoing or incoming RA), System Admin

**Epic requirements:** R25, R26

**Out of scope:** How the new RA is chosen. The email to the new RA (EM-F).

**Prototype:**
- [Review wizard — step ② Authorized parks](https://newspaceracer.github.io/carbon-spoke/final-letter/) — view as HQ Technical Reviewer (RA); click **Finalize review**, then remove every park of one district

---

**Acceptance Criteria**

**Happy path**
- When a parks change flips the permit type, the confirmation adds: "It changes
  this to a [single|multi]-district permit. [Name] becomes the Responsible
  analyst."
- If the person confirming is the outgoing RA, it ends "You will no longer be the
  Responsible analyst." A System Admin never sees that sentence.

**State & status transitions**
- On confirming: the district span flips, the new RA holds the **Responsible
  analyst** permit-role, and the outgoing RA becomes a **Supporting analyst** if
  their district is still on the permit, or **Not assigned** if it isn't.
- The outgoing RA's page reloads at once into what they may now see: step ① as a
  Supporting analyst, or the permit detail page.
- A notice names the new RA: "[Name] is now the Responsible analyst", with "You
  are a Supporting analyst on this permit." or "You are no longer assigned to
  this permit."
- The permit's status does not change.

---

**Testing notes**

- **Test 1 — Named in the dialog:** As an HQ RA on a multi-district permit, remove
  one district's last park. Expect the new RA's name and the "You will no longer
  be" sentence.
- **Test 2 — Moved out:** Confirm. Expect the permit detail page and the notice
  naming the new RA.
- **Test 3 — Stays as SA:** As a district-lead RA on a single-district permit, add
  a park in a second district and confirm. Expect step ① as a Supporting analyst.
- **Test 4 — Admin:** As System Admin, flip the type. Expect no "You will no
  longer be" sentence, and the admin stays in the lead's view.

---

**Open questions**
- [ ] When several HQ reviewers could take over a permit that becomes
  multi-district, which one becomes the RA? (Prototype: picked at random.)

---

## Story 5 — Add the letter date, date rules, and approval checks

**Story Title**
Add the letter date, date rules, and approval checks

---

**Description**

As a Responsible analyst,
I want to set the date on the letter and be stopped from approving a letter that
can't stand,
So that the approved letter is dated correctly and never goes out with no parks
or with change requests nobody answered.

**What changes from what is built**
- Built: the letter prints today's date. New: the lead sets it.
- Built: the report due date accepts any date. New: not before the permit end.
- Built: a letter with no authorized parks can be finalized and approved. New:
  blocked.
- Built: unanswered district-contact change requests are ignored at approval.
  New: the lead is warned, and they close as declined.
- Built: after approval the step ② contact editor shows a "Contacts locked"
  notice. New: that state is gone, because the wizard is closed.

**Roles affected:** System Admin, HQ Technical Reviewer, District Lead Technical
Reviewer (as RA); District reviewers who sent change requests (as SA)

**Epic requirements:** R8, R51, R66, R68, R70

**Out of scope:** The permit window's date rules (Story 2). The signer
(`stories-letter-signer.md`). District-contact editing
(`stories-final-letter-district-contacts.md`).

**Prototype:**
- [Review wizard — step ②](https://newspaceracer.github.io/carbon-spoke/final-letter/) — view as HQ Technical Reviewer (RA); click **Finalize review**

---

**Acceptance Criteria**

**Happy path**
- Step ② has a **Letter date** section with one field, **Date on the letter**,
  hint "Defaults to today." The date prints at the top of the letter.
- **Annual report due** can't be earlier than the permit end. An earlier date
  shows "Due date can't be before the permit end" and is not saved.
- When the permit end changes and a due date the lead picked now falls before it,
  the due date goes back to following the end date.

**State & status transitions**
- **Finalize letter** and **Approve permit** are refused while no park is
  authorized. A warning reads **Authorize at least one park** — "The letter can't
  be finalized with no parks", and the wizard stays on step ②.
- If any district-contact change requests are unanswered, the **Approve this
  permit?** dialog warns how many: "[N] contact change request(s) not answered",
  with "They close as declined when you approve." It does not block.
- On approval, unanswered change requests close as declined, and the letter is
  frozen with the letter date the lead set.
- Once the permit is **Out for signature**, the wizard is closed to everyone, so
  the contact editor has no locked, read-only state. The contact set is read on
  the permit detail page.

---

**Testing notes**

- **Test 1 — Letter date:** Change the date; expect it at the top of the letter.
  Approve; expect the approved letter to keep it.
- **Test 2 — Report due:** Pick a due date before the permit end; expect the
  message and no change.
- **Test 3 — No parks:** Remove every park and click **Finalize letter**; expect
  the warning and step ②.
- **Test 4 — Unanswered requests:** As an SA, send a contact change request. As
  the RA, approve; expect the warning, then the request closed as declined.
- **Test 5 — No locked state:** After approval, open the wizard's URL; expect the
  permit detail page.

---

**Open questions**
- [ ] Should the person who sent a change request be told it was closed as
  declined at approval?
- [ ] Permits already in review when this ships: do they get a letter date of the
  day they are next opened, or the day they were approved?
