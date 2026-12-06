import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bhavesh Patil - Resume",
  description: "Bhavesh Patil's resume.",
};

export default function ResumePage() {
  return (
    <main>
      <div className="resume-head">
        <h1 className="page-title">Résumé</h1>
        <a className="plate-button" href="/resume.pdf" download>
          Download resume
        </a>
      </div>
      <div className="frame resume-frame">
        <iframe title="Bhavesh Patil resume" src="/resume.pdf" />
      </div>
    </main>
  );
}
