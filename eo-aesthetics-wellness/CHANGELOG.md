# Change log

## 2026-11-25 — session 1
**Changes to the live Squarespace site: none.** The site is Private, and no logged-in browser was available.

- Tried to inspect https://dinosaur-coyote-nwb4.squarespace.com/. Every URL returned 401
  "This site is currently private" (including /config → login redirect). No authentication
  was attempted or bypassed.
- Checked current Squarespace help documentation for store-page sections, grid add-to-cart
  behavior, Apple Pay/PayPal/Venmo conditions, fees by plan, page disable/password/noindex
  and code-injection plan requirements.
- Chose the architecture: a native Store page at /wellness-collection with native sections,
  no JavaScript and optional page-scoped CSS (docs/IMPLEMENTATION.md).
- Wrote `squarespace/wellness-collection.css` (source) and generated the
  `page-header-injection.html` and `custom-css-fallback.css` install variants, plus a
  one-line anchor code block.
- Built a review prototype (`prototype/index.html`) that uses Squarespace 7.1 class names and
  loads the real CSS unchanged.
- QA at 320/375/390/430/768/1024/1440 px: no horizontal scroll, no off-screen or clipped
  content, all mobile controls at least 44×44 px, and text contrast of 4.92:1 or higher.
  The first products start about 456 px down on a 390×844 phone.
- Fixes from QA: category and footer links given a minimum width of 44 px; small labels
  enlarged to 11 px; product images switched from 4:5 to 1:1 to reduce scrolling.
- Wrote the payments/fees/shipping analysis, the operations guide, the pre-launch checklist
  and the audit record template.

## 2026-11-28 — session 2: patient/client sign-in and clinician notifications
**Changes to the live Squarespace site: none** (the site is still Private and needs an owner login).

- Checked the documentation: Squarespace forms, member areas and customer accounts aren't
  HIPAA-eligible. Squarespace Scheduling (Acuity) is HIPAA-capable only on the Premium or
  Powerhouse plan with a signed BAA. Customer accounts are free, and their documented login
  link is `/account/login`. New-order emails go to the owner, Admins and Store Managers.
- Designed a two-door sign-in: a native shop account and a separate HIPAA-capable patient
  portal. Wrote docs/ACCOUNTS-AND-NOTIFICATIONS.md, covering the patient journey, a clinician
  notification matrix with a no-PHI-in-notifications rule, costs, decisions needed and rollback.
- Prototype: added `prototype/sign-in.html`; added Sign in entry points in the header (person
  icon on phones, text link on desktop), the consultation section ("Existing patient?") and the
  footer. Moved the shared prototype styles to `prototype/native-sim.css`.
- QA now covers both pages at all 7 widths. No horizontal scroll, nothing clipped or
  off-screen, and all mobile controls are at least 44 px.
- Added sign-in page copy and a contact-form notice to section-copy.md, and new items to the
  pre-launch checklist (§D) and the operations guide.

## 2026-11-28 — session 3: provider view
**Changes to the live Squarespace site: none.**

- Declined to publish per-peptide mixing and dosing instructions on the public site, or to link
  to peptibase.dev, which couldn't be verified. Built the requested clinician-facing provider
  view instead.
- `provider-app/`: a reconstitution calculator (mg/mcg, U-100 syringes or custom pen
  increments, with dose-too-large, capacity, under-2-marks, between-marks and over-1-mL checks),
  a practice formulary entered from the pharmacy label or FDA prescribing information with an
  approval gate (regulatory basis + approver + date), and a printable patient sheet with no
  patient data stored.
- Ships with no preset peptide doses or ratios: one fictional demo product only, watermarked
  on any sheet made from it.
- Tests: 9 unit tests for the math, and an end-to-end Playwright test covering the calculator,
  the approval gate, required sheet fields, HTML-injection escaping, layout at 7 widths (no
  horizontal scroll, all controls at least 44 px) and print output.
- Fixes found by QA: header overflow at 320 px, the sheet layout at 320 px, and custom-device
  fields showing when a syringe was selected.
