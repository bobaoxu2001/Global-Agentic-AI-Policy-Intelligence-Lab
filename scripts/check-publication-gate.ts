// CI may test the empty production UI. It must never convert a failed
// validation into permission to publish, or accept an unrelated error.
import assert from 'node:assert/strict';
import { appendFileSync } from 'node:fs';
import { getBuildProfile } from '../src/lib/validation/buildProfile';
import { loadAndValidate } from '../src/lib/validation/loadDataset';
import { getPageDataset } from '../src/lib/validation/pageData';

assert.equal(getBuildProfile(), 'production');
const report = loadAndValidate('production');
if (!report.ok) {
  assert.deepEqual(report.schemaErrors, []);
  assert.deepEqual(report.integrityErrors.map(({ rule }) => rule), ['R8-publication-empty']);
  const { profile, ...rows } = getPageDataset();
  assert.equal(profile, 'production');
  for (const [name, records] of Object.entries(rows)) {
    assert.equal(records.length, 0, `Unapproved content visible in ${name}`);
  }
  console.log('No independently approved instruments. Only the empty production UI may be tested.');
}
const state = report.ok ? 'approved' : 'empty';
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `state=${state}\n`);
console.log(`Production corpus: ${state}`);
