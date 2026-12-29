import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { createToken, isAllowed, readToken } from "./tokens.ts";

const soon = () => new Date(Date.now() + 60_000);

beforeEach(() => {
  process.env.SESSION_SECRET = "test-secret-that-is-at-least-32-characters";
  process.env.ALLOWED_EMAILS = "Ada@example.com, grace@example.com";
});

test("allows listed emails in any capitalization", () => {
  assert.equal(isAllowed("ada@example.com"), true);
  assert.equal(isAllowed(" GRACE@Example.com "), true);
});

test("blocks unlisted, partial and empty emails", () => {
  for (const email of ["eve@example.com", "ada@example.co", "a@example.com", ""]) {
    assert.equal(isAllowed(email), false, email);
  }
});

test("an empty or missing allowlist blocks everyone", () => {
  process.env.ALLOWED_EMAILS = " , ";
  assert.equal(isAllowed("ada@example.com"), false);
  assert.equal(isAllowed(""), false);
  delete process.env.ALLOWED_EMAILS;
  assert.equal(isAllowed("ada@example.com"), false);
});

test("reads back a valid token", async () => {
  const token = await createToken("Ada@Example.com", "session", soon());
  assert.equal(await readToken(token, "session"), "ada@example.com");
});

test("a sign-in link is not a session, and a session is not a sign-in link", async () => {
  assert.equal(await readToken(await createToken("ada@example.com", "sign-in-link", soon()), "session"), null);
  assert.equal(await readToken(await createToken("ada@example.com", "session", soon()), "sign-in-link"), null);
});

test("rejects expired, tampered and wrongly signed tokens", async () => {
  const expired = await createToken("ada@example.com", "session", new Date(Date.now() - 1000));
  assert.equal(await readToken(expired, "session"), null);

  const token = await createToken("ada@example.com", "session", soon());
  const [header, , signature] = token.split(".");
  const { aud, exp } = JSON.parse(atob(token.split(".")[1]));
  const forged = btoa(JSON.stringify({ email: "grace@example.com", aud, exp })).replace(/=+$/, "");
  assert.equal(await readToken(`${header}.${forged}.${signature}`, "session"), null);
  assert.equal(await readToken("not-a-token", "session"), null);

  process.env.SESSION_SECRET = "another-secret-that-is-32-characters-long";
  assert.equal(await readToken(token, "session"), null);
});

test("removing an email ends its existing session", async () => {
  const token = await createToken("ada@example.com", "session", soon());
  process.env.ALLOWED_EMAILS = "grace@example.com";
  assert.equal(await readToken(token, "session"), null);
});

test("refuses a missing or short secret", async () => {
  process.env.SESSION_SECRET = "short";
  assert.throws(() => createToken("ada@example.com", "session", soon()), /SESSION_SECRET/);
  await assert.rejects(readToken("x", "session"), /SESSION_SECRET/);
});
