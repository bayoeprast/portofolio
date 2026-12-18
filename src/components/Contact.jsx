import { ArrowUpRight } from 'lucide-react';
import portfolio from '../data/portfolio.json';

const { profile } = portfolio;

function Contact() {
  return (
    <section id="kontak" className="page-section scroll-mt-24 border-t border-[var(--line)] py-14 sm:py-20">
      <div className="rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-10 md:p-12">
        <p className="section-eyebrow">Kontak</p>
        <h2 className="section-heading mt-2">Ada hal menarik untuk dikerjakan?</h2>
        <p className="mt-3 max-w-[54ch] text-base leading-7 text-[var(--muted)]">
          Terbuka untuk percakapan, kolaborasi, dan kesempatan baru.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-7 inline-flex max-w-full items-center gap-2.5 break-all text-xl font-bold tracking-tight text-[var(--ink)] underline decoration-[var(--line)] decoration-2 underline-offset-8 transition-colors hover:text-[var(--accent-text)] hover:decoration-[var(--accent-text)] sm:text-3xl"
        >
          <span className="break-all">{profile.email}</span>
          <ArrowUpRight className="hidden shrink-0 sm:block" size={26} aria-hidden="true" />
        </a>
        <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--line)] pt-6 text-sm">
          {profile.whatsapp && (
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] bg-[var(--accent)] px-4 py-2 font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
          {profile.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] border border-[var(--line)] bg-[var(--paper)] px-4 py-2 font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-text)] hover:text-[var(--accent-text)]"
            >
              {link.label} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
