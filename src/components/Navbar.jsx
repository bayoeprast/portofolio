import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

const links = [
  ['Tentang', 'tentang'],
  ['Pengalaman', 'pengalaman'],
  ['Project', 'project'],
  ['Sertifikat', 'sertifikat'],
  ['Kontak', 'kontak'],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return saved ? saved === 'dark' : prefersDark;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    const sections = links.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const hero = document.getElementById('beranda');
    const visibleSections = new Map();
    let heroVisible = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === hero) heroVisible = entry.isIntersecting;
        else if (entry.isIntersecting) visibleSections.set(entry.target.id, entry);
        else visibleSections.delete(entry.target.id);
      });
      const visible = [...visibleSections.values()].sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      setActiveSection(heroVisible ? '' : visible?.target.id ?? '');
    }, { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] });
    if (hero) observer.observe(hero);
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (localStorage.getItem('theme')) return undefined;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const followSystem = (event) => setDark(event.matches);
    media.addEventListener('change', followSystem);
    return () => media.removeEventListener('change', followSystem);
  }, []);

  function toggleTheme() {
    setDark((current) => {
      const next = !current;
      localStorage.setItem('theme', next ? 'dark' : 'light');
      return next;
    });
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur-sm">
      <nav className="mx-auto grid min-h-16 max-w-[1160px] grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr]" aria-label="Navigasi utama">
        <div className="hidden items-center gap-7 md:col-start-2 md:flex">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeSection === id ? 'location' : undefined}
              className={`inline-flex min-h-11 items-center text-sm transition-colors hover:text-[var(--accent-text)] ${activeSection === id ? 'font-semibold text-[var(--accent-text)] underline decoration-[var(--accent-text)] decoration-2 underline-offset-8' : 'font-medium text-[var(--muted)]'}`}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="col-start-2 flex items-center gap-1 justify-self-end md:col-start-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid min-h-11 min-w-11 place-items-center rounded-[10px] text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
            aria-label={dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid min-h-11 min-w-11 place-items-center rounded-[10px] text-[var(--ink)] transition-colors hover:bg-[var(--surface)] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div id="mobile-menu" className="border-t border-[var(--line)] bg-[var(--paper)] px-5 py-2 md:hidden">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
              aria-current={activeSection === id ? 'location' : undefined}
              className={`flex min-h-11 items-center border-b border-[var(--line)] text-sm font-medium last:border-0 hover:text-[var(--accent-text)] ${activeSection === id ? 'font-semibold text-[var(--accent-text)]' : 'text-[var(--muted)]'}`}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
