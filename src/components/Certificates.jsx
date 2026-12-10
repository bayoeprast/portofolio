import { useState } from 'react';
import portfolio from '../data/portfolio.json';
import Lightbox from './Lightbox';

function Certificates() {
  const { certificates } = portfolio;
  const categories = ['Semua', ...new Set(certificates.map((certificate) => certificate.category))];
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selected, setSelected] = useState(null);
  const filtered = activeCategory === 'Semua'
    ? certificates
    : certificates.filter((certificate) => certificate.category === activeCategory);
  const featuredCertificates = filtered.filter((certificate) => certificate.featured);
  const regularCertificates = filtered.filter((certificate) => !certificate.featured);
  const orderedCertificates = [];
  for (let index = 0; index < Math.max(featuredCertificates.length, regularCertificates.length); index += 1) {
    if (featuredCertificates[index]) orderedCertificates.push(featuredCertificates[index]);
    if (regularCertificates[index]) orderedCertificates.push(regularCertificates[index]);
  }
  const desktopColumns = filtered.length <= 2 || filtered.every((certificate) => certificate.featured)
    ? 'lg:grid-cols-2'
    : 'lg:grid-cols-3';

  return (
    <section id="sertifikat" className="page-section scroll-mt-20 py-12 sm:py-16">
      <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">Sertifikat</h2>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter kategori sertifikat">
        {categories.map((category) => (
          <button key={category} type="button" onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${activeCategory === category ? 'border-[var(--signal)] bg-[var(--signal)] text-[var(--ink)]' : 'border-[var(--line)] text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]'}`}>
            {category}
          </button>
        ))}
      </div>
      <div className={`mt-6 grid grid-cols-1 gap-4 ${desktopColumns}`}>
        {orderedCertificates.map((certificate) => (
          <button key={certificate.title} type="button" onClick={() => setSelected(certificate)} className={`flex w-full flex-col overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--surface)] text-left transition-colors hover:border-[var(--ink)] ${certificate.featured ? 'lg:col-span-2 lg:flex-row lg:items-center' : ''}`} aria-label={`Buka sertifikat ${certificate.title}`}>
            <img src={certificate.image} alt={`Thumbnail sertifikat ${certificate.title}`} width="1200" height="850" loading="lazy" className={`h-[240px] w-full shrink-0 bg-[var(--line)] object-contain ${certificate.featured ? 'lg:h-[240px] lg:w-[44%]' : ''}`} />
            <div className={`p-5 ${certificate.featured ? 'lg:flex lg:flex-1 lg:flex-col lg:justify-center' : ''}`}>
              <p className="text-sm text-[var(--muted)]">{certificate.category}</p>
              <h3 className="mt-2 font-medium text-[var(--ink)]">{certificate.title}</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">{certificate.issuer}, {certificate.date}</p>
            </div>
          </button>
        ))}
      </div>
      <Lightbox certificate={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

export default Certificates;
