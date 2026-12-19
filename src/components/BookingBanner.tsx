import { Calendar } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/booking';

export function BookingBanner() {
  const bannerWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Estou pronta para transformar meu cabelo. Gostaria de agendar meu horário no Espaço Gilmara Sena.'
  );

  return (
    <section
      id="contato"
      className="relative overflow-hidden border-y border-[#d5b06c]/24 bg-[#0b0805]"
    >
      {/* Sweeping champagne-gold silk ribbons matching the carcass banner */}
      <svg
        viewBox="0 0 1440 180"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="banner-ribbon-a" x1="0" y1="0" x2="1440" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d9b46e" stopOpacity="0.65" />
            <stop offset="35%" stopColor="#b0873c" stopOpacity="0.18" />
            <stop offset="72%" stopColor="#edd299" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#f5e3b8" stopOpacity="0.88" />
          </linearGradient>
          <radialGradient id="banner-glow" cx="76%" cy="50%" r="42%">
            <stop offset="0%" stopColor="#d5b06c" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#050403" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="180" fill="url(#banner-glow)" />
        <path
          d="M-20 12C240 128 540 174 880 122C1160 79 1330 28 1460 18"
          stroke="url(#banner-ribbon-a)"
          strokeWidth="2.2"
        />
        <path
          d="M-20 34C260 144 580 182 910 132C1190 90 1345 44 1460 36"
          stroke="url(#banner-ribbon-a)"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
        <path
          d="M-20 164C280 112 620 48 990 116C1210 156 1355 152 1460 116"
          stroke="url(#banner-ribbon-a)"
          strokeWidth="1.2"
          strokeOpacity="0.4"
        />
      </svg>

      <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-7 px-5 py-12 sm:flex-row sm:items-center sm:px-8 sm:py-14 lg:px-12">
        <div className="max-w-[600px]">
          <h2 className="font-serif text-[clamp(1.9rem,3.3vw,2.65rem)] font-medium leading-[1.12] text-[#f9f4eb]">
            Pronta para transformar seu cabelo?
          </h2>
          <p className="mt-2 text-[0.94rem] font-light leading-relaxed text-[#d7cebc] sm:text-[1rem]">
            Descubra sua próxima transformação na Alameda, Lisboa. Marque seu horário pelo WhatsApp.
          </p>
        </div>

        <a
          href={bannerWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="gold-btn inline-flex items-center gap-3 rounded-full px-8 py-4 text-[0.92rem] font-medium tracking-[0.015em] whitespace-nowrap shrink-0"
        >
          <Calendar className="h-4 w-4 text-[#1c150c]" strokeWidth={1.8} aria-hidden="true" />
          <span>Agendar meu horário</span>
        </a>
      </div>
    </section>
  );
}
