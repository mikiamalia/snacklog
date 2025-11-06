/**
 * Format a date to YYYY-MM-DD
 */
export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format a date for display (e.g., "Today, October 26th")
 */
export function formatDisplayDate(date: Date): string {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const isToday = formatDateKey(date) === formatDateKey(today);
  const isYesterday = formatDateKey(date) === formatDateKey(yesterday);
  const isTomorrow = formatDateKey(date) === formatDateKey(tomorrow);

  if (isToday) {
    return `Today, ${formatLongDate(date)}`;
  } else if (isYesterday) {
    return `Yesterday, ${formatLongDate(date)}`;
  } else if (isTomorrow) {
    return `Tomorrow, ${formatLongDate(date)}`;
  } else {
    return formatLongDate(date);
  }
}

/**
 * Format a date to "Month Day" (e.g., "October 26th")
 */
function formatLongDate(date: Date): string {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const month = months[date.getMonth()];
  const day = date.getDate();
  const suffix = getDaySuffix(day);

  return `${month} ${day}${suffix}`;
}

/**
 * Get the ordinal suffix for a day (st, nd, rd, th)
 */
function getDaySuffix(day: number): string {
  if (day >= 11 && day <= 13) {
    return 'th';
  }
  switch (day % 10) {
    case 1: return 'st';
    case 2: return 'nd';
    case 3: return 'rd';
    default: return 'th';
  }
}

/**
 * Format a timestamp to time (e.g., "3:15 PM")
 */
export function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12;
  hours = hours ? hours : 12; // Convert 0 to 12

  const minutesStr = minutes < 10 ? '0' + minutes : minutes;

  return `${hours}:${minutesStr} ${ampm}`;
}
