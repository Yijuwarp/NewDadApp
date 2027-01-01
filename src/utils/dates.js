// Calendar-day helpers. Dates are stored as local "YYYY-MM-DD" strings.
// Never use new Date("YYYY-MM-DD") or toISOString() for these: both work in UTC
// and give the wrong day in many time zones.

const MS_PER_DAY = 86400000;
export const PREGNANCY_DAYS = 280;

export function isDateString(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function toDateString(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function parts(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  return [year, month - 1, day];
}

export function addDays(dateString, days) {
  const [year, month, day] = parts(dateString);
  return toDateString(new Date(year, month, day + days));
}

// Whole calendar days, unaffected by daylight saving changes
export function daysBetween(fromString, toString) {
  return Math.round((Date.UTC(...parts(toString)) - Date.UTC(...parts(fromString))) / MS_PER_DAY);
}

export function formatDate(dateString) {
  return new Date(...parts(dateString)).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function weekOfDay(day) {
  return Math.min(40, Math.ceil(day / 7));
}

// daysRemaining is negative once the due date has passed
export function getPregnancyStats(dueDate, today) {
  const daysRemaining = daysBetween(today, dueDate);
  const currentDay = Math.max(1, Math.min(PREGNANCY_DAYS, PREGNANCY_DAYS - daysRemaining));
  return { currentDay, currentWeek: weekOfDay(currentDay), daysRemaining };
}
