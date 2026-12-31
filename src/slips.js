import { toolByCode } from './catalogue.js';
import { overdue, daysLate } from './returns.js';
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
  ].join('\n');
}

/** What the desk prints first thing: going out, due back, and still missing. */
export function daySheet(desk, today) {
  const open = desk.bookings.filter((b) => !b.returnedOn);
  const line = (b) => `  ${b.ref}  ${toolByCode(b.tool).name}  (${b.customer})`;
  const lateLine = (b) => {
    const days = daysLate(b, today);
    return `${line(b)}  (${days} ${days === 1 ? 'day' : 'days'} late)`;
  };
  const section = (title, list, show = line) => [title, ...(list.length ? list.map(show) : ['  none'])];

  return [
    `Day sheet ${today}`,
    ...section('Going out', open.filter((b) => b.from === today)),
    ...section('Due back', open.filter((b) => daysBetween(b.due, today) === 0)),
    ...section('Overdue', overdue(desk, today), lateLine),
  ].join('\n');
}
