import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createToken, readToken } from "./tokens";

const COOKIE = "kanopy_session";
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

/** Rechecks the allowlist on every request, so removing an email ends its access. */
export const getTeamMember = cache(async () => {
  const token = (await cookies()).get(COOKIE)?.value;
  return token ? readToken(token, "session") : null;
});

export async function requireTeamMember() {
  return (await getTeamMember()) ?? redirect("/login");
}

export async function startSession(email: string) {
  const expires = new Date(Date.now() + SESSION_MS);
  (await cookies()).set(COOKIE, await createToken(email, "session", expires), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}
