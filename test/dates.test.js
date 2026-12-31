import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseDate } from '../src/dates.js';

test('given a real date, when it is parsed, then it gives midnight UTC that day', () => {
  const text = '2026-02-28';

  const time = parseDate(text);

  assert.equal(time, Date.UTC(2026, 1, 28));
});

test('given 30 February, when it is parsed, then it is refused as a bad date', () => {
  const text = '2026-02-30';

  const parse = () => parseDate(text);

  assert.throws(parse, { message: 'Bad date: 2026-02-30' });
});

test('given 29 February in a leap year, when it is parsed, then it is kept', () => {
  const text = '2028-02-29';

  const time = parseDate(text);

  assert.equal(time, Date.UTC(2028, 1, 29));
});

test('given 29 February in a common year, when it is parsed, then it is refused as a bad date', () => {
  const text = '2027-02-29';

  const parse = () => parseDate(text);

  assert.throws(parse, { message: 'Bad date: 2027-02-29' });
});
