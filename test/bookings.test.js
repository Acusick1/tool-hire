import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createDesk, book } from '../src/bookings.js';

const hire = (extra = {}) => ({
  tool: 'tower',
  customer: 'J. Whitlock',
  from: '2027-01-04',
  due: '2027-01-07',
  ...extra,
});

test('given a free tool, when it is booked, then the deposit and charge are set', () => {
  // given
  const desk = createDesk();
  // when
  const booking = book(desk, hire());
  // then
  assert.equal(booking.deposit, 15000);
  assert.equal(booking.charge, 12350);
});

test('given the only tower is out, when the dates overlap, then the booking is refused', () => {
  const desk = createDesk();
  book(desk, hire());

  const again = () => book(desk, hire({ from: '2027-01-06', due: '2027-01-08' }));

  assert.throws(again, /No Scaffold tower free/);
});

test('given a tool due back, when the next hire starts that day, then it is accepted', () => {
  const desk = createDesk();
  book(desk, hire());

  const booking = book(desk, hire({ from: '2027-01-07', due: '2027-01-09' }));

  assert.equal(booking.ref, 102);
});
