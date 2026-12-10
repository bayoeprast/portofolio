import portfolio from '../data/portfolio.json';

const { profile } = portfolio;

function Contact() {
  return (
    <section id="kontak" className="page-section scroll-mt-20 py-12 sm:py-16">
      <div className="rounded-[32px] bg-[var(--ink)] px-6 py-10 text-[var(--paper)] sm:px-10 sm:py-14 md:px-14">
        <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">Hubungi saya</h2>
        <a href={`mailto:${profile.email}`} className="mt-6 inline-block break-all text-[clamp(1.5rem,4vw,3.8rem)] font-medium leading-tight tracking-[-0.04em] underline decoration-transparent decoration-2 underline-offset-8 transition-colors hover:decoration-[var(--signal)]">
          {profile.email}
        </a>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-[var(--paper)]/20 pt-5 text-sm sm:text-base">
          {profile.whatsapp && (
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="underline decoration-transparent underline-offset-4 transition-colors hover:text-[var(--signal)] hover:decoration-[var(--signal)]">WhatsApp</a>
          )}
          {profile.links.map((link) => (
            <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="underline decoration-transparent underline-offset-4 transition-colors hover:text-[var(--signal)] hover:decoration-[var(--signal)]">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
