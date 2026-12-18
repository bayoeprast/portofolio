import { ArrowUpRight, Download } from 'lucide-react';
import portfolio from '../data/portfolio.json';

const { profile } = portfolio;

function Hero() {
  return (
    <section id="beranda" className="page-section grid gap-10 py-12 sm:py-16 md:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.75fr)] md:items-center md:gap-14 md:py-20">
      <div className="min-w-0">
        <h1 className="text-[clamp(2.15rem,4.6vw,3.35rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--ink)]">
          <span className="mb-2 block text-base font-semibold tracking-normal text-[var(--accent-text)] sm:text-lg">
            Halo, saya
          </span>
          {profile.name}
        </h1>
        <p className="mt-3 text-lg font-medium text-[var(--muted)] sm:text-xl">{profile.headline}</p>
        <p className="mt-5 max-w-[54ch] whitespace-pre-line text-base leading-7 text-[var(--muted)]">{profile.bio}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#kontak"
            className="inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Hubungi saya <ArrowUpRight size={17} />
          </a>
          <a
            href={profile.cv}
            download
            className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-[var(--line)] bg-[var(--paper)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent-text)] hover:text-[var(--accent-text)]"
          >
            <Download size={16} /> Unduh CV
          </a>
        </div>
        {profile.openToWork && (
          <p className="mt-6 inline-flex items-center gap-2 rounded-[8px] border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--accent-text)]" />
            Terbuka untuk kerja
          </p>
        )}
      </div>
      <div className="mx-auto w-full max-w-[360px] md:ml-auto">
        <img
          src={profile.photo}
          alt={`Foto profil ${profile.name}`}
          width="600"
          height="750"
          loading="eager"
          fetchPriority="high"
          className="aspect-[4/5] w-full rounded-[12px] border border-[var(--line)] bg-[var(--surface)] object-cover shadow-sm"
        />
      </div>
    </section>
  );
}

export default Hero;
