import { useEffect, useRef, useState } from 'react';
import { Flame, Sparkles } from 'lucide-react';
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
      className="relative z-20 py-24 md:py-36 border-b border-white/[0.07] bg-[#09090B] overflow-hidden shadow-[0_-24px_80px_rgba(0,0,0,0.85)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <RevealOnScroll>
              <SectionIndex label="01 — A EXPERIÊNCIA" />
            </RevealOnScroll>

            <TextMaskReveal
              as="h2"
              lines={[
                <span key="e1">Feito sem pressa.</span>,
                <span key="e2">
                  Servido no{' '}
                  <em className="italic font-normal text-[#E2C285]">
                    ponto exato.
                  </em>
                </span>,
              ]}
              className="font-serif font-medium text-3xl sm:text-4xl lg:text-[3.1rem] text-[#F5F5F5] leading-[1.05] tracking-[-0.02em] mb-7"
            />

            <RevealOnScroll delay={120}>
              <div className="space-y-4 text-sm sm:text-base text-[#A3A3A3] leading-relaxed mb-8">
                <p>
                  No Brasa &amp; Grão, cada preparação nasce do respeito ao tempo
                  de maturação, ao calor da lenha frutada e à pureza dos
                  ingredientes frescos, livres de conservantes ou atalhos
                  industriais.
                </p>
                <p>
                  Do ponto rosado do ancho na parrilla à cremosidade gelada do
                  nosso açaí amazônico batido na hora, tratamos o cotidiano com
                  rigor de alta gastronomia.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={160}>
              <div className="mb-9 py-6 border-y border-white/[0.07]">
                <p className="font-serif italic text-xl sm:text-2xl text-[#E2C285] leading-snug mb-4">
                  “O fogo não aceita atalhos; ele revela a verdade silenciosa de
                  cada ingrediente.”
                </p>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#F5F5F5] font-medium">
                      Henrique Vasconcellos
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#666666] mt-0.5">
                      Chef Executivo · Assinatura da Casa
                    </p>
                  </div>

                  <svg
                    width="112"
                    height="36"
                    viewBox="0 0 130 40"
                    fill="none"
                    aria-label="Assinatura caligráfica do Chef Executivo"
                    className="shrink-0 opacity-85"
                  >
                    <path
                      d="M8 29 C16 14, 24 7, 22 24 C21 31, 31 19, 36 16 C40 13, 39 27, 45 25 C52 22, 60 12, 63 21 C66 28, 76 14, 86 19 C94 23, 102 18, 122 16"
                      stroke="#C5A059"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M14 33 C42 30, 82 27, 118 28"
                      stroke="#E2C285"
                      strokeOpacity="0.45"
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
                  <RimGlowCard className="rounded-sm bg-[#0F0F12] border border-white/10 p-4 sm:p-5 transition-colors duration-300 hover:border-[#C5A059]/45">
                    <div className="flex items-baseline gap-3 mb-1">
                      <span className="font-mono text-xs font-medium text-[#C5A059] tabular-nums">
                        {pillar.index}
                      </span>
                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F5F5F5]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#A3A3A3] leading-relaxed pl-7">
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
                <figure className="group rounded-sm overflow-hidden border border-white/10 bg-[#0F0F12] aspect-[3/4]">
                  <ImageCurtainReveal delay={80} className="w-full h-full">
                    {!parrillaError ? (
                      <img
                        src="/src/assets/images/brasa_exp_parrilla_1796676573997.jpg"
                        alt="Parrilla acesa com brasa viva e chef finalizando corte bovino com alecrim"
                        referrerPolicy="no-referrer"
                        onError={() => setParrillaError(true)}
                        className="w-full h-full object-cover contrast-[1.05] brightness-[0.92] group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#A3A3A3]">
                        <Flame
                          className="w-8 h-8 mb-3 text-[#C5A059]"
                          aria-hidden="true"
                        />
                        <span className="font-serif text-lg text-[#F5F5F5]">
                          Fogo &amp; Parrilla Aberta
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
                <figure className="group rounded-sm overflow-hidden border border-white/10 bg-[#0F0F12] aspect-[3/4]">
                  <ImageCurtainReveal delay={200} className="w-full h-full">
                    {!acaiError ? (
                      <img
                        src="/src/assets/images/brasa_exp_acai_1796676574064.jpg"
                        alt="Tigela artesanal de açaí puro em cerâmica negra com avelãs tostadas e favo de mel"
                        referrerPolicy="no-referrer"
                        onError={() => setAcaiError(true)}
                        className="w-full h-full object-cover contrast-[1.05] brightness-[0.92] group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#A3A3A3]">
                        <Sparkles
                          className="w-8 h-8 mb-3 text-[#E2C285]"
                          aria-hidden="true"
                        />
                        <span className="font-serif text-lg text-[#F5F5F5]">
                          Açaí de Origem &amp; Gelatos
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
