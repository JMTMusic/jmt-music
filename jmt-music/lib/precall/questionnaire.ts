const LIMIT = { about: 3000, music_link: 500, inspirations: 1500 } as const;
export type Answers = { about: string; music_link: string; inspirations: string };

const text = (v: unknown, n: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, n) : "";

export function parseAnswers(body: unknown): { ok: true; answers: Answers } | { ok: false; error: string } {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const answers = {
    about: text(b.about, LIMIT.about),
    music_link: text(b.music_link, LIMIT.music_link),
    inspirations: text(b.inspirations, LIMIT.inspirations)
  };
  if (!answers.about && !answers.music_link && !answers.inspirations) return { ok: false, error: "empty" };
  if (answers.music_link) {
    try {
      if (!/^https?:$/.test(new URL(answers.music_link).protocol)) throw 0;
    } catch {
      return { ok: false, error: "link" };
    }
  }
  return { ok: true, answers };
}
