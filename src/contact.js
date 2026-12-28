// Contact form core: validation + delivery via Resend.
// Kept framework-free so it can be unit-tested with node:test.

export const LIMITS = Object.freeze({
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  messageMin: 10,
  messageMax: 5000,
  bodyMaxBytes: 16 * 1024,
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RESEND_URL = "https://api.resend.com/emails";
const REQUIRED_ENV = ["RESEND_API_KEY", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL"];

export function jsonResponse(status, { data = null, error = null } = {}) {
  return new Response(JSON.stringify({ success: error === null, data, error }), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

function clean(value) {
  return typeof value === "string" ? value.replace(/\u0000/g, "").trim() : "";
}

/**
 * @returns {{ isValid: true, data: {name:string,email:string,message:string,lang:string} } |
 *           { isValid: false, errors: Record<string,string>, isSpam?: boolean }}
 */
export function validateContact(input) {
  if (!input || typeof input !== "object") {
    return { isValid: false, errors: { body: "invalid_body" } };
  }

  // Honeypot: humans never see this field.
  if (clean(input.company) !== "") {
    return { isValid: false, isSpam: true, errors: { body: "rejected" } };
  }

  const name = clean(input.name);
  const email = clean(input.email).toLowerCase();
  const message = clean(input.message);
  const lang = input.lang === "en" ? "en" : "pt";
  const errors = {};

  if (name.length < LIMITS.nameMin || name.length > LIMITS.nameMax) errors.name = "invalid_length";
  if (/[\r\n]/.test(name)) errors.name = "invalid_chars";
  if (email.length > LIMITS.emailMax || !EMAIL_RE.test(email)) errors.email = "invalid_email";
  if (message.length < LIMITS.messageMin || message.length > LIMITS.messageMax) errors.message = "invalid_length";

  if (Object.keys(errors).length) return { isValid: false, errors };
  return { isValid: true, data: { name, email, message, lang } };
}

export function parseAllowedOrigins(value) {
  return (value ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function isOriginAllowed(origin, allowed) {
  if (!allowed.length) return true; // not configured → don't block (dev)
  return Boolean(origin) && allowed.includes(origin);
}

export function missingEnv(env) {
  return REQUIRED_ENV.filter((key) => !env?.[key]);
}

export function buildEmail({ name, email, message, lang }, env) {
  return {
    from: env.CONTACT_FROM_EMAIL,
    to: [env.CONTACT_TO_EMAIL],
    reply_to: email,
    subject: `[luisforasteiro.com] Nova mensagem de ${name}`,
    // Plain text only: no user content is ever interpreted as HTML.
    text: [`Nome: ${name}`, `E-mail: ${email}`, `Idioma: ${lang}`, "", message].join("\n"),
  };
}

export async function handleContact(request, env, fetchImpl = fetch) {
  const origin = request.headers.get("Origin");
  if (!isOriginAllowed(origin, parseAllowedOrigins(env?.ALLOWED_ORIGINS))) {
    return jsonResponse(403, { error: "forbidden_origin" });
  }

  const missing = missingEnv(env);
  if (missing.length) {
    console.error("contact: missing env vars", missing);
    return jsonResponse(500, { error: "not_configured" });
  }

  const contentLength = Number(request.headers.get("Content-Length") ?? 0);
  if (contentLength > LIMITS.bodyMaxBytes) return jsonResponse(413, { error: "payload_too_large" });

  let body;
  try {
    const raw = await request.text();
    if (raw.length > LIMITS.bodyMaxBytes) return jsonResponse(413, { error: "payload_too_large" });
    body = JSON.parse(raw);
  } catch {
    return jsonResponse(400, { error: "invalid_json" });
  }

  const result = validateContact(body);
  if (result.isSpam) {
    // Pretend success so bots don't learn anything.
    return jsonResponse(200, { data: { delivered: true } });
  }
  if (!result.isValid) return jsonResponse(400, { error: "validation_failed", data: { fields: result.errors } });

  let resendResponse;
  try {
    resendResponse = await fetchImpl(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(buildEmail(result.data, env)),
    });
  } catch (err) {
    console.error("contact: resend request failed", err);
    return jsonResponse(502, { error: "delivery_failed" });
  }

  if (!resendResponse.ok) {
    const detail = await resendResponse.text().catch(() => "");
    console.error("contact: resend responded", resendResponse.status, detail.slice(0, 500));
    return jsonResponse(502, { error: "delivery_failed" });
  }

  return jsonResponse(200, { data: { delivered: true } });
}
