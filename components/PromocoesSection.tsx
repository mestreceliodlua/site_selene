import Link from 'next/link'

const COMBOS = [
  { nome: 'Plano Equilíbrio',  sessoes: 2, total: 180, cada: 90, economia: 20,  destaque: false },
  { nome: 'Plano Vitalidade',  sessoes: 4, total: 340, cada: 85, economia: 60,  destaque: true  },
  { nome: 'Plano Renovação',   sessoes: 8, total: 640, cada: 80, economia: 160, destaque: false },
]

export function PromocoesSection() {
  return (
    <section
      id="promocoes"
      aria-labelledby="promo-heading"
      className="py-16 px-4"
      style={{ background: 'linear-gradient(180deg, #1A0D2E 0%, #2a153b 50%, #1A0D2E 100%)' }}
    >
      <div className="max-w-3xl mx-auto rounded-3xl border border-[#d4af37]/40 p-6 md:p-10 shadow-2xl relative overflow-hidden"
        style={{ background: 'rgba(42,21,59,0.85)', backdropFilter: 'blur(16px)' }}>

        {/* Subtle gold glow top-right */}
        <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)' }}
          aria-hidden="true" />

        {/* Header */}
        <div className="text-center mb-8 relative z-10">
          <p className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold mb-2">
            ✨ Promoção Especial para Novos Clientes ✨
          </p>
          <h2 id="promo-heading" className="text-2xl md:text-4xl font-serif text-[#fcf6ba] mb-3">
            Investimento em Você
          </h2>
          <div className="w-24 h-1 mx-auto rounded-full"
            style={{ background: 'linear-gradient(90deg, #bf953f, #fcf6ba, #aa771c)' }} />
        </div>

        {/* Sessão Única */}
        <div className="relative z-10 rounded-2xl border border-[#d4af37]/40 p-6 text-center mb-6"
          style={{ background: 'rgba(26,12,38,0.70)' }}>
          <h3 className="text-base md:text-lg font-serif text-[#fcf6ba] font-bold uppercase mb-1">
            Sessão Única &mdash; 50 min
          </h3>
          <p className="text-3xl md:text-4xl font-extrabold text-[#d4af37] my-2">
            R$&nbsp;100,00
            <span className="ml-2 text-sm font-normal text-[#e3dbe8]/50 line-through align-middle">
              R$&nbsp;150,00
            </span>
          </p>
          <p className="text-xs md:text-sm text-[#e3dbe8]/80 leading-relaxed">
            Massoterapia &bull; Drenagem Linfática &bull; Shiatsu com Quiropraxia &bull; Reiki
          </p>
        </div>

        {/* Combos */}
        <div className="relative z-10 mb-6">
          <h3 className="text-center font-serif text-[#fcf6ba] text-base font-semibold mb-1">
            Pacotes Promocionais
          </h3>
          <p className="text-center text-xs text-[#e3dbe8]/60 mb-4">
            Desconto progressivo sobre o valor avulso de R$&nbsp;100,00
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {COMBOS.map(({ nome, sessoes, total, cada, economia, destaque }) => (
              <div key={nome}
                className={`relative rounded-xl border p-4 text-center transition-all hover:-translate-y-0.5 ${
                  destaque
                    ? 'border-[#d4af37] shadow-lg shadow-[#d4af37]/10'
                    : 'border-[#d4af37]/25 hover:border-[#d4af37]/60'
                }`}
                style={{ background: 'rgba(26,12,38,0.50)' }}>
                {destaque && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wide text-[#2a153b] whitespace-nowrap"
                    style={{ background: 'linear-gradient(135deg, #bf953f, #fcf6ba)' }}>
                    Mais vendido
                  </span>
                )}
                <p className="font-bold text-[#fcf6ba] text-sm">{nome}</p>
                <p className="text-xs text-[#e3dbe8]/60 mb-2">({sessoes} Sessões)</p>
                <p className="text-xl font-extrabold text-[#d4af37]">
                  R$&nbsp;{total.toLocaleString('pt-BR')},00
                </p>
                <p className="text-[11px] text-[#e3dbe8]/55 mt-1">
                  R$&nbsp;{cada},00 por sessão
                </p>
                <p className="text-[11px] text-[#22c55e] mt-1">
                  Economia de R$&nbsp;{economia},00
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* T.I.M. */}
        <div className="relative z-10 rounded-2xl border border-[#d4af37]/40 p-5 text-center mb-8"
          style={{ background: 'rgba(26,12,38,0.70)' }}>
          <h3 className="text-base font-serif text-[#fcf6ba] font-bold mb-0.5">
            T.I.M. — Terapia Integrativa do Movimento
          </h3>
          <p className="text-xs text-[#fcf6ba]/80 font-semibold mb-2">
            (Atendimento &amp; Mentoria)
          </p>
          <p className="text-xs text-[#e3dbe8]/60 mb-2">
            Sessão de 50 min com Mestre Célio D&apos;Lua
          </p>
          <p className="text-3xl font-extrabold text-[#d4af37]">R$&nbsp;100,00</p>
          <p className="text-xs text-[#e3dbe8]/70 mt-2 leading-relaxed">
            Psicanálise &bull; T.C.C. &bull; Hipnose Clínica &bull; mentoria prática para vida, trabalho e relacionamentos
          </p>
        </div>

        {/* Disclaimer */}
        <p className="relative z-10 text-center text-[10px] text-[#e3dbe8]/50 mb-4">
          * Valores promocionais para novos clientes. Consulte disponibilidade de agenda.
        </p>

        {/* CTA */}
        <div className="relative z-10 text-center mb-6">
          <Link
            href="/contato"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-[#2a153b] shadow-lg hover:shadow-xl transition-all hover:scale-105 text-sm"
            style={{ background: 'linear-gradient(135deg, #bf953f 0%, #fcf6ba 50%, #b38728 100%)' }}
          >
            ✨ Agendar Agora
          </Link>
        </div>

        {/* Footer bar */}
        <div className="relative z-10 pt-4 border-t border-[#d4af37]/20 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-[#e3dbe8]/70 text-center">
          <span>📍 <strong className="text-white">Local:</strong> Rua Mário de Jesus Rodrigues, 38 — Jardim Maia, Guarulhos/SP — CEP 07115-360</span>
          <span>✨ <strong className="text-white">Siga-nos:</strong> @ClinicaSelene</span>
        </div>
      </div>
    </section>
  )
}
