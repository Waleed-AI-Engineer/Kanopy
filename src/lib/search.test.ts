import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { parseType, projectStatus, searchProjects, type Project } from "./search.ts";

const projects: Project[] = JSON.parse(
  readFileSync(new URL("../data/projects.json", import.meta.url), "utf8"),
);
const ids = (query: string, type?: "government" | "software") =>
  searchProjects(projects, query, type).map((project) => project.id);

test("a blank search returns everything", () => {
  assert.equal(ids("  ").length, projects.length);
});

test("matches title, description, agency and tags, ignoring case and word order", () => {
  assert.ok(ids("YOSEMITE").includes("140p2025c0038"));
  assert.ok(ids("hyperspectral").includes("80gsfc24ca026"));
  assert.ok(ids("aeronautics").includes("nasa-fprime"));
  assert.ok(ids("nasa").includes("80gsfc24ca026"), "agency acronyms work");
  assert.ok(ids("flight-software").includes("nasa-fprime"));
  assert.deepEqual(ids("wastewater yosemite"), ids("yosemite wastewater"));
});

test("needs every word, and filters by type", () => {
  assert.deepEqual(ids("yosemite zzzz"), []);
  assert.ok(searchProjects(projects, "", "software").every((project) => project.type === "software"));
  assert.ok(!ids("yosemite", "software").length);
});

test("puts title matches first", () => {
  const titles = searchProjects(projects, "cybersecurity").map((project) =>
    project.title.toLowerCase().includes("cybersecurity"),
  );
  assert.deepEqual(titles, [...titles].sort((a, b) => Number(b) - Number(a)));
  assert.ok(titles.includes(true) && titles.includes(false));
});

test("ignores unknown types", () => {
  assert.equal(parseType("software"), "software");
  assert.equal(parseType("other"), undefined);
});

test("works out status from dates", () => {
  const contract = projects.find((project) => project.id === "140p2025c0038")!;
  assert.equal(projectStatus(contract, "2025-01-01"), "Upcoming");
  assert.equal(projectStatus(contract, "2029-08-17"), "Active");
  assert.equal(projectStatus(contract, "2029-08-18"), "Ended");
  const software = projects.find((project) => project.id === "nasa-fprime")!;
  const updated = (updatedDate: string) => ({ ...software, updatedDate }) as Project;
  assert.equal(projectStatus(updated("2025-12-30"), "2030-01-01"), "Active");
  assert.equal(projectStatus(updated("2025-12-29"), "2030-01-01"), "Inactive");
});
