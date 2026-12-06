import type { Metadata } from "next";
import { Skills } from "@/lib/utils/data";

export const metadata: Metadata = {
  title: "Bhavesh Patil - Skills",
  description: "Bhavesh Patil's skills.",
};

export default function SkillsPage() {
  return (
    <main>
      <h1 className="page-title">Skills</h1>
      <p className="measure">
        Technologies and tools recorded for this site.
      </p>
      {Skills.length === 0 ? (
        <p className="empty">No skills are on record.</p>
      ) : (
        <ul className="skill-index">
          {Skills.map((skill) => (
            <li key={skill.language}>
              {/* Brand marks ship as SVG, PNG, and ICO. The image optimizer does not accept every one of those. */}
              <img src={skill.src} alt="" width={36} height={36} />
              <span>{skill.language}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
