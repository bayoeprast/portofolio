import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';

function Lightbox({ certificate, onClose }) {
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!certificate) return undefined;
    previousFocusRef.current = document.activeElement;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-stone-950/80 p-4" role="dialog" aria-modal="true" aria-labelledby="certificate-title" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div ref={dialogRef} className="relative max-h-[calc(100vh-32px)] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6 dark:bg-[#181B21]">
        <button ref={closeButtonRef} type="button" onClick={onClose} className="absolute right-4 top-4 z-10 grid min-h-11 min-w-11 place-items-center rounded-full bg-white/95 text-stone-800 shadow-md hover:text-blue-600 dark:bg-stone-900 dark:text-stone-100" aria-label="Tutup lightbox">
          <X size={20} />
        </button>
        <img src={certificate.image} alt={`Sertifikat ${certificate.title}`} width="1200" height="850" loading="lazy" className="max-h-[60vh] w-full rounded-xl object-contain" />
        <h3 id="certificate-title" className="mt-5 text-xl font-bold text-stone-900 dark:text-stone-100">{certificate.title}</h3>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{certificate.issuer} - {certificate.date}</p>
        {certificate.credentialUrl && (
          <a href={certificate.credentialUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700">
            Lihat kredensial <ExternalLink size={18} />
          </a>
        )}
      </div>
    </div>
  );
}

export default Lightbox;
