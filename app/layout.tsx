import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

const DESCRICAO =
  'Clínica Selene, no Parque Renato Maia (Guarulhos/SP): massagem terapêutica, shiatsu, reflexologia, terapia miofascial, bambu terapia e drenagem linfática. Atendimento integrativo desde 2023.';

const TITULO = 'Clínica Selene | Massagem, Shiatsu e Reflexologia em Guarulhos';

const DADOS_ESTRUTURADOS = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'HealthAndBeautyBusiness'],
  '@id': 'https://clinicaselene.com.br/#clinica',
  name: 'Clínica Selene',
  alternateName: 'Clínica Selene Terapias Integrativas',
  description: DESCRICAO,
  url: 'https://clinicaselene.com.br',
  image: 'https://clinicaselene.com.br/images/selene-og.jpg',
  logo: 'https://clinicaselene.com.br/images/logo-selene-seal.svg',
  telephone: '+55-11-91590-9002',
  email: 'seleneclinicaterapeutica@gmail.com',
  priceRange: 'R$ 85 a R$ 150',
  currenciesAccepted: 'BRL',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rua Mário de Jesus Rodrigues, 38 - Parque Renato Maia',
    addressLocality: 'Guarulhos',
    addressRegion: 'SP',
    postalCode: '07115-360',
    addressCountry: 'BR',
  },
  areaServed: {
    '@type': 'City',
    name: 'Guarulhos',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '19:00',
    },
  ],
  sameAs: [
    'https://www.instagram.com/clinica_selene/',
    'https://www.threads.com/@terapia.integrativa.movimento',
    'https://www.instagram.com/ctcabapua/',
    'https://cabapua.com.br',
    'https://seleneterapeutica.blogspot.com',
  ],
  founder: {
    '@type': 'Person',
    name: "Mestre Célio D'Lua",
    alternateName: 'Roscelio Pereira Silva',
    jobTitle: 'Educador Físico e Terapeuta Integrativo',
  },
};

export const metadata: Metadata = {
  metadataBase: new URL('https://clinicaselene.com.br'),
  title: TITULO,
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
    title: TITULO,
    description: DESCRICAO,
    images: [
      {
        url: '/images/selene-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Clínica Selene — massagem, shiatsu e reflexologia no Parque Renato Maia, Guarulhos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITULO,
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
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(DADOS_ESTRUTURADOS) }}
        />
        {children}
      </body>
    </html>
  );
}
