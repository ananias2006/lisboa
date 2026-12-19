import { ArrowRight } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../utils/booking';
import { SectionSilkWave } from './GoldWaves';

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-[#050403] pt-6 pb-20 sm:pb-24 lg:pb-28"
    >
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.04fr_1fr] lg:gap-16">
          {/* Left column: Gilmara Sena portrait in gold-rimmed rounded frame */}
          <div className="frame-gold overflow-hidden rounded-[24px] bg-[#0d0a07]">
            <img
              src={BRAND.portraitImage}
              alt="Gilmara Sena — Hair Stylist no Espaço Gilmara Sena em Lisboa"
              referrerPolicy="no-referrer"
              style={{ objectPosition: '50% 18%' }}
              className="aspect-[4/3.6] w-full object-cover"
            />
          </div>

          {/* Right column: Sobre Mim editorial narrative */}
          <div className="max-w-[520px]">
            <div className="mb-3 flex items-center gap-3.5">
              <span className="text-[0.68rem] font-normal tracking-[0.28em] text-[#e0c790] uppercase sm:text-[0.74rem]">
                Sobre Mim
              </span>
              <span
                aria-hidden="true"
                className="h-px w-12 bg-gradient-to-r from-[#d5b06c]/70 to-transparent"
              />
            </div>

            <h2 className="font-serif text-[clamp(2.35rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.01em] text-[#f9f4eb]">
              Gilmara <em className="gold-text font-serif italic font-normal pr-1">Sena</em>
            </h2>

            <p className="mt-5 text-[0.95rem] font-light leading-[1.72] text-[#dbd3c3] sm:text-[1rem]">
              À frente do Espaço Gilmara Sena, na Alameda em Lisboa, dedico cada atendimento a
              transformações personalizadas que unem sofisticação, naturalidade e harmonia. Com
              olhar apurado para Loiros de Luxo e Mega Hair Premium, cada detalhe é pensado para
              valorizar a beleza individual de cada cliente.
            </p>

            <p className="mt-4 font-serif text-[1.18rem] italic leading-snug text-[#ead09b]">
              “{BRAND.signaturePhrase}”
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-outline-btn inline-flex items-center gap-3 rounded-full px-7 py-3 text-[0.86rem] font-normal tracking-[0.02em] whitespace-nowrap"
              >
                <span>Conheça mais sobre meu trabalho</span>
                <ArrowRight className="h-4 w-4 text-[#e5c583]" strokeWidth={1.6} aria-hidden="true" />
              </a>

              <span className="text-[0.8rem] font-light tracking-[0.02em] text-[#c7bc9f]">
                Instagram {INSTAGRAM_HANDLE}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sweeping golden silk wave below Sobre Mim matching the reference carcass */}
      <div className="pointer-events-none relative -mb-16 mt-8 sm:-mb-20">
        <SectionSilkWave />
      </div>
    </section>
  );
}
