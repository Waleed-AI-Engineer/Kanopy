type Base = {
  id: string;
  title: string;
  description: string;
  agency: string;
  startDate: string;
  tags: string[];
  sourceUrl: string;
};

export type GovernmentProject = Base & {
  type: "government";
  office: string;
  recipient: string;
  amount: number;
  endDate: string;
};

export type SoftwareProject = Base & {
  type: "software";
  updatedDate: string;
  language: string | null;
  stars: number;
  license: string | null;
};

export type Project = GovernmentProject | SoftwareProject;
export type ProjectType = Project["type"];
export type ProjectWithStatus = Project & { status: string };

/** The day src/data/projects.json was saved. */
export const SNAPSHOT_DATE = "2026-12-30";

export function parseType(value: string | null | undefined): ProjectType | undefined {
  return value === "government" || value === "software" ? value : undefined;
}

/** Every word must appear somewhere in the title, description, agency, office or tags. */
export function searchProjects<T extends Project>(projects: T[], query: string, type?: ProjectType): T[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = projects.filter((project) => {
    if (type && project.type !== type) return false;
    const text = [
      project.title,
      project.description,
      project.agency,
      project.type === "government" ? project.office : "",
      ...project.tags,
    ]
      .join(" ")
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
  const inTitle = (project: T) => words.every((word) => project.title.toLowerCase().includes(word));
  return matches.sort(
    (a, b) => Number(inTitle(b)) - Number(inTitle(a)) || a.title.localeCompare(b.title),
  );
}

export function projectStatus(project: Project, today: string): string {
  if (project.type === "government") {
    if (project.startDate > today) return "Upcoming";
    return project.endDate < today ? "Ended" : "Active";
  }
  // Judged on the snapshot day: comparing saved dates with today would age every repository.
  const yearBefore = `${Number(SNAPSHOT_DATE.slice(0, 4)) - 1}${SNAPSHOT_DATE.slice(4)}`;
  return project.updatedDate < yearBefore ? "Inactive" : "Active";
}
