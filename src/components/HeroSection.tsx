import { ArrowRight, Calendar } from 'lucide-react';
import { BRAND, HERO_FEATURES } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/booking';
import { HeroBottomWave, HeroTopArc } from './GoldWaves';
import { ServiceGlyph } from './ServiceIcons';

export function HeroSection() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Vi o site do Espaço Gilmara Sena e gostaria de agendar minha transformação em Lisboa.'
  );

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#050403] pt-24 pb-20 sm:min-h-[760px] lg:min-h-[820px] lg:pt-28 lg:pb-24"
    >
      {/* Background Hero Video (Autoplay, Loop, Muted, No Controls, object-cover) */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#050403]">
        <video
          src={BRAND.videoSrc}
          poster={BRAND.heroPoster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="h-full w-full object-cover object-[76%_center] md:object-[66%_center] lg:object-center"
        />

        {/* Seamless top obsidian fade concealing the video's static top bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[15%] min-h-[108px]"
          style={{
            background:
              'linear-gradient(to bottom, #050403 0%, #050403 58%, rgba(5,4,3,0.88) 78%, rgba(5,4,3,0) 100%)',
          }}
        />

        {/* Seamless left obsidian scrim concealing the video's baked-in left text while keeping the animated right subject vivid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(to right, #050403 0%, #050403 50.5%, rgba(5,4,3,0.98) 54%, rgba(5,4,3,0.62) 58%, rgba(5,4,3,0.16) 63%, rgba(5,4,3,0) 69%)',
          }}
        />

        {/* Mobile scrim for crisp readability across the full hero frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(to bottom, rgba(5,4,3,0.82) 0%, rgba(5,4,3,0.58) 38%, rgba(5,4,3,0.86) 68%, #050403 100%)',
          }}
        />

        {/* Soft bottom vignette merging into the obsidian canvas below */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
          style={{
            background: 'linear-gradient(to top, #050403 0%, rgba(5,4,3,0.5) 55%, rgba(5,4,3,0) 100%)',
          }}
        />
      </div>

      {/* Subtle gold arcs matching the reference carcass */}
      <HeroTopArc />
      <HeroBottomWave />

      {/* Main editorial copy overlay */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[540px] lg:max-w-[590px]">
          <p className="mb-4 text-[0.68rem] font-normal tracking-[0.28em] text-[#e0c790]/90 uppercase sm:text-[0.74rem]">
            {BRAND.heroKicker}
          </p>

          <h1 className="font-serif text-[clamp(2.8rem,5.2vw,4.55rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#f9f4eb]">
            <span className="block">Mega Hair,</span>
            <em className="gold-text block font-serif italic font-normal pr-1">
              Loiros e Beleza
            </em>
            <span className="block">em Lisboa.</span>
          </h1>

          <p className="mt-5 max-w-[440px] text-[0.96rem] font-light leading-[1.68] text-[#dfd7c8] sm:text-[1.02rem]">
            {BRAND.heroSubheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-btn inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-[0.9rem] font-medium tracking-[0.015em] whitespace-nowrap"
            >
              <Calendar className="h-4 w-4 text-[#1c150c]" strokeWidth={1.8} aria-hidden="true" />
              <span>Agende sua transformação</span>
              <ArrowRight className="h-4 w-4 text-[#1c150c]" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          {/* 3-item icon strip directly matching the video carcass */}
          <div className="mt-10 grid max-w-[490px] grid-cols-3 items-start pt-2 sm:mt-12">
            {HERO_FEATURES.map((feat, idx) => (
              <div
                key={feat.id}
                className={`flex flex-col items-center px-3 text-center ${
                  idx > 0 ? 'border-l border-[#d5b06c]/28' : ''
                }`}
              >
                <ServiceGlyph type={feat.icon} className="h-7 w-7 sm:h-8 sm:w-8" />
                <span className="mt-2.5 max-w-[116px] text-[0.72rem] font-light leading-snug text-[#e6decb] sm:text-[0.78rem]">
                  {feat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
