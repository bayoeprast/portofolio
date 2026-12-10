import { ArrowRight, Download } from 'lucide-react';
import portfolio from '../data/portfolio.json';

const { certificates, experiences, profile, skills } = portfolio;

function Hero() {
  return (
    <section id="beranda" className="page-section grid items-center gap-7 py-10 sm:py-16 md:grid-cols-[1fr_280px] md:py-20">
      <div>
        {profile.openToWork && (
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
            Terbuka untuk kerja
          </p>
        )}
        <p className="mb-4 font-semibold text-blue-600">Halo, saya</p>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl dark:text-stone-100">{profile.name}</h1>
        <p className="mt-3 text-xl font-semibold text-stone-700 dark:text-stone-200">{profile.headline}</p>
        <p className="mt-5 max-w-xl text-base leading-7 text-stone-600 sm:text-lg dark:text-stone-400">{profile.bio}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#kontak" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700">
            Hubungi saya <ArrowRight size={18} />
          </a>
          <a href={profile.cv} download className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 font-semibold text-stone-800 transition hover:border-blue-600 hover:text-blue-600 dark:border-stone-700 dark:bg-[#181B21] dark:text-stone-100">
            <Download size={18} /> Unduh CV
          </a>
        </div>
        <dl className="mt-6 grid grid-cols-3 gap-2">
          {[
            [experiences.length, 'Pengalaman'],
            [certificates.length, 'Sertifikat'],
            [skills.length, 'Skill'],
          ].map(([value, label]) => (
            <div key={label} className="rounded-xl border border-stone-200 bg-white px-3 py-3 text-center dark:border-stone-800 dark:bg-[#181B21]">
              <dt className="text-xs text-stone-500 dark:text-stone-400">{label}</dt>
              <dd className="mt-1 text-xl font-bold text-stone-900 dark:text-stone-100">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <img src={profile.photo} alt={`Foto profil ${profile.name}`} width="600" height="600" loading="eager" className="mx-auto aspect-square w-full max-w-[280px] rounded-2xl border border-stone-200 object-cover shadow-lg dark:border-stone-800" />
    </section>
  );
}

export default Hero;
