import type { Metadata } from 'next';

const DESCRICAO =
  'Avaliação Integrativa da Clínica Selene: perfil inicial, histórico corporal e emocional e mapeamento personalizado conduzido por Mestre Célio D\'Lua.';

export const metadata: Metadata = {
  title: 'Avaliação Integrativa | Clínica Selene',
  description: DESCRICAO,
  alternates: { canonical: '/neuroeval' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/neuroeval',
    siteName: 'Clínica Selene',
    title: 'Avaliação Integrativa | Clínica Selene',
    description: DESCRICAO,
    images: [{ url: '/images/selene-og.jpg', width: 1200, height: 630, alt: 'Avaliação Integrativa da Clínica Selene' }],
  },
};

export default function NeuroevalLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
