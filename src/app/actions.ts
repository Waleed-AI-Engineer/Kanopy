"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import { endSession, startSession } from "@/lib/session";
import { sendSignInLink } from "@/lib/sign-in-link";
import { readToken } from "@/lib/tokens";

export type LinkRequest = { status: "idle" | "invalid" | "sent"; email: string };

export async function requestSignInLink(_: LinkRequest, form: FormData): Promise<LinkRequest> {
  const email = String(form.get("email") ?? "").trim();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+$/.test(email)) return { status: "invalid", email };

  // Runs after the reply, so neither its wording nor its timing shows who is on the list.
  after(async () => {
    try {
      await sendSignInLink(email);
    } catch (error) {
      console.error("Sign-in link was not sent.", error);
    }
  });
  return { status: "sent", email };
}

export async function signIn(form: FormData) {
  const email = await readToken(String(form.get("token") ?? ""), "sign-in-link");
  if (!email) redirect("/login/verify");
  await startSession(email);
  redirect("/");
}

export async function signOut() {
  await endSession();
  redirect("/login");
}
