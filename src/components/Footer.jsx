import portfolio from '../data/portfolio.json';

const { profile } = portfolio;

const currentYear = new Date().getFullYear();

const navLinks = [
  ['Beranda', '#beranda'],
  ['Tentang', '#tentang'],
  ['Pengalaman', '#pengalaman'],
  ['Project', '#project'],
  ['Sertifikat', '#sertifikat'],
  ['Kontak', '#kontak'],
];

function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-12 text-sm text-[var(--muted)]">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
        <div>
          <p className="text-base font-bold text-[var(--ink)]">{profile.name}</p>
          <p className="mt-1.5 text-sm text-[var(--muted)]">{profile.headline}</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-3 inline-flex min-h-11 items-center break-all font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent-text)]"
          >
            {profile.email}
          </a>
        </div>
        <div>
          <p className="text-sm font-bold text-[var(--ink)]">Navigasi</p>
          <ul className="mt-3 space-y-1">
            {navLinks.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex min-h-11 items-center text-[var(--muted)] transition-colors hover:text-[var(--accent-text)] sm:min-h-9"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold text-[var(--ink)]">Tautan</p>
          <ul className="mt-3 space-y-1">
            {profile.whatsapp && (
              <li>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center text-[var(--muted)] transition-colors hover:text-[var(--accent-text)] sm:min-h-9"
                >
                  WhatsApp
                </a>
              </li>
            )}
            {profile.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center text-[var(--muted)] transition-colors hover:text-[var(--accent-text)] sm:min-h-9"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-10 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)]">
        <p>&copy; {currentYear} {profile.name}</p>
      </div>
    </footer>
  );
}

export default Footer;
