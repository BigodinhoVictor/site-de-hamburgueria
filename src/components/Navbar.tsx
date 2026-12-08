import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { LuxuryButton } from './RevealOnScroll';

interface NavbarProps {
  cartCount: number;
  cartPulse?: boolean;
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

const NAV_LINKS = [
  { href: '#experiencia', label: 'A Casa' },
  { href: '#detalhes', label: 'Arquitetura' },
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#artesanal', label: 'Artesanal' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#unidades', label: 'Unidades' },
];

export function Navbar({
  cartCount,
  cartPulse = false,
  onOpenCart,
  onOpenReservation,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-out ${
          scrolled
            ? 'bg-[#09090B]/88 backdrop-blur-md border-b border-white/[0.07]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#hero"
            className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 transition-transform duration-500 group-hover:rotate-45"
            >
              <rect
                x="4"
                y="4"
                width="16"
                height="16"
                transform="rotate(45 12 12)"
                stroke="#C5A059"
                strokeWidth="1.25"
              />
              <circle cx="12" cy="12" r="2.5" fill="#E2C285" />
            </svg>
            <span className="font-serif text-xl sm:text-2xl font-medium tracking-[0.04em] text-[#F5F5F5]">
              BRASA &amp; GRÃO
            </span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-[#A3A3A3] hover:text-[#E2C285] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-0 h-[1px] bg-[#C5A059] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              id="navbar-cart-target"
              type="button"
              onClick={onOpenCart}
              aria-label={`Abrir sacola de pedidos (${cartCount} itens)`}
              className={`relative inline-flex items-center justify-center w-11 h-11 rounded-sm border bg-white/[0.03] text-[#F5F5F5] hover:border-[#C5A059]/60 hover:text-[#E2C285] transition-all duration-300 active:scale-95 cursor-pointer ${
                cartPulse
                  ? 'scale-125 border-[#E2C285] text-[#E2C285] shadow-[0_0_24px_rgba(226,194,133,0.65)]'
                  : 'border-white/10'
              }`}
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#C5A059] text-[#09090B] text-[11px] font-bold tabular-nums inline-flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <div className="hidden sm:block">
              <LuxuryButton
                variant="primary"
                size="sm"
                onClick={onOpenReservation}
              >
                Fazer Reserva
              </LuxuryButton>
            </div>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-white/10 bg-white/[0.03] text-[#F5F5F5] hover:border-[#C5A059]/60 transition-all duration-200 active:scale-95 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#09090B] flex flex-col justify-between p-6 lg:hidden animate-panel-in">
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
            <span className="font-serif text-2xl font-medium tracking-[0.04em] text-[#F5F5F5]">
              BRASA &amp; GRÃO
            </span>
            <button
              type="button"
              aria-label="Fechar menu"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-white/10 bg-[#0F0F12] text-[#F5F5F5] active:scale-95 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Navegação móvel em tela cheia"
            className="flex flex-col gap-4 my-auto"
          >
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="group flex items-baseline gap-4 py-2 font-serif text-3xl sm:text-4xl font-normal text-[#F5F5F5] hover:text-[#E2C285] transition-colors"
              >
                <span className="font-mono text-xs text-[#C5A059] tracking-widest">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/[0.07] flex flex-col gap-3">
            <LuxuryButton
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
            >
              Fazer Reserva
            </LuxuryButton>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#666666] text-center">
              Alameda Lorena, 1420 · Jardins, São Paulo
            </p>
          </div>
        </div>
      )}
    </>
  );
}
