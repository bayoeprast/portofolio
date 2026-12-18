import portfolio from '../data/portfolio.json';

const { profile, skills } = portfolio;

function About() {
  return (
    <section id="tentang" className="page-section scroll-mt-24 border-t border-[var(--line)] py-14 sm:py-20">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] md:items-start md:gap-14">
        <div>
          <p className="section-eyebrow">Tentang Saya</p>
          <h2 className="section-heading mt-2">Latar belakang &amp; fokus</h2>
          <p className="mt-5 max-w-[60ch] whitespace-pre-line text-base leading-7 text-[var(--muted)] sm:leading-8">
            {profile.bio}
          </p>
        </div>
        <div className="rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-7">
          <h3 className="text-base font-bold tracking-tight text-[var(--ink)]">Tools &amp; skill</h3>
          <ul className="mt-4 flex flex-wrap gap-2.5" aria-label="Daftar skill">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-[8px] border border-[var(--line)] bg-[var(--paper)] px-3.5 py-2 text-sm font-medium text-[var(--ink)]"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
