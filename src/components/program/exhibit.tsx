import { formatMonth, type PublicProject } from "@/lib/catalog";
import { FramedImage } from "@/components/program/framed-image";
import { publicDescription, publicTitle } from "@/lib/public-copy";

export function Exhibit({
  project,
  priority = false,
  align = "text-first",
  reveal = false,
}: {
  project: PublicProject;
  priority?: boolean;
  align?: "text-first" | "image-first";
  reveal?: boolean;
}) {
  const name = publicTitle(project.name);
  const description = publicDescription(project.description);
  const shot = project.images[0] ?? project.image;
  const started = formatMonth(project.projectInitiated);
  const finished = formatMonth(project.projectCompleted);
  const when = project.isCompleted
    ? [started, finished].filter(Boolean).join(" – ")
    : started
      ? `${started} – in progress`
      : "In progress";

  return (
    <article
      className={`exhibit${align === "image-first" ? " exhibit-flip" : ""}${reveal ? " exhibit-lead" : ""}`}
      id={project.id}
    >
      <h3>{name}</h3>
      {when ? <p className="meta when">{when}</p> : <p className="meta when" />}
      <div className={reveal ? "exhibit-art artwork-reveal" : "exhibit-art"}>
        <FramedImage
          src={shot}
          alt={`${name} screenshot`}
          priority={priority}
          sizes="(min-width: 960px) 62vw, 100vw"
        />
      </div>
      <div className="exhibit-copy">
        {description ? <p className="prose">{description}</p> : null}
        {project.tech.length > 0 ? (
          <p className="meta">{project.tech.join(", ")}</p>
        ) : null}
        <p className="link-row">
          {project.link ? <a href={project.link}>Visit</a> : null}
          {project.github ? <a href={project.github}>Source</a> : null}
        </p>
      </div>
    </article>
  );
}

export function IndexRow({ project }: { project: PublicProject }) {
  const name = publicTitle(project.name);
  const description = publicDescription(project.description);
  const shot = project.images[0] ?? project.image;
  const finished = formatMonth(project.projectCompleted);

  return (
    <article className="index-row">
      <FramedImage
        src={shot}
        alt=""
        ratio="4 / 3"
        sizes="120px"
        empty="No photograph"
      />
      <div>
        <h3>{name}</h3>
        <p className="meta">
          {project.isCompleted ? finished ?? "Completed" : "In progress"}
        </p>
        {description ? <p>{description}</p> : null}
        <p className="link-row">
          {project.link ? <a href={project.link}>Visit</a> : null}
          {project.github ? <a href={project.github}>Source</a> : null}
        </p>
      </div>
    </article>
  );
}
