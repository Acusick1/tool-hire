import { findBooking } from './bookings.js';
import { toolByCode } from './catalogue.js';
import { daysBetween } from './dates.js';

export function returnTool(desk, ref, returnedOn) {
  const booking = findBooking(desk, ref);
  if (booking.returnedOn) throw new Error(`Booking ${ref} is already returned`);
  if (daysBetween(booking.from, returnedOn) < 0) {
    throw new Error('Cannot return a tool before it was collected');
  }

  // One full day rate for each day past the due date, kept from the deposit.
  const lateDays = Math.max(0, daysBetween(booking.due, returnedOn));
  const lateFee = lateDays * toolByCode(booking.tool).dayRate;

  booking.returnedOn = returnedOn;
  return {
    ref,
    charge: booking.charge,
    lateDays,
    lateFee,
    refund: Math.max(0, booking.deposit - lateFee),
  };
}

export function overdue(desk, today) {
  return desk.bookings.filter((b) => !b.returnedOn && daysBetween(b.due, today) > 0);
}
