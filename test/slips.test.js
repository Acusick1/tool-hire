import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createDesk, book, cancel } from '../src/bookings.js';
import { collectionSlip, daySheet } from '../src/slips.js';

const hire = { tool: 'sander', customer: 'M. Ferris', from: '2027-01-04', due: '2027-01-06' };

test('given a booking, when the slip is printed, then it shows the charge and deposit', () => {
  const booking = book(createDesk(), hire);

  const slip = collectionSlip(booking);

  assert.match(slip, /Hire £62\.00, deposit £80\.00/);
});

test('given a tool due today, when the day sheet is printed, then it is under due back', () => {
  const desk = createDesk();
  book(desk, hire);

  const sheet = daySheet(desk, '2027-01-06');

  assert.match(sheet, /Due back\n {2}101 {2}Floor sander/);
});

test('given a booking cancelled before its collection day, when the sheet for that day is printed, then nothing is going out', () => {
  // given
  const desk = createDesk();
  book(desk, hire);
  cancel(desk, 101, '2027-01-02');
  // when
  const sheet = daySheet(desk, '2027-01-04');
  // then
  assert.match(sheet, /Going out\n {2}none/);
});
