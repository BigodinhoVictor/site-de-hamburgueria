import React, { useCallback, useEffect, useRef, useState } from 'react';

export function useScrollProgress() {
  const [scrollY, setScrollY] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const currentY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(Math.max(currentY / docHeight, 0), 1) : 0;
      setScrollY(currentY);
      setProgress(ratio);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { scrollY, progress };
}

interface CurtainPreloaderProps {
  onRevealStart: () => void;
}

export function CurtainPreloader({ onRevealStart }: CurtainPreloaderProps) {
  const [lineFilled, setLineFilled] = useState(false);
  const [lifting, setLifting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    const t0 = requestAnimationFrame(() => {
      setLineFilled(true);
    });

    const liftTimer = window.setTimeout(() => {
      setLifting(true);
      onRevealStart();
    }, 1150);

    const unmountTimer = window.setTimeout(() => {
      setUnmounted(true);
    }, 2050);

    return () => {
      cancelAnimationFrame(t0);
      window.clearTimeout(liftTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [onRevealStart]);

  if (unmounted) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-[#F6F8FC] flex flex-col items-center justify-center px-6"
      style={{
        transform: lifting
          ? 'translate3d(0, -100%, 0)'
          : 'translate3d(0, 0, 0)',
        transition: 'transform 0.85s cubic-bezier(0.76, 0, 0.24, 1)',
        pointerEvents: lifting ? 'none' : 'auto',
        willChange: 'transform',
      }}
    >
      <div
        className="flex flex-col items-center gap-6"
        style={{
          opacity: lifting ? 0 : 1,
          transform: lifting
            ? 'translate3d(0, -16px, 0)'
            : 'translate3d(0, 0, 0)',
          transition: 'opacity 0.4s ease, transform 0.4s ease',
        }}
      >
        <svg
          width="52"
          height="52"
          viewBox="0 0 56 56"
          fill="none"
          className="shrink-0"
        >
          <rect
            x="28"
            y="4"
            width="33.94"
            height="33.94"
            transform="rotate(45 28 4)"
            stroke="#0284C7"
            strokeWidth="1.2"
            strokeOpacity="0.9"
          />
          <rect
            x="28"
            y="10"
            width="25.46"
            height="25.46"
            transform="rotate(45 28 10)"
            stroke="#0EA5E9"
            strokeWidth="0.9"
            strokeOpacity="0.55"
          />
          <text
            x="28"
            y="32"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="12"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontWeight="600"
            letterSpacing="2"
          >
            A&amp;P
          </text>
        </svg>

        <div className="text-center space-y-1.5">
          <span className="block font-serif text-3xl sm:text-4xl font-medium tracking-[0.06em] text-[#0F172A]">
            ATELIER PAW
          </span>
          <span className="block text-[10px] uppercase tracking-[0.32em] text-[#0284C7]">
            Pet Boutique &amp; Spa
          </span>
        </div>

        <div className="w-48 sm:w-56 h-[1.5px] bg-slate-900/10 overflow-hidden">
          <div
            className="h-full bg-[#0284C7] origin-left"
            style={{
              transform: lineFilled ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'transform 1.05s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: '0 0 14px rgba(14, 165, 233, 0.55)',
            }}
          />
        </div>
      </div>
    </div>
  );
}

interface ImageCurtainRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function ImageCurtainReveal({
  children,
  delay = 0,
  className = '',
}: ImageCurtainRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }

    let observer: IntersectionObserver | null = null;
    const rafId = requestAnimationFrame(() => {
      observer = new window.IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setRevealed(true);
              observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12 },
      );
      observer.observe(el);
    });

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div
        className="w-full h-full will-change-transform"
        style={{
          transform: revealed ? 'scale(1)' : 'scale(1.22)',
          transition: 'transform 1.05s cubic-bezier(0.16, 1, 0.3, 1)',
          transitionDelay: delay > 0 ? `${delay}ms` : '0ms',
        }}
      >
        {children}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_60%,rgba(15,23,42,0.16)_100%)]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-[#E6EDF7] pointer-events-none will-change-transform"
        style={{
          transform: revealed
            ? 'translate3d(100%, 0, 0)'
            : 'translate3d(0, 0, 0)',
          transition: 'transform 0.9s cubic-bezier(0.77, 0, 0.175, 1)',
          transitionDelay: delay > 0 ? `${delay}ms` : '0ms',
        }}
      />
    </div>
  );
}

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  startWhen?: boolean;
  useGrouping?: boolean;
}

export function AnimatedCounter({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1500,
  startWhen,
  useGrouping = true,
}: AnimatedCounterProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);
  const [displayValue, setDisplayValue] = useState(0);
  const startedRef = useRef(false);

  const isControlled = typeof startWhen === 'boolean';

  useEffect(() => {
    if (isControlled) return;
    const el = spanRef.current;
    if (!el) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isControlled]);

  const shouldStart = isControlled ? startWhen : inView;

  useEffect(() => {
    if (!shouldStart || startedRef.current) return;
    startedRef.current = true;

    let rafId = 0;
    const startTime = performance.now();

    const easeOutExpo = (t: number) =>
      t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawProgress = Math.min(elapsed / duration, 1);
      const eased = easeOutExpo(rawProgress);
      setDisplayValue(target * eased);

      if (rawProgress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldStart, target, duration]);

  const formatted = displayValue.toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping,
  });

  return (
    <span ref={spanRef} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface RevealOnScrollProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function RevealOnScroll({
  children,
  delay = 0,
  className = '',
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    let observer: IntersectionObserver | null = null;
    const rafId = requestAnimationFrame(() => {
      observer = new window.IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setIsVisible(true);
              observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.1 },
      );
      observer.observe(element);
    });

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? 'translate3d(0, 0, 0) scale(1)'
          : 'translate3d(0, 44px, 0) scale(0.96)',
        transition:
          'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: delay > 0 ? `${delay}ms` : '0ms',
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}

interface TextMaskRevealProps {
  lines: React.ReactNode[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  baseDelay?: number;
  ready?: boolean;
}

export function TextMaskReveal({
  lines,
  as = 'h2',
  className = '',
  baseDelay = 0,
  ready,
}: TextMaskRevealProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const [inView, setInView] = useState(false);

  const isControlled = typeof ready === 'boolean';

  useEffect(() => {
    if (isControlled) return;
    const el = containerRef.current;
    if (!el) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    let observer: IntersectionObserver | null = null;
    const rafId = requestAnimationFrame(() => {
      observer = new window.IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setInView(true);
              observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.15 },
      );
      observer.observe(el);
    });

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [isControlled]);

  const active = isControlled ? ready : inView;
  const Tag = as;

  return (
    <Tag ref={containerRef} className={className}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden pb-[0.06em]">
          <span
            className="block will-change-transform"
            style={{
              opacity: active ? 1 : 0,
              transform: active
                ? 'translate3d(0, 0, 0) rotate(0deg)'
                : 'translate3d(0, 110%, 0) rotate(2deg)',
              transition:
                'transform 0.95s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.7s ease-out',
              transitionDelay: `${baseDelay + idx * 110}ms`,
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
}

export function Tilt3DCard({ children, className = '' }: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);
  const holoRef = useRef<HTMLDivElement>(null);
  const rimRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const applyTilt = useCallback(
    (clientX: number, clientY: number, intensity = 10) => {
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

      const rotateY = (relX - 0.5) * intensity;
      const rotateX = (0.5 - relY) * intensity;
      const shineX = Math.round(relX * 100);
      const shineY = Math.round(relY * 100);
      const holoAngle = Math.round(105 + (relX - 0.5) * 45);
      const holoPos = Math.round(relX * 120 - 10);

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        if (cardRef.current) {
          cardRef.current.style.transition =
            'transform 90ms ease-out, border-color 280ms ease, box-shadow 280ms ease';
          cardRef.current.style.transform = `perspective(1050px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -6px, 0)`;
        }
        if (shineRef.current) {
          shineRef.current.style.opacity = '1';
          shineRef.current.style.background = `radial-gradient(420px circle at ${shineX}% ${shineY}%, rgba(14, 165, 233, 0.12), rgba(2, 132, 199, 0.04) 40%, transparent 72%)`;
        }
        if (holoRef.current) {
          holoRef.current.style.opacity = '1';
          holoRef.current.style.background = `linear-gradient(${holoAngle}deg, transparent ${Math.max(0, holoPos - 26)}%, rgba(56, 189, 248, 0.14) ${holoPos}%, rgba(255, 255, 255, 0.45) ${holoPos + 6}%, transparent ${Math.min(100, holoPos + 28)}%)`;
        }
        if (rimRef.current) {
          rimRef.current.style.opacity = '1';
          rimRef.current.style.background = `radial-gradient(280px circle at ${shineX}% ${shineY}%, rgba(14, 165, 233, 0.85), rgba(2, 132, 199, 0.35) 45%, transparent 75%)`;
        }
      });
    },
    [],
  );

  const resetTilt = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (cardRef.current) {
      cardRef.current.style.transition =
        'transform 560ms cubic-bezier(0.34, 1.56, 0.64, 1), border-color 300ms ease, box-shadow 300ms ease';
      cardRef.current.style.transform =
        'perspective(1050px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    }
    if (shineRef.current) shineRef.current.style.opacity = '0';
    if (holoRef.current) holoRef.current.style.opacity = '0';
    if (rimRef.current) rimRef.current.style.opacity = '0';
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (
        typeof window !== 'undefined' &&
        !window.matchMedia('(hover: hover) and (pointer: fine)').matches
      ) {
        return;
      }
      applyTilt(e.clientX, e.clientY, 10);
    },
    [applyTilt],
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const touch = e.touches[0];
      if (!touch) return;
      applyTilt(touch.clientX, touch.clientY, 7);
    },
    [applyTilt],
  );

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      onTouchEnd={resetTilt}
      onTouchCancel={resetTilt}
      className={`relative will-change-transform active:scale-[0.985] ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        transition:
          'transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1), border-color 300ms ease, box-shadow 300ms ease',
      }}
    >
      <div
        ref={rimRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] p-[1px] opacity-0 transition-opacity duration-300"
        style={{
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      <div
        ref={shineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
      />
      <div
        ref={holoRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 mix-blend-screen"
      />
      {children}
    </div>
  );
}

interface RimGlowCardProps {
  children: React.ReactNode;
  className?: string;
}

export function RimGlowCard({ children, className = '' }: RimGlowCardProps) {
  const rimRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const updateGlow = useCallback((clientX: number, clientY: number, el: HTMLDivElement) => {
    const rect = el.getBoundingClientRect();
    const xPct = Math.round(((clientX - rect.left) / rect.width) * 100);
    const yPct = Math.round(((clientY - rect.top) / rect.height) * 100);

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (rimRef.current) {
        rimRef.current.style.opacity = '1';
        rimRef.current.style.background = `radial-gradient(240px circle at ${xPct}% ${yPct}%, rgba(14, 165, 233, 0.85), rgba(2, 132, 199, 0.32) 48%, transparent 78%)`;
      }
      if (shineRef.current) {
        shineRef.current.style.opacity = '1';
        shineRef.current.style.background = `radial-gradient(320px circle at ${xPct}% ${yPct}%, rgba(14, 165, 233, 0.07), transparent 68%)`;
      }
    });
  }, []);

  const clearGlow = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (rimRef.current) rimRef.current.style.opacity = '0';
    if (shineRef.current) shineRef.current.style.opacity = '0';
  }, []);

  return (
    <div
      onMouseMove={(e) => updateGlow(e.clientX, e.clientY, e.currentTarget)}
      onMouseLeave={clearGlow}
      onTouchStart={(e) => {
        const t = e.touches[0];
        if (t) updateGlow(t.clientX, t.clientY, e.currentTarget);
      }}
      onTouchEnd={clearGlow}
      className={`relative ${className}`}
    >
      <div
        ref={rimRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] p-[1px] opacity-0 transition-opacity duration-300"
        style={{
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      <div
        ref={shineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
      />
      {children}
    </div>
  );
}

export function ScrollProgressBar() {
  const { progress } = useScrollProgress();

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#0284C7] origin-left z-[60] pointer-events-none shadow-[0_0_10px_rgba(14,165,233,0.6)]"
      style={{
        transform: `scale3d(${progress}, 1, 1)`,
        transition: 'transform 80ms ease-out',
      }}
    />
  );
}

export function SectionIndex({ label }: { label: string }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#0284C7] mb-4">
      {label}
    </p>
  );
}

interface RippleItem {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface LuxuryButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'glass' | 'subtle';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  magnetic?: boolean;
  className?: string;
}

export function LuxuryButton({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  magnetic = true,
  className = '',
  type = 'button',
  onPointerDown,
  onMouseMove,
  onMouseLeave,
  ...props
}: LuxuryButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const rafRef = useRef<number>(0);

  const sizeClasses = {
    sm: 'px-4 py-2 text-[11px] tracking-[0.16em] min-h-[40px]',
    md: 'px-6 py-3 text-xs tracking-[0.18em] min-h-[44px]',
    lg: 'px-7 py-3.5 text-xs tracking-[0.18em] min-h-[48px]',
  }[size];

  const variantClasses = {
    primary:
      'bg-[#0284C7] text-white font-semibold uppercase border border-transparent hover:bg-[#0369A1] hover:shadow-[0_10px_28px_rgba(2,132,199,0.28)]',
    glass:
      'bg-white/80 text-[#0F172A] font-medium uppercase border border-slate-900/15 backdrop-blur-md hover:border-[#0284C7]/70 hover:bg-white',
    subtle:
      'bg-[#EEF3F9] text-[#0369A1] font-medium uppercase border border-slate-900/10 hover:border-[#0284C7]/60 hover:bg-[#E2ECF7] hover:text-[#0F172A]',
  }[variant];

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const btn = buttonRef.current;
    if (btn) {
      const rect = btn.getBoundingClientRect();
      const sizePx = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - sizePx / 2;
      const y = e.clientY - rect.top - sizePx / 2;
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-2), { id, x, y, size: sizePx }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 600);
    }
    onPointerDown?.(e);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (
      magnetic &&
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      buttonRef.current
    ) {
      const rect = buttonRef.current.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      const clampedX = Math.max(-7, Math.min(7, dx));
      const clampedY = Math.max(-5, Math.min(5, dy));

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        if (buttonRef.current) {
          buttonRef.current.style.transition =
            'transform 120ms ease-out, background-color 220ms ease, border-color 220ms ease, box-shadow 250ms ease';
          buttonRef.current.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
        }
      });
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (buttonRef.current) {
      buttonRef.current.style.transition =
        'transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1), background-color 220ms ease, border-color 220ms ease, box-shadow 250ms ease';
      buttonRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
    onMouseLeave?.(e);
  };

  return (
    <button
      ref={buttonRef}
      type={type}
      onPointerDown={handlePointerDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-sm whitespace-nowrap shrink-0 cursor-pointer select-none active:scale-95 disabled:opacity-50 disabled:pointer-events-none will-change-transform ${sizeClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {variant === 'primary' ? (
        <>
          <span
            aria-hidden="true"
            style={{
              animation:
                'shineSweep 4.5s cubic-bezier(0.16, 1, 0.3, 1) infinite',
            }}
            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none"
          />
        </>
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-[#38BDF8]/20 to-transparent pointer-events-none"
        />
      )}

      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="absolute rounded-full bg-white/35 pointer-events-none"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            animation:
              'buttonRipple 580ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
          }}
        />
      ))}

      <span className="relative z-10 inline-flex items-center gap-2">
        <span>{children}</span>
        {icon && (
          <span className="inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
            {icon}
          </span>
        )}
      </span>
    </button>
  );
}
