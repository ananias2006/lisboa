import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/siteData';
import { getRotatedItems, INSTAGRAM_HANDLE, INSTAGRAM_URL, wrapIndex } from '../utils/booking';
import { InstagramIcon } from './ServiceIcons';

export function GallerySection() {
  const featuredItems = GALLERY_ITEMS.slice(0, 2);
  const showcaseItems = GALLERY_ITEMS.slice(2);
  const [startIndex, setStartIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleCarousel = getRotatedItems(showcaseItems, startIndex).slice(0, 3);
  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null ? GALLERY_ITEMS[wrapIndex(lightboxIndex, GALLERY_ITEMS.length)] : null;

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : wrapIndex(prev + 1, GALLERY_ITEMS.length)
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : wrapIndex(prev - 1, GALLERY_ITEMS.length)
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex]);

  const handlePrev = () => {
    setStartIndex((prev) => wrapIndex(prev - 1, showcaseItems.length));
  };

  const handleNext = () => {
    setStartIndex((prev) => wrapIndex(prev + 1, showcaseItems.length));
  };

  return (
    <section
      id="galeria"
      className="relative overflow-hidden bg-[#050403] pt-16 pb-20 sm:pt-20 sm:pb-24"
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
              Galeria
            </span>
            <span
              aria-hidden="true"
              className="h-px w-10 bg-gradient-to-r from-[#d5b06c]/65 to-transparent"
            />
          </div>

          <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.3rem)] font-medium leading-[1.08] tracking-[-0.01em] text-[#f9f4eb]">
            Resultados que encantam
          </h2>
        </div>

        {/* Row 1: Two large editorial portraits */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-7">
          {featuredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Ampliar estilo ${item.title}`}
              className="group frame-gold relative overflow-hidden rounded-[20px] bg-[#0d0a07] text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f0d7a1]"
            >
              <div className="aspect-[4/4.1] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: item.objectPosition ?? '50% 18%' }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-[#050403]/92 via-[#050403]/45 to-transparent px-6 pb-5 pt-16">
                <div>
                  <p className="font-serif text-[1.6rem] font-medium leading-tight text-[#faf2e1] sm:text-[1.85rem]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[0.82rem] font-light text-[#dcd2bf]">
                    {item.subtitle}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d5b06c]/45 bg-[#050403]/65 text-[#f0d7a1] opacity-85 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Row 2: Large 3-card vertical portrait carousel with gold arrows */}
        <div className="relative mt-8 flex items-center gap-3 sm:gap-5 lg:mt-10">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Anterior na galeria"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d5b06c]/45 bg-[#0b0907]/85 text-[#f0d7a1] transition-colors hover:border-[#f0d7a1] hover:bg-[#d5b06c]/15 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f0d7a1] sm:h-12 sm:w-12"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </button>

          <div
            data-testid="gallery-grid"
            className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          >
            {visibleCarousel.map((item, idx) => {
              const originalIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
              const isSwatch = item.id === 'g6' || item.id === 'g7';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(originalIndex)}
                  aria-label={`Ampliar estilo ${item.title}`}
                  className={`group frame-gold relative overflow-hidden rounded-[18px] bg-[#0d0a07] text-left transition-all duration-200 hover:border-[#e7c98d]/75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f0d7a1] ${
                    idx === 2 ? 'hidden lg:block' : ''
                  }`}
                >
                  <div className="aspect-[3/3.6] w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      style={{
                        objectPosition: item.objectPosition ?? '50% 50%',
                      }}
                      className={`h-full w-full object-cover transition-transform duration-500 ${
                        isSwatch
                          ? 'scale-[1.12] origin-bottom group-hover:scale-[1.15]'
                          : 'group-hover:scale-[1.03]'
                      }`}
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050403]/92 via-[#050403]/45 to-transparent px-5 pb-4 pt-14">
                    <p className="font-serif text-[1.3rem] font-medium leading-tight text-[#f8eed9]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[0.78rem] font-light text-[#d5cab6]">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Próximo na galeria"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d5b06c]/45 bg-[#0b0907]/85 text-[#f0d7a1] transition-colors hover:border-[#f0d7a1] hover:bg-[#d5b06c]/15 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f0d7a1] sm:h-12 sm:w-12"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {/* Quiet Instagram integration */}
        <div className="mt-9 flex items-center justify-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[0.84rem] font-light tracking-[0.03em] text-[#d8c7a3] transition-colors hover:text-[#f5e1b6]"
          >
            <InstagramIcon className="h-4 w-4 text-[#d5b06c]" />
            <span>Acompanhe mais inspirações em {INSTAGRAM_HANDLE}</span>
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização de ${activeLightboxItem.title}`}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[820px] overflow-hidden rounded-[20px] border border-[#d5b06c]/40 bg-[#0b0907] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Fechar visualização"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#d5b06c]/45 bg-[#050403]/80 text-[#f0d7a1] transition-colors hover:bg-[#d5b06c]/20"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex max-h-[75vh] w-full items-center justify-center overflow-hidden bg-[#050403]">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#d5b06c]/18 px-6 py-4">
              <div>
                <h3 className="font-serif text-[1.45rem] font-medium text-[#f9f0dc]">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-[0.85rem] font-light text-[#cfc6b4]">
                  {activeLightboxItem.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? null : wrapIndex(prev - 1, GALLERY_ITEMS.length)
                    )
                  }
                  aria-label="Imagem anterior"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d5b06c]/40 text-[#f0d7a1] hover:bg-[#d5b06c]/15"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? null : wrapIndex(prev + 1, GALLERY_ITEMS.length)
                    )
                  }
                  aria-label="Próxima imagem"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d5b06c]/40 text-[#f0d7a1] hover:bg-[#d5b06c]/15"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
