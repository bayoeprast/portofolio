import { ArrowUpRight } from 'lucide-react';
import portfolio from '../data/portfolio.json';

const projects = portfolio.projects ?? [];

function Projects() {
  return (
    <section id="project" className="page-section scroll-mt-24 border-t border-[var(--line)] py-14 sm:py-20">
      <div className="mb-10">
        <p className="section-eyebrow">Portofolio</p>
        <h2 className="section-heading mt-2">Project</h2>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="group flex flex-col">
            <div className="overflow-hidden rounded-[12px] border border-[var(--line)] bg-[var(--surface)] shadow-sm">
              <img
                src={project.image}
                alt={`Preview project ${project.title}`}
                width="1200"
                height="675"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="mt-4">
              {project.category && (
                <p className="text-xs font-semibold text-[var(--accent-text)]">{project.category}</p>
              )}
              <h3 className="mt-1 text-lg font-bold tracking-tight text-[var(--ink)]">{project.title}</h3>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1.5 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-[var(--accent-text)] underline decoration-[var(--accent-text)]/40 underline-offset-4 transition-colors hover:decoration-[var(--accent-text)] sm:min-h-9"
                >
                  Lihat project <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              <p className="mt-2 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
                {project.description}
              </p>
            </div>
          </article>
        ))}
      </div>
      {projects.length === 0 && (
        <p className="rounded-[12px] border border-dashed border-[var(--line)] p-8 text-center text-sm text-[var(--muted)]">
          Belum ada project yang ditambahkan.
        </p>
      )}
    </section>
  );
}

export default Projects;
