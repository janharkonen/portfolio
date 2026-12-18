import type { APIRoute } from "astro";
import { env } from "@portfolio/env/server";
import { Resend } from "resend";

const resend = new Resend(env.RESEND_API_KEY);

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
} as const;

const SUCCESS_MESSAGE = "Message sent! Thanks for reaching out.";

function wantsJson(request: Request): boolean {
  return request.headers.get("accept")?.includes("application/json") ?? false;
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: JSON_HEADERS,
  });
}

/** Non-POST methods must not look like a missing route (Astro's default 404). */
function methodNotAllowed(): Response {
  return new Response("Method Not Allowed", {
    status: 405,
    headers: {
      Allow: "POST",
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

export const GET: APIRoute = () => methodNotAllowed();
export const HEAD: APIRoute = () => methodNotAllowed();
export const PUT: APIRoute = () => methodNotAllowed();
export const PATCH: APIRoute = () => methodNotAllowed();
export const DELETE: APIRoute = () => methodNotAllowed();
/** Catch OPTIONS and any other verb Astro does not map to a named export. */
export const ALL: APIRoute = () => methodNotAllowed();

export const POST: APIRoute = async ({ request, redirect }) => {
  const preferJson = wantsJson(request);

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return jsonResponse({ message: "Invalid form data" }, 400);
  }

  const name = data.get("name");
  const email = data.get("email");
  const message = data.get("message");
  const honeypot = data.get("website");

  // Bots fill every field; humans never see this one. Pretend it worked.
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    if (preferJson) {
      return jsonResponse({ ok: true, message: SUCCESS_MESSAGE }, 200);
    }
    return redirect("/thanks", 303);
  }

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !message.trim()
  ) {
    return jsonResponse({ message: "Missing required fields" }, 400);
  }

  if (
    name.length > MAX_NAME ||
    email.length > MAX_EMAIL ||
    message.replaceAll("\r\n", "\n").length > MAX_MESSAGE
  ) {
    return jsonResponse({ message: "Field too long" }, 400);
  }

  if (!EMAIL_PATTERN.test(email.trim())) {
    return jsonResponse({ message: "Invalid email address" }, 400);
  }

  const { error } = await resend.emails.send({
    from: "Portfolio contact form <portfolio@tarjousgeneraattori.pionblanc.fi>",
    to: "jan.harkonen@gmail.com",
    replyTo: email.trim(),
    subject: `Portfolio contact form submission from ${name.trim().replace(/\s+/g, " ")}`,
    html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Source:</strong> web</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replaceAll("\n", "<br>")}</p>`,
  });

  if (error) {
    return jsonResponse({ message: error.message }, 500);
  }

  if (preferJson) {
    return jsonResponse({ ok: true, message: SUCCESS_MESSAGE }, 200);
  }

  return redirect("/thanks", 303);
};
