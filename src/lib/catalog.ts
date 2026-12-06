import { readFile } from "node:fs/promises";
import path from "node:path";

export type CatalogSource = "live" | "archive" | "unavailable";

export type PublicProject = {
  id: string;
  name: string;
  description: string;
  image: string | null;
  images: string[];
  link: string;
  github: string;
  tech: string[];
  categories: string[];
  projectInitiated: string | null;
  projectCompleted: string | null;
  isCompleted: boolean;
  isFeatured: boolean;
};

export type PublicTimeline = {
  id: string;
  yearStart: string | null;
  yearEnd: string | null;
  ongoing: boolean;
  title: string;
  description: string;
  type: string | null;
};

export type PublicCertification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  imageUrl: string | null;
  credentialUrl: string | null;
  pdfUrl: string | null;
};

export type PublicCatalog = {
  source: CatalogSource;
  projects: PublicProject[];
  timeline: PublicTimeline[];
  certifications: PublicCertification[];
};

type RelationName = { name?: string | null };
type TechJoin = { technology?: RelationName | null };
type CategoryJoin = { category?: RelationName | null };

type RawProject = {
  id: string;
  name: string;
  description: string;
  image?: string | null;
  images?: string[] | null;
  link?: string | null;
  github?: string | null;
  tech?: string[] | null;
  categories?: string[] | null;
  projectInitiated?: Date | string | null;
  projectCompleted?: Date | string | null;
  isCompleted?: boolean | null;
  isFeatured?: boolean | null;
  technologies?: TechJoin[] | null;
  projectCategories?: CategoryJoin[] | null;
};

function iso(value: Date | string | null | undefined): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

function names(joined: string[] | null | undefined, relations: string[]): string[] {
  const source = relations.length > 0 ? relations : (joined ?? []);
  const seen = new Set<string>();
  const list: string[] = [];
  for (const name of source) {
    const trimmed = name.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    list.push(trimmed);
  }
  return list;
}

function mapProject(project: RawProject): PublicProject {
  const tech = names(
    project.tech,
    (project.technologies ?? [])
      .map((row) => row.technology?.name ?? "")
      .filter(Boolean),
  );
  const categories = names(
    project.categories,
    (project.projectCategories ?? [])
      .map((row) => row.category?.name ?? "")
      .filter(Boolean),
  );

  return {
    id: project.id,
    name: project.name,
    description: project.description,
    image: project.image ?? project.images?.[0] ?? null,
    images: project.images?.length
      ? project.images
      : project.image
        ? [project.image]
        : [],
    link: project.link ?? "",
    github: project.github ?? "",
    tech,
    categories,
    projectInitiated: iso(project.projectInitiated),
    projectCompleted: iso(project.projectCompleted),
    isCompleted: Boolean(project.isCompleted),
    isFeatured: Boolean(project.isFeatured),
  };
}

function byCompletedDesc(a: PublicProject, b: PublicProject) {
  const at = a.projectCompleted ? Date.parse(a.projectCompleted) : 0;
  const bt = b.projectCompleted ? Date.parse(b.projectCompleted) : 0;
  return bt - at;
}

async function loadLive(): Promise<PublicCatalog> {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL missing");
  }

  const { prisma } = await import("@/lib/prisma");
  const [projects, timeline, certifications] = await Promise.all([
    prisma.projects.findMany({
      include: {
        technologies: { include: { technology: true } },
        projectCategories: { include: { category: true } },
      },
      orderBy: { projectCompleted: "desc" },
    }),
    prisma.timeline.findMany({ orderBy: { yearStart: "desc" } }),
    prisma.certification.findMany({
      where: { visible: "public" },
      orderBy: { date: "desc" },
    }),
  ]);

  return {
    source: "live",
    projects: projects.map((project) => mapProject(project)).sort(byCompletedDesc),
    timeline: timeline.flatMap((entry) => {
      if (!entry.title) return [];
      return [
        {
          id: entry.id,
          yearStart: entry.yearStart,
          yearEnd: entry.yearEnd,
          ongoing: Boolean(entry.ongoing),
          title: entry.title,
          description: entry.description ?? "",
          type: entry.type,
        },
      ];
    }),
    certifications: certifications.map((cert) => ({
      id: cert.id,
      title: cert.title,
      issuer: cert.issuer,
      date: cert.date.toISOString(),
      description: cert.description ?? "",
      imageUrl: cert.imageUrl,
      credentialUrl: cert.credentialUrl,
      pdfUrl: cert.pdfUrl,
    })),
  };
}

async function loadArchive(): Promise<PublicCatalog> {
  const file = await readFile(
    path.join(process.cwd(), "prisma/seed.generated.ts"),
    "utf8",
  );
  const start = file.indexOf("const seedData = ");
  const end = file.indexOf(" as const;");
  if (start < 0 || end < start) {
    throw new Error("Catalog archive is unreadable");
  }

  const data = JSON.parse(file.slice(start + "const seedData = ".length, end)) as {
    projects?: RawProject[];
    certifications?: Array<{
      id: string;
      title: string;
      issuer: string;
      date: string;
      description?: string | null;
      imageUrl?: string | null;
      credentialUrl?: string | null;
      pdfUrl?: string | null;
      visible?: string | null;
    }>;
    timelines?: Array<{
      id: string;
      yearStart?: string | null;
      yearEnd?: string | null;
      ongoing?: boolean | null;
      title?: string | null;
      description?: string | null;
      type?: string | null;
    }>;
  };

  return {
    source: "archive",
    projects: (data.projects ?? []).map((project) => mapProject(project)).sort(byCompletedDesc),
    timeline: (data.timelines ?? []).flatMap((entry) => {
      if (!entry.title) return [];
      return [
        {
          id: entry.id,
          yearStart: entry.yearStart ?? null,
          yearEnd: entry.yearEnd ?? null,
          ongoing: Boolean(entry.ongoing),
          title: entry.title,
          description: entry.description ?? "",
          type: entry.type ?? null,
        },
      ];
    }),
    certifications: (data.certifications ?? [])
      .filter((cert) => cert.visible === "public")
      .map((cert) => ({
        id: cert.id,
        title: cert.title,
        issuer: cert.issuer,
        date: cert.date,
        description: cert.description ?? "",
        imageUrl: cert.imageUrl ?? null,
        credentialUrl: cert.credentialUrl ?? null,
        pdfUrl: cert.pdfUrl ?? null,
      }))
      .sort((a, b) => Date.parse(b.date) - Date.parse(a.date)),
  };
}

export async function loadCatalog(): Promise<PublicCatalog> {
  try {
    return await loadLive();
  } catch (error) {
    console.error("[catalog] Live records unavailable", error);
  }

  try {
    return await loadArchive();
  } catch (error) {
    console.error("[catalog] Archive unreadable", error);
    return {
      source: "unavailable",
      projects: [],
      timeline: [],
      certifications: [],
    };
  }
}

export function listParam(value: string | string[] | undefined): string[] {
  if (!value) return [];
  const raw = Array.isArray(value) ? value : [value];
  return raw
    .flatMap((entry) => entry.split(","))
    .map((entry) => entry.trim())
    .filter(Boolean);
}

export function flagParam(
  value: string | string[] | undefined,
  fallback: boolean,
): boolean {
  if (value === undefined) return fallback;
  const values = Array.isArray(value) ? value : [value];
  if (values.includes("true")) return true;
  if (values.includes("false")) return false;
  return fallback;
}

export function filterProjects(
  projects: PublicProject[],
  query: {
    search?: string | string[];
    tech?: string | string[];
    categories?: string | string[];
    completed?: string | string[];
    ongoing?: string | string[];
  },
): PublicProject[] {
  const search = listParam(query.search)[0]?.toLowerCase() ?? "";
  const tech = listParam(query.tech).map((item) => item.toLowerCase());
  const categories = listParam(query.categories).map((item) => item.toLowerCase());
  const completed = flagParam(query.completed, true);
  const ongoing = flagParam(query.ongoing, true);

  return projects.filter((project) => {
    if (search) {
      const haystack = [project.name, project.description, ...project.tech, ...project.categories]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(search)) return false;
    }

    if (categories.length > 0) {
      const names = project.categories.map((item) => item.toLowerCase());
      if (!categories.some((item) => names.includes(item))) return false;
    }

    if (tech.length > 0) {
      const names = project.tech.map((item) => item.toLowerCase());
      if (!tech.some((item) => names.includes(item))) return false;
    }

    if (completed && !ongoing) return project.isCompleted;
    if (!completed && ongoing) return !project.isCompleted;
    return true;
  });
}

export function filterCertifications(
  certifications: PublicCertification[],
  query: {
    search?: string | string[];
    years?: string | string[];
    issuers?: string | string[];
  },
): PublicCertification[] {
  const search = listParam(query.search)[0]?.toLowerCase() ?? "";
  const years = listParam(query.years);
  const issuers = listParam(query.issuers);

  return certifications.filter((cert) => {
    if (search) {
      const haystack = `${cert.title} ${cert.issuer} ${cert.description}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    if (years.length > 0 && !years.includes(certYear(cert.date))) return false;
    if (issuers.length > 0 && !issuers.includes(cert.issuer)) return false;
    return true;
  });
}

export function certYear(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return String(date.getUTCFullYear());
}

export function formatMonth(isoDate: string | null): string | null {
  if (!isoDate) return null;
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function yearSpan(
  start: string | null,
  end: string | null,
  ongoing: boolean,
): string {
  if (!start && !end) return ongoing ? "Ongoing" : "";
  if (ongoing) return start ? `${start}–Present` : "Present";
  if (!end) return start ?? "";
  if (!start || start === end) return end;
  return `${start}–${end}`;
}

export function uniqueSorted(values: string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b),
  );
}
