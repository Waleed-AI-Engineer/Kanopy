import type { NextRequest } from "next/server";
import { findProjects } from "@/lib/projects";
import { parseType } from "@/lib/search";
import { getTeamMember } from "@/lib/session";

const headers = { "Cache-Control": "private, no-store" };

export async function GET(request: NextRequest) {
  if (!(await getTeamMember())) {
    return Response.json({ error: "Sign in to search projects." }, { status: 401, headers });
  }
  const params = request.nextUrl.searchParams;
  return Response.json(findProjects(params.get("q") ?? "", parseType(params.get("type"))), { headers });
}
