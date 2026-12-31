import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createDesk, book } from '../src/bookings.js';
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

test('given a sander due on the 6th, when the day sheet is printed on the 9th, then it is 3 days late under overdue', () => {
  // given
  const desk = createDesk();
  book(desk, hire);
  // when
  const sheet = daySheet(desk, '2027-01-09');
  // then
  assert.match(sheet, /Overdue\n {2}101 {2}Floor sander {2}\(M\. Ferris\) {2}\(3 days late\)$/m);
});

test('given a sander due on the 6th, when the day sheet is printed on the 7th, then it is 1 day late under overdue', () => {
  // given
  const desk = createDesk();
  book(desk, hire);
  // when
  const sheet = daySheet(desk, '2027-01-07');
  // then
  assert.match(sheet, /Overdue\n {2}101 {2}Floor sander {2}\(M\. Ferris\) {2}\(1 day late\)$/m);
});

test('given hires going out, due back and overdue, when the day sheet is printed, then only the overdue lines say how late', () => {
  // given
  const desk = createDesk();
  book(desk, hire);
  book(desk, { tool: 'mixer', customer: 'R. Adeyemi', from: '2027-01-05', due: '2027-01-09' });
  book(desk, { tool: 'tower', customer: 'J. Whitlock', from: '2027-01-09', due: '2027-01-12' });
  // when
  const sheet = daySheet(desk, '2027-01-09');
  // then
  assert.equal(
    sheet,
    [
      'Day sheet 2027-01-09',
      'Going out',
      '  103  Scaffold tower  (J. Whitlock)',
      'Due back',
      '  102  Cement mixer  (R. Adeyemi)',
      'Overdue',
      '  101  Floor sander  (M. Ferris)  (3 days late)',
    ].join('\n'),
  );
});
