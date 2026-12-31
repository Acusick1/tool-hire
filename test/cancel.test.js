import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createDesk, book, cancel } from '../src/bookings.js';
import { returnTool, overdue } from '../src/returns.js';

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

test('given a tower collected on the 4th, when it is cancelled on the 5th, then it is refused', () => {
  // given
  const desk = deskWithTower();
  // when
  const late = () => cancel(desk, 101, '2027-01-05');
  // then
  assert.throws(late, /Booking 101 was due for collection on 2027-01-04/);
});

test('given a cancelled booking, when it is cancelled again, then it is refused', () => {
  // given
  const desk = deskWithTower();
  cancel(desk, 101, '2027-01-02');
  // when
  const again = () => cancel(desk, 101, '2027-01-03');
  // then
  assert.throws(again, /Booking 101 is already cancelled/);
});

test('given a tower returned on its collection day, when it is cancelled that day, then it is refused', () => {
  // given
  const desk = deskWithTower();
  returnTool(desk, 101, '2027-01-04');
  // when
  const cancelled = () => cancel(desk, 101, '2027-01-04');
  // then
  assert.throws(cancelled, /Booking 101 is already returned/);
});

test('given a cancelled booking, when its tool is returned, then it is refused', () => {
  // given
  const desk = deskWithTower();
  cancel(desk, 101, '2027-01-02');
  // when
  const returned = () => returnTool(desk, 101, '2027-01-07');
  // then
  assert.throws(returned, /Booking 101 was cancelled/);
});

test('given a cancelled booking, when its due date has passed, then it is not listed as overdue', () => {
  // given
  const desk = deskWithTower();
  cancel(desk, 101, '2027-01-02');
  // when
  const late = overdue(desk, '2027-01-10');
  // then
  assert.deepEqual(late, []);
});
