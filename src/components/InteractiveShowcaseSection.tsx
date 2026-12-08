import { useState } from 'react';
import darkBurgerImg from '../assets/images/dark_artisan_burger_1796743340758.jpg';
import { MENU_ITEMS, type MenuItem } from '../data/menuData';
import {
  LuxuryButton,
  RevealOnScroll,
  SectionIndex,
  TextMaskReveal,
} from './RevealOnScroll';

interface GalleryIngredient {
  id: string;
  number: string;
  name: string;
  origin: string;
  description: string;
  spec: string;
  top: string;
  left: string;
}

const INGREDIENTS: GalleryIngredient[] = [
  {
    id: 'brioche',
    number: '01',
    name: 'Pão Brioche',
    origin: 'Fermentação Natural · 24h',
    description:
      'Massa leve e amanteigada pincelada com manteiga clarificada, finalizada com gergelim torrado e selada na chapa até dourar sem perder a maciez.',
    spec: 'Assado diariamente a 190°C',
    top: '25%',
    left: '48%',
  },
  {
    id: 'angus',
    number: '02',
    name: 'Blend Angus 180g',
    origin: 'Carvão Vegetal · 380°C',
    description:
      'Corte nobre de peito e acém moído na casa com 24% de marmoreio, selado em brasa viva para formar crosta intensa por fora e centro suculento.',
    spec: 'Ponto alto & crosta Maillard',
    top: '62%',
    left: '51%',
  },
  {
    id: 'queijo',
    number: '03',
    name: 'Queijo Curado',
    origin: 'Maturação Lenta · 12 Meses',
    description:
      'Lâmina generosa de cheddar inglês maturado derretida diretamente sobre o calor da carne, envolvendo o disco com cremosidade e notas amendoadas.',
    spec: 'Fusão aveludada na grelha',
    top: '52%',
    left: '40%',
  },
  {
    id: 'bacon',
    number: '04',
    name: 'Bacon Artesanal',
    origin: 'Defumado em Lenha Frutada',
    description:
      'Tiras espessas curadas por sete dias e defumadas lentamente em lenha de macieira, entregando mordida crocante e perfume amadeirado equilibrado.',
    spec: 'Cura seca artesanal · 7 dias',
    top: '44%',
    left: '61%',
  },
];

interface InteractiveShowcaseSectionProps {
  onInspectSignatureDish: (item: MenuItem) => void;
}

export function InteractiveShowcaseSection({
  onInspectSignatureDish,
}: InteractiveShowcaseSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const signatureBurger = MENU_ITEMS[0];
  const activeIngredient = INGREDIENTS[activeIndex];

  return (
    <section
      id="detalhes"
      className="relative z-20 py-24 md:py-32 bg-[#0F0F12] border-b border-white/[0.07]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <RevealOnScroll>
              <SectionIndex label="02 — ARQUITETURA DO SABOR" />
            </RevealOnScroll>
            <TextMaskReveal
              as="h2"
              lines={[
                <span key="d1">
                  Quatro elementos em{' '}
                  <em className="italic font-normal text-[#E2C285]">
                    equilíbrio exato.
                  </em>
                </span>,
              ]}
              className="font-serif font-medium text-3xl sm:text-4xl lg:text-[3.1rem] text-[#F5F5F5] leading-[1.08] tracking-[-0.02em]"
            />
          </div>

          <RevealOnScroll delay={100}>
            <p className="text-xs sm:text-sm text-[#A3A3A3] max-w-sm leading-relaxed">
              Passe o cursor ou toque em um dos pontos dourados sobre a foto para
              conhecer a origem e o preparo de cada camada.
            </p>
          </RevealOnScroll>
        </div>

        <RevealOnScroll delay={80}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Galeria limpa com imagem aspect-video + 4 botões numerados */}
            <div className="lg:col-span-7">
              <div className="relative w-full aspect-video rounded-sm overflow-hidden border border-[#C5A059]/30 bg-[#09090B] shadow-[0_24px_64px_rgba(0,0,0,0.85)]">
                <img
                  src={darkBurgerImg}
                  alt="Hambúrguer artesanal Brasa & Grão sobre pedra escura com pão brioche, bacon defumado, queijo curado e blend Angus 180g"
                  className="w-full h-full object-cover object-center"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/55 via-transparent to-[#09090B]/20"
                />

                {INGREDIENTS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      style={{ top: item.top, left: item.left }}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`${item.number} — ${item.name}`}
                      aria-pressed={isActive}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border border-[#C5A059] font-mono text-[11px] font-semibold flex items-center justify-center transition-all duration-300 cursor-pointer focus-visible:outline-none ${
                        isActive
                          ? 'bg-[#C5A059] text-[#09090B] scale-110 shadow-[0_0_20px_rgba(197,160,89,0.75)]'
                          : 'bg-[#09090B]/88 text-[#E2C285] hover:bg-[#C5A059] hover:text-[#09090B] hover:scale-105 shadow-[0_6px_18px_rgba(0,0,0,0.8)]'
                      }`}
                    >
                      {item.number}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card elegante ao lado da foto explicando o ingrediente selecionado */}
            <div className="lg:col-span-5">
              <div
                key={activeIngredient.id}
                className="animate-panel-in rounded-sm bg-[#09090B] border border-[#C5A059]/45 p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
                    {activeIngredient.number} / 04 · {activeIngredient.origin}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#E2C285] leading-tight mb-3">
                  {activeIngredient.name}
                </h3>

                <p className="text-sm text-[#A3A3A3] leading-relaxed mb-6">
                  {activeIngredient.description}
                </p>

                <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5]">
                    {activeIngredient.spec}
                  </span>

                  <LuxuryButton
                    variant="subtle"
                    size="sm"
                    onClick={() => onInspectSignatureDish(signatureBurger)}
                  >
                    Personalizar Burger
                  </LuxuryButton>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
