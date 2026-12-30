const DAY = 24 * 60 * 60 * 1000;

export function parseDate(text) {
  const time = Date.parse(`${text}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text) || Number.isNaN(time)) {
    throw new Error(`Bad date: ${text}`);
  }
  return time;
}

/** Whole days from one date to another. Negative if `to` is earlier. */
export function daysBetween(from, to) {
  return Math.round((parseDate(to) - parseDate(from)) / DAY);
}
