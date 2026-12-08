import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Plus, Utensils } from 'lucide-react';
import {
  formatBRL,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from '../data/menuData';
import { CulinaryArtCard } from './CulinaryArtCard';
import {
  ImageCurtainReveal,
  LuxuryButton,
  RevealOnScroll,
  SectionIndex,
  TextMaskReveal,
  Tilt3DCard,
} from './RevealOnScroll';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem, sourceEl?: HTMLElement | null) => void;
  onSelectDish: (item: MenuItem) => void;
}

export function MenuSection({ onAddToCart, onSelectDish }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>(
    'Todos os Destaques',
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  const measureActiveTab = useCallback(() => {
    const activeBtn = tabRefs.current[activeCategory];
    if (!activeBtn) return;
    setPillStyle({
      x: activeBtn.offsetLeft,
      y: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
      ready: true,
    });
  }, [activeCategory]);

  useLayoutEffect(() => {
    measureActiveTab();
    window.addEventListener('resize', measureActiveTab);
    return () => window.removeEventListener('resize', measureActiveTab);
  }, [measureActiveTab]);

  const visibleItems =
    activeCategory === 'Todos os Destaques'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="cardapio"
      className="relative z-20 py-24 md:py-36 border-b border-white/[0.07] bg-[#09090B]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <RevealOnScroll>
              <SectionIndex label="03 — CARDÁPIO AUTORAL" />
            </RevealOnScroll>
            <TextMaskReveal
              as="h2"
              lines={[
                <span key="m1">
                  Seleção diária da{' '}
                  <em className="italic font-normal text-[#E2C285]">brasa</em>
                </span>,
                <span key="m2">à confeitaria fria.</span>,
              ]}
              className="font-serif font-medium text-3xl sm:text-4xl lg:text-[3.2rem] text-[#F5F5F5] leading-[1.05] tracking-[-0.02em]"
            />
          </div>

          <RevealOnScroll delay={100}>
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Categorias do cardápio"
              className="relative flex flex-wrap items-center gap-1.5 p-1.5 rounded-sm bg-[#0F0F12] border border-white/[0.08]"
            >
              {pillStyle.ready && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 rounded-sm bg-[#C5A059] shadow-[0_0_24px_rgba(197,160,89,0.28)] pointer-events-none"
                  style={{
                    width: `${pillStyle.width}px`,
                    height: `${pillStyle.height}px`,
                    transform: `translate3d(${pillStyle.x}px, ${pillStyle.y}px, 0)`,
                    transition:
                      'transform 380ms cubic-bezier(0.16, 1, 0.3, 1), width 380ms cubic-bezier(0.16, 1, 0.3, 1)',
                    willChange: 'transform, width',
                  }}
                />
              )}

              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    ref={(el) => {
                      tabRefs.current[category] = el;
                    }}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative z-10 px-4 py-2 min-h-[40px] text-[11px] font-medium uppercase tracking-[0.18em] rounded-sm transition-colors duration-200 active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#09090B] font-semibold'
                        : 'text-[#A3A3A3] hover:text-[#E2C285]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </RevealOnScroll>
        </div>

        <div
          key={activeCategory}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8"
        >
          {visibleItems.map((item, idx) => (
            <div
              key={`${activeCategory}-${item.id}`}
              style={{
                opacity: 0,
                animation:
                  'cardStaggerIn 620ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
                animationDelay: `${idx * 60}ms`,
              }}
            >
              <Tilt3DCard className="h-full rounded-sm bg-[#0F0F12] border border-white/10 overflow-hidden hover:border-[#C5A059]/60 hover:shadow-[0_20px_48px_-14px_rgba(197,160,89,0.18)]">
                <article className="group h-full flex flex-col justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectDish(item)}
                      aria-label={`Ver detalhes e adicionais de ${item.name}`}
                      className="block w-full text-left cursor-pointer focus-visible:outline-none"
                    >
                      <div
                        className="relative aspect-[4/3] w-full overflow-hidden bg-[#131316] border-b border-white/[0.07] transition-transform duration-500 group-hover:[transform:translate3d(0,0,18px)]"
                        style={{ transformStyle: 'preserve-3d' }}
                      >
                        <ImageCurtainReveal
                          delay={idx * 45}
                          className="w-full h-full"
                        >
                          {item.image && !failedImages[item.id] ? (
                            <img
                              src={item.image}
                              alt={item.imageAlt ?? item.name}
                              referrerPolicy="no-referrer"
                              onError={() => handleImageError(item.id)}
                              className="w-full h-full object-cover contrast-[1.05] brightness-[0.92] group-hover:scale-108 transition-transform duration-700 ease-out"
                            />
                          ) : item.artVariant ? (
                            <CulinaryArtCard variant={item.artVariant} />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#A3A3A3]">
                              <Utensils
                                className="w-7 h-7 mb-2 text-[#C5A059]"
                                aria-hidden="true"
                              />
                              <span className="font-serif text-lg text-[#F5F5F5]">
                                {item.name}
                              </span>
                            </div>
                          )}
                        </ImageCurtainReveal>

                        {item.badge && (
                          <span className="absolute top-3.5 left-3.5 z-20 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] bg-[#09090B]/90 backdrop-blur-xs border border-[#C5A059]/35 text-[#E2C285] rounded-sm">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <div className="px-6 pt-6">
                        <div className="flex items-end justify-between gap-1 mb-3">
                          <h3 className="font-serif text-2xl font-medium text-[#F5F5F5] tracking-tight leading-snug transition-colors duration-200 group-hover:text-[#E2C285] shrink-0 max-w-[68%]">
                            {item.name}
                          </h3>
                          <span
                            aria-hidden="true"
                            className="flex-1 border-b border-dotted border-white/20 mx-2 mb-1.5 min-w-[16px]"
                          />
                          <span className="font-serif text-xl font-medium text-[#E2C285] tabular-nums shrink-0">
                            {formatBRL(item.price)}
                          </span>
                        </div>
                      </div>
                    </button>

                    <p className="px-6 pb-6 text-sm text-[#A3A3A3] leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3 relative z-30">
                    <button
                      type="button"
                      onClick={() => onSelectDish(item)}
                      className="text-[11px] uppercase tracking-[0.22em] text-[#666666] hover:text-[#E2C285] transition-colors cursor-pointer"
                    >
                      Adicionais +
                    </button>

                    <LuxuryButton
                      variant="subtle"
                      size="sm"
                      magnetic={false}
                      onClick={(e) => onAddToCart(item, e.currentTarget)}
                      icon={<Plus className="w-3.5 h-3.5" aria-hidden="true" />}
                    >
                      Adicionar
                    </LuxuryButton>
                  </div>
                </article>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
