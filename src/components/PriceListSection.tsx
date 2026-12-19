import { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import {
  ESTETICA_PRICES,
  HAIR_PRICES,
  PRICE_NOTES,
  type PriceCategory,
  type PriceTabId,
} from '../data/priceData';
import { buildWhatsAppUrl } from '../utils/booking';

const TABS: { id: PriceTabId; label: string }[] = [
  { id: 'hair', label: 'Hair Stylist' },
  { id: 'estetica', label: 'Estética Avançada' },
  { id: 'todos', label: 'Ver Todos' },
];

function PriceCard({ category }: { category: PriceCategory }) {
  let lastSubgroup: string | undefined;

  return (
    <article
      className={`card-luxury flex h-full flex-col rounded-[16px] p-6 sm:p-7 ${
        category.fullWidth ? 'md:col-span-2' : ''
      }`}
    >
      <div className="mb-4 border-b border-[#d5b06c]/22 pb-2.5">
        <h3 className="font-serif text-[1.48rem] font-medium tracking-[0.02em] text-[#f3dfb3]">
          {category.title}
        </h3>
      </div>

      <div
        className={`flex-1 ${
          category.fullWidth ? 'grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2' : 'space-y-2.5'
        }`}
      >
        {category.items.map((item) => {
          const showSubgroup = item.subgroup && item.subgroup !== lastSubgroup;
          lastSubgroup = item.subgroup;
          return (
            <div key={`${category.id}-${item.subgroup ?? ''}-${item.name}`}>
              {showSubgroup && (
                <p className="mt-3 mb-1.5 text-[0.68rem] font-medium tracking-[0.2em] text-[#d5b06c] uppercase first:mt-0">
                  {item.subgroup}
                </p>
              )}
              <div className="flex items-baseline gap-2 text-[0.88rem] leading-snug sm:text-[0.9rem]">
                <span className="font-light text-[#eee6d8]">{item.name}</span>
                <span
                  aria-hidden="true"
                  className="min-w-[16px] flex-1 border-b border-dotted border-[#d5b06c]/28"
                />
                <span className="font-medium tracking-[0.01em] text-[#ebd096] tabular-nums whitespace-nowrap shrink-0">
                  {item.price}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {category.note && (
        <p className="mt-4 border-t border-[#d5b06c]/14 pt-3.5 text-[0.8rem] font-light italic leading-relaxed text-[#cfc4af]">
          {category.note}
        </p>
      )}
    </article>
  );
}

export function PriceListSection() {
  const [activeTab, setActiveTab] = useState<PriceTabId>('hair');

  const showHair = activeTab === 'hair' || activeTab === 'todos';
  const showEstetica = activeTab === 'estetica' || activeTab === 'todos';

  const priceWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Vi o preçário no site do Espaço Gilmara Sena e gostaria de agendar ou fazer uma avaliação.'
  );

  return (
    <section
      id="precario"
      className="relative scroll-mt-24 overflow-hidden bg-[#050403] pt-6 pb-20 sm:pb-24"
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
              Preçário
            </span>
            <span
              aria-hidden="true"
              className="h-px w-10 bg-gradient-to-r from-[#d5b06c]/65 to-transparent"
            />
          </div>

          <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.01em] text-[#f9f4eb]">
            Tabela de Valores
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Categorias do preçário"
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#d5b06c]/28 bg-[#0c0a07] p-1"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-5 py-2 text-[0.82rem] font-medium tracking-[0.02em] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-[#ebd097] to-[#c79f56] text-[#14100a]'
                      : 'text-[#dfd6c4] hover:text-[#f5e1b6]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hair Stylist Price Grid */}
        {showHair && (
          <div className="mt-10" data-testid="prices-hair">
            {activeTab === 'todos' && (
              <h3 className="mb-5 text-center font-serif text-[1.75rem] font-medium text-[#f0d7a1]">
                Hair Stylist
              </h3>
            )}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
              {HAIR_PRICES.map((category) => (
                <PriceCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        )}

        {/* Estética Avançada Price Grid */}
        {showEstetica && (
          <div
            className={showHair ? 'mt-14' : 'mt-10'}
            data-testid="prices-estetica"
          >
            {activeTab === 'todos' && (
              <h3 className="mb-5 text-center font-serif text-[1.75rem] font-medium text-[#f0d7a1]">
                Estética Avançada
              </h3>
            )}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
              {ESTETICA_PRICES.map((category) => (
                <PriceCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        )}

        {/* Important Information Box */}
        <div className="mt-10 rounded-[16px] border border-[#d5b06c]/24 bg-[#0b0907]/90 p-6 sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2 text-[#e8cb8e]">
                <Info className="h-4 w-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                <h3 className="text-[0.76rem] font-medium tracking-[0.22em] uppercase">
                  Informações Importantes
                </h3>
              </div>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-1.5 text-[0.83rem] font-light text-[#d2c8b6] md:grid-cols-2">
                {PRICE_NOTES.map((note) => (
                  <li key={note}>· {note}</li>
                ))}
              </ul>
              <p className="mt-3 text-[0.8rem] font-normal text-[#e3c68a]">
                Os valores dos serviços podem alterar de acordo com a avaliação e necessidades,
                informado previamente à cliente.
              </p>
            </div>

            <a
              href={priceWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-outline-btn inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[0.84rem] font-medium whitespace-nowrap shrink-0"
            >
              <span>Agendar avaliação</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#e6c786]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
