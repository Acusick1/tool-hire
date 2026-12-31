import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const desk = fileURLToPath(new URL('../src/desk.js', import.meta.url));

function quote(...args) {
  return spawnSync(process.execPath, [desk, 'quote', ...args], { encoding: 'utf8' });
}

test('given a fraction of a day, when it is quoted, then the quote is refused and the command fails', () => {
  const days = '1.5';

  const result = quote('breaker', days);

  assert.equal(result.stderr, 'Hire is by the whole day: 1.5 is not a whole number of days. Give a whole number, such as 2.\n');
  assert.equal(result.stdout, '');
  assert.equal(result.status, 1);
});

test('given a whole number of days, when it is quoted, then the hire and deposit are shown', () => {
  const days = '2';

  const result = quote('breaker', days);

  assert.equal(result.stdout, 'Hire:    £76.00\nDeposit: £100.00\n');
  assert.equal(result.status, 0);
});

test('given less than one day, when it is quoted, then the quote is refused, showing the days as typed, and the command fails', () => {
  const days = '0.50';

  const result = quote('breaker', days);

  assert.equal(result.stderr, 'Hire is by the whole day: 0.50 is not a whole number of days. Give a whole number, such as 2.\n');
  assert.equal(result.stdout, '');
  assert.equal(result.status, 1);
});
