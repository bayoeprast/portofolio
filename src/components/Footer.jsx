import portfolio from '../data/portfolio.json';

const { profile } = portfolio;

const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-6 text-sm text-[var(--muted)]">
      <p>&copy; {currentYear} {profile.name}</p>
    </footer>
  );
}

export default Footer;
