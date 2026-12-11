'use client';

import { REDES, SITE } from '../lib/site';

type Variante = 'escuro' | 'claro' | 'compacto';

interface RedesSociaisProps {
  variante?: Variante;
  className?: string;
  mostrarRotulos?: boolean;
}

function Icone({ chave }: { chave: (typeof REDES)[number]['chave'] }) {
  if (chave === 'instagram' || chave === 'instagramCtm') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (chave === 'threads') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M12.5 21c-4.4 0-7.5-3-7.5-9s3.1-9 7.6-9c3.6 0 6.2 1.9 7 5" />
        <path d="M8.6 14.4c0-1.9 1.6-3.1 3.9-3.1 3 0 4.9 1.4 4.9 3.5 0 1.7-1.4 2.9-3.5 2.9-2.6 0-4.4-1.6-4.4-4 0-2.7 2-4.6 5-4.6 2 0 3.7.7 4.8 2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3.5 9h17M3.5 15h17M12 3c2.4 2.5 2.4 15 0 18M12 3C9.6 5.5 9.6 18 12 21" />
    </svg>
  );
}

export default function RedesSociais({
  variante = 'escuro',
  className = '',
  mostrarRotulos = false,
}: RedesSociaisProps) {
  const base =
    variante === 'claro'
      ? 'text-[#4a3b5c] border-[#6B4C9A]/30 hover:border-[#6B4C9A] hover:text-[#3d2352] bg-white/70'
      : 'text-[#E8E0F0] border-[#D4AF37]/30 hover:border-[#D4AF37] hover:text-[#fcf6ba] bg-white/5';

  const tamanho = variante === 'compacto' ? 'w-9 h-9' : 'w-10 h-10';

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`.trim()}>
      {REDES.map((rede) => (
        <a
          key={rede.chave}
          href={rede.href}
          target="_blank"
          rel="noopener noreferrer me"
          aria-label={`${rede.rotulo} (abre em nova aba)`}
          title={rede.rotulo}
          className={`inline-flex items-center gap-2 rounded-full border transition-colors ${base} ${
            mostrarRotulos ? 'px-3 h-10' : `${tamanho} justify-center`
          }`}
        >
          <Icone chave={rede.chave} />
          {mostrarRotulos && <span className="text-xs font-semibold">{rede.detalhe}</span>}
        </a>
      ))}

      <a
        href={SITE.whatsappAgendar}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp (abre em nova aba)"
        title="Agendar pelo WhatsApp"
        className={`inline-flex items-center gap-2 rounded-full border border-green-500/40 bg-green-800/50 text-green-200 hover:bg-green-700 hover:text-white transition-colors ${
          mostrarRotulos ? 'px-3 h-10' : `${tamanho} justify-center`
        }`}
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2.001a9.9 9.9 0 0 0-8.4 15.16L2 22l4.96-1.6A9.9 9.9 0 1 0 12.04 2Zm5.7 14.06c-.24.68-1.4 1.3-1.94 1.35-.54.05-1.05.24-2.9-.6-2.23-1.01-3.63-3.4-3.74-3.55-.11-.16-.9-1.26-.9-2.4 0-1.14.6-1.7.81-1.93.21-.24.46-.3.62-.3.16 0 .32 0 .46.01.15.01.35-.06.55.42.2.48.7 1.7.76 1.82.06.12.1.26.02.42-.08.16-.16.26-.32.44-.16.18-.34.4-.24.57.1.17.62 1.03 1.35 1.67.92.82 1.7 1.09 1.9 1.21.2.12.32.1.44-.06.12-.16.5-.58.63-.78.13-.2.26-.16.44-.1.18.06 1.14.54 1.34.64.2.1.33.15.38.24.05.09.05.53-.19 1.21Z" />
        </svg>
        {mostrarRotulos && <span className="text-xs font-semibold">WhatsApp</span>}
      </a>
    </div>
  );
}
