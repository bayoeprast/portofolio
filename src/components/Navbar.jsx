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
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] },
    );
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
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAFAF9]/90 backdrop-blur dark:border-stone-800 dark:bg-[#0F1115]/90">
      <nav className="mx-auto flex min-h-16 max-w-[1100px] items-center justify-between px-5 sm:px-8" aria-label="Navigasi utama">
        <a href="#beranda" className="rounded text-lg font-bold text-stone-900 outline-offset-4 dark:text-stone-100" aria-label="Kembali ke beranda">
          NK<span className="text-blue-600">.</span>
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined} className={`min-h-11 content-center text-sm font-medium transition hover:text-blue-600 dark:hover:text-blue-400 ${activeSection === id ? 'text-blue-600 dark:text-blue-400' : 'text-stone-600 dark:text-stone-300'}`}>
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={toggleTheme} className="grid min-h-11 min-w-11 place-items-center rounded-full text-stone-700 outline-offset-2 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-800" aria-label={dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}>
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} className="grid min-h-11 min-w-11 place-items-center rounded-full text-stone-700 outline-offset-2 hover:bg-stone-100 md:hidden dark:text-stone-200 dark:hover:bg-stone-800" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div id="mobile-menu" className="border-t border-stone-200 bg-[#FAFAF9] px-5 py-3 md:hidden dark:border-stone-800 dark:bg-[#0F1115]">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} aria-current={activeSection === id ? 'location' : undefined} className={`flex min-h-11 items-center rounded-lg px-3 font-medium hover:bg-stone-100 dark:hover:bg-stone-800 ${activeSection === id ? 'text-blue-600 dark:text-blue-400' : 'text-stone-700 dark:text-stone-200'}`}>
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
