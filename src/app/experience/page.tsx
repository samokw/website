import { ArrowUpRight } from "lucide-react";
import Project from "../component/project";
import { SceneTitle } from "../component/scene";
import { site } from "@/content/site";

export default function Experience() {
  const { workExperience, projects } = site;

  return (
    <section className="lowercase">
      <SceneTitle name="experience" />
      <div className="mt-5 divide-y divide-[var(--border)]">
        {workExperience.map(({ title, company, location, date, responsibilities, publication }) => (
          <article key={company} className="py-8">
            <p className="entry-number mb-2">{date}</p>
            <h2 className="editorial-title">{title}</h2>
            <p className="mt-1.5 text-sm text-[var(--soft)]">{company} · {location}</p>
            <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-[var(--muted)]">
              {responsibilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
            {publication && (
              <a
                href={publication.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm text-[var(--accent)] hover:underline"
              >
                {publication.title} <ArrowUpRight size={15} aria-hidden />
              </a>
            )}
          </article>
        ))}
      </div>

      <h2 id="projects" className="page-title mb-8 mt-8 scroll-mt-10 border-t border-[var(--accent)] pt-8 italic">
        projects
      </h2>
      <ul className="divide-y divide-[var(--border)]">
        {projects.map((project) => (
          <Project key={project.url ?? project.name} project={project} />
        ))}
      </ul>
    </section>
  );
}
