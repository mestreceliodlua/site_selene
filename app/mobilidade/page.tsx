import type { Metadata } from 'next'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { SITE } from '../../lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/mobilidade' },
  title: 'Massagem, Shiatsu e Reflexologia | Clínica Selene',
  description: 'Massagem terapêutica, Shiatsu, Reflexologia, Terapia miofascial, Bambu terapia, Drenagem linfática e outras terapias corporais no Parque Renato Maia, Guarulhos/SP. Agende pelo WhatsApp.',
}

const TERAPIAS = [
  {
    nome: 'Massoterapia',
    desc: 'Aplicação de técnicas manuais terapêuticas para relaxamento muscular, alívio de tensões e recuperação corporal.',
    beneficios: ['Reduz dores e rigidez muscular', 'Melhora a circulação local', 'Diminui o estresse físico', 'Acelera a recuperação após treinos ou rotinas intensas'],
  },
  {
    nome: 'Shiatsu',
    desc: 'Técnica oriental de pressão com dedos, palmas e alongamentos ao longo dos meridianos e pontos de tensão do corpo.',
    beneficios: ['Alivia rigidez muscular', 'Reduz estresse e fadiga', 'Melhora a circulação', 'Promove relaxamento profundo'],
  },
  {
    nome: 'Quiropraxia',
    desc: 'Ajustes articulares e manobras focadas no alinhamento biomecânico, na mobilidade articular e na função neuromuscular.',
    beneficios: ['Melhora a amplitude de movimento', 'Reduz sobrecargas posturais', 'Alivia desconfortos na coluna e articulações'],
  },
  {
    nome: 'Reflexologia',
    desc: 'Estimulação de pontos reflexos (especialmente nos pés e mãos) associados a sistemas e órgãos do corpo.',
    beneficios: ['Favorece o relaxamento profundo', 'Alivia tensões acumuladas', 'Estimula a circulação', 'Auxilia no equilíbrio geral do organismo'],
  },
  {
    nome: 'Drenagem Linfática',
    desc: 'Manobras rítmicas, suaves e direcionadas para estimular o sistema linfático e a eliminação de líquidos retidos.',
    beneficios: ['Diminui inchaços e sensação de peso corporal', 'Melhora a circulação periférica', 'Favorece a recuperação pós-esforço ou pós-procedimento'],
  },
  {
    nome: 'Liberação Miofascial',
    desc: 'Técnica manual que libera restrições no tecido conjuntivo para restaurar mobilidade e reduzir dor.',
    beneficios: ['Aumento de mobilidade', 'Redução de dor crônica', 'Melhora do desempenho físico'],
  },
  {
    nome: 'Bambu Terapia',
    desc: 'Massagem com bastões de bambu aquecidos, que deslizam sobre a musculatura aplicando pressão constante e profunda.',
    beneficios: ['Relaxamento profundo da musculatura', 'Alívio de tensões acumuladas', 'Sensação de leveza após a sessão'],
  },
  {
    nome: 'Reiki',
    desc: 'Prática energética de imposição de mãos que favorece relaxamento profundo e sensação de equilíbrio.',
    beneficios: ['Equilíbrio energético', 'Redução de ansiedade', 'Bem-estar geral'],
  },
  {
    nome: 'Yoga',
    desc: 'Prática integrativa que combina posturas corporais, controle respiratório e atenção plena adaptados à condição do praticante.',
    beneficios: ['Aumenta mobilidade, flexibilidade e estabilidade corporal', 'Reduz a ansiedade', 'Melhora o foco e o equilíbrio emocional'],
  },
  {
    nome: 'Abordagem Integrada',
    desc: 'Avaliação individualizada com aplicação combinada de diferentes técnicas (corporais, energéticas, movimento e mentoria) de acordo com o quadro e a evolução de cada cliente.',
    beneficios: ['Personalização real do atendimento', 'Resposta mais completa para dores ou sobrecargas multifatoriais', 'Plano ajustado fase a fase'],
  },
]

export default function MobilidadePage() {
  return (
    <div className="min-h-screen bg-selene-gradient flex flex-col">
      <Header tituloPagina="Terapias Corporais" variante="escuro" />

      <main className="flex-grow container mx-auto px-6 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <p className="text-[#3d2352] text-sm font-semibold tracking-widest uppercase mb-3">
            Clínica Selene
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-[#2a153b] mb-4">
            Terapias Corporais
          </h1>
          <p className="text-[#4a3b5c] max-w-2xl mx-auto leading-relaxed">
            Terapias corporais que liberam tensões, favorecem o equilíbrio e devolvem vitalidade ao seu corpo.
            Consulte disponibilidade e valores pelo WhatsApp.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {TERAPIAS.map((t) => (
            <div key={t.nome} className="glass-card rounded-2xl p-6 flex flex-col md:flex-row gap-6">
              {/* Ícone SVG de orquídea estilizada */}
              <div className="flex-shrink-0 w-full md:w-24 h-24 rounded-xl bg-[#6B4C9A]/15 flex items-center justify-center border border-[#d4af37]/30">
                <svg className="w-10 h-10 text-[#6B4C9A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M12 21c0 0-6-4-6-9a6 6 0 0 1 12 0c0 5-6 9-6 9z" />
                  <path d="M12 12c-2-2-4-2-5-1M12 12c2-2 4-2 5-1M12 12c0-3 1-5 2-6M12 12c0-3-1-5-2-6" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-serif font-bold text-[#2a153b] mb-2">{t.nome}</h2>
                <p className="text-[#4a3b5c] text-sm leading-relaxed mb-3">{t.desc}</p>
                <ul className="flex flex-wrap gap-2">
                  {t.beneficios.map((b) => (
                    <li
                      key={b}
                      className="text-xs bg-[#6B4C9A]/15 text-[#2a153b] px-3 py-1 rounded-full font-medium border border-[#d4af37]/30"
                    >
                      {b}
                    </li>
                  ))}
                </ul>

                <a
                  href={SITE.whatsappAgendar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold text-[#2a153b] shadow-sm hover:shadow-md transition-all"
                  style={{ background: 'linear-gradient(135deg, #bf953f 0%, #fcf6ba 40%, #b38728 100%)' }}
                >
                  💬 Agendar pelo WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href={SITE.whatsappAgendar} target="_blank" rel="noopener noreferrer" className="btn-gold text-base px-10 py-3 rounded-full">
            💬 Agendar pelo WhatsApp
          </a>
          <p className="mt-3 text-xs text-[#4a3b5c]/80">
            {SITE.enderecoResumido} — {SITE.telefone}
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
