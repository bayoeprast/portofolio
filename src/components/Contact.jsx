import { Globe, Mail, MessageCircle } from 'lucide-react';
import portfolio from '../data/portfolio.json';

const { profile } = portfolio;

function Contact() {
  return (
    <section id="kontak" className="page-section scroll-mt-20 py-10 sm:py-14">
      <div className="rounded-2xl bg-[#181B21] px-6 py-10 text-white sm:px-10">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-400">Kontak</p>
        <h2 className="mt-3 max-w-xl text-3xl font-bold">Mari bicarakan peluang atau proyek berikutnya.</h2>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700"><Mail size={18} /> Email saya</a>
          {profile.whatsapp && (
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-stone-600 px-5 py-3 font-semibold hover:border-stone-300"><MessageCircle size={18} /> WhatsApp</a>
          )}
          {profile.links.map((link) => (
            <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-stone-600 px-5 py-3 font-semibold hover:border-stone-300">
              <Globe size={18} />
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
