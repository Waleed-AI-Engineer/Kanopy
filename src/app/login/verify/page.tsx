import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { signIn } from "@/app/actions";
import { readToken } from "@/lib/tokens";

export const metadata: Metadata = { title: "Finish signing in", referrer: "no-referrer" };

export default function VerifyPage({ searchParams }: PageProps<"/login/verify">) {
  return (
    <Suspense fallback={<p role="status" className="mt-6 text-muted">Checking your link…</p>}>
      <Verify searchParams={searchParams} />
    </Suspense>
  );
}

async function Verify({ searchParams }: Pick<PageProps<"/login/verify">, "searchParams">) {
  const { token } = await searchParams;
  const email = typeof token === "string" ? await readToken(token, "sign-in-link") : null;

  if (!email) {
    return (
      <>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight">This link doesn’t work</h1>
        <p className="mt-2 text-muted">It may have expired. Links work for 10 minutes.</p>
        <Link href="/login" className="button-primary mt-8">
          Get a new link
        </Link>
      </>
    );
  }

  // A button, not an automatic sign-in: mail scanners open links on their own.
  return (
    <>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Finish signing in</h1>
      <p className="mt-2 break-words text-muted">You’re signing in as {email}.</p>
      <form action={signIn} className="mt-8">
        <input type="hidden" name="token" value={token} />
        <button className="button-primary w-full">Sign in</button>
      </form>
    </>
  );
}
