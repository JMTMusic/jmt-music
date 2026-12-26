import { after } from "next/server";
import { DEFAULT_TZ, FIELD, TAG } from "@/lib/precall/config";
import { addTag, getAppointment, getContact, ghlToken, readField } from "@/lib/precall/ghl";
import { logFailure, readJson, reply } from "@/lib/precall/http";
import { isEnded, isMeetUrl, parseStored } from "@/lib/precall/link";
import { toIsoWithOffset } from "@/lib/precall/time";
import { readLinkToken } from "@/lib/precall/token";

/** Current time, state and Meet link for the page, so an older link corrects itself. */
export async function POST(req: Request) {
  const secret = ghlToken();
  if (!secret) return reply({ ok: false }, 503);
  const body = (await readJson(req, 2_000)) as { t?: unknown } | null;
  const contactId = readLinkToken(body?.t, secret);
  if (!contactId) return reply({ ok: false }, 401);
  try {
    const contact = await getContact(contactId);
    const stored = parseStored(await readField(contact, FIELD.appointment));
    after(() => addTag(contactId, TAG.viewed).catch((e) => logFailure("viewed tag", e)));
    if (!stored) return reply({ ok: true, state: "unknown" });
    const appt = await getAppointment(stored.id);
    if (appt.contactId !== contactId) return reply({ ok: true, state: "unknown" });
    if (isEnded(appt.appointmentStatus)) return reply({ ok: true, state: "cancelled" });
    const iso = toIsoWithOffset(appt.startTime, DEFAULT_TZ);
    return reply({
      ok: true, state: iso ? "active" : "unknown", appointment: iso,
      meet: isMeetUrl(appt.address) ? appt.address.trim() : null, event: stored.id
    });
  } catch (e) {
    logFailure("status", e);
    return reply({ ok: false }, 502);
  }
}
