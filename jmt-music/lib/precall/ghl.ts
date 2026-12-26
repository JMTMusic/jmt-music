import "server-only";
import { GHL_LOCATION_ID } from "./config";

const API = "https://services.leadconnectorhq.com";

export function ghlToken(): string | null {
  return process.env.GHL_PRIVATE_TOKEN || null;
}

async function call(path: string, init: RequestInit = {}) {
  const res = await fetch(API + path, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: `Bearer ${ghlToken()}`,
      Version: "2021-07-28",
      Accept: "application/json",
      "Content-Type": "application/json"
    }
  });
  // Status only: response bodies can contain contact details and must not reach the logs.
  if (!res.ok) throw new Error(`GoHighLevel ${init.method || "GET"} ${path.split("/")[1]} -> ${res.status}`);
  return res.json();
}

export type Appointment = {
  id: string; calendarId: string; contactId: string; locationId: string;
  appointmentStatus: string; startTime: string; address?: string;
};
export type Contact = {
  id: string; locationId: string; firstName?: string | null;
  customFields?: { id: string; value?: unknown }[];
};

export async function getAppointment(id: string): Promise<Appointment> {
  const j = await call(`/calendars/events/appointments/${encodeURIComponent(id)}`);
  return j.event ?? j.appointment ?? j;
}
export async function getContact(id: string): Promise<Contact> {
  const c = (await call(`/contacts/${encodeURIComponent(id)}`)).contact as Contact;
  if (c?.locationId !== GHL_LOCATION_ID) throw new Error("Contact is in another account");
  return c;
}

let fieldIds: Map<string, string> | null = null;
/** Custom field key -> ID, read once per server instance. */
export async function fieldId(key: string): Promise<string> {
  if (!fieldIds?.has(key)) {
    const j = await call(`/locations/${GHL_LOCATION_ID}/customFields`);
    fieldIds = new Map((j.customFields as { id: string; fieldKey: string }[]).map((f) => [f.fieldKey, f.id]));
  }
  const id = fieldIds.get(key);
  if (!id) throw new Error(`Custom field missing: ${key}`);
  return id;
}
export async function readField(contact: Contact, key: string): Promise<string> {
  const id = await fieldId(key);
  const v = contact.customFields?.find((f) => f.id === id)?.value;
  return typeof v === "string" ? v : "";
}
/** Writes only the named custom fields. Name, email, phone, owner and tags are never sent. */
export async function writeFields(contactId: string, values: Record<string, string>) {
  const customFields = await Promise.all(
    Object.entries(values).map(async ([k, v]) => ({ id: await fieldId(k), fieldValue: v }))
  );
  await call(`/contacts/${encodeURIComponent(contactId)}`, { method: "PUT", body: JSON.stringify({ customFields }) });
}
export async function addTag(contactId: string, tag: string) {
  await call(`/contacts/${encodeURIComponent(contactId)}/tags`, { method: "POST", body: JSON.stringify({ tags: [tag] }) });
}
