'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { SITE } from '../lib/site';

/**
 * Botão flutuante de WhatsApp.
 * Aparece apenas no celular e somente depois que o topo da página sai de cena,
 * para não cobrir o botão principal do hero.
 */
export default function WhatsAppFlutuante() {
  const pathname = usePathname() || '/';
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > 420);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  // Nas telas de avaliação o foco é o preenchimento do formulário.
  if (pathname.startsWith('/neuroeval')) return null;

  return (
    <a
      href={SITE.whatsappAgendar}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar pelo WhatsApp (abre em nova aba)"
      tabIndex={visivel ? 0 : -1}
      aria-hidden={!visivel}
      className={`md:hidden fixed right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#128C4A] px-4 py-3 text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] ring-2 ring-[#D4AF37]/60 transition-all duration-300 active:scale-95 ${
        visivel ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-4'
      }`}
      style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2.001a9.9 9.9 0 0 0-8.4 15.16L2 22l4.96-1.6A9.9 9.9 0 1 0 12.04 2Zm5.7 14.06c-.24.68-1.4 1.3-1.94 1.35-.54.05-1.05.24-2.9-.6-2.23-1.01-3.63-3.4-3.74-3.55-.11-.16-.9-1.26-.9-2.4 0-1.14.6-1.7.81-1.93.21-.24.46-.3.62-.3.16 0 .32 0 .46.01.15.01.35-.06.55.42.2.48.7 1.7.76 1.82.06.12.1.26.02.42-.08.16-.16.26-.32.44-.16.18-.34.4-.24.57.1.17.62 1.03 1.35 1.67.92.82 1.7 1.09 1.9 1.21.2.12.32.1.44-.06.12-.16.5-.58.63-.78.13-.2.26-.16.44-.1.18.06 1.14.54 1.34.64.2.1.33.15.38.24.05.09.05.53-.19 1.21Z" />
      </svg>
      <span className="text-sm font-bold">Agendar</span>
    </a>
  );
}
