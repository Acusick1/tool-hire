import { findBooking } from './bookings.js';
import { daysBetween } from './dates.js';

export function returnTool(desk, ref, returnedOn) {
  const booking = findBooking(desk, ref);
  if (booking.returnedOn) throw new Error(`Booking ${ref} is already returned`);
  if (daysBetween(booking.from, returnedOn) < 0) {
    throw new Error('Cannot return a tool before it was collected');
  }

  booking.returnedOn = returnedOn;
  return {
    ref,
    charge: booking.charge,
    refund: booking.deposit,
  };
}

export function overdue(desk, today) {
  return desk.bookings.filter((b) => !b.returnedOn && daysBetween(b.due, today) > 0);
}
