import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { bookingState, buildPrecallLink, isMeetUrl, parseStored, safeFirstName } from "./link";
import { parseAnswers } from "./questionnaire";
import { toIsoWithOffset } from "./time";
import { createLinkToken, readLinkToken } from "./token";

const NY = "America/New_York", S = "test-secret", C = "contactABC12345";

describe("toIsoWithOffset", () => {
  it.each([
    ["2026-12-29T15:00:00", "2026-12-29T15:00:00-05:00"],
    ["2026-12-29 15:00:00", "2026-12-29T15:00:00-05:00"],
    ["2027-07-01T15:00:00", "2027-07-01T15:00:00-04:00"],
    ["2027-03-14T03:30:00", "2027-03-14T03:30:00-04:00"],
    ["2026-12-29T20:00:00Z", "2026-12-29T15:00:00-05:00"],
    ["2026-12-29T12:00:00-08:00", "2026-12-29T15:00:00-05:00"]
  ])("%s", (a, b) => expect(toIsoWithOffset(a, NY)).toBe(b));
  it.each(["December 29, 2026 3:00 PM", "2027-03-14T02:30:00", "2026-02-30T10:00:00", "", null, 5])(
    "refuses %s", (v) => expect(toIsoWithOffset(v, NY)).toBeNull());
});

describe("link token", () => {
  const t = createLinkToken(C, Date.now() + 1e6, S);
  it("round-trips", () => expect(readLinkToken(t, S)).toBe(C));
  it("rejects edits, other secrets, expiry and junk", () => {
    const forged = Buffer.from(`otherContact99.${Math.floor(Date.now() / 1000) + 999}`).toString("base64url");
    expect(readLinkToken(`${forged}.${t.split(".")[1]}`, S)).toBeNull();
    expect(readLinkToken(t, "other")).toBeNull();
    expect(readLinkToken(createLinkToken(C, Date.now() - 1000, S), S)).toBeNull();
    for (const j of ["", "a.b", "a.b.c", null, C]) expect(readLinkToken(j, S)).toBeNull();
  });
});

describe("links and state", () => {
  it("encodes the timestamp and carries no bare contact ID", () => {
    const u = buildPrecallLink({ base: "https://x.test", firstName: "Zoë-Ann", iso: "2026-12-29T15:00:00-05:00", contactId: C, secret: S });
    expect(u).toContain("appointment=2026-12-29T15%3A00%3A00-05%3A00");
    expect(u).not.toContain(C);
    expect(new URL(u).searchParams.get("name")).toBe("Zoë-Ann");
  });
  it("cleans names", () => {
    expect(safeFirstName("marcus")).toBe("Marcus");
    expect(safeFirstName("<b>x</b>")).toBe("");
    expect(safeFirstName(null)).toBe("");
  });
  it("tells a reschedule from a new booking", () => {
    const now = Date.parse("2026-12-26T12:00:00Z");
    const a = { id: "a", iso: "2026-12-29T15:00:00-05:00" }, b = { id: "b", iso: "2026-12-30T15:00:00-05:00" };
    expect(bookingState(null, "", a, now)).toBe("booked");
    expect(bookingState(a, "booked", b, now)).toBe("rescheduled");
    expect(bookingState(b, "rescheduled", b, now)).toBe("rescheduled");
    expect(bookingState(a, "cancelled", b, now)).toBe("booked");
    expect(bookingState({ id: "o", iso: "2026-12-01T15:00:00-05:00" }, "booked", b, now)).toBe("booked");
    expect(parseStored("a|nonsense")).toBeNull();
  });
  it("accepts only Google Meet links", () => {
    expect(isMeetUrl("https://meet.google.com/abc-defg-hij")).toBe(true);
    expect(isMeetUrl("https://evil.test/meet.google.com/a")).toBe(false);
  });
});

describe("parseAnswers", () => {
  it("needs one answer and a web link", () => {
    expect(parseAnswers({}).ok).toBe(false);
    expect(parseAnswers({ music_link: "javascript:alert(1)" }).ok).toBe(false);
    expect(parseAnswers({ about: " hi ", email: "x" })).toEqual({ ok: true, answers: { about: "hi", music_link: "", inspirations: "" } });
  });
});

describe("routes against a fake GoHighLevel", () => {
  const CAL = "calendarTEST1", KEYS = ["link", "state", "appointment", "about", "music_link", "inspirations"];
  let contact: any, appts: Record<string, any>, puts: any[], tags: string[];
  const post = async (route: string, body: unknown) => {
    const { POST } = await import(`@/app/api/precall/${route}/route`);
    const r = await POST(new Request("https://x.test", { method: "POST", body: JSON.stringify(body) }));
    return { status: r.status, body: await r.json() };
  };
  const field = (k: string) => contact.customFields.find((f: any) => f.id === "id_" + k)?.value ?? "";
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("GHL_PRIVATE_TOKEN", S); vi.stubEnv("PRECALL_CALENDAR_IDS", CAL); vi.stubEnv("PRECALL_BASE_URL", "https://x.test");
    vi.doMock("next/server", async (orig) => ({ ...(await orig<any>()), after: (f: () => void) => f() }));
    contact = { id: C, locationId: "IiO1PPe3bBRa2RLYe4eT", firstName: "marcus", customFields: [] };
    const base = { calendarId: CAL, contactId: C, locationId: "IiO1PPe3bBRa2RLYe4eT", appointmentStatus: "confirmed", address: "https://meet.google.com/abc-defg-hij" };
    appts = { appointment1: { ...base, startTime: "2099-01-05T15:00:00" }, appointment2: { ...base, startTime: "2099-01-06T10:00:00-05:00" }, foreignCal1: { ...base, calendarId: "liveCalendar" } };
    puts = []; tags = [];
    vi.stubGlobal("fetch", async (url: string, init: any) => {
      const p = new URL(url).pathname; let out: any = {};
      if (p.endsWith("/customFields")) out = { customFields: KEYS.map((k) => ({ id: "id_" + k, fieldKey: "contact.precall_" + k })) };
      else if (p.includes("/appointments/")) out = { event: appts[p.split("/").pop()!] };
      else if (p.endsWith("/tags")) tags.push(...JSON.parse(init.body).tags);
      else if (init.method === "PUT") {
        const b = JSON.parse(init.body); puts.push(b);
        for (const f of b.customFields) contact.customFields = [...contact.customFields.filter((x: any) => x.id !== f.id), { id: f.id, value: f.fieldValue }];
      } else out = { contact };
      return new Response(JSON.stringify(out));
    });
  });
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

  it("books, reschedules, ignores the replaced appointment's cancellation, then cancels", async () => {
    expect((await post("appointment", { calendar: { appointmentId: "appointment1" } })).body).toEqual({ ok: true });
    expect(field("state")).toBe("booked"); expect(field("link")).toContain("name=Marcus");
    await post("appointment", { calendar: { appointmentId: "appointment2" } });
    expect(field("state")).toBe("rescheduled"); expect(field("link")).toContain("2099-01-06T10%3A00%3A00-05%3A00");
    appts.appointment1.appointmentStatus = "cancelled";
    await post("appointment", { calendar: { appointmentId: "appointment1" } });
    expect(field("state")).toBe("rescheduled");
    appts.appointment2.appointmentStatus = "cancelled";
    await post("appointment", { calendar: { appointmentId: "appointment2" } });
    expect(field("state")).toBe("cancelled"); expect(field("link")).toBe("");
  });
  it("refuses other calendars and bad input, writing nothing", async () => {
    expect((await post("appointment", { calendar: { appointmentId: "foreignCal1" } })).status).toBe(403);
    expect((await post("appointment", {})).status).toBe(400);
    expect(puts).toEqual([]);
  });
  it("saves answers to the signed contact only, never identity fields", async () => {
    const t = createLinkToken(C, Date.now() + 1e6, S);
    expect((await post("questionnaire", { t, about: "Hello", firstName: "Hacker", contact_id: "someoneElse" })).status).toBe(200);
    expect(Object.keys(puts[0])).toEqual(["customFields"]); expect(field("about")).toBe("Hello");
    expect(tags).toEqual(["pre-call questionnaire sent"]);
    expect((await post("questionnaire", { t: t + "x", about: "Hello" })).status).toBe(401);
    expect((await post("questionnaire", { t })).status).toBe(422);
  });
  it("reports the current time and Meet link", async () => {
    await post("appointment", { calendar: { appointmentId: "appointment1" } });
    const t = createLinkToken(C, Date.now() + 1e6, S);
    expect((await post("status", { t })).body).toMatchObject({ state: "active", appointment: "2099-01-05T15:00:00-05:00", meet: "https://meet.google.com/abc-defg-hij" });
    appts.appointment1.appointmentStatus = "cancelled";
    expect((await post("status", { t })).body.state).toBe("cancelled");
  });
});
