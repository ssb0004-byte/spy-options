/* Eo Aesthetics — Provider view — reconstitution math (v1.0)
 *
 * Pure arithmetic, no clinical defaults. Every number comes from the provider:
 * vial amount and diluent volume from the pharmacy label / prescribing
 * information, dose from the prescription, device increment from the
 * syringe or pen instructions for use.
 *
 * Works in the browser (window.EoRecon) and in Node (module.exports) so the
 * same code is unit-tested (tools/test_reconstitution.js).
 */
(function (root) {
  'use strict';

  var TO_MG = { mg: 1, mcg: 0.001 };

  function num(v) { var n = typeof v === 'number' ? v : parseFloat(v); return isFinite(n) ? n : NaN; }

  /**
   * @param {object} i
   *   vialAmount, vialUnit ('mg'|'mcg')   — total drug in the vial
   *   diluentMl                            — diluent added, mL
   *   dose, doseUnit ('mg'|'mcg')          — prescribed dose per administration
   *   incrementMl                          — volume of one device mark (U-100 syringe unit = 0.01 mL)
   *   capacityMl                           — device capacity, mL (optional)
   * @returns {{ok:boolean, errors:string[], warnings:string[], ...}}
   */
  function calculate(i) {
    var errors = [], warnings = [];
    var vial = num(i.vialAmount), dil = num(i.diluentMl), dose = num(i.dose);
    var inc = num(i.incrementMl == null ? 0.01 : i.incrementMl);
    var cap = i.capacityMl == null || i.capacityMl === '' ? NaN : num(i.capacityMl);
    var vu = TO_MG[i.vialUnit], du = TO_MG[i.doseUnit];

    if (!(vial > 0)) errors.push('Enter the amount of drug in the vial (from the vial label).');
    if (!vu) errors.push('Choose mg or mcg for the vial amount.');
    if (!(dil > 0)) errors.push('Enter the diluent volume in mL (from the pharmacy label or prescribing information).');
    if (!(dose > 0)) errors.push('Enter the prescribed dose.');
    if (!du) errors.push('Choose mg or mcg for the dose.');
    if (!(inc > 0)) errors.push('Enter the device increment in mL (0.01 mL for a U-100 insulin syringe).');
    if (errors.length) return { ok: false, errors: errors, warnings: warnings };

    var vialMg = vial * vu, doseMg = dose * du;
    var concMgPerMl = vialMg / dil;
    var doseMl = doseMg / concMgPerMl;
    var marks = doseMl / inc;                 // syringe units or pen clicks
    var dosesPerVial = Math.floor((vialMg / doseMg) + 1e-9);

    if (doseMg > vialMg) errors.push('The dose is larger than the total amount in the vial. Check units (mg vs mcg).');
    if (marks < 2) warnings.push('The dose is under 2 device marks, which is hard to measure accurately. Confirm the concentration with the prescriber or pharmacist.');
    if (Math.abs(marks - Math.round(marks)) > 0.05 && Math.abs(marks * 2 - Math.round(marks * 2)) > 0.1)
      warnings.push('The dose falls between device marks (' + round(marks, 2) + '). Confirm rounding with the prescriber.');
    if (isFinite(cap) && doseMl > cap + 1e-9) errors.push('The dose volume (' + round(doseMl, 3) + ' mL) exceeds the device capacity (' + cap + ' mL).');
    if (doseMl > 1) warnings.push('The dose volume is over 1 mL. Confirm that this is intended.');
    if (dil > 0 && vialMg > 0 && dosesPerVial === 0) warnings.push('The vial holds less than one dose.');

    return {
      ok: errors.length === 0,
      errors: errors,
      warnings: warnings,
      concentrationMgPerMl: concMgPerMl,
      concentrationMcgPerMl: concMgPerMl * 1000,
      doseMl: doseMl,
      marks: marks,
      marksRounded: Math.round(marks * 2) / 2,   // nearest half mark
      dosesPerVial: dosesPerVial
    };
  }

  function round(n, d) { var p = Math.pow(10, d); return Math.round(n * p) / p; }

  var api = { calculate: calculate, round: round };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.EoRecon = api;
})(this);
