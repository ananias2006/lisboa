import { useEffect, useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_ITEMS } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/booking';

interface HeaderProps {
  activeSection: string;
  onSelectSection: (id: string) => void;
}

export function Header({ activeSection, onSelectSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const bookingUrl = buildWhatsAppUrl(
    'Olá! Gostaria de agendar um horário no Espaço Gilmara Sena em Lisboa.'
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#050403]/92 backdrop-blur-md border-b border-[#d5b06c]/15'
          : 'bg-gradient-to-b from-[#050403]/95 via-[#050403]/72 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8 lg:px-12">
        <a
          href="#inicio"
          onClick={() => {
            onSelectSection('inicio');
            setMobileMenuOpen(false);
          }}
          aria-label="Espaço Gilmara Sena — Início"
          className="focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e8cfa0] rounded-sm"
        >
          <BrandMark size="header" />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => onSelectSection(item.id)}
                className={`relative py-2 text-[0.9rem] font-normal tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#f0d7a1]' : 'text-[#eae3d6]/90 hover:text-[#f0d7a1]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-transparent via-[#e5c583] to-transparent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-outline-btn hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.82rem] font-medium tracking-[0.02em] whitespace-nowrap shrink-0"
          >
            <Calendar className="h-3.5 w-3.5 text-[#e6c786]" strokeWidth={1.7} aria-hidden="true" />
            <span>Agende seu horário</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d5b06c]/40 bg-[#0b0907]/75 text-[#f0d7a1] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-b border-[#d5b06c]/20 bg-[#080604]/98 px-6 pb-6 pt-3 backdrop-blur-md lg:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col divide-y divide-[#d5b06c]/12">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    onSelectSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`py-3.5 text-base font-normal tracking-[0.02em] ${
                    isActive ? 'text-[#f0d7a1]' : 'text-[#eae3d6]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="gold-btn mt-5 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium"
          >
            <Calendar className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            <span>Agende seu horário</span>
          </a>
        </div>
      )}
    </header>
  );
}
