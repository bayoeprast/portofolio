import { ArrowUp } from 'lucide-react';
import portfolio from '../data/portfolio.json';

const { profile } = portfolio;

const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className="border-t border-stone-200 py-6 dark:border-stone-800">
      <div className="flex items-center justify-between gap-4 text-sm text-stone-500 dark:text-stone-400">
        <p>&copy; {currentYear} {profile.name}</p>
        <a href="#beranda" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-stone-300 text-stone-700 hover:border-blue-600 hover:text-blue-600 dark:border-stone-700 dark:text-stone-300" aria-label="Kembali ke atas">
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
