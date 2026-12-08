import { useEffect, useRef, useState } from 'react';
import { PawPrint, Sparkles } from 'lucide-react';
import petExpBoutiqueImg from '../assets/images/pet_exp_boutique_1796748650551.jpg';
import petExpGroomingImg from '../assets/images/pet_exp_grooming_1796748650596.jpg';
import { EXPERIENCE_PILLARS } from '../data/menuData';
import {
  ImageCurtainReveal,
  RevealOnScroll,
  RimGlowCard,
  SectionIndex,
  TextMaskReveal,
  useScrollProgress,
} from './RevealOnScroll';

export function ExperienceSection() {
  const [parrillaError, setParrillaError] = useState(false);
  const [acaiError, setAcaiError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [relativeOffset, setRelativeOffset] = useState(0);
  const { scrollY } = useScrollProgress();

  useEffect(() => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const viewportCenter = window.innerHeight / 2;
    const sectionCenter = rect.top + rect.height / 2;
    const delta = Math.max(-360, Math.min(360, viewportCenter - sectionCenter));
    setRelativeOffset(delta);
  }, [scrollY]);

  const leftPhotoParallax = relativeOffset * -0.075;
  const rightPhotoParallax = relativeOffset * 0.075;

  return (
    <section
      ref={sectionRef}
      id="experiencia"
      className="relative z-20 py-24 md:py-36 border-b border-slate-900/[0.08] bg-[#F6F8FC] overflow-hidden shadow-[0_-18px_50px_rgba(15,23,42,0.04)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <RevealOnScroll>
              <SectionIndex label="01 — O ATELIÊ" />
            </RevealOnScroll>

            <TextMaskReveal
              as="h2"
              lines={[
                <span key="e1">Cuidado sem pressa.</span>,
                <span key="e2">
                  Respeito em{' '}
                  <em className="italic font-normal text-[#0284C7]">
                    cada toque.
                  </em>
                </span>,
              ]}
              className="font-serif font-medium text-3xl sm:text-4xl lg:text-[3.1rem] text-[#0F172A] leading-[1.05] tracking-[-0.02em] mb-7"
            />

            <RevealOnScroll delay={120}>
              <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed mb-8">
                <p>
                  No Atelier Paw, cada atendimento nasce do respeito ao ritmo
                  individual do seu cão ou gato, em cabines silenciosas livres
                  de gaiolas e com fórmulas botânicas livres de sulfatos.
                </p>
                <p>
                  Do banho calmante com água ozonizada à nutrição natural cozida
                  no vapor e acessórios artesanais, tratamos a rotina do seu pet
                  com rigor clínico e afeto genuíno.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={160}>
              <div className="mb-9 py-6 border-y border-slate-900/[0.08]">
                <p className="font-serif italic text-xl sm:text-2xl text-[#0369A1] leading-snug mb-4">
                  “O verdadeiro bem-estar pet nasce do silêncio, da paciência e da
                  pureza de cada fórmula aplicada na pele.”
                </p>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#0F172A] font-semibold">
                      Dra. Clara Monteiro
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#64748B] mt-0.5">
                      Médica-Veterinária · Direção Técnica
                    </p>
                  </div>

                  <svg
                    width="112"
                    height="36"
                    viewBox="0 0 130 40"
                    fill="none"
                    aria-label="Assinatura caligráfica da Diretora Técnica"
                    className="shrink-0 opacity-90"
                  >
                    <path
                      d="M8 29 C16 14, 24 7, 22 24 C21 31, 31 19, 36 16 C40 13, 39 27, 45 25 C52 22, 60 12, 63 21 C66 28, 76 14, 86 19 C94 23, 102 18, 122 16"
                      stroke="#0284C7"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M14 33 C42 30, 82 27, 118 28"
                      stroke="#0EA5E9"
                      strokeOpacity="0.5"
                      strokeWidth="0.9"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </RevealOnScroll>

            <div className="space-y-3.5">
              {EXPERIENCE_PILLARS.map((pillar, idx) => (
                <RevealOnScroll key={pillar.index} delay={200 + idx * 80}>
                  <RimGlowCard className="rounded-sm bg-white border border-slate-900/10 p-4 sm:p-5 transition-colors duration-300 hover:border-[#0284C7]/45 shadow-[0_8px_24px_rgba(15,23,42,0.03)]">
                    <div className="flex items-baseline gap-3 mb-1">
                      <span className="font-mono text-xs font-semibold text-[#0284C7] tabular-nums">
                        {pillar.index}
                      </span>
                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#0F172A]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#475569] leading-relaxed pl-7">
                      {pillar.description}
                    </p>
                  </RimGlowCard>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7 items-start">
              <div
                className="will-change-transform"
                style={{
                  transform: `translate3d(0, ${leftPhotoParallax.toFixed(1)}px, 0)`,
                }}
              >
                <figure className="group rounded-sm overflow-hidden border border-slate-900/10 bg-[#E6EDF7] aspect-[3/4] shadow-[0_20px_50px_rgba(15,23,42,0.1)]">
                  <ImageCurtainReveal delay={80} className="w-full h-full">
                    {!parrillaError ? (
                      <img
                        src={petExpGroomingImg}
                        alt="Profissional penteando cuidadosamente um cão Maltês branco com pente de latão em spa silencioso"
                        referrerPolicy="no-referrer"
                        onError={() => setParrillaError(true)}
                        className="w-full h-full object-cover contrast-[1.03] brightness-[1.02] group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#475569]">
                        <PawPrint
                          className="w-8 h-8 mb-3 text-[#0284C7]"
                          aria-hidden="true"
                        />
                        <span className="font-serif text-lg text-[#0F172A]">
                          Spa Livre de Gaiolas
                        </span>
                      </div>
                    )}
                  </ImageCurtainReveal>
                </figure>
              </div>

              <div
                className="sm:mt-14 will-change-transform"
                style={{
                  transform: `translate3d(0, ${rightPhotoParallax.toFixed(1)}px, 0)`,
                }}
              >
                <figure className="group rounded-sm overflow-hidden border border-slate-900/10 bg-[#E6EDF7] aspect-[3/4] shadow-[0_20px_50px_rgba(15,23,42,0.1)]">
                  <ImageCurtainReveal delay={200} className="w-full h-full">
                    {!acaiError ? (
                      <img
                        src={petExpBoutiqueImg}
                        alt="Tigela de cerâmica preta com salmão fresco, mirtilos orgânicos e abóbora cozida para pets"
                        referrerPolicy="no-referrer"
                        onError={() => setAcaiError(true)}
                        className="w-full h-full object-cover contrast-[1.03] brightness-[1.02] group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#475569]">
                        <Sparkles
                          className="w-8 h-8 mb-3 text-[#0284C7]"
                          aria-hidden="true"
                        />
                        <span className="font-serif text-lg text-[#0F172A]">
                          Nutrição Natural Funcional
                        </span>
                      </div>
                    )}
                  </ImageCurtainReveal>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
