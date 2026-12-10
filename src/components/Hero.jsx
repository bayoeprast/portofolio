import { ArrowRight, Download } from 'lucide-react';
import portfolio from '../data/portfolio.json';
import LogicGate from './LogicGate';

const { profile } = portfolio;

function Hero() {
  return (
    <section id="beranda" className="hero-grid page-section grid gap-x-12 gap-y-10 py-12 sm:py-16 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.72fr)] md:gap-y-14 md:py-24">
      <div className="min-w-0 self-center">
        <h1 className="max-w-[13ch] text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-[var(--ink)]">
          {profile.name}
        </h1>
        <p className="mt-5 text-lg font-medium text-[var(--muted)] sm:text-xl">{profile.headline}</p>
        <p className="mt-5 max-w-[65ch] whitespace-pre-line text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
          {profile.bio}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#kontak" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 font-medium text-[var(--paper)] transition-colors hover:bg-[var(--signal)] hover:text-[var(--ink)]">
            Hubungi saya <ArrowRight size={18} />
          </a>
          <a href={profile.cv} download className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--line)] px-5 py-3 font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]">
            <Download size={18} /> Unduh CV
          </a>
        </div>
        {profile.openToWork && (
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--signal)] px-3 py-1.5 text-sm font-medium text-[var(--ink)]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--ink)]" />
            Terbuka untuk kerja
          </p>
        )}
      </div>
      <img src={profile.photo} alt={`Foto profil ${profile.name}`} width="600" height="750" loading="eager" className="mx-auto aspect-[4/5] w-full max-w-[380px] rounded-[32px] border border-[var(--line)] object-cover md:ml-auto" />
      <div className="md:col-span-2">
        <LogicGate />
      </div>
    </section>
  );
}

export default Hero;
