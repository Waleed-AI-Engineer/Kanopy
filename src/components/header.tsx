import Link from "next/link";
import { signOut } from "@/app/actions";

export function Header({ email }: { email: string }) {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <Link href="/" className="inline-flex min-h-11 items-center text-xl font-extrabold text-leaf">
          Kanopy
        </Link>
        <div className="flex min-w-0 items-center gap-4 text-sm">
          <span className="truncate text-muted">{email}</span>
          <form action={signOut}>
            <button className="min-h-11 cursor-pointer whitespace-nowrap font-medium text-ink underline-offset-4 hover:underline">
              Sign out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}

export function PageLoading() {
  return (
    <div role="status" className="mx-auto max-w-5xl px-4 py-16 text-muted sm:px-6">
      Loading…
    </div>
  );
}
