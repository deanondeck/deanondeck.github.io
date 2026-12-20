/* Client-side form intake — POSTs submissions to the Dean on Deck admin API.

   This is a static site (GitHub Pages, `output: export`), so there is no
   backend of our own: forms submit straight from the browser to the admin
   panel's open cross-origin intake endpoint. It's gated only by an origin
   allowlist on the API side (ALLOWED_FORM_ORIGIN) — the deployed origin
   `https://deanondeck.github.io` must be registered there or every request
   comes back 403. No auth header / API key is needed.

   Endpoint switches on build target: `next dev` (development) talks to the
   local admin at :3030; the production export talks to the live admin. */
const API_BASE =
  process.env.NODE_ENV === "production"
    ? "https://admin.deanondeck.com"
    : "http://localhost:3030";

export const FORMS_ENDPOINT = `${API_BASE}/api/forms`;

export type FormResult =
  | { ok: true; id: string; emailed: boolean }
  | { ok: false; error: string; saved?: boolean };

/* Submit one form. `formName` is required by the API (400 without it); the
   rest of the fields are the submission data, sent as loose top-level keys.
   Include a field literally named `email` and the server uses it as reply-to. */
export async function submitForm(
  formName: string,
  data: Record<string, FormDataEntryValue>,
): Promise<FormResult> {
  try {
    const res = await fetch(FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ formName, ...data }),
    });

    const out = await res.json().catch(() => null);

    if (res.ok && out?.ok) {
      // Never send names, email addresses, phone numbers or free text to analytics.
      const analytics = (window as Window & {
        gtag?: (...args: unknown[]) => void;
      }).gtag;
      const internalTest = [data.fullname, data.name].some(value =>
        typeof value === "string" && /\bINTERNAL\s+(TEST|QA)\b/i.test(value)
      );
      try {
        analytics?.("event", internalTest ? "inquiry_test" : "generate_lead", {
          form_name: formName,
          ...(internalTest ? { debug_mode: true } : {}),
        });
      } catch {
        // Analytics must never prevent a successful submission.
      }
      try {
        // Count a saved inquiry, not an attempted submit; keep QA separate.
        const ahrefs = (window as Window & {
          AhrefsAnalytics?: { sendEvent: (event: string) => void };
        }).AhrefsAnalytics;
        ahrefs?.sendEvent(internalTest ? "inquiry_test" : "generate_lead");
      } catch {
        // Analytics must never prevent a successful submission.
      }
      const id = String(out.id);
      if (!out.emailed) {
        return {
          ok: false,
          saved: true,
          error: "Your request was saved, but the email alert to Dean failed. Please use one of the direct contact options on this page to make sure he sees it.",
        };
      }
      return { ok: true, id, emailed: true };
    }

    return {
      ok: false,
      error:
        (out && typeof out.error === "string" && out.error) ||
        `Something went wrong (${res.status}). Please use one of the direct contact options on this page so Dean receives your inquiry.`,
    };
  } catch {
    return {
      ok: false,
      error:
        "Couldn't reach the server — check your connection or reach out directly.",
    };
  }
}
