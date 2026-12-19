import { MapPin, Phone } from 'lucide-react';
import { BRAND } from '../data/siteData';
import {
  buildWhatsAppUrl,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../utils/booking';
import { BrandMark } from './BrandMark';
import { InstagramIcon, WhatsAppIcon } from './ServiceIcons';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de falar com a equipe do Espaço Gilmara Sena em Lisboa.'
  );

  return (
    <footer className="bg-[#050403] py-10 sm:py-12">
      <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-8 px-5 sm:px-8 md:flex-row lg:px-12">
        {/* Left: Brand signature */}
        <a
          href="#inicio"
          aria-label="Voltar ao início — Espaço Gilmara Sena"
          className="focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e8cfa0] rounded-sm"
        >
          <BrandMark size="footer" />
        </a>

        {/* Center: Circular gold social links matching carcass */}
        <div className="flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d5b06c]/48 text-[#e8ca8c] transition-colors hover:border-[#f3dfb3] hover:bg-[#d5b06c]/14 hover:text-white"
            >
              <InstagramIcon className="h-[1.05rem] w-[1.05rem]" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${WHATSAPP_DISPLAY}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d5b06c]/48 text-[#e8ca8c] transition-colors hover:border-[#f3dfb3] hover:bg-[#d5b06c]/14 hover:text-white"
            >
              <WhatsAppIcon className="h-[1.05rem] w-[1.05rem]" />
            </a>

            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              aria-label={`Telefone ${WHATSAPP_DISPLAY}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d5b06c]/48 text-[#e8ca8c] transition-colors hover:border-[#f3dfb3] hover:bg-[#d5b06c]/14 hover:text-white"
            >
              <Phone className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            </a>
          </div>
          <span className="text-[0.74rem] font-light tracking-[0.04em] text-[#b9ae97]">
            {INSTAGRAM_HANDLE} · {WHATSAPP_DISPLAY}
          </span>
        </div>

        {/* Right: Location & appointment note */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[0.83rem] font-light text-[#e3dac7] md:justify-end">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-[#d5b06c]" strokeWidth={1.7} aria-hidden="true" />
            <span>{BRAND.location}</span>
          </span>
          <span aria-hidden="true" className="hidden h-4 w-px bg-[#d5b06c]/35 sm:inline-block" />
          <span className="text-[#c9bfab]">{BRAND.appointmentNote}</span>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-[1360px] border-t border-[#d5b06c]/12 px-5 pt-5 text-center text-[0.72rem] font-light tracking-[0.04em] text-[#8f8572] sm:px-8 lg:px-12">
        © {new Date().getFullYear()} {BRAND.name} — {BRAND.specialty}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
