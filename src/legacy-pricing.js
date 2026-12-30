// Price sheet rules, carried over from the old till.
// Days 1-2 at full rate, days 3-7 at three quarters, after that half.
// Total is rounded down to the nearest 50p.
export function hireCharge(dayRate, days) {
  var total = 0;
  for (var day = 1; day <= days; day++) {
    if (day <= 2) total += dayRate;
    else if (day <= 7) total += (dayRate * 3) / 4;
    else total += dayRate / 2;
  }
  return Math.floor(total / 50) * 50;
}
