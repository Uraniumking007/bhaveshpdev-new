import type { CatalogSource } from "@/lib/catalog";

export function ArchiveNote({ source }: { source: CatalogSource }) {
  if (source === "live") return null;

  return (
    <p className="archive-note" role="status">
      {source === "archive"
        ? "Live records are unavailable. Showing the last catalog saved in this repository."
        : "Records could not be loaded."}
    </p>
  );
}
