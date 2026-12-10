import portfolio from '../data/portfolio.json';

const { profile, skills } = portfolio;

function About() {
  return (
    <section id="tentang" className="page-section scroll-mt-20 py-10 sm:py-14">
      <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Tentang</p>
      <div className="mt-4 grid gap-8 md:grid-cols-[1fr_1fr]">
        <h2 className="text-3xl font-bold leading-tight text-stone-900 dark:text-stone-100">Membangun antarmuka yang jelas, cepat, dan mudah digunakan.</h2>
        <div>
          <p className="leading-7 text-stone-600 dark:text-stone-400">{profile.bio}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Daftar skill">
            {skills.map((skill) => (
              <li key={skill} className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300">{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
