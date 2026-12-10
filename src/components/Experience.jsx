import portfolio from '../data/portfolio.json';

const { experiences } = portfolio;

function Experience() {
  return (
    <section id="pengalaman" className="page-section scroll-mt-20 py-12 sm:py-16">
      <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">Pengalaman</h2>
      <div className="mt-8">
        {experiences.map((experience) => (
          <article key={`${experience.company}-${experience.start}`} className="grid gap-4 border-b border-[var(--line)] py-6 first:pt-0 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-8">
            <p className="text-sm text-[var(--muted)]">{experience.start} – {experience.end}</p>
            <div className="grid gap-4 sm:grid-cols-[40px_minmax(0,1fr)]">
              <img src={experience.logo} alt={`Logo ${experience.company}`} width="40" height="40" loading="lazy" className="h-10 w-10 rounded-xl border border-[var(--line)] object-cover" />
              <div className="min-w-0">
                <h3 className="font-semibold text-[var(--ink)]">{experience.role}</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">{experience.company}</p>
                <p className="mt-3 max-w-[65ch] leading-7 text-[var(--muted)]">{experience.description}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-[var(--muted)] marker:text-[var(--muted)]">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
