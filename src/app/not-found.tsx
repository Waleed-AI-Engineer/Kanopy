import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight">Page not found</h1>
      <p className="mt-2 text-muted">The project may have been removed, or the address is wrong.</p>
      <Link href="/" className="button-primary mt-8">
        See all projects
      </Link>
    </main>
  );
}
