import portfolio from '../data/portfolio.json';

const { experiences } = portfolio;

function Experience() {
  return (
    <section id="pengalaman" className="page-section scroll-mt-20 py-10 sm:py-14">
      <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Pengalaman</p>
      <h2 className="mt-3 text-3xl font-bold text-stone-900 dark:text-stone-100">Perjalanan profesional</h2>
      <div className="mt-8 space-y-5">
        {experiences.map((experience) => (
          <article key={`${experience.company}-${experience.start}`} className="relative grid gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:grid-cols-[48px_1fr] dark:border-stone-800 dark:bg-[#181B21]">
            <img src={experience.logo} alt={`Logo ${experience.company}`} width="48" height="48" loading="lazy" className="h-12 w-12 rounded-xl border border-stone-200 object-cover dark:border-stone-700" />
            <div>
              <div className="flex flex-col justify-between gap-1 sm:flex-row">
                <div>
                  <h3 className="font-bold text-stone-900 dark:text-stone-100">{experience.role}</h3>
                  <p className="text-sm font-medium text-blue-600">{experience.company}</p>
                </div>
                <p className="shrink-0 text-sm text-stone-500 dark:text-stone-400">{experience.start} - {experience.end}</p>
              </div>
              <p className="mt-3 leading-7 text-stone-600 dark:text-stone-400">{experience.description}</p>
              <ul className="mt-3 space-y-1.5">
                {experience.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2 text-sm text-stone-600 dark:text-stone-400"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />{highlight}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
