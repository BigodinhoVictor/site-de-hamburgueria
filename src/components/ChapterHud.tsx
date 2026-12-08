import { useEffect, useState } from 'react';

export interface HudChapter {
  code: string;
  label: string;
  targetId: string;
}

const HUD_CHAPTERS: HudChapter[] = [
  { code: '00', label: 'Início', targetId: 'hero' },
  { code: '01', label: 'A Casa', targetId: 'experiencia' },
  { code: '02', label: 'Arquitetura', targetId: 'detalhes' },
  { code: '03', label: 'Cardápio', targetId: 'cardapio' },
  { code: '04', label: 'Artesanal', targetId: 'artesanal' },
  { code: '05', label: 'Avaliações', targetId: 'avaliacoes' },
  { code: '06', label: 'Unidades', targetId: 'unidades' },
];

export function ChapterHud() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const computeActive = () => {
      const anchorY = window.innerHeight * 0.42;
      let currentIdx = 0;

      for (let i = 0; i < HUD_CHAPTERS.length; i++) {
        const el = document.getElementById(HUD_CHAPTERS[i].targetId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          currentIdx = i;
        }
      }

      setActiveIndex(currentIdx);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleJump = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const progressRatio = activeIndex / (HUD_CHAPTERS.length - 1);

  return (
    <aside
      aria-label="Indicador de capítulos da experiência"
      className="hidden lg:flex fixed right-5 xl:right-7 top-1/2 -translate-y-1/2 z-40 flex-col items-end select-none"
    >
      <div className="relative flex flex-col gap-3.5 py-2 pr-3">
        <div
          aria-hidden="true"
          className="absolute right-[5px] top-3 bottom-3 w-[1px] bg-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute right-[5px] top-3 bottom-3 w-[1.5px] bg-[#C5A059] origin-top shadow-[0_0_10px_rgba(197,160,89,0.75)]"
          style={{
            transform: `scaleY(${progressRatio})`,
            transition: 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />

        {HUD_CHAPTERS.map((chapter, idx) => {
          const isActive = idx === activeIndex;
          const isPassed = idx <= activeIndex;

          return (
            <button
              key={chapter.code}
              type="button"
              onClick={() => handleJump(chapter.targetId)}
              aria-current={isActive ? 'step' : undefined}
              className="group relative flex items-center justify-end gap-3 py-0.5 cursor-pointer focus-visible:outline-none"
            >
              <span
                className={`text-[10px] uppercase tracking-[0.22em] transition-all duration-300 ${
                  isActive
                    ? 'opacity-100 translate-x-0 text-[#E2C285] font-medium'
                    : 'opacity-0 translate-x-2 group-hover:opacity-90 group-hover:translate-x-0 text-[#A3A3A3]'
                }`}
              >
                {chapter.label}
              </span>

              <span
                className={`font-mono text-[10px] tracking-widest tabular-nums transition-colors duration-200 ${
                  isActive
                    ? 'text-[#E2C285] font-semibold'
                    : isPassed
                      ? 'text-[#C5A059]/75'
                      : 'text-[#666666] group-hover:text-[#A3A3A3]'
                }`}
              >
                {chapter.code}
              </span>

              <span
                aria-hidden="true"
                className={`relative -mr-[14.5px] w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                  isActive
                    ? 'bg-[#C5A059] border-[#E2C285] scale-110 shadow-[0_0_12px_rgba(226,194,133,0.9)]'
                    : isPassed
                      ? 'bg-[#09090B] border-[#C5A059]/70 scale-90'
                      : 'bg-[#09090B] border-white/25 scale-75 group-hover:border-[#C5A059]/60'
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
