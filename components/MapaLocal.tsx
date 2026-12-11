import { SITE } from '../lib/site';

interface MapaLocalProps {
  className?: string;
}

/**
 * Mapa estático do Google com o endereço da clínica.
 * Não usa chave de API: o modo `output=embed` funciona em iframe.
 */
export default function MapaLocal({ className = '' }: MapaLocalProps) {
  const { lat, lng } = SITE.mapaCoordenadas;

  return (
    <div className={`rounded-2xl overflow-hidden border-2 border-[#D4AF37]/40 bg-white shadow-lg ${className}`.trim()}>
      <iframe
        src={`https://www.google.com/maps?q=${lat},${lng}&z=17&output=embed`}
        title="Mapa com a localização da Clínica Selene no Parque Renato Maia, em Guarulhos"
        width="100%"
        height="320"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        style={{ border: 0, display: 'block' }}
        allowFullScreen
      />
      <div className="px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 bg-[#FAF7FD]">
        <p className="text-xs text-[#4a3b5c] text-center sm:text-left">{SITE.enderecoCompleto}</p>
        <a
          href={SITE.mapaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold text-[#6B4C9A] underline underline-offset-2 hover:text-[#3d2352]"
        >
          Abrir no Google Maps ↗
        </a>
      </div>
    </div>
  );
}
