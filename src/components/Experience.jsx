import { useState } from 'react';
import portfolio from '../data/portfolio.json';

const { experiences } = portfolio;

function Experience() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const selected = selectedIndex !== null ? experiences[selectedIndex] : null;

  return (
    <section id="pengalaman" className="page-section scroll-mt-24 border-t border-[var(--line)] py-14 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="section-eyebrow">Pengalaman</p>
        <h2 className="section-heading mt-2">Pengalaman Kerja, Freelance, &amp; Magang</h2>
        <p className="mt-3 text-sm text-[var(--muted)] sm:text-base">
          Pilih logo untuk melihat detail pengalaman kerja.
        </p>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
        {experiences.map((experience, index) => {
          const isSelected = selectedIndex === index;
          return (
            <button
              key={`${experience.company}-${experience.start}`}
              type="button"
              onClick={() => setSelectedIndex(isSelected ? null : index)}
              aria-pressed={isSelected}
              aria-label={`Lihat pengalaman di ${experience.company}`}
              className="group flex h-24 w-52 cursor-pointer items-center justify-center rounded-[8px] p-2 transition duration-200 sm:h-28 sm:w-64"
            >
              <img
                src={experience.logo}
                alt={`Logo ${experience.company}`}
                width="256"
                height="112"
                loading="lazy"
                className={`h-full w-full object-contain transition duration-200 dark:drop-shadow-[0_0_2px_rgba(255,255,255,0.5)] ${isSelected ? 'grayscale-0 opacity-100' : 'grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100'}`}
              />
            </button>
          );
        })}
      </div>
      {selected && (
        <article className="mx-auto mt-8 max-w-2xl rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-xs">
          <p className="text-xs font-semibold text-[var(--accent-text)]">
            {selected.start} – {selected.end}
          </p>
          <h3 className="mt-1 text-lg font-bold tracking-tight text-[var(--ink)]">{selected.role}</h3>
          <p className="mt-0.5 text-sm font-medium text-[var(--muted)]">{selected.company}</p>
          <p className="mt-4 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
            {selected.description}
          </p>
          {selected.highlights?.length > 0 && (
            <ul className="mt-4 space-y-2 border-t border-[var(--line)] pt-4 text-sm leading-6 text-[var(--muted)]">
              {selected.highlights.map((highlight) => (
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
      )}
    </section>
  );
}

export default Experience;
