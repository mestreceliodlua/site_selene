/**
 * Fonte única de dados institucionais da Clínica Selene.
 * Qualquer alteração de telefone, endereço, horário ou rede social
 * deve ser feita aqui para manter o site consistente.
 */

export const SITE = {
  nome: 'Clínica Selene',
  url: 'https://clinicaselene.com.br',

  endereco: {
    rua: 'Rua Mário de Jesus Rodrigues, 38',
    bairro: 'Parque Renato Maia',
    cidade: 'Guarulhos',
    uf: 'SP',
    cep: '07115-360',
  },
  enderecoCompleto:
    'Rua Mário de Jesus Rodrigues, 38 — Parque Renato Maia, Guarulhos/SP — CEP 07115-360',
  enderecoResumido: 'Rua Mário de Jesus Rodrigues, 38 — Parque Renato Maia, Guarulhos/SP',
  mapaUrl:
    'https://www.google.com/maps/search/?api=1&query=-23.4501509,-46.5350572',
  mapaCoordenadas: { lat: -23.4501509, lng: -46.5350572 },

  telefone: '(11) 91590-9002',
  telefoneLink: 'tel:+5511915909002',
  whatsapp: 'https://wa.me/5511915909002',
  whatsappAgendar:
    'https://wa.me/5511915909002?text=Ol%C3%A1!%20Quero%20agendar%20uma%20sess%C3%A3o%20na%20Cl%C3%ADnica%20Selene',

  email: 'seleneclinicaterapeutica@gmail.com',

  horarios: 'Seg a Sex: 09h00–19h00 · Sáb, Dom e feriados: sob agendamento',
  horariosCurto: 'Seg a Sex, 09h às 19h · Sáb, Dom e feriados sob agendamento',

  googlePerfil: 'https://share.google/5WdyoSfBzDsdwfsFc',
  googleNota: '5,0 no Google (2 avaliações)',

  redes: {
    instagram: 'https://www.instagram.com/clinica_selene/',
    instagramUsuario: '@clinica_selene',
    threads: 'https://www.threads.com/@terapia.integrativa.movimento',
    threadsUsuario: '@terapia.integrativa.movimento',
    instagramCtm: 'https://www.instagram.com/ctcabapua/',
    instagramCtmUsuario: '@ctcabapua',
    ctm: 'https://cabapua.com.br',
  },
} as const;

export const REDES = [
  {
    chave: 'instagram',
    rotulo: 'Instagram da Clínica Selene',
    detalhe: SITE.redes.instagramUsuario,
    href: SITE.redes.instagram,
    cor: '#E1306C',
  },
  {
    chave: 'threads',
    rotulo: 'Threads da Clínica Selene',
    detalhe: SITE.redes.threadsUsuario,
    href: SITE.redes.threads,
    cor: '#E8E0F0',
  },
  {
    chave: 'instagramCtm',
    rotulo: 'Instagram do CTM Cabapuã',
    detalhe: SITE.redes.instagramCtmUsuario,
    href: SITE.redes.instagramCtm,
    cor: '#E1306C',
  },
  {
    chave: 'ctm',
    rotulo: 'Site do CTM Cabapuã',
    detalhe: 'cabapua.com.br',
    href: SITE.redes.ctm,
    cor: '#D4AF37',
  },
] as const;
