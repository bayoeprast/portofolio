import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

const links = [
  ['Tentang', 'tentang'],
  ['Pengalaman', 'pengalaman'],
  ['Sertifikat', 'sertifikat'],
  ['Kontak', 'kontak'],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved ? saved === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', isDark);
    return isDark;
  });

  useEffect(() => {
    const sections = links
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);
    const hero = document.getElementById('beranda');
    const visibleSections = new Map();
    let heroVisible = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === hero) {
            heroVisible = entry.isIntersecting;
            return;
          }
          if (entry.isIntersecting) visibleSections.set(entry.target.id, entry);
          else visibleSections.delete(entry.target.id);
        });
        const visible = [...visibleSections.values()]
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        setActiveSection(heroVisible ? '' : visible?.target.id ?? '');
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] },
    );
    if (hero) observer.observe(hero);
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (localStorage.getItem('theme')) return undefined;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const followSystem = (event) => {
      document.documentElement.classList.toggle('dark', event.matches);
      setDark(event.matches);
    };
    media.addEventListener('change', followSystem);
    return () => media.removeEventListener('change', followSystem);
  }, []);

  function toggleTheme() {
    const nextDark = !dark;
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    setDark(nextDark);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--paper)]/90 backdrop-blur">
      <nav className="mx-auto grid min-h-16 max-w-[1160px] grid-cols-[1fr_auto] items-center px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr]" aria-label="Navigasi utama">
        <div className="hidden items-center gap-6 md:col-start-2 md:flex">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined} className={`min-h-11 content-center text-sm font-medium transition-colors hover:text-[var(--lime-text)] dark:hover:text-[var(--signal)] ${activeSection === id ? 'text-[var(--ink)] underline decoration-[var(--signal)] decoration-2 underline-offset-8' : 'text-[var(--muted)]'}`}>
              {label}
            </a>
          ))}
        </div>
        <div className="col-start-2 flex items-center gap-1 justify-self-end md:col-start-3">
          <button type="button" onClick={toggleTheme} className="grid min-h-11 min-w-11 place-items-center rounded-xl text-[var(--ink)] outline-offset-2 hover:bg-[var(--line)]" aria-label={dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}>
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} className="grid min-h-11 min-w-11 place-items-center rounded-xl text-[var(--ink)] outline-offset-2 hover:bg-[var(--line)] md:hidden" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div id="mobile-menu" className="border-t border-[var(--line)] bg-[var(--paper)] px-5 py-3 md:hidden">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} aria-current={activeSection === id ? 'location' : undefined} className={`flex min-h-11 items-center rounded-xl px-3 font-medium hover:bg-[var(--line)] ${activeSection === id ? 'text-[var(--ink)]' : 'text-[var(--muted)]'}`}>
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
