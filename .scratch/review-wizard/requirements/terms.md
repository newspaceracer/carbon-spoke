# Terms — review-wizard

The epic uses these words exactly and does not define them again.

## The feature's words

- **Review wizard**: the three-step page a reviewer opens from a permit's Start review or Open review action. Its breadcrumb reads "Review".
- **Step ①, ②, ③**: Review & conditions, Finalize the letter, Review & send.
- **Responsible analyst (RA)**: the one reviewer accountable for a permit's review and decision.
- **Supporting analyst (SA)**: a reviewer on the permit's analysis team who is not the RA.
- **Lead**: the permit's RA, or a System Admin acting on the permit. A reviewer counts as RA only while their role is eligible for the permit's type.
- **Assigned reviewer**: the lead or an SA on this permit.
- **Permit type**: Single-district or Multi-district, worked out from the districts that have authorized parks.
- **Signer**: whoever signs the final permit letter; their name and job title print in its signature block. An HQ signer on a multi-district permit; the district's signer (the district lead by default) on a single-district permit. Nobody signs in the system.
- **Authorized parks**: the parks the permit will allow, starting from the parks the researcher asked for.
- **Application record**: the submitted application as the reviewer reads it, in five sections: Project information, Research team, Study areas, Data collection, Additional documents.
- **Working panel**: the panel beside the record on step ①, with the Special conditions and Comments tabs.
- **Special condition**: a condition the permit is issued under. An **applied** condition is on this permit; a **catalog** condition is a saved one that can be applied.
- **Owner** (of a condition): Headquarters or one district. It decides the section a condition sits in and who may edit it.
- **Letter contact**: a district user printed on the letter's Contact List for Parks, with a **park scope**: all parks on this permit, or specific parks.
- **Change request**: an SA's proposed change to their district's letter contacts, which the lead accepts or declines.
- **Comment**: an internal note between reviewers. Never shown to the researcher.
- **Issue**: something the researcher must change or provide. It is a draft until the application is returned with Request changes.
- **Body paragraphs**: the three paragraphs of the letter a lead may reword: the introduction, the conditions notice, the report reminder.
- **Approved letter**: the letter exactly as it stood at approval.

## Notation

- `R<n>`: a requirement. Numbers are unique in this feature and never change, so gaps are normal. Every numbered requirement is binding, whatever its tag.
- `OBJ-`, `SCR-`, `STA-`, `ACN-`, `RUL-`: inventory items, in `inventory.md`.
- `Q-<n>`: a question, in `.scratch/open-questions.md`.
- `S1`–`S6`: stories in `docs/stories-review-wizard.md`. `matrix §n`: `docs/permissions-matrix.md`.
- `EM-<letter>`: an email in `docs/email-copy-notifications.md`.
- Tags say where a requirement came from, not how optional it is: `shown` (seen in the prototype, not confirmed in writing), `decided` (a story, the matrix or the user says so), `decided, not built` (decided, and the prototype does not do it), `proposed` (a proposed answer to the question cited, waiting for the user's yes).
- `(Later)` at the end of a requirement: not in the first release.
