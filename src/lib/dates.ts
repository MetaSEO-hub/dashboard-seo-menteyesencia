export function formatDate(d: Date): string {
  return d.toISOString().split('T')[0];
}

export function subtractDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() - days);
  return d;
}

export function getPreviousPeriod(startDate: string, endDate: string): { prevStart: string; prevEnd: string } {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return {
    prevStart: formatDate(subtractDays(start, diffDays + 1)),
    prevEnd: formatDate(subtractDays(start, 1)),
  };
}

export function defaultDateRange(): { start: string; end: string } {
  const end = new Date();
  end.setDate(end.getDate() - 3); // GSC has ~3 day delay
  const start = new Date(end);
  start.setDate(start.getDate() - 27); // last 28 days
  return { start: formatDate(start), end: formatDate(end) };
}
