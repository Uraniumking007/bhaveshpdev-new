import type { Metadata } from "next";
import { ContactForm } from "@/components/program/contact-form";
import { ProjectPreview } from "@/components/program/project-preview";
import { loadCatalog } from "@/lib/catalog";
import { profile } from "@/lib/profile";
import { publicTitle, shortPublicDescription } from "@/lib/public-copy";

export const metadata: Metadata = {
  title: "Bhavesh Patil",
  description: profile.lead,
};

export const revalidate = 3600;

export default async function HomePage() {
  const catalog = await loadCatalog();

  return (
    <main>
      <p className="lead">{profile.lead}</p>
      <p className="actions">
        <a className="action action-fill" href={`mailto:${profile.email}`}>
          Get in touch
        </a>
        <a className="action action-line" href={profile.resumeFile}>
          Résumé
        </a>
      </p>

      <section className="about" id="about" aria-labelledby="about-title">
        <h2 id="about-title">{profile.aboutTitle}</h2>
        <span className="role-rule" />
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="work" id="work" aria-labelledby="work-title">
        <h2 id="work-title">Work</h2>
        {catalog.projects.length === 0 ? (
          <p>No projects are on record.</p>
        ) : (
          <ul className="work-list">
            {catalog.projects.map((project) => {
              const name = publicTitle(project.name);
              const href = project.link || project.github || `/projects#${project.id}`;
              const image = project.images[0] ?? project.image;
              return (
                <ProjectPreview
                  key={project.id}
                  name={name}
                  href={href}
                  description={shortPublicDescription(project.description)}
                  image={image}
                />
              );
            })}
          </ul>
        )}
      </section>

      <section className="chapter" id="contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <p className="prose">Write through the form, or use one of the addresses below.</p>
        <ul className="contact-list">
          {profile.contacts.map((contact) => (
            <li key={contact.href}>
              <span>{contact.title}</span>
              <a href={contact.href}>{contact.label}</a>
            </li>
          ))}
        </ul>
        <ContactForm />
      </section>
    </main>
  );
}
