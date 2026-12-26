import { ALLOWED_CALENDARS, DEFAULT_TZ, FIELD, GHL_LOCATION_ID, baseUrl } from "@/lib/precall/config";
import { getAppointment, getContact, ghlToken, readField, writeFields } from "@/lib/precall/ghl";
import { logFailure, readJson, reply } from "@/lib/precall/http";
import { bookingState, buildPrecallLink, isEnded, parseStored, safeFirstName } from "@/lib/precall/link";
import { toIsoWithOffset } from "@/lib/precall/time";
import { isId } from "@/lib/precall/token";

/**
 * Called by the GoHighLevel booking and cancellation workflows (standard Webhook action).
 * The body is treated only as a hint: the appointment ID. Everything used is then read back
 * from GoHighLevel, so a forged call can do no more than refresh a contact's own correct link.
 */
export async function POST(req: Request) {
  const secret = ghlToken();
  if (!secret || !ALLOWED_CALENDARS.length) return reply({ ok: false, error: "not_configured" }, 503);
  const body = (await readJson(req, 200_000)) as { calendar?: { appointmentId?: unknown } } | null;
  const id = body?.calendar?.appointmentId;
  if (!isId(id)) return reply({ ok: false, error: "no_appointment" }, 400);

  try {
    const appt = await getAppointment(id);
    if (appt.locationId !== GHL_LOCATION_ID || !ALLOWED_CALENDARS.includes(appt.calendarId) || !isId(appt.contactId))
      return reply({ ok: false, error: "not_eligible" }, 403);

    const contact = await getContact(appt.contactId);
    const prev = parseStored(await readField(contact, FIELD.appointment));

    if (isEnded(appt.appointmentStatus)) {
      // An old, replaced appointment being cancelled must not clear the new one.
      if (prev && prev.id === id) await writeFields(contact.id, { [FIELD.state]: "cancelled", [FIELD.link]: "" });
      return reply({ ok: true });
    }

    const iso = toIsoWithOffset(appt.startTime, DEFAULT_TZ);
    if (!iso) {
      await writeFields(contact.id, { [FIELD.link]: `${baseUrl()}/your-call/` }); // the page still works without personal details
      return reply({ ok: false, error: "time" }, 422);
    }
    const state = bookingState(prev, await readField(contact, FIELD.state), { id, iso });
    await writeFields(contact.id, {
      [FIELD.link]: buildPrecallLink({ base: baseUrl(), firstName: safeFirstName(contact.firstName), iso, contactId: contact.id, secret }),
      [FIELD.appointment]: `${id}|${iso}`,
      [FIELD.state]: state
    });
    return reply({ ok: true });
  } catch (e) {
    logFailure("appointment", e);
    return reply({ ok: false }, 502);
  }
}
