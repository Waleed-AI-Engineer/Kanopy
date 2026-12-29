import "server-only";
import data from "@/data/projects.json";
import { projectStatus, searchProjects, type Project, type ProjectType } from "./search";

const projects = data as Project[];

function withStatus(project: Project) {
  return { ...project, status: projectStatus(project, new Date().toISOString().slice(0, 10)) };
}

export function findProjects(query: string, type?: ProjectType) {
  return searchProjects(projects, query, type).map(withStatus);
}

export function findProject(id: string) {
  const project = projects.find((candidate) => candidate.id === id);
  return project && withStatus(project);
}
