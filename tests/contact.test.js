import { test, describe } from "node:test";
import assert from "node:assert/strict";
import {
  validateContact,
  handleContact,
  isOriginAllowed,
  parseAllowedOrigins,
  buildEmail,
  missingEnv,
} from "../src/contact.js";

const ENV = {
  RESEND_API_KEY: "re_test",
  CONTACT_TO_EMAIL: "inbox@example.com",
  CONTACT_FROM_EMAIL: "Site <site@example.com>",
  ALLOWED_ORIGINS: "https://luisforasteiro.com,http://localhost:8788",
};

const VALID = { name: "Ana Souza", email: "Ana@Example.com", message: "Quero automatizar um processo.", company: "" };

function makeRequest(body, { origin = "https://luisforasteiro.com", raw } = {}) {
  return new Request("https://luisforasteiro.com/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(origin ? { Origin: origin } : {}) },
    body: raw ?? JSON.stringify(body),
  });
}

function fakeFetch(status = 200) {
  const calls = [];
  const impl = async (url, init) => {
    calls.push({ url, init });
    return new Response(JSON.stringify({ id: "email_1" }), { status });
  };
  return { impl, calls };
}

describe("validateContact", () => {
  test("accepts a valid payload and normalizes email", () => {
    const result = validateContact(VALID);
    assert.equal(result.isValid, true);
    assert.equal(result.data.email, "ana@example.com");
    assert.equal(result.data.lang, "pt");
  });

  test("flags honeypot submissions as spam", () => {
    const result = validateContact({ ...VALID, company: "ACME" });
    assert.equal(result.isValid, false);
    assert.equal(result.isSpam, true);
  });

  test("rejects short name, bad email and short message", () => {
    const result = validateContact({ name: "A", email: "nope", message: "oi" });
    assert.equal(result.isValid, false);
    assert.deepEqual(Object.keys(result.errors).sort(), ["email", "message", "name"]);
  });

  test("rejects header-injection attempts in the name", () => {
    const result = validateContact({ ...VALID, name: "Ana\r\nBcc: x@y.com" });
    assert.equal(result.errors.name, "invalid_chars");
  });

  test("rejects non-object bodies", () => {
    assert.equal(validateContact(null).isValid, false);
    assert.equal(validateContact("text").isValid, false);
  });

  test("rejects messages above the max length", () => {
    const result = validateContact({ ...VALID, message: "x".repeat(5001) });
    assert.equal(result.errors.message, "invalid_length");
  });
});

describe("origin and env helpers", () => {
  test("parses comma separated origins", () => {
    assert.deepEqual(parseAllowedOrigins(" https://a.com , https://b.com,"), ["https://a.com", "https://b.com"]);
  });

  test("allows any origin when none configured, otherwise requires a match", () => {
    assert.equal(isOriginAllowed("https://evil.com", []), true);
    assert.equal(isOriginAllowed("https://evil.com", ["https://a.com"]), false);
    assert.equal(isOriginAllowed(null, ["https://a.com"]), false);
    assert.equal(isOriginAllowed("https://a.com", ["https://a.com"]), true);
  });

  test("lists missing env vars", () => {
    assert.deepEqual(missingEnv({}), ["RESEND_API_KEY", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL"]);
    assert.deepEqual(missingEnv(ENV), []);
  });

  test("builds a plain-text email with reply_to set to the sender", () => {
    const email = buildEmail({ name: "Ana", email: "ana@example.com", message: "<b>oi</b>", lang: "en" }, ENV);
    assert.equal(email.reply_to, "ana@example.com");
    assert.deepEqual(email.to, ["inbox@example.com"]);
    assert.equal("html" in email, false);
    assert.match(email.text, /<b>oi<\/b>/);
  });
});

describe("handleContact", () => {
  test("delivers a valid message through Resend", async () => {
    const { impl, calls } = fakeFetch(200);
    const res = await handleContact(makeRequest(VALID), ENV, impl);
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.equal(body.success, true);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, "https://api.resend.com/emails");
    assert.equal(calls[0].init.headers.Authorization, "Bearer re_test");
  });

  test("blocks requests from origins not in the allow-list", async () => {
    const { impl, calls } = fakeFetch();
    const res = await handleContact(makeRequest(VALID, { origin: "https://evil.com" }), ENV, impl);
    assert.equal(res.status, 403);
    assert.equal(calls.length, 0);
  });

  test("returns 500 when env is not configured", async () => {
    const res = await handleContact(makeRequest(VALID), { ALLOWED_ORIGINS: ENV.ALLOWED_ORIGINS }, fakeFetch().impl);
    assert.equal(res.status, 500);
    assert.equal((await res.json()).error, "not_configured");
  });

  test("returns 400 on malformed JSON", async () => {
    const res = await handleContact(makeRequest(null, { raw: "{not json" }), ENV, fakeFetch().impl);
    assert.equal(res.status, 400);
  });

  test("returns 400 with field errors on invalid input", async () => {
    const res = await handleContact(makeRequest({ name: "", email: "x", message: "" }), ENV, fakeFetch().impl);
    const body = await res.json();
    assert.equal(res.status, 400);
    assert.equal(body.success, false);
    assert.ok(body.data.fields.email);
  });

  test("fakes success for honeypot hits without calling Resend", async () => {
    const { impl, calls } = fakeFetch();
    const res = await handleContact(makeRequest({ ...VALID, company: "bot" }), ENV, impl);
    assert.equal(res.status, 200);
    assert.equal(calls.length, 0);
  });

  test("returns 413 for oversized bodies", async () => {
    const res = await handleContact(makeRequest({ ...VALID, message: "x".repeat(20000) }), ENV, fakeFetch().impl);
    assert.equal(res.status, 413);
  });

  test("returns 502 when Resend fails", async () => {
    const original = console.error;
    console.error = () => {};
    try {
      const res = await handleContact(makeRequest(VALID), ENV, fakeFetch(500).impl);
      assert.equal(res.status, 502);
      const thrown = await handleContact(makeRequest(VALID), ENV, async () => {
        throw new Error("network");
      });
      assert.equal(thrown.status, 502);
    } finally {
      console.error = original;
    }
  });
});
