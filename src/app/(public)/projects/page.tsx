import type { Metadata } from "next";
import { ArchiveNote } from "@/components/program/archive-note";
import { Exhibit, IndexRow } from "@/components/program/exhibit";
import { ProjectFilters } from "@/components/program/project-filters";
import {
  filterProjects,
  listParam,
  loadCatalog,
  uniqueSorted,
  flagParam,
} from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Bhavesh Patil - Projects",
  description: "Bhavesh Patil's projects.",
};

export const revalidate = 60;

type Search = Record<string, string | string[] | undefined>;

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const query = await searchParams;
  const catalog = await loadCatalog();
  const projects = filterProjects(catalog.projects, query);
  const featured = projects.filter((project) => project.isFeatured);
  const rest = projects.filter((project) => !project.isFeatured);
  const search = listParam(query.search)[0] ?? "";
  const selectedTech = listParam(query.tech);
  const selectedCategories = listParam(query.categories);
  const completed = flagParam(query.completed, true);
  const ongoing = flagParam(query.ongoing, true);
  const active = Boolean(
    search ||
      selectedTech.length ||
      selectedCategories.length ||
      !completed ||
      !ongoing,
  );

  return (
    <main>
      <ArchiveNote source={catalog.source} />
      <h1 className="page-title">Projects</h1>
      <p className="measure">
        {catalog.projects.length === 0
          ? "No projects are on record."
          : `${catalog.projects.length} projects on record. Featured work is shown first. The rest stay in the index.`}
      </p>
      <ProjectFilters
        technologies={uniqueSorted(catalog.projects.flatMap((project) => project.tech))}
        categories={uniqueSorted(catalog.projects.flatMap((project) => project.categories))}
        search={search}
        selectedTech={selectedTech}
        selectedCategories={selectedCategories}
        completed={completed}
        ongoing={ongoing}
        active={active}
      />
      {projects.length === 0 ? (
        <p className="empty">No projects match these filters.</p>
      ) : (
        <>
          {featured.length > 0 ? (
            <div className="exhibits">
              {featured.map((project, index) => (
                <Exhibit
                  key={project.id}
                  project={project}
                  priority={index === 0}
                  align={index % 2 === 0 ? "text-first" : "image-first"}
                />
              ))}
            </div>
          ) : null}
          {rest.length > 0 ? (
            <div className="index-list">
              {rest.map((project) => (
                <IndexRow key={project.id} project={project} />
              ))}
            </div>
          ) : null}
        </>
      )}
    </main>
  );
}
