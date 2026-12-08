import { useState } from 'react';
import petGalleryKitImg from '../assets/images/pet_gallery_kit_1796748649905.jpg';
import { MENU_ITEMS, type MenuItem } from '../data/menuData';
import {
  LuxuryButton,
  RevealOnScroll,
  SectionIndex,
  TextMaskReveal,
} from './RevealOnScroll';

interface GalleryItemSpec {
  id: string;
  number: string;
  name: string;
  origin: string;
  description: string;
  spec: string;
  top: string;
  left: string;
  linkedMenuIndex: number;
}

const PET_ESSENTIALS: GalleryItemSpec[] = [
  {
    id: 'coleira',
    number: '01',
    name: 'Coleira Couro Italiano',
    origin: 'Sela & Latão Maciço',
    description:
      'Confeccionada à mão em couro legítimo tratado com ceras vegetais, costura dupla encerada e fivela anatômica em latão escovado que não agride o pelo.',
    spec: 'Couro legítimo · Costura artesanal',
    top: '28%',
    left: '29%',
    linkedMenuIndex: 2,
  },
  {
    id: 'elixir',
    number: '02',
    name: 'Elixir Botânico Lavanda',
    origin: 'Cosmética Vegana · pH Neutro',
    description:
      'Bruma calmante e desembaraçadora formulada com extratos orgânicos de aveia, calêndula e óleo essencial de lavanda francesa, protegida em vidro âmbar.',
    spec: 'Livre de sulfatos & parabenos',
    top: '28%',
    left: '71%',
    linkedMenuIndex: 4,
  },
  {
    id: 'escova',
    number: '03',
    name: 'Escova Faia & Latão',
    origin: 'Desembaraço Gentil',
    description:
      'Corpo ergonômico em madeira de faia europeia com pinos arredondados em latão que estimulam a circulação sanguínea e distribuem a oleosidade natural.',
    spec: 'Pinos polidos · Zero tração',
    top: '72%',
    left: '30%',
    linkedMenuIndex: 0,
  },
  {
    id: 'biscoitos',
    number: '04',
    name: 'Biscoitos de Salmão',
    origin: 'Fornada Diária · 100% Natural',
    description:
      'Petiscos crocantes assados lentamente em baixa temperatura com salmão selvagem, abóbora cabotiá e farinha de aveia integral, sem aditivos.',
    spec: 'Rico em Ômega-3 & fibras',
    top: '71%',
    left: '71%',
    linkedMenuIndex: 3,
  },
];

interface InteractiveShowcaseSectionProps {
  onInspectSignatureDish: (item: MenuItem) => void;
}

export function InteractiveShowcaseSection({
  onInspectSignatureDish,
}: InteractiveShowcaseSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = PET_ESSENTIALS[activeIndex];
  const linkedProduct =
    MENU_ITEMS[activeItem.linkedMenuIndex] ?? MENU_ITEMS[0];

  return (
    <section
      id="detalhes"
      className="relative z-20 py-24 md:py-32 bg-white border-b border-slate-900/[0.08]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <RevealOnScroll>
              <SectionIndex label="02 — ESSENCIAIS DO ATELIÊ" />
            </RevealOnScroll>
            <TextMaskReveal
              as="h2"
              lines={[
                <span key="d1">
                  Quatro pilares em{' '}
                  <em className="italic font-normal text-[#0284C7]">
                    harmonia perfeita.
                  </em>
                </span>,
              ]}
              className="font-serif font-medium text-3xl sm:text-4xl lg:text-[3.1rem] text-[#0F172A] leading-[1.08] tracking-[-0.02em]"
            />
          </div>

          <RevealOnScroll delay={100}>
            <p className="text-xs sm:text-sm text-[#475569] max-w-sm leading-relaxed">
              Passe o cursor ou toque em um dos pontos luminosos sobre a foto
              para conhecer cada item essencial do cuidado diário.
            </p>
          </RevealOnScroll>
        </div>

        <RevealOnScroll delay={80}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Galeria limpa com imagem aspect-video + 4 botões numerados */}
            <div className="lg:col-span-7">
              <div className="relative w-full aspect-video rounded-sm overflow-hidden border border-slate-900/12 bg-[#EEF3F9] shadow-[0_24px_64px_rgba(15,23,42,0.1)]">
                <img
                  src={petGalleryKitImg}
                  alt="Curadoria Atelier Paw sobre ardósia escura: coleira de couro italiano, elixir botânico em vidro âmbar, escova de madeira e biscoitos naturais de salmão"
                  className="w-full h-full object-cover object-center"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-slate-950/10"
                />

                {PET_ESSENTIALS.map((item, idx) => {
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
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border border-[#38BDF8] font-mono text-[11px] font-semibold flex items-center justify-center transition-all duration-300 cursor-pointer focus-visible:outline-none ${
                        isActive
                          ? 'bg-[#0284C7] text-white scale-110 shadow-[0_0_22px_rgba(56,189,248,0.85)]'
                          : 'bg-white/92 backdrop-blur-sm text-[#0F172A] hover:bg-[#0284C7] hover:text-white hover:scale-105 shadow-[0_6px_18px_rgba(15,23,42,0.3)]'
                      }`}
                    >
                      {item.number}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card elegante ao lado da foto explicando o item selecionado */}
            <div className="lg:col-span-5">
              <div
                key={activeItem.id}
                className="animate-panel-in rounded-sm bg-[#F6F8FC] border border-[#0284C7]/25 p-6 sm:p-8 shadow-[0_20px_54px_rgba(15,23,42,0.06)]"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#0284C7] font-semibold">
                    {activeItem.number} / 04 · {activeItem.origin}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#0F172A] leading-tight mb-3">
                  {activeItem.name}
                </h3>

                <p className="text-sm text-[#475569] leading-relaxed mb-6">
                  {activeItem.description}
                </p>

                <div className="pt-4 border-t border-slate-900/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0F172A]">
                    {activeItem.spec}
                  </span>

                  <LuxuryButton
                    variant="subtle"
                    size="sm"
                    onClick={() => onInspectSignatureDish(linkedProduct)}
                  >
                    Ver na Boutique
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
