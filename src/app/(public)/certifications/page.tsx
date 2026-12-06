import type { Metadata } from "next";
import { ArchiveNote } from "@/components/program/archive-note";
import { CertificationFilters } from "@/components/program/certification-filters";
import { FramedImage } from "@/components/program/framed-image";
import {
  certYear,
  filterCertifications,
  formatMonth,
  listParam,
  loadCatalog,
  uniqueSorted,
} from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Bhavesh Patil - Certifications",
  description: "Bhavesh Patil's certifications and achievements.",
};

export const revalidate = 60;

type Search = Record<string, string | string[] | undefined>;

export default async function CertificationsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const query = await searchParams;
  const catalog = await loadCatalog();
  const certifications = filterCertifications(catalog.certifications, query);
  const search = listParam(query.search)[0] ?? "";
  const selectedYears = listParam(query.years);
  const selectedIssuers = listParam(query.issuers);
  const active = Boolean(search || selectedYears.length || selectedIssuers.length);
  const filteredEmpty = catalog.certifications.length > 0 && certifications.length === 0;

  return (
    <main>
      <ArchiveNote source={catalog.source} />
      <h1 className="page-title">Certifications</h1>
      <p className="measure">
        Public certificates and recorded achievements, newest first.
      </p>
      <CertificationFilters
        years={uniqueSorted(catalog.certifications.map((cert) => certYear(cert.date))).sort(
          (a, b) => Number(b) - Number(a),
        )}
        issuers={uniqueSorted(catalog.certifications.map((cert) => cert.issuer))}
        search={search}
        selectedYears={selectedYears}
        selectedIssuers={selectedIssuers}
        active={active}
      />
      {certifications.length === 0 ? (
        <p className="empty">
          {filteredEmpty
            ? "No certifications found matching your filters. Try adjusting your search or filter criteria."
            : "No public certifications are on record."}
        </p>
      ) : (
        <div className="records">
          {certifications.map((cert) => (
            <article className="record" key={cert.id}>
              <h2>{cert.title}</h2>
              <p className="meta">
                {[cert.issuer, formatMonth(cert.date)].filter(Boolean).join(" · ")}
              </p>
              <FramedImage
                src={cert.imageUrl}
                alt={`${cert.title} certificate`}
                ratio="4 / 3"
                sizes="(min-width: 960px) 28rem, 100vw"
                empty="No certificate image on record."
                fit="contain"
              />
              {cert.description ? <p className="prose">{cert.description}</p> : null}
              {cert.credentialUrl || cert.pdfUrl ? (
                <p className="link-row">
                  {cert.credentialUrl ? <a href={cert.credentialUrl}>Credential</a> : null}
                  {cert.pdfUrl ? <a href={cert.pdfUrl}>Open certificate</a> : null}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
