import type { Metadata } from 'next';

const TITULO = 'Avaliação NeuroEval | Clínica Selene';

const DESCRICAO =
  'Avaliação NeuroEval da Clínica Selene: avaliação integrativa com perfil inicial, histórico corporal e emocional e mapeamento personalizado conduzido por Mestre Célio D\'Lua.';

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: '/neuroeval' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/neuroeval',
    siteName: 'Clínica Selene',
    title: TITULO,
    description: DESCRICAO,
    images: [{ url: '/images/selene-og.jpg', width: 1200, height: 630, alt: 'Avaliação NeuroEval da Clínica Selene' }],
  },
};

export default function NeuroevalLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
