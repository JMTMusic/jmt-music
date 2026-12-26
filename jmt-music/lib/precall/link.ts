import { LINK_DAYS_VALID } from "./config";
import { createLinkToken } from "./token";

/** First name as the page accepts it: letters, spaces, apostrophes, hyphens, periods; 40 max. */
export function safeFirstName(v: unknown): string {
  const s = String(v ?? "").trim().replace(/\s+/g, " ");
  if (!s || s.length > 40 || !/^[\p{L}\p{M}][\p{L}\p{M} '’.\-]*$/u.test(s)) return "";
  return s === s.toLowerCase() ? s.replace(/(^|[ \-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()) : s;
}

export function buildPrecallLink(o: { base: string; firstName: string; iso: string; contactId: string; secret: string }): string {
  const exp = Date.parse(o.iso) + LINK_DAYS_VALID * 864e5;
  const q = [
    o.firstName && `name=${encodeURIComponent(o.firstName)}`,
    `appointment=${encodeURIComponent(o.iso)}`,
    `t=${createLinkToken(o.contactId, exp, o.secret)}`
  ].filter(Boolean).join("&");
  return `${o.base}/your-call/?${q}`;
}

export type Stored = { id: string; iso: string };
export function parseStored(v: string): Stored | null {
  const [id, iso] = v.split("|");
  return id && iso && !Number.isNaN(Date.parse(iso)) ? { id, iso } : null;
}

/** "rescheduled" when an upcoming call already on file is replaced by a different time. */
export function bookingState(prev: Stored | null, prevState: string, next: Stored, now = Date.now()): "booked" | "rescheduled" {
  if (!prev || prevState === "cancelled") return "booked";
  if (Date.parse(prev.iso) === Date.parse(next.iso)) return prevState === "rescheduled" ? "rescheduled" : "booked";
  return Date.parse(prev.iso) > now ? "rescheduled" : "booked";
}

const ENDED = new Set(["cancelled", "canceled", "noshow", "no-show", "invalid"]);
export const isEnded = (status: string) => ENDED.has((status || "").toLowerCase());
export const isMeetUrl = (v: unknown): v is string =>
  typeof v === "string" && /^https:\/\/meet\.google\.com\/[a-z0-9-]+$/i.test(v.trim());
