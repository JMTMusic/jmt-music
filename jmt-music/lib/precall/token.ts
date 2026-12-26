import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Signed, expiring reference to one CRM contact: base64url(contactId.expiry).signature
 * The page never handles a bare contact ID, and an edited code is rejected.
 */
function key(secret: string): Buffer {
  return createHmac("sha256", secret).update("jmt-precall-link-v1").digest();
}
function sign(payload: string, secret: string): string {
  return createHmac("sha256", key(secret)).update(payload).digest("base64url").slice(0, 32);
}

export function createLinkToken(contactId: string, expiresAt: number, secret: string): string {
  const payload = Buffer.from(`${contactId}.${Math.floor(expiresAt / 1000)}`).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}

export function readLinkToken(token: unknown, secret: string, now = Date.now()): string | null {
  if (typeof token !== "string" || token.length > 200) return null;
  const [payload, sig, extra] = token.split(".");
  if (!payload || !sig || extra !== undefined) return null;
  const want = Buffer.from(sign(payload, secret)), got = Buffer.from(sig);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  const [contactId, exp] = Buffer.from(payload, "base64url").toString().split(".");
  if (!isId(contactId) || !(Number(exp) * 1000 > now)) return null;
  return contactId;
}

export function isId(v: unknown): v is string {
  return typeof v === "string" && /^[A-Za-z0-9_-]{8,64}$/.test(v);
}
