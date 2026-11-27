function getOffsetMinutes(date: Date, timeZone: string): number {
  const offset = new Intl.DateTimeFormat("en-US", {
    timeZone,
    timeZoneName: "longOffset",
  }).formatToParts(date).find((part) => part.type === "timeZoneName")?.value;
  const match = offset?.match(/^GMT(?:([+-])(\d{2}):(\d{2}))?$/);

  if (!match) {
    throw new Error(`Unable to determine timezone offset for ${timeZone}: ${offset}`);
  }

  const minutes = Number(match[2] ?? 0) * 60 + Number(match[3] ?? 0);
  return match[1] === "-" ? -minutes : minutes;
}

export function getClockTime(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

export function getTimezoneDifference(date: Date, visitorTimeZone: string, appTimeZone: string): string | null {
  if (visitorTimeZone === new Intl.DateTimeFormat("en-US", { timeZone: appTimeZone }).resolvedOptions().timeZone) {
    return null;
  }

  const difference = getOffsetMinutes(date, visitorTimeZone) - getOffsetMinutes(date, appTimeZone);
  if (difference === 0) return "You are in the same timezone";

  const hours = Math.floor(Math.abs(difference) / 60);
  const minutes = Math.abs(difference) % 60;
  const duration = [
    hours ? `${hours} ${hours === 1 ? "hour" : "hours"}` : "",
    minutes ? `${minutes} ${minutes === 1 ? "minute" : "minutes"}` : "",
  ].filter(Boolean).join(" ");

  return `You are ${duration} ${difference > 0 ? "ahead" : "behind"}`;
}
