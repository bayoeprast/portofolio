import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import portfolio from '../data/portfolio.json';
import Lightbox from './Lightbox';

function Certificates() {
  const { certificates } = portfolio;
  const categories = ['Semua', ...new Set(certificates.map((certificate) => certificate.category))];
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selected, setSelected] = useState(null);
  const filtered = activeCategory === 'Semua' ? certificates : certificates.filter((certificate) => certificate.category === activeCategory);

  return (
    <section id="sertifikat" className="page-section scroll-mt-24 border-t border-[var(--line)] py-14 sm:py-20">
      <div className="mb-8">
        <p className="section-eyebrow">Sertifikat</p>
        <h2 className="section-heading mt-2">Sertifikat &amp; pencapaian</h2>
      </div>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter kategori sertifikat">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
            className={`min-h-11 rounded-[10px] border px-4 text-sm font-medium transition-colors focus-visible:outline-offset-4 ${activeCategory === category ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]' : 'border-[var(--line)] bg-[var(--paper)] text-[var(--muted)] hover:border-[var(--accent-text)] hover:text-[var(--ink)]'}`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((certificate) => (
          <button
            key={certificate.title}
            type="button"
            onClick={() => setSelected(certificate)}
            className={`group flex w-full min-w-0 flex-col overflow-hidden rounded-[12px] border border-[var(--line)] bg-[var(--surface)] text-left shadow-xs transition-colors hover:border-[var(--accent-text)]/50 focus-visible:outline-offset-4 ${certificate.featured ? 'md:col-span-2 md:flex-row' : ''}`}
            aria-label={`Buka sertifikat ${certificate.title}`}
          >
            <span className={`block w-full overflow-hidden bg-[var(--certificate-bg)] ${certificate.featured ? 'md:w-[52%]' : ''}`}>
              <img
                src={certificate.image}
                alt={`Thumbnail sertifikat ${certificate.title}`}
                width="1200"
                height="850"
                loading="lazy"
                className={`h-[210px] w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.015] ${certificate.featured ? 'md:h-full md:min-h-[240px]' : ''}`}
              />
            </span>
            <span className={`flex flex-1 flex-col p-5 ${certificate.featured ? 'md:justify-center md:p-7' : ''}`}>
              <span className="flex items-center justify-between gap-3 text-xs font-semibold text-[var(--accent-text)]">
                {certificate.category}
                <ArrowUpRight size={16} className="shrink-0 text-[var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-text)]" aria-hidden="true" />
              </span>
              <span className="mt-2.5 text-base font-bold leading-snug tracking-tight text-[var(--ink)]">{certificate.title}</span>
              <span className="mt-2 text-sm text-[var(--muted)]">{certificate.issuer}, {certificate.date}</span>
            </span>
          </button>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="rounded-[12px] border border-dashed border-[var(--line)] p-8 text-center text-sm text-[var(--muted)]">
          Belum ada sertifikat pada kategori ini.
        </p>
      )}
      <Lightbox certificate={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

export default Certificates;
