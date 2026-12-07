// Dates are 'YYYY-MM'. A missing end means the role is ongoing.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const parse = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return { y, m };
};

export const monthLabel = (ym: string) => {
  const { y, m } = parse(ym);
  return `${MONTHS[m - 1]} ${y}`;
};

export const monthsBetween = (start: string, end?: string, now = new Date()) => {
  const a = parse(start);
  const b = end ? parse(end) : { y: now.getFullYear(), m: now.getMonth() + 1 };
  return Math.max(1, (b.y - a.y) * 12 + (b.m - a.m) + 1);
};

export const spanLabel = (months: number) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`);
  if (m) parts.push(`${m} mo${m > 1 ? 's' : ''}`);
  return parts.join(' ');
};

export const duration = (start: string, end?: string) => spanLabel(monthsBetween(start, end));

// Ongoing durations are rendered at build time, then refreshed in the browser so they never go stale.
export function refreshDurations() {
  document.querySelectorAll<HTMLElement>('[data-since]').forEach((el) => {
    el.textContent = duration(el.dataset.since!);
  });
}
