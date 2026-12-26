/**
 * Pre-call page settings. Nothing in this file is secret.
 * The one secret, GHL_PRIVATE_TOKEN, is read from the environment in ghl.ts only.
 */
export const GHL_LOCATION_ID = process.env.GHL_LOCATION_ID || "IiO1PPe3bBRa2RLYe4eT";

/** Only bookings on these calendars get a pre-call link (comma-separated IDs). */
export const ALLOWED_CALENDARS = (process.env.PRECALL_CALENDAR_IDS || "")
  .split(",").map((s) => s.trim()).filter(Boolean);

/** Account time zone. Used only when GoHighLevel returns a time with no offset. */
export const DEFAULT_TZ = "America/New_York";

export const FIELD = {
  link: "contact.precall_link",
  state: "contact.precall_state",
  appointment: "contact.precall_appointment",
  about: "contact.precall_about",
  music: "contact.precall_music_link",
  inspirations: "contact.precall_inspirations"
} as const;

export const TAG = {
  viewed: "pre-call page viewed",
  submitted: "pre-call questionnaire sent"
} as const;

export const LINK_DAYS_VALID = 120;

export function baseUrl(): string {
  if (process.env.PRECALL_BASE_URL) return process.env.PRECALL_BASE_URL.replace(/\/+$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "https://jmtmusic.studio";
}
