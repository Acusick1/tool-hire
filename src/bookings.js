import { toolByCode } from './catalogue.js';
import { daysBetween } from './dates.js';
import { hireCharge } from './legacy-pricing.js';

export function createDesk() {
  return { bookings: [], nextRef: 101 };
}

/** Still holding its tool: neither returned nor cancelled. */
export function isOpen(booking) {
  return !booking.returnedOn && !booking.cancelledOn;
}

// `from` is the collection day and `due` the day it has to be back.
function outOn(desk, code, from, due) {
  return desk.bookings.filter(
    (b) => b.tool === code && isOpen(b) && b.from < due && from < b.due,
  ).length;
}

export function book(desk, { tool, customer, from, due }) {
  const item = toolByCode(tool);
  const days = daysBetween(from, due);
  if (days < 1) throw new Error('Due date must be after the collection date');
  if (!customer) throw new Error('A customer name is needed');
  if (outOn(desk, tool, from, due) >= item.stock) {
    throw new Error(`No ${item.name} free for those dates`);
  }

  const booking = {
    ref: desk.nextRef++,
    tool,
    customer,
    from,
    due,
    charge: hireCharge(item.dayRate, days),
    dayRate: item.dayRate,
    deposit: item.deposit,
    returnedOn: null,
    cancelledOn: null,
  };
  desk.bookings.push(booking);
  return booking;
}

export function findBooking(desk, ref) {
  const booking = desk.bookings.find((b) => b.ref === ref);
  if (!booking) throw new Error(`No booking ${ref}`);
  return booking;
}

export function cancel(desk, ref, today) {
  const booking = findBooking(desk, ref);
  if (booking.cancelledOn) throw new Error(`Booking ${ref} is already cancelled`);
  if (booking.returnedOn) throw new Error(`Booking ${ref} is already returned`);
  const daysToCollection = daysBetween(today, booking.from);
  if (daysToCollection < 0) {
    throw new Error(`Booking ${ref} was due for collection on ${booking.from}`);
  }
  // Free before the collection day; one day's hire on it.
  const fee = daysToCollection === 0 ? hireCharge(booking.dayRate, 1) : 0;
  booking.cancelledOn = today;
  return { ref, fee };
}
