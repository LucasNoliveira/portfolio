import type { Dictionary } from '../content/types';
import { ProjectGallery } from './ProjectGallery';
import { Section } from './Section';

export function Projects({ t }: { t: Dictionary }) {
  return (
    <Section id="projects" title={t.projects.title} intro={t.projects.intro} revealBody={false}>
      <div className="grid gap-14">
        {t.projects.items.map((project) => (
          <article key={project.name} aria-labelledby={`project-${project.name}`}>
            <header>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 id={`project-${project.name}`} className="text-2xl font-semibold tracking-tight">{project.name}</h3>
                <span className="rounded-full border border-rule px-2.5 py-0.5 text-xs text-muted">{project.status}</span>
              </div>
              <p className="mt-2 max-w-[62ch] text-lg leading-snug">{project.tagline}</p>
            </header>

            <div className="mt-6 grid grid-cols-1 items-start gap-8 md:grid-cols-[1.1fr_1fr] md:gap-10">
              <ProjectGallery label={project.galleryLabel} images={project.images} expandLabel={t.projects.expand} closeLabel={t.projects.close} />
              <div>
                <p className="max-w-[62ch]">{project.description}</p>
                <p className="mt-4 max-w-[62ch] text-[.95rem] text-muted">{project.note}</p>
              </div>
            </div>

            <ul className="mt-8 grid gap-x-12 gap-y-3 md:grid-cols-2">
              {project.highlights.map((item) => (
                <li key={item} className="relative pl-5 text-[.95rem] before:absolute before:left-0 before:top-[.7em] before:h-px before:w-3 before:bg-accent">
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item} className="rounded-md border border-rule px-2.5 py-1 text-[.85rem]">{item}</li>
                ))}
              </ul>
              <a className="btn" href={project.repo} target="_blank" rel="noopener noreferrer">{t.ui.source}</a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
