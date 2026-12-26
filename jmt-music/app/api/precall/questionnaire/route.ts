import { FIELD, TAG } from "@/lib/precall/config";
import { addTag, ghlToken, writeFields } from "@/lib/precall/ghl";
import { logFailure, readJson, reply } from "@/lib/precall/http";
import { parseAnswers } from "@/lib/precall/questionnaire";
import { readLinkToken } from "@/lib/precall/token";

/** Saves the optional questionnaire to the contact named by the signed code in the link. */
export async function POST(req: Request) {
  const secret = ghlToken();
  if (!secret) return reply({ ok: false }, 503);
  const body = (await readJson(req, 30_000)) as { t?: unknown } | null;
  const contactId = readLinkToken(body?.t, secret);
  if (!contactId) return reply({ ok: false, error: "link" }, 401);
  const parsed = parseAnswers(body);
  if (!parsed.ok) return reply({ ok: false, error: parsed.error }, 422);

  const { about, music_link, inspirations } = parsed.answers;
  const values: Record<string, string> = {};
  if (about) values[FIELD.about] = about;             // a blank answer never erases an earlier one
  if (music_link) values[FIELD.music] = music_link;
  if (inspirations) values[FIELD.inspirations] = inspirations;
  try {
    await writeFields(contactId, values);
    await addTag(contactId, TAG.submitted);
    return reply({ ok: true });
  } catch (e) {
    logFailure("questionnaire", e);
    return reply({ ok: false }, 502);
  }
}
