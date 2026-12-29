import { Suspense } from "react";
import { Header, PageLoading } from "@/components/header";
import { requireTeamMember } from "@/lib/session";
import { ProjectSearch } from "./project-search";

export default function HomePage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Home />
    </Suspense>
  );
}

async function Home() {
  const email = await requireTeamMember();
  return (
    <>
      <Header email={email} />
      <ProjectSearch />
    </>
  );
}
