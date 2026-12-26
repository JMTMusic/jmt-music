import "server-only";
import { NextResponse } from "next/server";

export const reply = (body: object, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });

export async function readJson(req: Request, max: number): Promise<unknown> {
  const raw = await req.text();
  if (raw.length > max) return null;
  try { return JSON.parse(raw); } catch { return null; }
}
/** Logs a reason without any contact details. */
export const logFailure = (where: string, e: unknown) =>
  console.error(`[precall] ${where}:`, e instanceof Error ? e.message : "unknown error");
