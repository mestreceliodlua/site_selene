'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ContadorAcessos from '../../components/ContadorAcessos';

interface SiteShellProps {
  children: ReactNode;
}

export default function SiteShell({ children }: SiteShellProps) {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Início' },
    { href: '/corpo-mente', label: 'Corpo & Mente' },
    { href: '/neuroeval', label: 'Avaliação Integrativa' },
    { href: '/contato', label: 'Contato & Agendamento' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b-2" style={{ backgroundColor: '#0a0e27', borderColor: '#D4AF37' }}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" 
                   style={{ backgroundColor: '#2a153b', border: '2px solid #D4AF37' }}>
                <span className="text-2xl">🌙</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold" 
                    style={{ fontFamily: 'Playfair Display, serif', color: '#D4AF37' }}>
                  Clínica Selene
                </h1>
                <p className="text-xs" style={{ color: '#6B4C9A', fontFamily: 'Open Sans, sans-serif' }}>
                  TERAPIAS INTEGRATIVAS
                </p>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm font-semibold transition-all hover:scale-105"
                    style={{
                      fontFamily: 'Open Sans, sans-serif',
                      color: isActive ? '#D4AF37' : '#E8E0F0',
                      borderBottom: isActive ? '2px solid #D4AF37' : '2px solid transparent',
                      paddingBottom: '4px'
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <a
              href="https://wa.me/5511915909002"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-lg font-semibold text-sm transition-all hover:scale-105"
              style={{
                backgroundColor: '#D4AF37',
                color: '#0a0e27',
                fontFamily: 'Open Sans, sans-serif'
              }}
            >
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t-2 py-10" 
              style={{ backgroundColor: '#0a0e27', borderColor: '#D4AF37' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-3" 
                  style={{ fontFamily: 'Playfair Display, serif', color: '#D4AF37' }}>
                Clínica Selene
              </h3>
              <p className="text-sm mb-2" style={{ color: '#E8E0F0', fontFamily: 'Open Sans, sans-serif' }}>
                Terapias Integrativas
              </p>
              <p className="text-sm" style={{ color: '#6B4C9A', fontFamily: 'Open Sans, sans-serif' }}>
                Cuidando de quem você é, de dentro para fora.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3" 
                  style={{ fontFamily: 'Playfair Display, serif', color: '#D4AF37' }}>
                Contato
              </h3>
              <p className="text-sm mb-2" style={{ color: '#E8E0F0', fontFamily: 'Open Sans, sans-serif' }}>
                📍 Rua Mário de Jesus Rodrigues, 38 — Jardim Maia, Guarulhos/SP — CEP 07115-360
              </p>
              <p className="text-sm mb-2" style={{ color: '#E8E0F0', fontFamily: 'Open Sans, sans-serif' }}>
                ✉️ seleneclinicaterapeutica@gmail.com
              </p>
              <p className="text-xs mb-2" style={{ color: '#6B4C9A', fontFamily: 'Open Sans, sans-serif' }}>
                🕐 Seg a Sex: 09h00–19h00 · Sáb, Dom e feriados: sob agendamento
              </p>
              <a href="https://wa.me/5511915909002" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="text-sm hover:underline"
                 style={{ color: '#D4AF37', fontFamily: 'Open Sans, sans-serif' }}>
                📱 WhatsApp: (11) 91590-9002
              </a>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3" 
                  style={{ fontFamily: 'Playfair Display, serif', color: '#D4AF37' }}>
                Links Rápidos
              </h3>
              <div className="space-y-2">
              <Link href="/neuroeval"
                    className="block text-sm hover:underline"
                    style={{ color: '#E8E0F0', fontFamily: 'Open Sans, sans-serif' }}>
                Avaliação Integrativa
              </Link>
              <Link href="/contato"
                    className="block text-sm hover:underline"
                    style={{ color: '#E8E0F0', fontFamily: 'Open Sans, sans-serif' }}>
                Agendar Sessão
              </Link>
              </div>
            </div>
          </div>

          <div className="pb-4 flex justify-center">
            <ContadorAcessos className="text-[#6B4C9A] text-center" />
          </div>

          <div className="pt-6 border-t text-center" 
               style={{ borderColor: '#6B4C9A' }}>
            <p className="text-sm" style={{ color: '#6B4C9A', fontFamily: 'Open Sans, sans-serif' }}>
              © 2026 Clínica Selene Terapias. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
