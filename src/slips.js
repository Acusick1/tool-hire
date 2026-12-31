import { toolByCode } from './catalogue.js';
import { overdue } from './returns.js';
import { daysBetween } from './dates.js';
import { pounds } from './money.js';

/** The slip the customer takes away at collection. */
export function collectionSlip(booking) {
  const tool = toolByCode(booking.tool);
  return [
    `Booking ${booking.ref}`,
    `${booking.customer}: ${tool.name}`,
    `Collected ${booking.from}, back by ${booking.due}`,
    `Hire ${pounds(booking.charge)}, deposit ${pounds(booking.deposit)}`,
    `Paid today ${pounds(booking.charge + booking.deposit)}`,
    'Deposit refunded when the tool comes back, less any late fee',
    `Late fee ${pounds(booking.dayRate)} for each day after ${booking.due}, up to the ${pounds(booking.deposit)} deposit`,
  ].join('\n');
}

/** What the desk prints first thing: going out, due back, and still missing. */
export function daySheet(desk, today) {
  const open = desk.bookings.filter((b) => !b.returnedOn);
  const line = (b) => `  ${b.ref}  ${toolByCode(b.tool).name}  (${b.customer})`;
  const section = (title, list) => [title, ...(list.length ? list.map(line) : ['  none'])];

  return [
    `Day sheet ${today}`,
    ...section('Going out', open.filter((b) => b.from === today)),
    ...section('Due back', open.filter((b) => daysBetween(b.due, today) === 0)),
    ...section('Overdue', overdue(desk, today)),
  ].join('\n');
}
