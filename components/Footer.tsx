'use client'
import React from 'react'
import Link from 'next/link'
import { FaWhatsapp, FaInstagram, FaMapMarkerAlt, FaClock, FaEnvelope } from 'react-icons/fa'
import ContadorAcessos from './ContadorAcessos'
import { SITE } from '../lib/site'

export default function Footer() {
  return (
    <footer className="w-full bg-[#1A0D2E] text-[#e3dbe8] border-t border-[#d4af37]/30 py-10 px-4 relative z-40">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start text-center md:text-left">

        {/* Logo + tagline */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <div className="flex items-center gap-3">
            <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[#d4af37] flex-shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-selene-seal.svg"
                alt="Clínica Selene"
                width={56}
                height={56}
                className="w-full h-full object-cover"
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex' }}
              />
              {/* SVG fallback */}
              <span className="absolute inset-0 bg-[#3d2352] items-center justify-center" style={{ display: 'flex' }} aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="#D4AF37" strokeWidth="3" />
                  <path d="M 62 28 A 28 28 0 1 0 62 72 A 20 20 0 1 1 62 28 Z" fill="#D4AF37" opacity="0.9" />
                  <circle cx="30" cy="32" r="2.5" fill="#fcf6ba" />
                  <circle cx="72" cy="35" r="2"   fill="#fcf6ba" />
                  <circle cx="26" cy="62" r="1.8" fill="#fcf6ba" />
                </svg>
              </span>
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#fcf6ba]">Clínica Selene</h3>
              <p className="text-xs text-[#e3dbe8]/70">Terapias Integrativas</p>
            </div>
          </div>
          <p className="text-xs text-[#e3dbe8]/70 max-w-xs leading-relaxed">
            Massagem terapêutica, Shiatsu, Reflexologia, Terapia miofascial, Bambu terapia
            e Drenagem linfática no Parque Renato Maia, em Guarulhos/SP.
          </p>

          <a
            href={SITE.whatsappAgendar}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-800/60 border border-green-500/40 text-green-300 hover:bg-green-700 hover:text-white transition-all text-sm font-semibold"
          >
            <FaWhatsapp aria-hidden="true" />
            Agendar pelo WhatsApp
          </a>
        </div>

        {/* Contato e localização */}
        <div className="space-y-2 text-sm">
          <h4 className="font-serif text-[#d4af37] font-semibold text-base mb-3">Atendimento</h4>
          <p className="flex items-start justify-center md:justify-start gap-2">
            <FaMapMarkerAlt className="text-[#d4af37] flex-shrink-0 mt-1" aria-hidden="true" />
            <span><strong className="text-white">Local:</strong> {SITE.enderecoCompleto}</span>
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2">
            <FaWhatsapp className="text-green-400 flex-shrink-0" aria-hidden="true" />
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
              className="text-green-400 hover:text-green-300 transition font-semibold">
              {SITE.telefone}
            </a>
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2">
            <FaEnvelope className="text-[#fcf6ba]/70 flex-shrink-0" aria-hidden="true" />
            <a href={`mailto:${SITE.email}`}
              className="text-[#fcf6ba]/80 hover:text-[#fcf6ba] transition text-xs break-all">
              {SITE.email}
            </a>
          </p>
          <p className="flex items-start justify-center md:justify-start gap-2">
            <FaClock className="text-[#d4af37] flex-shrink-0 mt-1" aria-hidden="true" />
            <span className="text-xs text-[#e3dbe8]/70">{SITE.horarios}</span>
          </p>
        </div>

        {/* Redes sociais e links */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <span className="text-sm text-[#fcf6ba] font-medium">Siga a Clínica Selene</span>

          <div className="flex flex-col items-center md:items-end gap-2">
            <a
              href={SITE.redes.instagram}
              target="_blank"
              rel="noopener noreferrer me"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3d2352] border border-[#d4af37]/40 text-[#fcf6ba] hover:bg-[#d4af37] hover:text-[#1A0D2E] transition-all text-sm font-semibold"
            >
              <FaInstagram aria-hidden="true" />
              {SITE.redes.instagramUsuario}
            </a>
            <a
              href={SITE.redes.threads}
              target="_blank"
              rel="noopener noreferrer me"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#d4af37]/25 text-[#e3dbe8]/85 hover:border-[#d4af37] hover:text-[#fcf6ba] transition-all text-xs font-semibold"
            >
              Threads {SITE.redes.threadsUsuario}
            </a>
            <a
              href={SITE.redes.instagramCtm}
              target="_blank"
              rel="noopener noreferrer me"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#d4af37]/25 text-[#e3dbe8]/85 hover:border-[#d4af37] hover:text-[#fcf6ba] transition-all text-xs font-semibold"
            >
              <FaInstagram aria-hidden="true" />
              CTM {SITE.redes.instagramCtmUsuario}
            </a>
            <a
              href={SITE.redes.ctm}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#fcf6ba]/70 hover:text-[#fcf6ba] underline underline-offset-2 transition"
            >
              Treina com a gente? Conheça o CTM Cabapuã
            </a>
          </div>

          <nav aria-label="Links do rodapé" className="flex flex-wrap justify-center md:justify-end gap-x-4 gap-y-1 text-xs text-[#e3dbe8]/70">
            <Link href="/mobilidade" className="hover:text-[#fcf6ba] transition">Serviços</Link>
            <Link href="/corpo-mente" className="hover:text-[#fcf6ba] transition">Sobre</Link>
            <Link href="/neuroeval" className="hover:text-[#fcf6ba] transition">Avaliação Integrativa</Link>
            <Link href="/blog" className="hover:text-[#fcf6ba] transition">Blog</Link>
            <Link href="/contato" className="hover:text-[#fcf6ba] transition">Contato</Link>
          </nav>
        </div>
      </div>

      {/* Contador de acessos */}
      <div className="mt-6 flex justify-center">
        <ContadorAcessos className="text-[#e3dbe8]/60 text-center" />
      </div>

      {/* Copyright */}
      <div className="mt-8 pt-4 border-t border-white/10 text-center text-[10px] text-[#e3dbe8]/50">
        © {new Date().getFullYear()} Clínica Selene. Todos os direitos reservados.
      </div>
    </footer>
  )
}
