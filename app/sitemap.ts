import type { MetadataRoute } from 'next';

const BASE = 'https://clinicaselene.com.br';

interface Rota {
  caminho: string;
  prioridade: number;
  frequencia: 'weekly' | 'monthly' | 'yearly';
}

const ROTAS: Rota[] = [
  { caminho: '/', prioridade: 1.0, frequencia: 'weekly' },
  { caminho: '/corpo-mente', prioridade: 0.9, frequencia: 'monthly' },
  { caminho: '/mobilidade', prioridade: 0.9, frequencia: 'monthly' },
  { caminho: '/mente', prioridade: 0.9, frequencia: 'monthly' },
  { caminho: '/neuroeval', prioridade: 0.9, frequencia: 'monthly' },
  { caminho: '/mentoria', prioridade: 0.8, frequencia: 'monthly' },
  { caminho: '/contato', prioridade: 0.9, frequencia: 'monthly' },
  { caminho: '/agendamento', prioridade: 0.9, frequencia: 'monthly' },
  { caminho: '/blog', prioridade: 0.7, frequencia: 'weekly' },
  { caminho: '/mentiva', prioridade: 0.5, frequencia: 'yearly' },
  { caminho: '/politica-de-privacidade', prioridade: 0.3, frequencia: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const ultimaModificacao = new Date('2026-12-10T00:00:00-03:00');

  return ROTAS.map((rota) => ({
    url: `${BASE}${rota.caminho}`,
    lastModified: ultimaModificacao,
    changeFrequency: rota.frequencia,
    priority: rota.prioridade,
  }));
}
