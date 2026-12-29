"use client";

import Form from "next/form";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { formatMoney, ProjectTypeLabel } from "@/components/project-type";
import { parseType, SNAPSHOT_DATE, type ProjectType, type ProjectWithStatus } from "@/lib/search";

const filters: { label: string; type?: ProjectType }[] = [
  { label: "All" },
  { label: "Government", type: "government" },
  { label: "Software", type: "software" },
];

function searchParams(query: string, type?: ProjectType) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (type) params.set("type", type);
  return params.toString();
}

async function fetchProjects(params: string, signal: AbortSignal): Promise<ProjectWithStatus[]> {
  const response = await fetch(`/api/projects?${params}`, { signal });
  // Session ended: the server sends a reloaded page to the login screen.
  if (response.status === 401) window.location.reload();
  if (!response.ok) throw new Error(`Search failed with status ${response.status}`);
  return response.json();
}

export function ProjectSearch() {
  const current = useSearchParams();
  const query = (current.get("q") ?? "").trim();
  const type = parseType(current.get("type"));
  const params = searchParams(query, type);

  const input = useRef<HTMLInputElement>(null);
  // Keeps the box in step with the URL when someone goes back or clears the search.
  useEffect(() => {
    if (input.current) input.current.value = query;
  }, [query]);

  const { data, isPending, isError, isPlaceholderData, refetch } = useQuery({
    queryKey: ["projects", params],
    queryFn: ({ signal }) => fetchProjects(params, signal),
    placeholderData: keepPreviousData,
    retry: 1,
  });

  return (
    <main className="mx-auto max-w-5xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Find a project</h1>

      <Form action="/" role="search" className="mt-6">
        <label htmlFor="q" className="font-medium">
          Search by title, description, agency or tag
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            ref={input}
            id="q"
            name="q"
            type="search"
            defaultValue={query}
            autoComplete="off"
            className="field"
          />
          {type && <input type="hidden" name="type" value={type} />}
          <button className="button-primary">Search</button>
        </div>
      </Form>

      <nav aria-label="Project type" className="mt-6 flex gap-6 border-b border-line">
        {filters.map((filter) => (
          <Link
            key={filter.label}
            href={`/?${searchParams(query, filter.type)}`}
            scroll={false}
            aria-current={filter.type === type ? "true" : undefined}
            className="-mb-px inline-flex min-h-11 items-center border-b-2 border-transparent text-muted transition-colors hover:text-ink aria-[current]:border-leaf aria-[current]:font-semibold aria-[current]:text-ink"
          >
            {filter.label}
          </Link>
        ))}
      </nav>

      <p role="status" className="mt-6 text-sm text-muted">
        {isPending && "Loading projects…"}
        {data &&
          `${data.length} ${data.length === 1 ? "project" : "projects"}${query ? ` for “${query}”` : ""}`}
      </p>

      {isError && (
        <div role="alert" className="mt-4">
          <p className="font-medium text-danger">Projects couldn’t be loaded. Check your connection.</p>
          <button onClick={() => refetch()} className="button-primary mt-4">
            Try again
          </button>
        </div>
      )}

      {data?.length === 0 && (
        <p className="mt-4 max-w-prose">
          Nothing matches every word. Try fewer or broader words, such as “cloud” or “NASA”, or{" "}
          <Link href="/" className="text-link">
            see all projects
          </Link>
          .
        </p>
      )}

      {data && data.length > 0 && (
        <ul
          className={`mt-2 divide-y divide-line transition-opacity ${isPlaceholderData ? "opacity-60" : ""}`}
        >
          {data.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </ul>
      )}

      <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
        Public records from USAspending.gov and GitHub, saved {SNAPSHOT_DATE}. They do not update on
        their own.
      </p>
    </main>
  );
}

function ProjectRow({ project }: { project: ProjectWithStatus }) {
  return (
    <li className="relative grid gap-x-8 gap-y-2 py-5 sm:grid-cols-[1fr_11rem]">
      <div className="min-w-0">
        <h2 className="text-lg font-semibold">
          <Link
            href={`/projects/${project.id}`}
            className="break-words underline-offset-4 after:absolute after:inset-0 hover:underline"
          >
            {project.title}
          </Link>
        </h2>
        <p className="mt-1 text-sm text-muted">{project.agency}</p>
        <p className="mt-2 line-clamp-2 max-w-prose break-words text-sm">{project.description}</p>
      </div>
      <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm sm:flex-col sm:items-end sm:text-right">
        <ProjectTypeLabel type={project.type} />
        <span className="font-medium tabular-nums">
          {project.type === "government"
            ? formatMoney(project.amount, true)
            : (project.language ?? "No main language")}
        </span>
        <span className="text-muted">{project.status}</span>
      </p>
    </li>
  );
}
