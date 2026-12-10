import type { Metadata } from 'next';

const DESCRICAO =
  'Mentoria integrativa da Clínica Selene: psicanálise, T.C.C., hipnose clínica e mentoria prática para vida, trabalho e relacionamentos, com Mestre Célio D\'Lua.';

export const metadata: Metadata = {
  title: 'Mentoria | Clínica Selene',
  description: DESCRICAO,
  alternates: { canonical: '/mentoria' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/mentoria',
    siteName: 'Clínica Selene',
    title: 'Mentoria | Clínica Selene',
    description: DESCRICAO,
    images: [{ url: '/images/selene-og.jpg', width: 1200, height: 630, alt: 'Mentoria da Clínica Selene' }],
  },
};

export default function MentoriaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
