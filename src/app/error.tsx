"use client";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight">This page couldn’t load</h1>
      <p className="mt-2 text-muted">Something went wrong on our side. Try again in a moment.</p>
      <button onClick={() => retry()} className="button-primary mt-8">
        Try again
      </button>
    </main>
  );
}
