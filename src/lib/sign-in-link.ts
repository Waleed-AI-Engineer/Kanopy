import "server-only";
import { createTransport } from "nodemailer";
import { createToken, isAllowed, normalizeEmail } from "./tokens";

const LINK_MS = 10 * 60 * 1000;
const RESEND_AFTER_MS = 60 * 1000;

// shortcut: counts per server process, move to a shared store if the app runs on several instances
const lastSent = new Map<string, number>();

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set.`);
  return value;
}

export async function sendSignInLink(input: string) {
  const email = normalizeEmail(input);
  if (!isAllowed(email)) return;

  const now = Date.now();
  if (now - (lastSent.get(email) ?? 0) < RESEND_AFTER_MS) return;

  const development = process.env.NODE_ENV === "development";
  // Never built from the request's Host header: a forged one would send the token to another site.
  const origin = development
    ? `http://localhost:${process.env.PORT ?? 3000}`
    : process.env.APP_URL || `https://${requiredEnv("VERCEL_PROJECT_PRODUCTION_URL")}`;
  const url = new URL("/login/verify", origin);
  url.searchParams.set("token", await createToken(email, "sign-in-link", new Date(now + LINK_MS)));

  lastSent.set(email, now);
  if (development && !process.env.EMAIL_HOST) {
    console.log(`\nSign-in link for ${email}:\n${url}\n`);
    return;
  }

  try {
    const port = Number(requiredEnv("EMAIL_PORT"));
    await createTransport({
      host: requiredEnv("EMAIL_HOST"),
      port,
      // 465 is encrypted from the start; other ports must upgrade, because the link is a credential.
      secure: port === 465,
      requireTLS: true,
      auth: { user: requiredEnv("EMAIL_HOST_USER"), pass: requiredEnv("EMAIL_HOST_PASSWORD") },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 10_000,
    }).sendMail({
      from: requiredEnv("DEFAULT_FROM_EMAIL"),
      to: email,
      subject: "Sign in to Kanopy",
      text: `Open this link to sign in to Kanopy. It works for 10 minutes.\n\n${url}\n\nIf you didn't ask for this, ignore this email.`,
    });
  } catch (error) {
    lastSent.delete(email);
    throw error;
  }
}
