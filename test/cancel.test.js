import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createDesk, book, cancel } from '../src/bookings.js';

// A scaffold tower (the only one) at 4,500p a day, collected on the 4th.
function deskWithTower() {
  const desk = createDesk();
  book(desk, { tool: 'tower', customer: 'J. Whitlock', from: '2027-01-04', due: '2027-01-07' });
  return desk;
}

test('given a tower collected on the 4th, when it is cancelled on the 2nd, then nothing is charged', () => {
  // given
  const desk = deskWithTower();
  // when
  const receipt = cancel(desk, 101, '2027-01-02');
  // then
  assert.deepEqual(receipt, { ref: 101, fee: 0 });
});

test('given a tower collected on the 4th, when it is cancelled on the 4th, then one day of hire is charged', () => {
  // given
  const desk = deskWithTower();
  // when
  const receipt = cancel(desk, 101, '2027-01-04');
  // then
  assert.equal(receipt.fee, 4500);
});

test('given the only tower is booked, when that booking is cancelled, then the tower can be booked for the same dates', () => {
  // given
  const desk = deskWithTower();
  // when
  cancel(desk, 101, '2027-01-02');
  // then
  const booking = book(desk, { tool: 'tower', customer: 'P. Okafor', from: '2027-01-04', due: '2027-01-07' });
  assert.equal(booking.ref, 102);
});
