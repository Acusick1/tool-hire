import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createDesk, book } from '../src/bookings.js';
import { returnTool, overdue } from '../src/returns.js';

function deskWithMixer() {
  const desk = createDesk();
  book(desk, { tool: 'mixer', customer: 'R. Adeyemi', from: '2027-01-04', due: '2027-01-05' });
  return desk;
}

test('given a hire, when the tool comes back on time, then the whole deposit is refunded', () => {
  const desk = deskWithMixer();

  const receipt = returnTool(desk, 101, '2027-01-05');

  assert.equal(receipt.lateDays, 0);
  assert.equal(receipt.lateFee, 0);
  assert.equal(receipt.refund, 6000);
});

test('given a returned hire, when it is returned again, then it is refused', () => {
  const desk = deskWithMixer();
  returnTool(desk, 101, '2027-01-05');

  assert.throws(() => returnTool(desk, 101, '2027-01-06'), /already returned/);
});

test('given a tool still out, when its due date has passed, then it is listed as overdue', () => {
  const desk = deskWithMixer();

  const late = overdue(desk, '2027-01-08');

  assert.deepEqual(late.map((b) => b.ref), [101]);
});

test('given a mixer due back on the 5th, when it comes back on the 7th, then two day rates come off the deposit', () => {
  // given
  const desk = deskWithMixer();
  // when
  const receipt = returnTool(desk, 101, '2027-01-07');
  // then
  assert.equal(receipt.lateDays, 2);
  assert.equal(receipt.lateFee, 4400);
  assert.equal(receipt.refund, 1600);
});

test('given a mixer due back on the 5th, when it comes back on the 9th, then the refund stops at nothing', () => {
  // given
  const desk = deskWithMixer();
  // when
  const receipt = returnTool(desk, 101, '2027-01-09');
  // then
  assert.equal(receipt.lateFee, 8800);
  assert.equal(receipt.refund, 0);
});
