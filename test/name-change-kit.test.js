import assert from 'node:assert';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../name-change-kit.html', import.meta.url), 'utf8');

test('kit HTML contains required sections', (t) => {
  for (const section of [
    'Court-form checklist',
    'Social Security Administration (SSA)',
    'DMV / driver',
    'Bank / credit union',
    'Employer / payroll / HR',
    'Email',
    'Notification log',
    'Asdale Dynamics, LLC'
  ]) {
    assert.ok(html.includes(section), `missing section: ${section}`);
  }
});

test('kit HTML has printable fillable fields', (t) => {
  assert.ok(/class="check"/.test(html), 'missing checkbox fields');
  assert.ok(/class="fill"/.test(html), 'missing fill-in fields');
  assert.ok(/class="datefill"/.test(html), 'missing date fields');
});
