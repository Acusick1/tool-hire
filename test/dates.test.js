import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseDate } from '../src/dates.js';

test('given a real date, when it is parsed, then it gives midnight UTC that day', () => {
  // given
  const text = '2026-02-28';
  // when
  const time = parseDate(text);
  // then
  assert.equal(time, Date.UTC(2026, 1, 28));
});

test('given 30 February, when it is parsed, then it is refused as a bad date', () => {
  // given
  const text = '2026-02-30';
  // when
  const parse = () => parseDate(text);
  // then
  assert.throws(parse, { message: 'Bad date: 2026-02-30' });
});

test('given 29 February, when it is parsed, then it is kept in a leap year and refused otherwise', () => {
  // given
  const leap = '2028-02-29';
  const common = '2027-02-29';
  // when
  const time = parseDate(leap);
  const parseCommon = () => parseDate(common);
  // then
  assert.equal(time, Date.UTC(2028, 1, 29));
  assert.throws(parseCommon, { message: 'Bad date: 2027-02-29' });
});
