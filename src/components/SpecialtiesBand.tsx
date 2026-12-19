import { ArrowRight } from 'lucide-react';
import { SPECIALTY_PILLARS } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/booking';

const PILLAR_MEDIA: Record<string, { src: string; alt: string; objectPosition: string; scale?: boolean }[]> = {
  'loiros-luxo': [
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_18.28.58__2__787df5e9.jpeg',
      alt: 'Loiro de Mel longo com ondas suaves',
      objectPosition: '50% 30%',
    },
  ],
  'mega-hair-premium': [
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_18.28.59__1__67338f10.jpeg',
      alt: 'Tons loiros de Mega Hair Premium',
      objectPosition: '50% 44%',
      scale: true,
    },
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_18.28.59__2__77720fa4.jpeg',
      alt: 'Tons castanhos iluminados de Mega Hair Premium',
      objectPosition: '50% 52%',
      scale: true,
    },
  ],
  'outros-servicos': [
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_18.28.58__1__518d6597.jpeg',
      alt: 'Unhas em gel pretas com detalhe prateado',
      objectPosition: '50% 50%',
    },
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_18.28.59_b645b90e.jpeg',
      alt: 'Unhas em gel vermelhas com nail art',
      objectPosition: '50% 50%',
    },
  ],
};

export function SpecialtiesBand() {
  return (
    <section
      id="especialidades"
      className="relative overflow-hidden bg-[#050403] pt-4 pb-20 sm:pb-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="text-center">
          <div className="mb-2.5 flex items-center justify-center gap-3.5">
            <span
              aria-hidden="true"
              className="h-px w-10 bg-gradient-to-l from-[#d5b06c]/65 to-transparent"
            />
            <span className="text-[0.68rem] font-normal tracking-[0.28em] text-[#e0c790] uppercase sm:text-[0.74rem]">
              Especialidades
            </span>
            <span
              aria-hidden="true"
              className="h-px w-10 bg-gradient-to-r from-[#d5b06c]/65 to-transparent"
            />
          </div>

          <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.01em] text-[#f9f4eb]">
            O que define nosso espaço
          </h2>
        </div>

        {/* 3-column luxury showcase cards with generous photo headers */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {SPECIALTY_PILLARS.map((pillar) => {
            const media = PILLAR_MEDIA[pillar.id] ?? [];
            return (
              <article
                key={pillar.id}
                className="card-luxury flex h-full flex-col overflow-hidden rounded-[18px]"
              >
                {media.length > 0 && (
                  <div
                    className={`grid aspect-[4/3.1] w-full overflow-hidden border-b border-[#d5b06c]/18 bg-[#0b0907] ${
                      media.length > 1 ? 'grid-cols-2 gap-px bg-[#d5b06c]/20' : 'grid-cols-1'
                    }`}
                  >
                    {media.map((photo) => (
                      <div key={photo.src} className="h-full w-full overflow-hidden bg-[#0b0907]">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          referrerPolicy="no-referrer"
                          style={{ objectPosition: photo.objectPosition }}
                          className={`h-full w-full object-cover transition-transform duration-500 hover:scale-105 ${
                            photo.scale ? 'scale-[1.14] origin-bottom' : ''
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-[0.68rem] font-normal tracking-[0.24em] text-[#d9b46e] uppercase">
                      {pillar.kicker}
                    </p>

                    <h3 className="mt-2 font-serif text-[1.68rem] font-medium leading-tight text-[#f9f1df]">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 text-[0.9rem] font-light leading-[1.65] text-[#d2c9b8]">
                      {pillar.description}
                    </p>

                    <div className="mt-4 space-y-1 text-[0.78rem] font-normal tracking-[0.02em] text-[#e2c791]/90">
                      {pillar.details.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#d5b06c]/14 pt-4">
                    <a
                      href={buildWhatsAppUrl(pillar.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[0.83rem] font-medium text-[#f0d7a1] transition-colors hover:text-white"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
