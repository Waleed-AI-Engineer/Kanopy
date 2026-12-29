import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { Header, PageLoading } from "@/components/header";
import { formatMoney, ProjectTypeLabel } from "@/components/project-type";
import { findProject } from "@/lib/projects";
import { getTeamMember, requireTeamMember } from "@/lib/session";

type Props = PageProps<"/projects/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!(await getTeamMember())) return {};
  return { title: findProject((await params).id)?.title };
}

export default function ProjectPage({ params }: Props) {
  return (
    <Suspense fallback={<PageLoading />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}

async function ProjectDetail({ params }: Pick<Props, "params">) {
  const email = await requireTeamMember();
  const project = findProject((await params).id);
  if (!project) notFound();

  const facts: [string, ReactNode][] =
    project.type === "government"
      ? [
          ["Award amount", formatMoney(project.amount)],
          ["Agency", project.agency],
          ["Office", project.office],
          ["Contractor", project.recipient],
          ["Start date", formatDate(project.startDate)],
          ["End date", formatDate(project.endDate)],
          ["Award ID", project.id.toUpperCase()],
        ]
      : [
          ["Owner", project.agency],
          ["Main language", project.language ?? "Not listed"],
          ["License", project.license ?? "Not listed"],
          ["GitHub stars", project.stars.toLocaleString("en-US")],
          ["Created", formatDate(project.startDate)],
          ["Last updated", formatDate(project.updatedDate)],
        ];

  return (
    <>
      <Header email={email} />
      <main className="mx-auto max-w-5xl px-4 pb-20 pt-6 sm:px-6">
        <Link href="/" className="text-link inline-flex min-h-11 items-center">
          All projects
        </Link>
        <h1 className="mt-4 max-w-3xl text-balance break-words text-3xl font-extrabold tracking-tight sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 flex gap-4">
          <ProjectTypeLabel type={project.type} />
          <span className="text-muted">{project.status}</span>
        </p>

        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_20rem]">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold">
              {project.type === "government" ? "Official description" : "Description"}
            </h2>
            <p className="mt-2 max-w-prose break-words leading-relaxed">{project.description}</p>
            {project.tags.length > 0 && (
              <>
                <h2 className="mt-8 text-lg font-semibold">Tags</h2>
                <ul className="mt-2 flex flex-wrap gap-x-5">
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <Link
                        href={`/?q=${encodeURIComponent(tag)}`}
                        className="text-link inline-flex min-h-11 items-center"
                      >
                        {tag}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="button-primary mt-8">
              {project.type === "government" ? "View on USAspending.gov" : "View on GitHub"}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {facts.map(([label, value]) => (
              <div key={label} className="py-3">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="mt-0.5 break-words font-medium tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </main>
    </>
  );
}
