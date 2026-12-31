import { findBooking } from './bookings.js';
import { daysBetween } from './dates.js';

export function returnTool(desk, ref, returnedOn) {
  const booking = findBooking(desk, ref);
  if (booking.cancelledOn) throw new Error(`Booking ${ref} was cancelled`);
  if (booking.returnedOn) throw new Error(`Booking ${ref} is already returned`);
  if (daysBetween(booking.from, returnedOn) < 0) {
    throw new Error('Cannot return a tool before it was collected');
  }

  // One full day rate, as booked, for each day past the due date.
  const lateDays = daysLate(booking, returnedOn);
  const lateFee = lateDays * booking.dayRate;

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
  return desk.bookings.filter(
    (b) => !b.returnedOn && !b.cancelledOn && daysLate(b, today) > 0,
  );
}

/** Days past the due date on `day`. Back on the due date is not late. */
function daysLate(booking, day) {
  return Math.max(0, daysBetween(booking.due, day));
}
