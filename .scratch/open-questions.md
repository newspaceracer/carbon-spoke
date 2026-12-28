# Open questions

One place for every question the requirements work cannot answer from the prototype or the written record. IDs are permanent. `[cut]` changes which screens exist or what is on them; `[detail]` only fills in a requirement.

## Product-wide

(none yet: the `map` stage has not been run)

## review-wizard

### Open

**Q-1 [cut] — Are Request changes and Reject permit in the wizard footer?**
`stories-review-wizard` S1 says they stay in the permit header's Open review menu and are not part of the wizard. The uncommitted prototype adds both to the footer, for the lead, on every step. Blocks: the footer's requirements, S1's out-of-scope line.
Proposed: Yes, in the footer for the lead, opening the same dialogs as the header menu — it is the newer, deliberate change (confidence: medium)
Answer: In the footer, for the lead, on every step; same dialogs as the header menu. S1's out-of-scope line is wrong. (user, 2026-12-27)

**Q-2 [cut] — Can a Supporting analyst edit every owner's special conditions, or only their own?**
S3 says only their own section (their district; an HQ reviewer edits Headquarters). The prototype lets an SA edit all sections. Blocks: the Special conditions tab's requirements.
Proposed: Only their own section; the others read-only — S3 is written and matches matrix §5.2 (confidence: medium)
Answer: Own section only; other owners' sections are read-only for an SA. Not built in the prototype. (user, 2026-12-27)

**Q-3 [cut] — After approval, can anyone open the wizard?**
S1 and S6 say the wizard closes in every status but Under review. The prototype has no status check, and step ② has a "Contacts locked" read-only state that only shows after approval; `stories-final-letter-district-contacts` S1 Test 4 expects to see it. Blocks: the entry rule, the "Contacts locked" state.
Proposed: The wizard closes at approval; the locked contacts are seen on the permit detail's letter tab, and the "Contacts locked" notice is dropped — S6 is the newer story (confidence: medium)
Answer: The wizard closes in every status but Under review. The "Contacts locked" notice is dropped; contacts S1 Test 4 is wrong. (user, 2026-12-27)

**Q-4 [cut] — Which application-record items can the lead edit on step ①?**
S2 says title, category, authorized parks and specimens; applicant identity is read-only for everyone. The prototype gives the lead an Edit control on every item, including participants, data-collection answers, document facts, and the PI and organization cards that feed the letter's address. Blocks: the Form tab's requirements.
Proposed: Only the four S2 names; everything else read-only — the researcher's answers are the record of what was submitted (confidence: low)
Answer: Only project title, category, authorized parks and specimens. Everything else is read-only for everyone; the prototype's other Edit controls are not requirements. (user, 2026-12-27)

**Q-5 [cut] — Is the two-signature (second signer, DocuSign) flow gone?**
`permissions-matrix.md` §3, §5.3 note and §8.2 still describe in-system signing with a second signer. S6 says DocuSign was dropped and the RA uploads the signed letter. Blocks: nothing in the wizard if S6 wins; the matrix would need correcting.
Proposed: Gone. Approval moves the permit to Out for signature; signing happens offline; the matrix sections are stale — S6 states the decision (confidence: high)
Answer: Gone. Signing is offline. permissions-matrix.md §3, the §5.3 Sign permit row and note, and §8.2 are stale. (user, 2026-12-27)

**Q-6 [cut] — Anchored comments (`?comments=anchored`): first release, later, or dropped?**
Per-section comment threads inside the record, a Comments panel in the header, and Resolve / Reopen. Only reachable with the query flag.
Proposed: Later. The first release has the Comments tab with quoted passages and replies — the flag marks it as a study (confidence: medium)
Answer: Later. Not in this epic. (user, 2026-12-27)

**Q-7 [cut] — Are replies, comment markers and passage highlights, and Hide working panel, in the first release?**
All four work in the prototype without a flag; none is in a story I read.
Proposed: Yes, all first release — they are built and unflagged (confidence: medium)
Answer: None of them in the first release: replies, comment markers and passage highlights (with the jumps between a comment and its passage), and Hide / Show working panel are all later. Quoting a selected passage in a new comment stays in the first release. (user, 2026-12-27)

**Q-8 [detail] — Two reviewers change the same thing at once (a condition, the parks, a contact).**
Proposed: Each change saves on its own; if the item changed since the viewer loaded it, the save is refused with "Changed by [name]. Reload to see the latest." and nothing is lost on screen — the safe default (confidence: low)
Answer: Last save wins; no warning. The proposal (refuse the second save) was rejected. (user, 2026-12-27)

**Q-9 [detail] — A save fails.**
Proposed: The save indicator reads "Couldn't save" with **Try again**; the edit stays on screen; no "Changes saved" toast (confidence: medium)
Answer: As proposed. (user, 2026-12-27)

**Q-10 [detail] — Permit window and report date validation.**
Proposed: Permit end must be after Permit start; Annual report due cannot be before Permit end; an invalid date shows an inline error and is not saved (confidence: medium)
Needs you: is there a maximum permit length (the letter says permits are issued annually)? Assumed meanwhile: no hard limit.
Answer: End on or after start; report due not before the permit end; window at most 12 months; start not in the past. The application form's date rules also apply here. (user, 2026-12-27)

**Q-11 [detail] — Can the lead finalize or approve with no authorized parks?**
The prototype allows removing every park ("No districts would remain authorized.") and nothing then blocks approval.
Proposed: Finalize letter and approval are blocked until at least one park is authorized, with the same warning pattern as a district without a contact (confidence: high)
Answer: As proposed: blocked. (user, 2026-12-27)

**Q-12 [detail] — Approval while contact change requests are still pending.**
Proposed: The approval dialog warns "N contact change request(s) not answered", beside the open-reviews warning, and does not block; unanswered requests are closed as declined at approval (confidence: low)
Answer: As proposed: warn, do not block; unanswered requests close as declined. (user, 2026-12-27)

**Q-13 [detail] — What the outgoing RA sees after confirming a type flip.**
The matrix says they become an SA if still relevant to a district on the permit, else are removed. The prototype keeps them in the lead view until reload.
Proposed: On confirm, the page reloads into their new view: the SA view on step ①, or the permit detail page with a notice if they are no longer assigned (confidence: medium)
Answer: As proposed: reload into the new view. (user, 2026-12-27)

**Q-14 [detail] — Are the lead's edits to the record logged, and can the researcher see them?**
Proposed: Each edit is recorded in the application history with who and when; the researcher sees the authorized values, never the analyst's name (confidence: medium)
Answer: Logged in whatever way the system already logs changes; no new format. (user, 2026-12-27)

**Q-15 [detail] — Limits on text: comment, reply, issue, condition, body paragraph, specimen fields.**
Needs you: any limit the letter template or records policy sets. Assumed meanwhile: comments, replies and issues 2,000 characters; specimen fields 200; no limit on conditions and paragraphs beyond what fits the letter.
Answer:

**Q-16 [detail] — The date printed on the letter.**
The preview prints today's date.
Proposed: The preview shows today's date; the approved letter carries the approval date and never changes (confidence: high)
Answer: The lead picks the letter's date (the proposal, approval date, was rejected). Default of today is the builder's assumption. (user, 2026-12-27)

**Q-17 [detail] — The District contacts hint on step ②.**
It still describes the old primary / park-contact model (also open in `stories-finalize-letter-step-chrome` S1).
Proposed: Replace with "These print on the letter's contact list. Each contact covers all parks or specific parks." (confidence: medium)
Answer: Keep the new hint. (user, 2026-12-27)

**Q-18 [detail] — The step ③ recap says "across N districts" using every district the application named, even one that was dropped.**
Proposed: Count only districts that have authorized parks (confidence: high)
Answer: Keep: count only districts with parks. (user, 2026-12-27)

**Q-19 [detail] — Which HQ Technical Reviewer becomes RA on a single → multi flip?**
Needs you: the matrix (§8.1, §9) says production has an established HQ tiebreak rule that the prototype does not replicate. Assumed meanwhile: the system picks one by that rule and the dialog names them.
Answer:

**Q-20 [detail] — Permits already Under review when the wizard launches, and permits whose contacts were edited under the older model.**
Needs you: whether any in-flight permits are migrated. Assumed meanwhile: none; contacts are seeded fresh from the district roster the first time the wizard opens.
Answer:

**Q-21 [detail] — When parks change after the contact list was seeded, does the list re-derive?**
Open in `stories-final-letter-district-contacts` S1.
Proposed: It stays as edited; a contact whose parks are all gone shows "No parks on this permit — will not print"; a newly added district is seeded from its roster (confidence: medium)
Answer: As proposed: stays as edited. (user, 2026-12-27)

**Q-22 [detail] — Confirm before removing a district's last all-parks contact?**
Open in `stories-final-letter-district-contacts` S1 and S2.
Proposed: No confirmation; the Finalize letter block is enough (confidence: medium)
Answer: As proposed: no confirmation. (user, 2026-12-27)

**Q-23 [detail] — Can the same thing appear twice in a list?**
Proposed: Specimens: yes (one species, two portions). Letter contacts: a person once per district. Conditions: a catalog condition once per permit; written conditions are not compared (confidence: medium)
Answer: Allowed (specimens are edited on step ① and print on the letter's Authorized collection). (user, 2026-12-27)

**Q-24 [detail] — Is a specimen's third field "Size" or "Portion"?**
The application form and the wizard label it "Size". The printed letter's Authorized collection column says "Portion". Do they mean the same thing, and which word is right?
Answer: Not decided. Leave both as they are for now. (user, 2026-12-27)

### Answered

(none yet)
