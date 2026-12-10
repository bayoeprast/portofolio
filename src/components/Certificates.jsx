import { useState } from 'react';
import portfolio from '../data/portfolio.json';
import Lightbox from './Lightbox';

function Certificates() {
  const { certificates } = portfolio;
  const categories = ['Semua', ...new Set(certificates.map((certificate) => certificate.category))];
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selected, setSelected] = useState(null);
  const sortedCertificates = [...certificates].sort((a, b) =>
    Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  );
  const filtered = activeCategory === 'Semua'
    ? sortedCertificates
    : sortedCertificates.filter((certificate) => certificate.category === activeCategory);

  return (
    <section id="sertifikat" className="page-section scroll-mt-20 py-10 sm:py-14">
      <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Sertifikat</p>
      <h2 className="mt-3 text-3xl font-bold text-stone-900 dark:text-stone-100">Pembelajaran dan pencapaian</h2>
      <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter kategori sertifikat">
        {categories.map((category) => (
          <button key={category} type="button" onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${activeCategory === category ? 'border-blue-600 bg-blue-600 text-white' : 'border-stone-300 bg-white text-stone-700 hover:border-blue-600 dark:border-stone-700 dark:bg-[#181B21] dark:text-stone-200'}`}>
            {category}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((certificate) => (
          <button key={certificate.title} type="button" onClick={() => setSelected(certificate)} className="group overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-stone-800 dark:bg-[#181B21]" aria-label={`Buka sertifikat ${certificate.title}`}>
            <img src={certificate.image} alt={`Thumbnail sertifikat ${certificate.title}`} width="1200" height="850" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">{certificate.category}</p>
              <h3 className="mt-2 font-bold text-stone-900 dark:text-stone-100">{certificate.title}</h3>
              <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">{certificate.issuer} - {certificate.date}</p>
            </div>
          </button>
        ))}
      </div>
      <Lightbox certificate={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

export default Certificates;
