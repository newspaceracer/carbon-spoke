# Letter Signer and Signed-Letter Activation — Jira Stories

Four change stories decided on 2026-12-28. The two-signature stories
(`stories-roles-permissions.md` Stories 6 and 7) are already built, so each story
here says what changes from that built behaviour. There is **no DocuSign
integration and no second signer**. The lead approves the permit, downloads the
letter, gets it signed outside the system, and uploads the signed copy. The upload
makes the permit **Active**.

- **Story 1** — Set the default HQ letter signer for multi-district permits
- **Story 2** — Set a district's letter signer for single-district permits
- **Story 3** — Choose the letter signer by permit type in the Review wizard
- **Story 4** — Retire the Second Signer role, emails, and preference

The **signer** is whoever signs the final permit letter. Their name and job title
print in the letter's signature block. The system never records a signature; it
records only that a signed letter was uploaded and by whom.

These stories replace `stories-roles-permissions.md` Stories 6 and 7 (marked
superseded there). Related work is only cross-referenced here:

- Uploading the signed letter and activation → [`stories-permit-detail-page.md`](stories-permit-detail-page.md)
- The rest of step ② of the Review wizard → [`stories-review-wizard.md`](stories-review-wizard.md) Story 5
- District members and roles → [`stories-district-administration.md`](stories-district-administration.md)

Role names follow [`permissions-matrix.md`](permissions-matrix.md) (signing: §3
and §8.2). **Epic requirements** are R-numbers in
`.scratch/review-wizard/requirements/epic.md`.

The open questions at the end of each story were not put to the product owner
before drafting; the stories were written on request without that step.

---

## Story 1 — Set the default HQ letter signer for multi-district permits

**Story Title**
Set the default HQ letter signer for multi-district permits

---

**Description**

As a System Admin,
I want to choose which HQ signer is named on multi-district permit letters by
default,
So that every new multi-district letter starts with the right person in its
signature block.

**What changes from what is built:** Templates & defaults has a **Default second
signer** setting that names who co-signs multi-district permits in DocuSign. It
becomes the **Default letter signer**: the HQ person named in the signature block.
Nothing is sent to them.

A multi-district permit is always signed by an HQ signer. This setting picks the
one that new multi-district letters start with. The lead can pick another HQ
signer on a permit (Story 3).

**Roles affected:** System Admin

**Epic requirements:** R60 (supplies the multi-district default)

**Out of scope:** Managing who is on the HQ signer list. Single-district permits
(Story 2). Signing itself, which happens outside the system.

**Prototype:**
- [Templates & defaults — Default letter signer](https://newspaceracer.github.io/carbon-spoke/admin/templates/) — view as System Admin

---

**Acceptance Criteria**

**Access & permissions**
- Only a System Admin can open Templates & defaults and change this setting.

**Happy path**
- Templates & defaults has a **Default letter signer** section with the hint
  "Signs the final letter on multi-district permits. Their name and
  classification print on the letter. The Responsible analyst can change the
  signer on a permit."
- A **Letter signer (multi-district)** dropdown lists the HQ signers, each as
  "Name — classification".
- Choosing a signer saves at once. A toast confirms: **Letter signer saved** —
  "New multi-district letters name this person."

**State & status transitions**
- The setting changes no permit's status, permit-role, record type, or district
  span.
- A new multi-district letter starts with this signer.
- A letter whose lead already picked a different HQ signer keeps that pick.
- A permit already approved keeps the signer printed on its letter.

**Edge cases & constraints**
- The setting always holds one signer. Until an admin picks one, a built-in
  default applies.
- The setting does not affect single-district permits.

---

**Testing notes**

- **Test 1 — Default applies:** As System Admin, pick a different signer. Open the
  Review wizard on a multi-district permit that is Under review and has no signer
  picked. Expect step ②'s Signature tile and the letter's signature block to show
  that signer.
- **Test 2 — Single-district unaffected:** Open a single-district permit's wizard.
  Expect the district's signer, not the HQ default.

---

**Open questions**
- [ ] Who maintains the HQ signer list, and where? The prototype's list is fixed.
- [ ] Does changing the default update letters already being drafted whose lead
  has not picked a signer? (Prototype: yes.)

---

## Story 2 — Set a district's letter signer for single-district permits

**Story Title**
Set a district's letter signer for single-district permits

---

**Description**

As a District Lead Technical Reviewer,
I want my district's single-district permit letters to name the right signer,
So that the letter's signature block is correct without changing it on every
permit.

**What changes from what is built:** District management has a **Default signer**
that names who co-signs single-district permits in DocuSign, empty until set. It
becomes the person named in the letter's signature block, starts as the district
lead, is chosen from the district's members instead of every user, and gains a
**Job title**. Nothing is sent to them.

A single-district permit is signed by its district's signer. That is the district
lead unless the district chooses someone else: another district member, or an
external person who has no account.

**Roles affected:** District Lead Technical Reviewer, System Admin, HQ Technical
Reviewer (as editors of a district), and an external signer (not a system user)

**Epic requirements:** R60 (supplies the single-district default)

**Out of scope:** Multi-district permits (Story 1). Adding or removing district
members (`stories-district-administration.md`). Signing itself.

**Prototype:**
- [District management — Default signer](https://newspaceracer.github.io/carbon-spoke/manage-district/) — view as District Lead Technical Reviewer

---

**Acceptance Criteria**

**Access & permissions**
- Whoever can edit a district on District management can set its signer.

**Happy path**
- District management has a **Default signer** section with the hint "Signs the
  final letter on this district's single-district permits. Defaults to the
  district lead. A district member or an external person can sign."
- With nothing chosen, the section shows the district lead as the signer.
- **Change signer** opens a dialog with two paths, one visible at a time:
  - **District member**: a searchable list of this district's members, each as
    "Name · role".
  - **External person**: **Full name** and **Email**, with the hint "They need no
    account in this system."
- Both paths have a **Job title** field, hint "Prints under their name on the
  letter."
- **Save signer** saves at once. A toast confirms: **Signer saved** — "This
  district's single-district letters name this person."
- When someone other than the district lead is the signer, **Use district lead**
  switches back. A toast confirms: **Signer reset** — "The district lead signs
  single-district letters."

**State & status transitions**
- The setting changes no permit's status, permit-role, record type, or district
  span.
- A new single-district letter in this district starts with this signer.
- A permit already approved keeps the signer printed on its letter.

**Edge cases & constraints**
- A district with several leads defaults to one of them; the district can change
  it to any other valid person.
- Saving the District member path with no member selected shows **Select a
  member**.
- Saving the External person path with no name shows "Enter a name"; with no
  email, "Enter an email address."
- A member with no job title entered prints their district role on the letter
  (e.g. "District lead technical reviewer").
- An external signer gets no account, no permit-role, and no email from the
  system.

---

**Testing notes**

- **Test 1 — Lead by default:** Open District management for a district with a
  lead and no signer chosen. Expect the lead in the Default signer section and no
  **Use district lead** button.
- **Test 2 — Member with job title:** Change the signer to another member with a
  job title. Open a single-district permit in that district at step ② of the
  Review wizard. Expect that member and that job title in the signature block.
- **Test 3 — External person:** Change the signer to an external person with a
  name, email, and job title. Expect them in the signature block. Confirm no
  email was sent to them.
- **Test 4 — Reset:** Click **Use district lead**. Expect the lead again, on the
  page and on the letter.

---

**Open questions**
- [ ] When a district has several leads, which one is the default before the
  district picks? (Prototype: the first one listed.)
- [ ] What prints when a district has no lead and no signer chosen? Should
  **Finalize letter** be blocked? (Prototype: falls back to an HQ signer.)
- [ ] What prints under an external signer's name when no job title was entered?
  (Prototype: nothing.) Should the job title be required?
- [ ] Is the external signer's email used for anything, given the system sends
  them nothing?

---

## Story 3 — Choose the letter signer by permit type in the Review wizard

**Story Title**
Choose the letter signer by permit type in the Review wizard

---

**Description**

As a Responsible analyst,
I want the letter to start with the right signer for the permit's type and to be
able to change it,
So that the signature block is correct before I approve the permit.

**What changes from what is built:** the wizard offers one list of HQ signers for
every permit. Now the list and the starting signer depend on the permit type.

On step ② (**Finalize the letter**) the **Signature** section shows the signer.
Who may sign depends on the permit type: an HQ signer on a **Multi-district**
permit, the district's signer on a **Single-district** permit.

**Roles affected:** System Admin, HQ Technical Reviewer, District Lead Technical
Reviewer (each as RA); Researcher (sees the result on the letter)

**Epic requirements:** R60

**Out of scope:** Setting the defaults (Stories 1 and 2). The other fields on step
② (`stories-review-wizard.md` Story 5). Signing itself and uploading the signed
letter (`stories-permit-detail-page.md`).

**Prototype:**
- [Review wizard — step ② Signature](https://newspaceracer.github.io/carbon-spoke/final-letter/) — view as HQ Technical Reviewer (RA on the multi-district sample permit); click **Start review** on the permit first, then **Finalize review**

---

**Acceptance Criteria**

**Access & permissions**
- Only the lead (the RA, or a System Admin) reaches step ② and can change the
  signer. A Supporting analyst cannot.

**Happy path**
- The **Signature** section shows one contact tile for the signer, with the hint
  "Who signs the final letter. Their name and classification print on it."
- On a **Multi-district** permit the signer starts as the admin's default HQ
  signer (Story 1). **Change signer** lists the HQ signers.
- On a **Single-district** permit the signer starts as the district's signer
  (Story 2). **Change signer** lists that district's members, plus the district's
  external signer when it has one.
- **Change signer** opens a dialog with a searchable list and **Save**. Saving
  updates the tile and the letter preview at once.
- The signer's name and job title print in the letter's signature block.

**State & status transitions**
- Changing the signer changes no status, permit-role, record type, or district
  span.
- When a parks change flips the permit type, the signer changes to the new type's
  default. A signer the lead picked is kept only while that person is valid for
  the permit type.
- Approving the permit freezes the signer printed on the letter.

**Edge cases & constraints**
- A multi-district permit can never name a district's signer, and the lead cannot
  pick one.
- If the lead picked the same person as the default, the letter follows the
  default, including a job title the district entered.

---

**Testing notes**

- **Test 1 — Multi-district:** Open step ② on a multi-district permit. Expect the
  admin's default HQ signer. Open **Change signer**; expect only HQ signers.
- **Test 2 — Single-district:** Open step ② on a single-district permit. Expect
  the district lead (or the signer the district set). Open **Change signer**;
  expect only that district's members.
- **Test 3 — Type flip:** On a multi-district permit, remove every park of all but
  one district and confirm. Expect the signer to change to that district's
  signer. Add a park in a second district; expect the HQ default again.
- **Test 4 — Frozen at approval:** Approve the permit, then change the admin
  default. Expect the approved letter to keep its signer.

---

**Open questions**
- [ ] If the district changes its signer while a letter is being drafted, should a
  signer the lead already picked on that permit be replaced? (Prototype: the
  lead's pick is kept.)
- [ ] Can the lead on a single-district permit name an external person who is not
  the district's signer? (Prototype: no.)

---

## Story 4 — Retire the Second Signer role, emails, and preference

**Story Title**
Retire the Second Signer role, emails, and preference

---

**Description**

As a System Admin,
I want everything built for the two-signature DocuSign flow removed,
So that nobody is offered a role, an email, or a setting for a step that no longer
exists.

The two-signature flow is replaced by a signed-letter upload. The RA approves the
permit (**Out for signature**), gets the letter signed outside the system, and
uploads the signed copy, which makes the permit **Active**.

**Roles affected:** System Admin, HQ Technical Reviewer, District Lead Technical
Reviewer, District Assistant Technical Reviewer

**Epic requirements:** none (clean-up that follows the epic's Decisions: no
signing in the system, no second signer)

**Out of scope:** The signed-letter upload itself
(`stories-permit-detail-page.md`). The letter's signer (Stories 1–3).

**Prototype:**
- [Permit detail — Out for signature](https://newspaceracer.github.io/carbon-spoke/permit/?status=Out%20for%20signature) — view as System Admin
- [Profile — notification preferences](https://newspaceracer.github.io/carbon-spoke/profile/) — view as HQ Technical Reviewer

---

**Acceptance Criteria**

**Access & permissions**
- There is no **Second Signer** permit-role. The permit-roles are **Responsible
  analyst**, **Supporting analyst**, and **Not assigned**.
- While a permit is **Out for signature**, only the RA or a System Admin can
  upload the signed letter. Nobody signs in the system.

**State & status transitions**
- **Under review → Out for signature** when the lead approves the permit.
- **Out for signature → Active** when the signed letter is uploaded, unless the
  prior renewal's annual report is missing (**Waiting for annual report**).
- No status, permit-role, record type, or district span depends on a second
  signature.

**Notifications**
- Emails **EM-A** (second-signer request, internal) and **EM-B** (second-signer
  request, external) are no longer sent and no longer appear among the editable
  notifications on Templates & defaults.
- The **Signature requests** email preference is removed from the Profile page.
  The remaining reviewer preferences are **Assignment changes** and **Status
  changes**.

**Edge cases & constraints**
- A user who held the Second Signer permit-role on a permit is treated as **Not
  assigned** on it.
- No screen mentions DocuSign or a second signature.
- The settings that used to hold second signers now hold the letter's signer
  (Stories 1 and 2).

---

**Testing notes**

- **Environment note:** All emails in the QA environment route to a shared ESA
  inbox. Notify the ESA team before testing so the email can be forwarded for
  verification. Do not test against real user email addresses in QA.
- **Test 1 — Role options:** On a permit, open the permit-role control as each
  reviewer role. Expect no Second Signer option.
- **Test 2 — No signature emails:** Approve a permit. Confirm no EM-A or EM-B is
  sent. Open Templates & defaults; expect neither in the notifications list.
- **Test 3 — Preference removed:** Open Profile as a reviewer. Expect no
  **Signature requests** preference.
- **Test 4 — Activation:** As the RA, upload the signed letter on a permit that is
  Out for signature. Expect status **Active**.

---

**Open questions**
- [ ] Do any permits in production hold a Second Signer assignment or a pending
  DocuSign request that needs migrating?
