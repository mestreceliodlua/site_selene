import type { Metadata } from 'next';

const DESCRICAO =
  'Agende sua sessão na Clínica Selene, em Guarulhos/SP. Atendimento de segunda a sexta, das 09h às 19h, e aos sábados, domingos e feriados sob agendamento.';

export const metadata: Metadata = {
  title: 'Agendamento | Clínica Selene',
  description: DESCRICAO,
  alternates: { canonical: '/agendamento' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/agendamento',
    siteName: 'Clínica Selene',
    title: 'Agendamento | Clínica Selene',
    description: DESCRICAO,
    images: [{ url: '/images/selene-og.jpg', width: 1200, height: 630, alt: 'Clínica Selene em Guarulhos/SP' }],
  },
};

export default function AgendamentoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
