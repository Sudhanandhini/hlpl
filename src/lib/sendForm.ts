import { url } from "./url";

// Posts a website form to public/api/send-mail.php, which emails it to HLPL via Gmail SMTP.
// Resolves with { ok: true } or { ok: false, error } (error is safe to show the visitor).
export type SendResult = { ok: true } | { ok: false; error: string };

export async function sendForm(
  form: "enquiry" | "career" | "question",
  fields: Record<string, string>,
  files: Record<string, File | null | undefined> = {},
): Promise<SendResult> {
  const body = new FormData();
  body.append("form", form);
  body.append("page", location.href);
  for (const [k, v] of Object.entries(fields)) body.append(k, v.trim());
  for (const [k, f] of Object.entries(files)) if (f) body.append(k, f);

  try {
    const res = await fetch(url("/api/send-mail.php"), { method: "POST", body });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok) return { ok: true };
    return { ok: false, error: data?.error || "Sorry, we could not send your message right now. Please try again." };
  } catch {
    return { ok: false, error: "Could not reach the server. Please check your connection and try again." };
  }
}

export const MAX_UPLOAD = 5 * 1024 * 1024;
