import { useState } from 'react';
import { MessageCircle, PawPrint, Plus } from 'lucide-react';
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
        className="relative z-20 py-24 md:py-36 bg-white border-b border-slate-900/[0.08]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <RevealOnScroll>
              <SectionIndex label="04 — MÉTODO ATELIER" />
            </RevealOnScroll>
            <TextMaskReveal
              as="h2"
              lines={[
                <span key="r1">
                  A delicadeza nos{' '}
                  <em className="italic font-normal text-[#0284C7]">
                    detalhes
                  </em>
                </span>,
                <span key="r2">em cada atendimento.</span>,
              ]}
              className="font-serif font-medium text-3xl sm:text-4xl lg:text-[3.2rem] text-[#0F172A] leading-[1.05] tracking-[-0.02em]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-slate-900/[0.08] bg-[#F6F8FC] divide-y md:divide-y-0 md:divide-x divide-slate-900/[0.08]">
            {RITUAL_STEPS.map((step, idx) => (
              <RevealOnScroll key={step.numeral} delay={idx * 100}>
                <RimGlowCard className="h-full p-8 sm:p-10 flex flex-col justify-between transition-colors duration-300 hover:bg-white">
                  <div>
                    <div className="font-serif italic text-5xl sm:text-6xl font-normal text-[#0284C7]/85 leading-none mb-6 tabular-nums">
                      {step.numeral}
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[#0F172A] mb-3 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </RimGlowCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-20 py-24 md:py-36 bg-[#F6F8FC] border-b border-slate-900/[0.08]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="mb-10">
            <SectionIndex label="KIT EXCLUSIVO" />
          </RevealOnScroll>

          <RevealOnScroll delay={80}>
            <Tilt3DCard className="rounded-sm bg-white border border-[#0284C7]/25 overflow-hidden shadow-[0_20px_54px_rgba(15,23,42,0.06)] hover:border-[#0284C7]/60 hover:shadow-[0_24px_56px_-16px_rgba(2,132,199,0.18)]">
              <div className="group grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[360px] overflow-hidden bg-[#EEF3F9] border-b lg:border-b-0 lg:border-r border-slate-900/[0.08]">
                  <ImageCurtainReveal delay={100} className="w-full h-full">
                    {!comboImgError ? (
                      <img
                        src={COMBO_RITUAL.image}
                        alt={COMBO_RITUAL.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setComboImgError(true)}
                        className="w-full h-full object-cover contrast-[1.03] brightness-[1.02] group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#475569]">
                        <PawPrint
                          className="w-9 h-9 mb-3 text-[#0284C7]"
                          aria-hidden="true"
                        />
                        <span className="font-serif text-xl text-[#0F172A]">
                          {COMBO_RITUAL.name}
                        </span>
                      </div>
                    )}
                  </ImageCurtainReveal>
                </div>

                <div className="lg:col-span-6 p-8 sm:p-11 lg:p-14 flex flex-col justify-between relative z-30">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#0284C7] mb-4">
                      Experiência Completa de Bem-Estar
                    </p>
                    <h2 className="font-serif font-medium text-3xl sm:text-4xl text-[#0F172A] leading-[1.06] tracking-[-0.02em] mb-4">
                      Kit{' '}
                      <em className="italic font-normal text-[#0284C7]">
                        Spa &amp; Enxoval
                      </em>{' '}
                      Atelier
                    </h2>
                    <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-8">
                      {COMBO_RITUAL.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-baseline gap-4 mb-8 pb-6 border-b border-slate-900/[0.08]">
                      <div>
                        <span className="block text-xs text-[#64748B] line-through tabular-nums mb-1">
                          De R$ 420,00
                        </span>
                        <span className="font-serif text-4xl font-semibold text-[#0284C7] tabular-nums">
                          {formatBRL(COMBO_RITUAL.price)}
                        </span>
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#475569]">
                        Ateliê &amp; Entrega Expressa
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                      <LuxuryButton
                        variant="primary"
                        size="lg"
                        onClick={(e) => onAddCombo(COMBO_RITUAL, e.currentTarget)}
                        icon={<Plus className="w-4 h-4" aria-hidden="true" />}
                      >
                        Adicionar Kit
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
