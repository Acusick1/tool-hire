const DAY = 24 * 60 * 60 * 1000;

export function parseDate(text) {
  const time = Date.parse(`${text}T00:00:00Z`);
  // A date that does not exist, such as 2026-02-30, rolls over to another
  // day, so it no longer reads back as the text it came from.
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(text) ||
    Number.isNaN(time) ||
    new Date(time).toISOString().slice(0, 10) !== text
  ) {
    throw new Error(`Bad date: ${text}`);
  }
  return time;
}

/** Whole days from one date to another. Negative if `to` is earlier. */
export function daysBetween(from, to) {
  return Math.round((parseDate(to) - parseDate(from)) / DAY);
}
