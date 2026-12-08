/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { ChapterHud } from './components/ChapterHud';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { InteractiveShowcaseSection } from './components/InteractiveShowcaseSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import {
  CartDrawer,
  DishDetailModal,
  MobileFloatingBar,
  ReservationModal,
  type CartItem,
} from './components/OrderAndReservationModals';
import {
  CurtainPreloader,
  ScrollProgressBar,
} from './components/RevealOnScroll';
import { RitualAndComboSection } from './components/RitualAndComboSection';
import { TestimonialsAndFooter } from './components/TestimonialsAndFooter';
import { type MenuAddon, type MenuItem } from './data/menuData';

interface FlyingParticle {
  id: number;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  active: boolean;
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const [flyingParticles, setFlyingParticles] = useState<FlyingParticle[]>([]);

  const spotlightRef = useRef<HTMLDivElement>(null);
  const textureRevealRef = useRef<HTMLDivElement>(null);
  const hasPointerMovedRef = useRef(false);

  const totalItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleRevealStart = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    let rafId = 0;
    let ambientRaf = 0;
    const startTime = performance.now();

    const applyTorchCoords = (xPx: string, yPx: string) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty('--x', xPx);
        spotlightRef.current.style.setProperty('--y', yPx);
      }
      if (textureRevealRef.current) {
        textureRevealRef.current.style.setProperty('--x', xPx);
        textureRevealRef.current.style.setProperty('--y', yPx);
      }
    };

    const runAmbientPulse = (now: number) => {
      if (hasPointerMovedRef.current) return;
      const t = (now - startTime) * 0.0011;
      const cx = 50 + Math.sin(t) * 10;
      const cy = 42 + Math.cos(t * 0.85) * 8;
      applyTorchCoords(`${cx.toFixed(1)}%`, `${cy.toFixed(1)}%`);
      ambientRaf = requestAnimationFrame(runAmbientPulse);
    };

    ambientRaf = requestAnimationFrame(runAmbientPulse);

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      hasPointerMovedRef.current = true;
      if (rafId) cancelAnimationFrame(rafId);
      const x = event.clientX;
      const y = event.clientY;
      rafId = requestAnimationFrame(() => {
        applyTorchCoords(`${x}px`, `${y}px`);
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (ambientRaf) cancelAnimationFrame(ambientRaf);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  const launchFlyToCart = useCallback((sourceEl?: HTMLElement | null) => {
    if (!sourceEl || typeof window === 'undefined') return;

    const mobileTarget = document.getElementById('mobile-cart-target');
    const desktopTarget = document.getElementById('navbar-cart-target');

    const isMobileVisible =
      mobileTarget && mobileTarget.getBoundingClientRect().width > 0;
    const targetEl = isMobileVisible ? mobileTarget : desktopTarget;
    if (!targetEl) return;

    const sRect = sourceEl.getBoundingClientRect();
    const tRect = targetEl.getBoundingClientRect();

    const startX = sRect.left + sRect.width / 2;
    const startY = sRect.top + sRect.height / 2;
    const endX = tRect.left + tRect.width / 2;
    const endY = tRect.top + tRect.height / 2;

    const id = Date.now() + Math.random();
    setFlyingParticles((prev) => [
      ...prev.slice(-4),
      {
        id,
        startX,
        startY,
        dx: endX - startX,
        dy: endY - startY,
        active: false,
      },
    ]);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setFlyingParticles((prev) =>
          prev.map((p) => (p.id === id ? { ...p, active: true } : p)),
        );
      });
    });

    window.setTimeout(() => {
      setCartPulse(true);
      window.setTimeout(() => setCartPulse(false), 360);
    }, 560);

    window.setTimeout(() => {
      setFlyingParticles((prev) => prev.filter((p) => p.id !== id));
    }, 700);
  }, []);

  const handleAddToCart = (
    item: MenuItem,
    selectedAddons: MenuAddon[] = [],
    openDrawer = false,
    sourceEl?: HTMLElement | null,
  ) => {
    const addonIds = selectedAddons
      .map((a) => a.id)
      .sort()
      .join(',');
    const cartKey = `${item.id}::${addonIds}`;

    setCart((prev) => {
      const existing = prev.find((entry) => entry.cartKey === cartKey);
      if (existing) {
        return prev.map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }
      return [...prev, { cartKey, item, selectedAddons, quantity: 1 }];
    });

    if (sourceEl && !openDrawer) {
      launchFlyToCart(sourceEl);
    }

    if (openDrawer) {
      setCartOpen(true);
    } else {
      setToastMessage(`${item.name} adicionado à sacola`);
    }
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const scrollToMenu = () => {
    const el = document.getElementById('cardapio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-[#0F172A] relative pb-16 md:pb-0">
      <style>{`
        @keyframes kenBurns {
          0% {
            transform: scale(1) translate3d(0, 0, 0);
          }
          100% {
            transform: scale(1.16) translate3d(-1.5%, -1.5%, 0);
          }
        }

        @keyframes sparkTowardCamera {
          0% {
            transform: translate3d(0, 40px, -160px) scale(0.35);
            opacity: 0;
          }
          22% {
            opacity: 0.95;
          }
          75% {
            opacity: 0.7;
          }
          100% {
            transform: translate3d(-16px, -60px, 160px) scale(2.1);
            opacity: 0;
          }
        }

        @keyframes studioDustFloat {
          0% {
            transform: translate3d(0, 14px, 0) scale(0.85) rotate(0deg);
            opacity: 0.25;
          }
          50% {
            transform: translate3d(8px, -16px, 0) scale(1.1) rotate(90deg);
            opacity: 0.9;
          }
          100% {
            transform: translate3d(-4px, 14px, 0) scale(0.85) rotate(180deg);
            opacity: 0.25;
          }
        }

        @keyframes floatUp {
          0% {
            transform: translate3d(0, 100vh, 0) scale(0.45);
            opacity: 0;
          }
          18% {
            opacity: 0.92;
          }
          55% {
            opacity: 0.55;
          }
          82% {
            opacity: 0.85;
          }
          100% {
            transform: translate3d(0, -18vh, 0) scale(1.45);
            opacity: 0;
          }
        }

        @keyframes smokeDrift {
          0% {
            transform: translate3d(-4%, 2%, 0) scale(1);
            opacity: 0.45;
          }
          100% {
            transform: translate3d(4%, -3%, 0) scale(1.08);
            opacity: 0.72;
          }
        }

        @keyframes marquee {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @keyframes shineSweep {
          0%, 70% {
            transform: translate3d(-130%, 0, 0) skewX(-18deg);
          }
          100% {
            transform: translate3d(240%, 0, 0) skewX(-18deg);
          }
        }

        @keyframes buttonRipple {
          0% {
            transform: scale(0);
            opacity: 0.5;
          }
          100% {
            transform: scale(2.6);
            opacity: 0;
          }
        }

        @keyframes cardStaggerIn {
          0% {
            opacity: 0;
            transform: translate3d(0, 32px, 0) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes modalScaleIn {
          0% {
            opacity: 0;
            transform: scale(0.92);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes connectorGrow {
          0% {
            transform: scaleX(0);
            opacity: 0.2;
          }
          100% {
            transform: scaleX(1);
            opacity: 1;
          }
        }

        @keyframes holoCardIn {
          0% {
            opacity: 0;
            transform: translate3d(0, 10px, 0) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
      `}</style>

      <CurtainPreloader onRevealStart={handleRevealStart} />

      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[45] opacity-[0.018]"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="obsidian-paper-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#obsidian-paper-grain)"
          />
        </svg>
      </div>

      {/* Textura geométrica sutil revelada pelo ponteiro */}
      <div
        ref={textureRevealRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[29]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(2, 132, 199, 0.24) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          WebkitMaskImage:
            'radial-gradient(320px circle at var(--x, 50%) var(--y, 42%), rgba(0,0,0,0.85), transparent 72%)',
          maskImage:
            'radial-gradient(320px circle at var(--x, 50%) var(--y, 42%), rgba(0,0,0,0.85), transparent 72%)',
        }}
      />

      {/* Halo luminoso futurista em Safira & Ciano */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-30"
        style={{
          background:
            'radial-gradient(540px circle at var(--x, 50%) var(--y, 42%), rgba(14, 165, 233, 0.1), rgba(2, 132, 199, 0.03) 30%, transparent 56%)',
        }}
      />

      {/* Partículas Fly-to-Cart com rastro luminoso */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[75]"
      >
        {flyingParticles.map((p) => (
          <div key={p.id}>
            {[0, 1, 2].map((trailIdx) => {
              const size = 13 - trailIdx * 3.5;
              const delay = trailIdx * 42;
              return (
                <span
                  key={trailIdx}
                  style={{
                    position: 'fixed',
                    left: `${p.startX}px`,
                    top: `${p.startY}px`,
                    width: `${size}px`,
                    height: `${size}px`,
                    marginLeft: `${-size / 2}px`,
                    marginTop: `${-size / 2}px`,
                    borderRadius: '9999px',
                    background:
                      trailIdx === 0
                        ? 'radial-gradient(circle, #FFFFFF 0%, #38BDF8 48%, #0284C7 100%)'
                        : '#0284C7',
                    boxShadow:
                      '0 0 18px rgba(56, 189, 248, 0.9), 0 0 32px rgba(2, 132, 199, 0.55)',
                    transform: p.active
                      ? `translate3d(${p.dx}px, ${p.dy}px, 0) scale(0.42)`
                      : 'translate3d(0, 0, 0) scale(1.2)',
                    opacity: p.active ? 0.12 : 1 - trailIdx * 0.25,
                    transition: `transform 580ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, opacity 580ms ease-in ${delay}ms`,
                    willChange: 'transform, opacity',
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>

      <ScrollProgressBar />
      <ChapterHud />
      <Navbar
        cartCount={totalItems}
        cartPulse={cartPulse}
        onOpenCart={() => setCartOpen(true)}
        onOpenReservation={() => setReservationOpen(true)}
      />

      <main className="relative">
        <div
          id="hero"
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-screen pointer-events-none"
        />
        <HeroSection
          revealed={heroRevealed}
          onExploreMenu={scrollToMenu}
          onWhatsAppOrder={() => setCartOpen(true)}
        />
        <ExperienceSection />
        <InteractiveShowcaseSection
          onInspectSignatureDish={(item) => setSelectedDish(item)}
        />
        <MenuSection
          onAddToCart={(item, sourceEl) =>
            handleAddToCart(item, [], false, sourceEl)
          }
          onSelectDish={(item) => setSelectedDish(item)}
        />
        <RitualAndComboSection
          onAddCombo={(item, sourceEl) =>
            handleAddToCart(item, [], false, sourceEl)
          }
          onOrderComboWhatsApp={(item) => handleAddToCart(item, [], true)}
        />
        <TestimonialsAndFooter
          onOpenReservation={() => setReservationOpen(true)}
        />
      </main>

      <MobileFloatingBar
        cartCount={totalItems}
        cartPulse={cartPulse}
        onGoMenu={scrollToMenu}
        onOpenReservation={() => setReservationOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <DishDetailModal
        item={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToOrder={(item, addons) => handleAddToCart(item, addons, true)}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-5 right-4 sm:right-5 z-40 max-w-sm rounded-sm bg-white/95 backdrop-blur-md border border-[#0284C7]/35 shadow-[0_20px_50px_rgba(15,23,42,0.14)] px-4 py-3 flex items-center gap-3 animate-panel-in"
        >
          <span className="w-6 h-6 rounded-full bg-[#0284C7]/12 text-[#0284C7] inline-flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <span className="text-xs sm:text-sm text-[#0F172A] leading-snug">
            {toastMessage}
          </span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#0284C7] hover:underline whitespace-nowrap shrink-0 cursor-pointer ml-1"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ver Sacola</span>
          </button>
        </div>
      )}
    </div>
  );
}
