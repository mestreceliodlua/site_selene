import type { Metadata } from 'next';

const DESCRICAO =
  'Fale com a Clínica Selene em Guarulhos/SP: Rua Mário de Jesus Rodrigues, 38 — Parque Renato Maia. WhatsApp (11) 91590-9002. Segunda a sexta, 09h às 19h; sábado, domingo e feriados sob agendamento.';

export const metadata: Metadata = {
  title: 'Contato & Agendamento | Clínica Selene',
  description: DESCRICAO,
  alternates: { canonical: '/contato' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/contato',
    siteName: 'Clínica Selene',
    title: 'Contato & Agendamento | Clínica Selene',
    description: DESCRICAO,
    images: [{ url: '/images/selene-og.jpg', width: 1200, height: 630, alt: 'Clínica Selene em Guarulhos/SP' }],
  },
};

export default function ContatoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
