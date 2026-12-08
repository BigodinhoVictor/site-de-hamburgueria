import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Flame, MessageCircle } from 'lucide-react';
import { MARQUEE_ITEMS } from '../data/menuData';
import {
  AnimatedCounter,
  LuxuryButton,
  TextMaskReveal,
} from './RevealOnScroll';

interface HeroSectionProps {
  revealed: boolean;
  onExploreMenu: () => void;
  onWhatsAppOrder: () => void;
}

const EMBER_PARTICLES = [
  { left: '6%', size: 3.5, duration: 8.6, delay: 0.2, color: '#C5A059' },
  { left: '12%', size: 2.5, duration: 10.4, delay: 1.8, color: '#E2C285' },
  { left: '19%', size: 4.5, duration: 11.8, delay: 0.9, color: '#C5A059' },
  { left: '25%', size: 3, duration: 9.2, delay: 3.4, color: '#E2C285' },
  { left: '31%', size: 4, duration: 10.8, delay: 2.1, color: '#C5A059' },
  { left: '38%', size: 2.5, duration: 8.2, delay: 4.5, color: '#E2C285' },
  { left: '44%', size: 4.5, duration: 10.6, delay: 1.1, color: '#C5A059' },
  { left: '50%', size: 3, duration: 9.1, delay: 5.0, color: '#E2C285' },
  { left: '56%', size: 4, duration: 11.4, delay: 0.5, color: '#C5A059' },
  { left: '62%', size: 3, duration: 8.8, delay: 2.9, color: '#E2C285' },
  { left: '68%', size: 4, duration: 10.2, delay: 4.1, color: '#C5A059' },
  { left: '74%', size: 2.5, duration: 9.5, delay: 1.5, color: '#E2C285' },
  { left: '80%', size: 4.5, duration: 12.0, delay: 3.7, color: '#C5A059' },
  { left: '85%', size: 3, duration: 8.5, delay: 0.7, color: '#E2C285' },
  { left: '90%', size: 4, duration: 10.9, delay: 2.6, color: '#C5A059' },
  { left: '95%', size: 3, duration: 9.8, delay: 4.8, color: '#E2C285' },
];

const DEPTH_SPARKS = [
  { left: '22%', top: '62%', size: 4, duration: 5.8, delay: 0.4, color: '#E2C285' },
  { left: '37%', top: '70%', size: 5, duration: 6.4, delay: 1.9, color: '#C5A059' },
  { left: '48%', top: '54%', size: 4.5, duration: 5.2, delay: 3.1, color: '#E2C285' },
  { left: '58%', top: '66%', size: 5.5, duration: 6.8, delay: 0.9, color: '#C5A059' },
  { left: '69%', top: '58%', size: 4, duration: 5.5, delay: 2.5, color: '#E2C285' },
  { left: '78%', top: '68%', size: 5, duration: 6.2, delay: 4.0, color: '#C5A059' },
  { left: '30%', top: '48%', size: 3.5, duration: 5.9, delay: 3.6, color: '#E2C285' },
  { left: '63%', top: '44%', size: 4, duration: 6.5, delay: 1.2, color: '#C5A059' },
];

export function HeroSection({
  revealed,
  onExploreMenu,
  onWhatsAppOrder,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);
  const scrollZoomRef = useRef<HTMLDivElement>(null);

  const targetTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0 });
  const userInteractedRef = useRef(false);

  useEffect(() => {
    let rafId = 0;
    const startTime = performance.now();

    const animateCamera = (now: number) => {
      if (!userInteractedRef.current) {
        const t = (now - startTime) * 0.0007;
        targetTiltRef.current.x = Math.sin(t) * 0.36;
        targetTiltRef.current.y = Math.cos(t * 0.85) * 0.26;
      }

      const cur = currentTiltRef.current;
      const tgt = targetTiltRef.current;
      cur.x += (tgt.x - cur.x) * 0.09;
      cur.y += (tgt.y - cur.y) * 0.09;

      const rotY = cur.x * 6.5;
      const rotX = -cur.y * 5.0;

      const scrollY = window.scrollY;
      const vh = Math.max(window.innerHeight, 640);
      const scrollRatio = Math.min(Math.max(scrollY / vh, 0), 1);

      const sceneScale = 1 - scrollRatio * 0.1;
      const sceneOpacity = 1 - scrollRatio * 0.78;
      const sceneTranslateY = scrollRatio * 24;

      if (scrollZoomRef.current) {
        scrollZoomRef.current.style.transform = `translate3d(0, ${sceneTranslateY.toFixed(1)}px, 0) scale(${sceneScale.toFixed(4)})`;
        scrollZoomRef.current.style.opacity = sceneOpacity.toFixed(3);
        scrollZoomRef.current.style.pointerEvents =
          scrollRatio > 0.85 ? 'none' : 'auto';
        scrollZoomRef.current.style.visibility =
          scrollRatio >= 0.995 ? 'hidden' : 'visible';
      }

      if (stageRef.current) {
        stageRef.current.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      if (bgLayerRef.current) {
        const bgX = -cur.x * 26;
        const bgY = -cur.y * 20 + scrollRatio * 42;
        bgLayerRef.current.style.transform = `translate3d(${bgX.toFixed(1)}px, ${bgY.toFixed(1)}px, -80px) scale(1.24)`;
      }

      if (midLayerRef.current) {
        const midX = cur.x * 10;
        const midY = cur.y * 8;
        midLayerRef.current.style.transform = `translate3d(${midX.toFixed(1)}px, ${midY.toFixed(1)}px, 0px)`;
      }

      if (fgLayerRef.current) {
        const fgX = cur.x * 18;
        const fgY = cur.y * 14 - scrollRatio * 18;
        fgLayerRef.current.style.transform = `translate3d(${fgX.toFixed(1)}px, ${fgY.toFixed(1)}px, 50px)`;
      }

      rafId = requestAnimationFrame(animateCamera);
    };

    rafId = requestAnimationFrame(animateCamera);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    userInteractedRef.current = true;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    targetTiltRef.current.x = Math.max(-1, Math.min(1, nx));
    targetTiltRef.current.y = Math.max(-1, Math.min(1, ny));
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    userInteractedRef.current = true;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((touch.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((touch.clientY - rect.top) / rect.height - 0.5) * 2;
    targetTiltRef.current.x = Math.max(-1, Math.min(1, nx));
    targetTiltRef.current.y = Math.max(-1, Math.min(1, ny));
  };

  const handlePointerLeave = () => {
    userInteractedRef.current = false;
  };

  return (
    <>
      <section
        aria-label="Apresentação Brasa e Grão"
        onPointerMove={handlePointerMove}
        onTouchMove={handleTouchMove}
        onPointerLeave={handlePointerLeave}
        className="sticky top-0 z-10 min-h-screen overflow-hidden bg-[#09090B] touch-pan-y"
        style={{ perspective: '1200px' }}
      >
          <div
            ref={scrollZoomRef}
            className="relative min-h-screen flex flex-col justify-between will-change-transform origin-center"
          >
            <div
              ref={stageRef}
              className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 sm:pt-36 sm:pb-14 will-change-transform"
              style={{
                transformStyle: 'preserve-3d',
                perspective: '1200px',
              }}
            >
              {/* CAMADA FUNDO (translateZ(-80px)): Foto + Brasas & Faíscas em direção à câmera */}
              <div
                ref={bgLayerRef}
                aria-hidden="true"
                className="absolute inset-0 z-0 overflow-hidden pointer-events-none will-change-transform"
                style={{
                  transform: 'translate3d(0, 0, -80px) scale(1.24)',
                  transformStyle: 'preserve-3d',
                }}
              >
                {!imageFailed ? (
                  <img
                    src="/src/assets/images/brasa_menu_smash_1796676574060.jpg"
                    alt="Hambúrguer artesanal preparado na brasa com queijo derretido em iluminação escura"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover object-center opacity-60 contrast-[1.06] brightness-[0.9]"
                    style={{
                      animation: 'kenBurns 14s ease-in-out infinite alternate',
                      willChange: 'transform',
                    }}
                  />
                ) : (
                  <div
                    className="w-full h-full bg-[radial-gradient(circle_at_70%_40%,rgba(197,160,89,0.2),#09090B_70%)]"
                    style={{
                      animation: 'kenBurns 14s ease-in-out infinite alternate',
                    }}
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/90 via-[#09090B]/50 to-[#09090B]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(9,9,11,0.94)_0%,rgba(9,9,11,0.42)_55%,rgba(9,9,11,0.88)_100%)]" />

                {EMBER_PARTICLES.map((ember, idx) => (
                  <span
                    key={`ember-${idx}`}
                    className="absolute top-0 rounded-full"
                    style={{
                      left: ember.left,
                      width: `${ember.size}px`,
                      height: `${ember.size}px`,
                      backgroundColor: ember.color,
                      boxShadow: `0 0 14px ${ember.color}`,
                      animation: `floatUp ${ember.duration}s linear ${ember.delay}s infinite`,
                      willChange: 'transform, opacity',
                    }}
                  />
                ))}

                {DEPTH_SPARKS.map((spark, idx) => (
                  <span
                    key={`spark-${idx}`}
                    className="absolute rounded-full"
                    style={{
                      left: spark.left,
                      top: spark.top,
                      width: `${spark.size}px`,
                      height: `${spark.size}px`,
                      backgroundColor: spark.color,
                      boxShadow: `0 0 18px ${spark.color}, 0 0 30px rgba(197,160,89,0.55)`,
                      animation: `sparkTowardCamera ${spark.duration}s cubic-bezier(0.22, 1, 0.36, 1) ${spark.delay}s infinite`,
                      willChange: 'transform, opacity',
                    }}
                  />
                ))}
              </div>

              {/* CAMADA MÉDIA (translateZ(0px)): Névoa animada + Linhas arquitetônicas douradas */}
              <div
                ref={midLayerRef}
                aria-hidden="true"
                className="absolute inset-0 z-[4] pointer-events-none overflow-hidden will-change-transform"
                style={{ transform: 'translate3d(0, 0, 0px)' }}
              >
                <div
                  className="absolute -inset-x-24 -bottom-16 h-[58%] opacity-60"
                  style={{
                    background:
                      'radial-gradient(ellipse 65% 50% at 32% 75%, rgba(197, 160, 89, 0.12), transparent 70%), radial-gradient(ellipse 55% 45% at 75% 65%, rgba(28, 25, 23, 0.78), transparent 70%)',
                    animation: 'smokeDrift 14s ease-in-out infinite alternate',
                  }}
                />

                <div className="max-w-[1280px] h-full mx-auto px-4 sm:px-6 lg:px-8 relative">
                  <span className="hidden md:block absolute top-24 left-6 w-14 h-14 border-t border-l border-[#C5A059]/30" />
                  <span className="hidden md:block absolute top-24 right-6 w-14 h-14 border-t border-r border-[#C5A059]/30" />
                  <span className="hidden md:block absolute bottom-28 right-6 w-20 h-[1px] bg-gradient-to-l from-[#C5A059]/50 to-transparent" />
                </div>
              </div>

              {/* CAMADA FRONTAL (translateZ(50px)): Título monumental, selos e CTAs */}
              <div
                ref={fgLayerRef}
                className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto py-8 will-change-transform flex flex-col justify-between"
                style={{ transform: 'translate3d(0, 0, 50px)' }}
              >
                <div className="max-w-3xl">
                  <p
                    className="inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.25em] text-[#C5A059] mb-6 will-change-transform"
                    style={{
                      opacity: revealed ? 1 : 0,
                      transform: revealed
                        ? 'translate3d(0, 0, 0)'
                        : 'translate3d(0, 28px, 0)',
                      transition:
                        'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                      transitionDelay: '60ms',
                    }}
                  >
                    <span aria-hidden="true">✦</span>
                    <span>Eleito melhor experiência artesanal da região</span>
                  </p>

                  <TextMaskReveal
                    as="h1"
                    ready={revealed}
                    baseDelay={140}
                    lines={[
                      <span key="l1">A arte silenciosa</span>,
                      <span key="l2">
                        do{' '}
                        <em className="italic font-normal text-[#E2C285]">
                          fogo lento
                        </em>{' '}
                        e do
                      </span>,
                      <span key="l3">sabor absoluto.</span>,
                    ]}
                    className="font-serif font-medium text-[#F5F5F5] text-[clamp(2.7rem,5.8vw,5.1rem)] leading-[1.03] tracking-[-0.02em] mb-7 drop-shadow-[0_14px_38px_rgba(0,0,0,0.72)]"
                  />

                  <p
                    className="text-base sm:text-lg text-[#A3A3A3] leading-relaxed max-w-[54ch] mb-10 will-change-transform"
                    style={{
                      opacity: revealed ? 1 : 0,
                      transform: revealed
                        ? 'translate3d(0, 0, 0)'
                        : 'translate3d(0, 28px, 0)',
                      transition:
                        'opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1), transform 0.85s cubic-bezier(0.16, 1, 0.3, 1)',
                      transitionDelay: '460ms',
                    }}
                  >
                    Receitas autorais preparadas diariamente com insumos de
                    origem, técnicas lentas de cocção e apresentação de alta
                    costura — no nosso salão ou na sua mesa.
                  </p>

                  <div
                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 will-change-transform"
                    style={{
                      opacity: revealed ? 1 : 0,
                      transform: revealed
                        ? 'translate3d(0, 0, 0)'
                        : 'translate3d(0, 28px, 0)',
                      transition:
                        'opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1), transform 0.85s cubic-bezier(0.16, 1, 0.3, 1)',
                      transitionDelay: '580ms',
                    }}
                  >
                    <LuxuryButton
                      variant="primary"
                      size="lg"
                      onClick={onExploreMenu}
                      icon={<ArrowDown className="w-4 h-4" aria-hidden="true" />}
                    >
                      Explorar Cardápio
                    </LuxuryButton>

                    <LuxuryButton
                      variant="glass"
                      size="lg"
                      onClick={onWhatsAppOrder}
                      icon={
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      }
                    >
                      Pedir pelo WhatsApp
                    </LuxuryButton>
                  </div>
                </div>
              </div>

              <div
                className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-7 border-t border-white/[0.07] will-change-transform"
                style={{
                  opacity: revealed ? 1 : 0,
                  transform: revealed
                    ? 'translate3d(0, 0, 30px)'
                    : 'translate3d(0, 24px, 30px)',
                  transition:
                    'opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1), transform 0.85s cubic-bezier(0.16, 1, 0.3, 1)',
                  transitionDelay: '700ms',
                }}
              >
                <div className="flex flex-wrap items-center gap-x-8 gap-y-2.5 text-[11px] uppercase tracking-[0.22em] text-[#A3A3A3]">
                  <span className="inline-flex items-center gap-2">
                    <span className="text-[#C5A059]" aria-hidden="true">
                      ★
                    </span>
                    <strong className="font-semibold text-[#E2C285] tabular-nums">
                      <AnimatedCounter
                        target={4.9}
                        decimals={1}
                        suffix="/5"
                        startWhen={revealed}
                      />
                    </strong>
                    <span>
                      (
                      <AnimatedCounter
                        target={1800}
                        suffix="+"
                        startWhen={revealed}
                      />{' '}
                      avaliações)
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline text-white/15"
                  >
                    |
                  </span>
                  <span className="tabular-nums">
                    Entrega Térmica em{' '}
                    <strong className="font-semibold text-[#E2C285]">
                      <AnimatedCounter
                        target={35}
                        suffix=" min"
                        startWhen={revealed}
                      />
                    </strong>
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline text-white/15"
                  >
                    |
                  </span>
                  <span className="inline-flex items-center gap-2 text-[#F5F5F5]">
                    <Flame
                      className="w-3.5 h-3.5 text-[#C5A059]"
                      aria-hidden="true"
                    />
                    <span>
                      <AnimatedCounter
                        target={100}
                        suffix="% Artesanal"
                        startWhen={revealed}
                      />
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

      <div
        aria-label="Destaques da gastronomia Brasa e Grão"
        className="relative z-20 w-full overflow-hidden border-y border-white/[0.07] bg-[#0F0F12] py-4 select-none shadow-[0_-28px_80px_rgba(0,0,0,0.95)]"
      >
        <div
          style={{
            display: 'flex',
            width: 'max-content',
            animation: 'marquee 18s linear infinite',
          }}
        >
          {[0, 1].map((dupIndex) => (
            <div key={dupIndex} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${dupIndex}-${item}`} className="flex items-center">
                  <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#F5F5F5]/85 px-7 whitespace-nowrap">
                    {item}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-1 h-1 rounded-full bg-[#C5A059] shrink-0"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
