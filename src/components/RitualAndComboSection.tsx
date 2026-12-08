import { useState } from 'react';
import { MessageCircle, Plus, UtensilsCrossed } from 'lucide-react';
import {
  COMBO_RITUAL,
  formatBRL,
  RITUAL_STEPS,
  type MenuItem,
} from '../data/menuData';
import {
  ImageCurtainReveal,
  LuxuryButton,
  RevealOnScroll,
  RimGlowCard,
  SectionIndex,
  TextMaskReveal,
  Tilt3DCard,
} from './RevealOnScroll';

interface RitualAndComboSectionProps {
  onAddCombo: (item: MenuItem, sourceEl?: HTMLElement | null) => void;
  onOrderComboWhatsApp: (item: MenuItem) => void;
}

export function RitualAndComboSection({
  onAddCombo,
  onOrderComboWhatsApp,
}: RitualAndComboSectionProps) {
  const [comboImgError, setComboImgError] = useState(false);

  return (
    <>
      <section
        id="artesanal"
        className="relative z-20 py-24 md:py-36 bg-[#0F0F12] border-b border-white/[0.07]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <RevealOnScroll>
              <SectionIndex label="04 — PROCESSO ARTESANAL" />
            </RevealOnScroll>
            <TextMaskReveal
              as="h2"
              lines={[
                <span key="r1">
                  A obsessão pelos{' '}
                  <em className="italic font-normal text-[#E2C285]">
                    detalhes
                  </em>
                </span>,
                <span key="r2">em cada preparação.</span>,
              ]}
              className="font-serif font-medium text-3xl sm:text-4xl lg:text-[3.2rem] text-[#F5F5F5] leading-[1.05] tracking-[-0.02em]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-white/[0.07] bg-[#09090B] divide-y md:divide-y-0 md:divide-x divide-white/[0.07]">
            {RITUAL_STEPS.map((step, idx) => (
              <RevealOnScroll key={step.numeral} delay={idx * 100}>
                <RimGlowCard className="h-full p-8 sm:p-10 flex flex-col justify-between transition-colors duration-300 hover:bg-[#0F0F12]">
                  <div>
                    <div className="font-serif italic text-5xl sm:text-6xl font-normal text-[#C5A059]/75 leading-none mb-6 tabular-nums">
                      {step.numeral}
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[#F5F5F5] mb-3 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </RimGlowCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-20 py-24 md:py-36 bg-[#09090B] border-b border-white/[0.07]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="mb-10">
            <SectionIndex label="DEGUSTAÇÃO EXCLUSIVA" />
          </RevealOnScroll>

          <RevealOnScroll delay={80}>
            <Tilt3DCard className="rounded-sm bg-[#0F0F12] border border-[#C5A059]/30 overflow-hidden hover:border-[#C5A059]/70 hover:shadow-[0_24px_56px_-16px_rgba(197,160,89,0.2)]">
              <div className="group grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[360px] overflow-hidden bg-[#131316] border-b lg:border-b-0 lg:border-r border-white/[0.07]">
                  <ImageCurtainReveal delay={100} className="w-full h-full">
                    {!comboImgError ? (
                      <img
                        src={COMBO_RITUAL.image}
                        alt={COMBO_RITUAL.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setComboImgError(true)}
                        className="w-full h-full object-cover contrast-[1.05] brightness-[0.92] group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#A3A3A3]">
                        <UtensilsCrossed
                          className="w-9 h-9 mb-3 text-[#C5A059]"
                          aria-hidden="true"
                        />
                        <span className="font-serif text-xl text-[#F5F5F5]">
                          {COMBO_RITUAL.name}
                        </span>
                      </div>
                    )}
                  </ImageCurtainReveal>
                </div>

                <div className="lg:col-span-6 p-8 sm:p-11 lg:p-14 flex flex-col justify-between relative z-30">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#C5A059] mb-4">
                      Experiência para Compartilhar
                    </p>
                    <h2 className="font-serif font-medium text-3xl sm:text-4xl text-[#F5F5F5] leading-[1.06] tracking-[-0.02em] mb-4">
                      Combo{' '}
                      <em className="italic font-normal text-[#E2C285]">
                        Ritual Completo
                      </em>{' '}
                      para Dois
                    </h2>
                    <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed mb-8">
                      {COMBO_RITUAL.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-baseline gap-4 mb-8 pb-6 border-b border-white/[0.07]">
                      <div>
                        <span className="block text-xs text-[#666666] line-through tabular-nums mb-1">
                          De R$ 148,00
                        </span>
                        <span className="font-serif text-4xl font-medium text-[#E2C285] tabular-nums">
                          {formatBRL(COMBO_RITUAL.price)}
                        </span>
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                        Salão &amp; Delivery Térmico
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                      <LuxuryButton
                        variant="primary"
                        size="lg"
                        onClick={(e) => onAddCombo(COMBO_RITUAL, e.currentTarget)}
                        icon={<Plus className="w-4 h-4" aria-hidden="true" />}
                      >
                        Adicionar Combo
                      </LuxuryButton>

                      <LuxuryButton
                        variant="glass"
                        size="lg"
                        onClick={() => onOrderComboWhatsApp(COMBO_RITUAL)}
                        icon={
                          <MessageCircle
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
                        }
                      >
                        Pedir no WhatsApp
                      </LuxuryButton>
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
