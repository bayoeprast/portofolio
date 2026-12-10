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
    <div className="fixed inset-0 z-50 grid place-items-center bg-[var(--ink)]/80 p-4" role="dialog" aria-modal="true" aria-labelledby="certificate-title" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div ref={dialogRef} className="relative max-h-[calc(100vh-32px)] w-full max-w-3xl overflow-auto rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-6">
        <button ref={closeButtonRef} type="button" onClick={onClose} className="absolute right-4 top-4 z-10 grid min-h-11 min-w-11 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--line)]" aria-label="Tutup lightbox">
          <X size={20} />
        </button>
        <img src={certificate.image} alt={`Sertifikat ${certificate.title}`} width="1200" height="850" loading="lazy" className="max-h-[60vh] w-full rounded-xl bg-[var(--line)] object-contain" />
        <h3 id="certificate-title" className="mt-5 text-xl font-semibold tracking-[-0.02em] text-[var(--ink)]">{certificate.title}</h3>
        <p className="mt-1 text-sm text-[var(--muted)]">{certificate.issuer}, {certificate.date}</p>
        {certificate.credentialUrl && (
          <a href={certificate.credentialUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--ink)] px-4 py-2.5 font-medium text-[var(--paper)] hover:bg-[var(--signal)] hover:text-[var(--ink)]">
            Lihat kredensial <ExternalLink size={18} />
          </a>
        )}
      </div>
    </div>
  );
}

export default Lightbox;
