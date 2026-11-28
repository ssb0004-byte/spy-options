# Hand-off: peptide encyclopedia in the Eidra/Eo app ("Atlas")

Paste this into a new Claude Code session that has **nrl0653-art/latimore-medical** selected.
If that session can also reach `ssb0004-byte/spy-options`, the related work is on branch
`claude/sharp-fermi-h01sv3` under `eo-aesthetics-wellness/`.

## The request (from the owner)
1. Build a **peptide encyclopedia** section in the app's **Atlas**. The Atlas may be renamed;
   propose 3 names.
2. Cover **every peptide listed on peptibase.dev**. Each entry includes uses, dosing, current
   studies and trial phase, and other relevant information.
3. Then **sync the currently stocked peptides** with the encyclopedia.
4. **Simplify the nomenclature.** Show the peptide name and strength first
   (e.g. `BPC-157 · 5 mg`). Lot number and vial ID go elsewhere: a secondary line or the detail view.

## Decisions already proposed (confirm or adjust with the owner before building)
| # | Topic | Default |
|---|---|---|
| 3 | Sources | peptibase.dev is used only as the **list of which peptides to include**. Entry content is written from primary sources with citations: FDA labels (DailyMed / Drugs@FDA), ClinicalTrials.gov (phase, status, date checked) and PubMed. Don't copy peptibase.dev text unless the owner confirms they own it or have permission. |
| 4 | Dosing | FDA-labeled dosing for approved drugs. "Doses studied" for agents with human trials, each tied to its trial or paper. **"No established human dose"** where only animal or anecdotal data exist. No community protocols. |
| 5 | Extra fields | Regulatory status (FDA-approved / investigational / on the FDA compounding safety-risk list / banned in sport (WADA)), mechanism, safety signals, evidence level, last reviewed date. |
| 6 | Audience | **Providers only**, linked from the stocked-product formulary. Any patient-facing version has no dosing. |
| 7 | Blends | `BPC-157 / TB-500 · 5 mg / 5 mg`, linked to both entries. |
| 8 | Freshness | One-time build with a "last checked" date per entry. A monthly trial-phase refresh is optional. |
| 2 | Stock data | Open question: where does the current stocked-peptide list live (the app's DB, a spreadsheet, Squarespace)? Ask for a few raw item names to design the name/strength vs lot/vial parsing. |

## Network
The session needs these hosts allowed: `peptibase.dev`, `clinicaltrials.gov`,
`eutils.ncbi.nlm.nih.gov`, `pubmed.ncbi.nlm.nih.gov`, `dailymed.nlm.nih.gov`,
`www.accessdata.fda.gov`, `www.fda.gov`.

## Related, already built (spy-options, branch claude/sharp-fermi-h01sv3)
- `eo-aesthetics-wellness/provider-app/`: clinician-only reconstitution calculator, a
  formulary with an approval gate, and patient sheets. It ships with no preset peptide doses
  by design (see `docs/PROVIDER-APP.md`). Its formulary record (product, strength, vial,
  diluent, regulatory basis, approver) is a natural model for the stocked-product sync.
- `docs/ACCOUNTS-AND-NOTIFICATIONS.md`: no patient health information (PHI) outside
  HIPAA-covered systems.

## Guardrails
- Don't present research peptides as approved or safe. Show the regulatory status prominently.
- Cite every claim. Mark anything unverified.
- Never put patient data in the encyclopedia.
