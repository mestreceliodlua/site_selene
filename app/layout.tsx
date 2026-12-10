import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

const DESCRICAO =
  'Clínica Selene: atendimento integrativo desde 2023 em Guarulhos/SP, unindo reabilitação corporal, equilíbrio emocional e desenvolvimento pessoal.';

export const metadata: Metadata = {
  metadataBase: new URL('https://clinicaselene.com.br'),
  title: 'Clínica Selene — Terapias Integrativas em Guarulhos/SP',
  description: DESCRICAO,
  applicationName: 'Clínica Selene',
  authors: [{ name: 'Mestre Célio D\'Lua' }],
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: 'Clínica Selene',
    title: 'Clínica Selene — Terapias Integrativas em Guarulhos/SP',
    description: DESCRICAO,
    images: [
      {
        url: '/images/selene-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Clínica Selene — Terapias Integrativas em Guarulhos/SP',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Clínica Selene — Terapias Integrativas em Guarulhos/SP',
    description: DESCRICAO,
    images: ['/images/selene-og.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
