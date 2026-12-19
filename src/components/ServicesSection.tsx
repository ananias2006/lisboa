import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND, SERVICES } from '../data/siteData';
import { buildWhatsAppUrl, getServiceById } from '../utils/booking';
import { ServiceGlyph } from './ServiceIcons';

export function ServicesSection() {
  const [selectedId, setSelectedId] = useState<string>(SERVICES[0].id);
  const activeService = getServiceById(SERVICES, selectedId) ?? SERVICES[0];

  return (
    <section
      id="servicos"
      className="relative overflow-hidden bg-[#050403] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle warm ambient light matching the carcass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[360px] w-[520px] rounded-full opacity-[0.09] blur-3xl"
        style={{ background: 'radial-gradient(circle, #d5b06c 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.22fr_0.92fr] lg:gap-16">
          {/* Left column: Kicker, Heading, Subtitle, 5-icon strip */}
          <div>
            <div className="mb-3 flex items-center gap-3.5">
              <span className="text-[0.68rem] font-normal tracking-[0.28em] text-[#e0c790] uppercase sm:text-[0.74rem]">
                Nossos Serviços
              </span>
              <span
                aria-hidden="true"
                className="h-px w-12 bg-gradient-to-r from-[#d5b06c]/70 to-transparent"
              />
            </div>

            <h2
              className="font-serif text-[clamp(2.25rem,3.9vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.01em] text-[#f9f4eb]"
              style={{ textWrap: 'balance' }}
            >
              Beleza completa para você
            </h2>

            <p className="mt-3 max-w-[540px] text-[0.95rem] font-light leading-relaxed text-[#cfc6b4] sm:text-[1rem]">
              {BRAND.signaturePhrase}
            </p>

            {/* 5-icon service selector bar matching the exact carcass layout */}
            <div
              role="tablist"
              aria-label="Especialidades e serviços"
              className="mt-10 grid grid-cols-2 gap-y-6 sm:grid-cols-5 sm:gap-y-0"
            >
              {SERVICES.map((service, idx) => {
                const isSelected = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`panel-${service.id}`}
                    id={`tab-${service.id}`}
                    onClick={() => setSelectedId(service.id)}
                    className={`group flex flex-col items-center justify-start px-2.5 py-2 text-center transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e8cfa0] rounded-md ${
                      idx > 0 ? 'sm:border-l sm:border-[#d5b06c]/22' : ''
                    } ${isSelected ? 'opacity-100' : 'opacity-72 hover:opacity-100'}`}
                  >
                    <span
                      className={`mb-3 flex h-12 w-12 items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                        isSelected ? 'scale-105' : ''
                      }`}
                    >
                      <ServiceGlyph type={service.icon} className="h-9 w-9" />
                    </span>
                    <span
                      className={`text-[0.78rem] font-normal leading-snug tracking-[0.01em] transition-colors sm:text-[0.8rem] ${
                        isSelected ? 'text-[#f2dba6]' : 'text-[#e5dccb]'
                      }`}
                    >
                      {service.shortLabel}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-[1.5px] w-7 transition-opacity ${
                        isSelected
                          ? 'bg-gradient-to-r from-transparent via-[#e2c280] to-transparent opacity-100'
                          : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Subtle inline detail panel for the selected service */}
            <div
              role="tabpanel"
              id={`panel-${activeService.id}`}
              aria-labelledby={`tab-${activeService.id}`}
              className="mt-6 border-t border-[#d5b06c]/18 pt-5"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-[490px]">
                  <h3 className="font-serif text-[1.45rem] font-medium text-[#f5e7c7]">
                    {activeService.title}
                  </h3>
                  <p className="mt-1.5 text-[0.88rem] font-light leading-relaxed text-[#cfc6b4]">
                    {activeService.description}
                  </p>
                  <p className="mt-3 text-[0.8rem] font-normal tracking-[0.02em] text-[#e0c790]/90">
                    {activeService.highlights.join('  ·  ')}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(activeService.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[0.84rem] font-medium text-[#f0d7a1] whitespace-nowrap shrink-0 transition-colors hover:text-white"
                >
                  <span>Marque seu horário</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Salon interior photograph in gold-rimmed rounded frame */}
          <div className="relative">
            <div className="frame-gold overflow-hidden rounded-[22px] bg-[#0d0a07]">
              <img
                src={BRAND.salonImage}
                alt="Interior sofisticado do Espaço Gilmara Sena em tons de preto e dourado"
                referrerPolicy="no-referrer"
                className="aspect-[16/10.8] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
