import portfolio from '../data/portfolio.json';

const { profile, skills } = portfolio;

function About() {
  return (
    <section id="tentang" className="page-section scroll-mt-20 py-12 sm:py-16">
      <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">Tentang</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-12">
        <article className="rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8 md:col-span-8">
          <p className="max-w-[65ch] whitespace-pre-line text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">{profile.bio}</p>
        </article>
        <aside className="rounded-[28px] bg-[var(--ink)] p-6 text-[var(--paper)] sm:p-8 md:col-span-4">
          <h3 className="text-xl font-semibold tracking-[-0.02em]">Keahlian</h3>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Daftar skill">
            {skills.map((skill) => (
              <li key={skill} className={`rounded-full border px-3 py-2 text-sm ${skill === 'Proteus' ? 'border-[var(--signal)] bg-[var(--signal)] text-[var(--ink)]' : 'border-[var(--paper)]/25 text-[var(--paper)]'}`}>
                {skill}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default About;
