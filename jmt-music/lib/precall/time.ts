const LOCAL = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?$/;
const WITH_OFFSET = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})$/;

/** Minutes east of UTC for a zone at an instant. */
function offsetMinutes(instant: number, timeZone: string): number {
  const p: Record<string, string> = {};
  for (const part of new Intl.DateTimeFormat("en-US", {
    timeZone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit"
  }).formatToParts(new Date(instant))) p[part.type] = part.value;
  const wall = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return Math.round((wall - Math.floor(instant / 1000) * 1000) / 60000);
}

function format(instant: number, off: number): string {
  const abs = Math.abs(off), two = (n: number) => String(n).padStart(2, "0");
  return new Date(instant + off * 60000).toISOString().slice(0, 19) +
    (off < 0 ? "-" : "+") + two(Math.floor(abs / 60)) + ":" + two(abs % 60);
}

/**
 * Turns an appointment start into ISO 8601 with an explicit offset, in `timeZone`.
 * Accepts a value that already has an offset, or a local wall-clock time (documented
 * GoHighLevel webhook format) which is read in `timeZone`, allowing for daylight saving.
 * Returns null for anything it cannot be certain about, so a wrong time is never shown.
 */
export function toIsoWithOffset(value: unknown, timeZone: string): string | null {
  if (typeof value !== "string") return null;
  const v = value.trim();
  try {
    if (WITH_OFFSET.test(v)) {
      const t = Date.parse(v);
      return Number.isNaN(t) ? null : format(t, offsetMinutes(t, timeZone));
    }
    const m = v.match(LOCAL);
    if (!m) return null;
    const wall = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0));
    const c = new Date(wall);
    if (c.getUTCMonth() !== +m[2] - 1 || c.getUTCDate() !== +m[3] || c.getUTCHours() !== +m[4]) return null;
    let t = wall - offsetMinutes(wall, timeZone) * 60000;
    t = wall - offsetMinutes(t, timeZone) * 60000;
    const off = offsetMinutes(t, timeZone);
    if (t + off * 60000 !== wall) return null; // a clock time skipped by daylight saving
    return format(t, off);
  } catch {
    return null;
  }
}
