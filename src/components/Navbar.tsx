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
  { href: '#experiencia', label: 'O Ateliê' },
  { href: '#detalhes', label: 'Essenciais' },
  { href: '#cardapio', label: 'Serviços' },
  { href: '#artesanal', label: 'Método' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#unidades', label: 'Unidade' },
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
            ? 'bg-white/85 backdrop-blur-xl border-b border-slate-900/[0.08] shadow-[0_4px_24px_rgba(15,23,42,0.05)]'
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
                stroke="#0284C7"
                strokeWidth="1.4"
              />
              <circle cx="12" cy="12" r="2.5" fill="#0EA5E9" />
            </svg>
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.04em] text-[#0F172A]">
              ATELIER PAW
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
                className="group relative py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-[#475569] hover:text-[#0284C7] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#0284C7] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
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
              className={`relative inline-flex items-center justify-center w-11 h-11 rounded-sm border bg-white/80 backdrop-blur-sm text-[#0F172A] hover:border-[#0284C7]/60 hover:text-[#0284C7] transition-all duration-300 active:scale-95 cursor-pointer ${
                cartPulse
                  ? 'scale-125 border-[#0284C7] text-[#0284C7] shadow-[0_0_24px_rgba(14,165,233,0.4)]'
                  : 'border-slate-900/12'
              }`}
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#0284C7] text-white text-[11px] font-bold tabular-nums inline-flex items-center justify-center">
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
                Agendar Horário
              </LuxuryButton>
            </div>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-slate-900/12 bg-white/80 text-[#0F172A] hover:border-[#0284C7]/60 transition-all duration-200 active:scale-95 cursor-pointer"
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
        <div className="fixed inset-0 z-50 bg-[#F6F8FC] flex flex-col justify-between p-6 lg:hidden animate-panel-in">
          <div className="flex items-center justify-between pb-4 border-b border-slate-900/[0.08]">
            <span className="font-serif text-2xl font-semibold tracking-[0.04em] text-[#0F172A]">
              ATELIER PAW
            </span>
            <button
              type="button"
              aria-label="Fechar menu"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-slate-900/12 bg-white text-[#0F172A] active:scale-95 cursor-pointer"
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
                className="group flex items-baseline gap-4 py-2 font-serif text-3xl sm:text-4xl font-normal text-[#0F172A] hover:text-[#0284C7] transition-colors"
              >
                <span className="font-mono text-xs text-[#0284C7] tracking-widest">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-slate-900/[0.08] flex flex-col gap-3">
            <LuxuryButton
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
            >
              Agendar Horário
            </LuxuryButton>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#64748B] text-center">
              Alameda Lorena, 1420 · Jardins, São Paulo
            </p>
          </div>
        </div>
      )}
    </>
  );
}
