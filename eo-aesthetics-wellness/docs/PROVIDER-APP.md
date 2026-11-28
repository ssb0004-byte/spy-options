# Provider view — reconstitution calculator, formulary and patient sheets

`provider-app/index.html` is a clinician-only tool. It's plain HTML and JavaScript with no
dependencies, it works offline, and it **stores no patient information**.

## What it does

| Tab | Purpose |
|---|---|
| **Calculator** | Enter the drug in the vial (mg or mcg), the diluent volume, the prescribed dose and the measuring device. It returns the concentration, the volume per dose, the U-100 units (or pen clicks), the doses per vial and safety checks. |
| **Formulary** | The practice's own list of stocked products. The clinical lead enters each one **from the dispensing pharmacy's label or the FDA prescribing information**, records the regulatory basis, and approves it with their name and date. |
| **Patient sheet** | For an approved product plus a prescription, it produces a printable instruction sheet covering mixing steps, the dose, the exact syringe mark, storage, the use-by window, sharps disposal and when to get help. Print it, or save it as a PDF and send it through the patient portal. |

### Safety checks in the calculator
- The dose is larger than the whole vial: usually an mg/mcg slip. This blocks the result.
- The dose volume is more than the syringe or device holds. This blocks the result.
- The dose is under 2 syringe marks, which is hard to measure accurately. Shown as a warning.
- The dose falls between syringe marks. Shown as a warning, with the nearest half mark given.
- The dose volume is over 1 mL. Shown as a warning.

All of the arithmetic lives in `provider-app/reconstitution.js` and is covered by
`tools/test_reconstitution.js`, 9 tests in all. Worked example: a 5 mg vial plus 2 mL gives
2.5 mg/mL, so a 250 mcg dose is 0.1 mL, which is 10 units on a U-100 syringe, with 20 doses
per vial.

## Why there are no built-in per-peptide doses or mixing ratios

The tool deliberately ships **without** preset doses or mixing ratios for any peptide:
- The right mixing volume depends on the **specific product and pharmacy**. The same
  peptide name comes in different vial strengths, and labels specify the diluent and the
  use-by window.
- Several popular peptides have **no FDA-approved labeling**, and some are on the FDA's list
  of substances with significant safety risks for compounding. There's no legitimate
  "standard" to copy, and community websites aren't a clinical source.
- Pre-filled numbers invite copying without checking the label. Requiring the clinical lead to
  enter and approve each product creates the checkpoint a pharmacy would expect.

The formulary ships with **one fictional demo product**. It's clearly labelled, and any sheet
made from it carries a "DEMO · NOT FOR PATIENT USE" watermark. Remove it once real products
are entered.

## The approval gate
A product only appears in **Patient sheet** when its regulatory basis is one of
*FDA-approved*, *503A compounded (patient-specific prescription)* or *503B outsourcing
facility*, **and** it has an approver and an approval date. Products marked "Not verified"
can still be used in the calculator, but not for patient sheets.

## Data and privacy
- **The formulary** (product data only) is saved in the provider's browser. Use **Export
  formulary.json** to share the approved list with other providers. They load it with **Import**.
  For a shared, always-current list, host the app with a shared data store (see Hosting).
- **Patient sheets are never saved.** The form fields clear when the page closes. The
  patient's name is left as a blank line, to be written by hand or added in the portal.
- No network calls, no analytics, no external scripts.

## Hosting (decision needed: where does "the Eo app" live?)
Because the tool holds no patient information, it doesn't need a BAA by itself. It must still
be **clinician-only**. Options, simplest first:
1. **Inside your patient portal or EMR's staff area**, if it allows custom pages or links.
   This keeps everything in one staff login.
2. **A password-protected, hidden Squarespace page** for providers. Copy `index.html` into a
   Code block with the script inlined, set a page password, hide it from search, and leave it
   unlinked. That costs nothing, but it's a shared password, not individual logins.
3. **Your own Eo app**, if one exists or is planned. Drop in `index.html` and
   `reconstitution.js` as a module behind the app's clinician login. A shared formulary would
   then come from the app's database instead of the browser.

## Maintenance
- Edit products in the **Formulary** tab, then re-export `formulary.json` to the other providers.
- Re-approve each product when the pharmacy, strength or label changes.
- After any code change, run `node tools/test_reconstitution.js` and `node tools/qa_provider_app.js`.
