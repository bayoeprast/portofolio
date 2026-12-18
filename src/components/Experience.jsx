import portfolio from '../data/portfolio.json';

const { experiences } = portfolio;

function Experience() {
  return (
    <section id="pengalaman" className="page-section scroll-mt-24 border-t border-[var(--line)] py-14 sm:py-20">
      <div className="mb-10">
        <p className="section-eyebrow">Pengalaman</p>
        <h2 className="section-heading mt-2">Pengalaman kerja</h2>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {experiences.map((experience) => (
          <article
            key={`${experience.company}-${experience.start}`}
            className="flex flex-col rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-xs transition-colors hover:border-[var(--accent-text)]/40"
          >
            <div className="flex items-start gap-4">
              <img
                src={experience.logo}
                alt={`Logo ${experience.company}`}
                width="48"
                height="48"
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-[10px] border border-[var(--line)] bg-[var(--paper)] object-contain p-1.5"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[var(--accent-text)]">
                  {experience.start} – {experience.end}
                </p>
                <h3 className="mt-1 text-lg font-bold tracking-tight text-[var(--ink)]">
                  {experience.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[var(--muted)]">{experience.company}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
              {experience.description}
            </p>
            {experience.highlights?.length > 0 && (
              <ul className="mt-4 space-y-2 border-t border-[var(--line)] pt-4 text-sm leading-6 text-[var(--muted)]">
                {experience.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-text)]"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
