// Visit dates are Gloucester calendar days, not UTC days.
const EASTERN_DAY = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/New_York",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function easternDate(now = new Date()) {
  return EASTERN_DAY.format(now);
}

/** Reads the last visit date from a Cookie header, or null if absent or malformed. */
export function lastVisitDate(cookieHeader, cookieName) {
  const pair = (cookieHeader ?? "")
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${cookieName}=`));
  const value = pair?.slice(cookieName.length + 1);
  return /^\d{4}-\d{2}-\d{2}$/.test(value ?? "") ? value : null;
}
