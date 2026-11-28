// Unit tests for provider-app/reconstitution.js. Run: node tools/test_reconstitution.js
const assert = require('assert');
const { calculate } = require('../provider-app/reconstitution.js');
const close = (a, b, msg) => assert(Math.abs(a - b) < 1e-9, `${msg}: ${a} != ${b}`);
let n = 0; const t = (name, fn) => { fn(); n++; console.log('ok', name); };

t('arithmetic example: 5 mg in 2 mL, 250 mcg dose, U-100 syringe', () => {
  const r = calculate({ vialAmount: 5, vialUnit: 'mg', diluentMl: 2, dose: 250, doseUnit: 'mcg', incrementMl: 0.01, capacityMl: 0.5 });
  assert(r.ok); close(r.concentrationMgPerMl, 2.5, 'conc'); close(r.doseMl, 0.1, 'mL'); close(r.marks, 10, 'units'); assert.strictEqual(r.dosesPerVial, 20); assert.deepStrictEqual(r.warnings, []);
});
t('mcg vial and mg dose convert correctly', () => {
  const r = calculate({ vialAmount: 10000, vialUnit: 'mcg', diluentMl: 1, dose: 1, doseUnit: 'mg', incrementMl: 0.01 });
  close(r.concentrationMgPerMl, 10, 'conc'); close(r.marks, 10, 'units'); assert.strictEqual(r.dosesPerVial, 10);
});
t('tiny volume warns', () => {
  const r = calculate({ vialAmount: 10, vialUnit: 'mg', diluentMl: 1, dose: 100, doseUnit: 'mcg', incrementMl: 0.01 });
  close(r.marks, 1, 'units'); assert(r.warnings.some(w => w.includes('under 2')));
});
t('between-marks warns', () => {
  const r = calculate({ vialAmount: 3, vialUnit: 'mg', diluentMl: 1, dose: 100, doseUnit: 'mcg', incrementMl: 0.01 });
  assert(r.warnings.some(w => w.includes('between device marks')));
});
t('half-unit doses do not warn (0.3 mL syringes have half marks)', () => {
  const r = calculate({ vialAmount: 2, vialUnit: 'mg', diluentMl: 2, dose: 25, doseUnit: 'mcg', incrementMl: 0.01 });
  close(r.marks, 2.5, 'units'); assert(!r.warnings.some(w => w.includes('between')));
});
t('over capacity errors', () => {
  const r = calculate({ vialAmount: 5, vialUnit: 'mg', diluentMl: 5, dose: 2, doseUnit: 'mg', incrementMl: 0.01, capacityMl: 0.3 });
  assert(!r.ok); assert(r.errors.some(e => e.includes('capacity')));
});
t('dose larger than vial errors (unit slip)', () => {
  const r = calculate({ vialAmount: 5, vialUnit: 'mg', diluentMl: 2, dose: 250, doseUnit: 'mg', incrementMl: 0.01 });
  assert(!r.ok);
});
t('missing inputs error, no output', () => {
  const r = calculate({ vialAmount: '', vialUnit: 'mg', diluentMl: 2, dose: 1, doseUnit: 'mg' });
  assert(!r.ok); assert(r.errors.length >= 1); assert.strictEqual(r.doseMl, undefined);
});
t('pen with custom increment (0.02 mL per click)', () => {
  const r = calculate({ vialAmount: 5, vialUnit: 'mg', diluentMl: 2, dose: 500, doseUnit: 'mcg', incrementMl: 0.02 });
  close(r.doseMl, 0.2, 'mL'); close(r.marks, 10, 'clicks');
});
console.log(`\n${n} tests passed`);
