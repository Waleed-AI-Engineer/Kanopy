import { jwtVerify, SignJWT } from "jose";

export type TokenPurpose = "sign-in-link" | "session";

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

/** An empty or missing allowlist blocks everyone. */
export function isAllowed(email: string) {
  const allowed = (process.env.ALLOWED_EMAILS ?? "").split(",").map(normalizeEmail).filter(Boolean);
  return allowed.includes(normalizeEmail(email));
}

function secret() {
  const value = process.env.SESSION_SECRET ?? "";
  if (value.length < 32) throw new Error("SESSION_SECRET must be at least 32 characters.");
  return new TextEncoder().encode(value);
}

export function createToken(email: string, purpose: TokenPurpose, expiresAt: Date) {
  return new SignJWT({ email: normalizeEmail(email) })
    .setProtectedHeader({ alg: "HS256" })
    .setAudience(purpose)
    .setExpirationTime(expiresAt)
    .sign(secret());
}

/** Returns the email only if the token is genuine, current, made for this purpose, and still allowed. */
export async function readToken(token: string, purpose: TokenPurpose): Promise<string | null> {
  const key = secret();
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
      audience: purpose,
      requiredClaims: ["exp"],
    });
    return typeof payload.email === "string" && isAllowed(payload.email) ? payload.email : null;
  } catch {
    return null;
  }
}
