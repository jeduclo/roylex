/**
 * General rules for a corporation whose fiscal year ends on the last day of a
 * month (Canada Revenue Agency and Revenu Québec, checked December 2026):
 *   - balance of federal tax: 2 months after year-end (3 for some CCPCs)
 *   - federal T2 return: 6 months after year-end
 *   - Quebec CO-17 return: 6 months after year-end
 * Review these once a year.
 */
export const endOfMonth = (year: number, month: number) => new Date(year, month + 1, 0);

export function nextDeadlines(month: number, today: Date) {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  // The earliest year-end whose returns are still to come.
  let year = start.getFullYear() - 1;
  while (endOfMonth(year, month + 6) < start) year++;
  const after = (n: number) => {
    const date = endOfMonth(year, month + n);
    return { date, passed: date < start, days: Math.round((date.getTime() - start.getTime()) / 86_400_000) };
  };
  return { yearEnd: after(0), tax: after(2), returns: after(6) };
}
