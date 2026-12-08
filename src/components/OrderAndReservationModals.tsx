import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CalendarCheck,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  PawPrint,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { formatBRL, type MenuAddon, type MenuItem } from '../data/menuData';
import { CulinaryArtCard } from './CulinaryArtCard';
import { LuxuryButton, useScrollProgress } from './RevealOnScroll';

export interface CartItem {
  cartKey: string;
  item: MenuItem;
  selectedAddons: MenuAddon[];
  quantity: number;
}

export function getCartUnitPrice(entry: CartItem): number {
  const addonsSum = entry.selectedAddons.reduce((s, a) => s + a.price, 0);
  return entry.item.price + addonsSum;
}

interface DishDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToOrder: (item: MenuItem, selectedAddons: MenuAddon[]) => void;
}

export function DishDetailModal({
  item,
  onClose,
  onAddToOrder,
}: DishDetailModalProps) {
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setSelectedAddonIds([]);
    setImgFailed(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const selectedAddons = item.addons.filter((addon) =>
    selectedAddonIds.includes(addon.id),
  );
  const totalPrice =
    item.price + selectedAddons.reduce((sum, addon) => sum + addon.price, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          animation:
            'modalScaleIn 340ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm bg-white border border-slate-900/10 shadow-[0_28px_80px_rgba(15,23,42,0.2)]"
      >
        <div className="relative aspect-[16/10] w-full bg-[#EEF3F9] border-b border-slate-900/[0.08] overflow-hidden">
          {item.image && !imgFailed ? (
            <img
              src={item.image}
              alt={item.imageAlt ?? item.name}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover contrast-[1.03] brightness-[1.02]"
            />
          ) : item.artVariant ? (
            <CulinaryArtCard variant={item.artVariant} />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#475569]">
              <PawPrint
                className="w-9 h-9 text-[#0284C7]"
                aria-hidden="true"
              />
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(15,23,42,0.22)_100%)]"
          />

          <button
            type="button"
            aria-label="Fechar detalhes do item"
            onClick={onClose}
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-sm bg-white/90 backdrop-blur-sm border border-slate-900/15 text-[#0F172A] hover:border-[#0284C7] hover:text-[#0284C7] cursor-pointer active:scale-95"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>

          {item.badge && (
            <span className="absolute top-4 left-4 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] bg-white/92 backdrop-blur-sm border border-[#0284C7]/25 text-[#0369A1] rounded-sm shadow-sm">
              {item.badge}
            </span>
          )}
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#0284C7] mb-2">
              {item.category}
            </p>
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3">
              <h2
                id="dish-detail-title"
                className="font-serif text-3xl sm:text-4xl font-medium text-[#0F172A] tracking-tight"
              >
                {item.name}
              </h2>
              <span className="font-serif text-2xl font-semibold text-[#0284C7] tabular-nums">
                {formatBRL(item.price)}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="pt-5 border-t border-slate-900/[0.08]">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#0F172A] mb-3.5">
              Composição &amp; Protocolo Incluso
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {item.ingredients.map((ing) => (
                <li
                  key={ing}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[#475569]"
                >
                  <span
                    className="text-[#0284C7] font-mono mt-0.5"
                    aria-hidden="true"
                  >
                    —
                  </span>
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          {item.addons.length > 0 && (
            <div className="pt-5 border-t border-slate-900/[0.08]">
              <div className="flex items-baseline justify-between gap-2 mb-3.5">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#0F172A]">
                  Extras &amp; Mimos Adicionais
                </h3>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                  Opcional
                </span>
              </div>

              <div className="space-y-2.5">
                {item.addons.map((addon) => {
                  const isChecked = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`w-full min-h-[46px] px-4 py-2.5 rounded-sm border flex items-center justify-between gap-3 text-left transition-all duration-200 cursor-pointer active:scale-[0.99] ${
                        isChecked
                          ? 'bg-[#0284C7]/8 border-[#0284C7] text-[#0F172A]'
                          : 'bg-[#F6F8FC] border-slate-900/10 text-[#475569] hover:border-slate-900/25 hover:text-[#0F172A]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-3 text-sm">
                        <span
                          className={`w-4 h-4 rounded-xs border inline-flex items-center justify-center shrink-0 transition-colors ${
                            isChecked
                              ? 'bg-[#0284C7] border-[#0284C7] text-white'
                              : 'border-slate-900/25 bg-white'
                          }`}
                        >
                          {isChecked && (
                            <Check className="w-3 h-3" aria-hidden="true" />
                          )}
                        </span>
                        <span>{addon.name}</span>
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#0284C7] tabular-nums shrink-0">
                        + {formatBRL(addon.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pt-5 border-t border-slate-900/[0.08] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <LuxuryButton
              variant="glass"
              size="md"
              onClick={onClose}
              className="sm:w-auto"
            >
              Cancelar
            </LuxuryButton>
            <LuxuryButton
              variant="primary"
              size="lg"
              className="flex-1 sm:flex-initial"
              onClick={() => {
                onAddToOrder(item, selectedAddons);
                onClose();
              }}
              icon={<Plus className="w-4 h-4" aria-hidden="true" />}
            >
              {`Adicionar ao Pedido — ${formatBRL(totalPrice)}`}
            </LuxuryButton>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>(
    'delivery',
  );
  const [address, setAddress] = useState('');
  const [copied, setCopied] = useState(false);
  const [orderSent, setOrderSent] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, entry) => sum + getCartUnitPrice(entry) * entry.quantity,
    0,
  );
  const deliveryFee = fulfillment === 'delivery' && items.length > 0 ? 12 : 0;
  const total = subtotal + deliveryFee;

  const buildWhatsAppMessage = () => {
    const lines = items.map((entry) => {
      const unitPrice = getCartUnitPrice(entry);
      const addonsText =
        entry.selectedAddons.length > 0
          ? ` (+ ${entry.selectedAddons.map((a) => a.name).join(', ')})`
          : '';
      return `• ${entry.quantity}x ${entry.item.name}${addonsText} — ${formatBRL(
        unitPrice * entry.quantity,
      )}`;
    });
    const modeLabel =
      fulfillment === 'delivery'
        ? `Entrega / Leva & Traz${address.trim() ? ` — ${address.trim()}` : ''}`
        : 'Retirada na Boutique (Alameda Lorena, 1420)';
    return [
      'Olá, Atelier Paw! Gostaria de solicitar o seguinte pedido:',
      '',
      ...lines,
      '',
      `Modalidade: ${modeLabel}`,
      `Total: ${formatBRL(total)}`,
    ].join('\n');
  };

  const whatsappUrl = `https://wa.me/5511998421420?text=${encodeURIComponent(
    buildWhatsAppMessage(),
  )}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de pedidos"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-white border-l border-slate-900/10 flex flex-col justify-between animate-drawer-in shadow-[-20px_0_60px_rgba(15,23,42,0.14)]"
      >
        <div className="px-6 py-5 border-b border-slate-900/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-medium text-[#0F172A]">
              Sua Sacola
            </h2>
          </div>

          <button
            type="button"
            aria-label="Fechar sacola"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-slate-900/12 bg-[#F6F8FC] text-[#0F172A] hover:border-[#0284C7]/60 cursor-pointer active:scale-95"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-2xl text-[#0F172A] mb-2">
                Sua sacola está vazia
              </p>
              <p className="text-sm text-[#475569] mb-6">
                Adicione serviços de spa, itens da boutique ou refeições
                naturais para montar seu atendimento.
              </p>
              <LuxuryButton variant="subtle" size="sm" onClick={onClose}>
                Voltar aos Serviços
              </LuxuryButton>
            </div>
          ) : orderSent ? (
            <div className="py-10 text-center space-y-4 animate-panel-in">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0284C7]/12 text-[#0284C7]">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-[#0F172A]">
                Resumo Pronto para Envio
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Seu pedido totalizando{' '}
                <strong className="text-[#0284C7]">{formatBRL(total)}</strong>{' '}
                foi preparado. Abra o WhatsApp no botão abaixo ou copie o resumo
                para enviar ao atendimento.
              </p>
              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-sm bg-[#0284C7] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#0369A1] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Abrir Conversa no WhatsApp</span>
                </a>
                <LuxuryButton
                  variant="subtle"
                  size="md"
                  onClick={handleCopySummary}
                  icon={
                    copied ? (
                      <Check className="w-4 h-4 text-[#0284C7]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )
                  }
                >
                  {copied ? 'Resumo Copiado' : 'Copiar Resumo do Pedido'}
                </LuxuryButton>
                <button
                  type="button"
                  onClick={() => {
                    setOrderSent(false);
                    onClearCart();
                  }}
                  className="text-[11px] uppercase tracking-[0.2em] text-[#64748B] hover:text-[#0F172A] py-2 cursor-pointer"
                >
                  Iniciar novo pedido
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-3.5">
                {items.map((entry) => {
                  const unitPrice = getCartUnitPrice(entry);
                  return (
                    <div
                      key={entry.cartKey}
                      className="rounded-sm bg-[#F6F8FC] border border-slate-900/10 p-4 flex items-start justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <h3 className="font-serif text-lg font-medium text-[#0F172A] leading-snug">
                          {entry.item.name}
                        </h3>
                        {entry.selectedAddons.length > 0 && (
                          <p className="text-xs text-[#475569] mt-1 leading-snug">
                            + {entry.selectedAddons.map((a) => a.name).join(', ')}
                          </p>
                        )}
                        <p className="text-xs text-[#0284C7] font-semibold tabular-nums mt-1">
                          {formatBRL(unitPrice * entry.quantity)}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          aria-label={`Diminuir quantidade de ${entry.item.name}`}
                          onClick={() => onUpdateQty(entry.cartKey, -1)}
                          className="w-8 h-8 rounded-sm border border-slate-900/12 bg-white text-[#0F172A] inline-flex items-center justify-center hover:border-[#0284C7] cursor-pointer active:scale-95"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center text-xs font-mono tabular-nums text-[#0F172A]">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Aumentar quantidade de ${entry.item.name}`}
                          onClick={() => onUpdateQty(entry.cartKey, 1)}
                          className="w-8 h-8 rounded-sm border border-slate-900/12 bg-white text-[#0F172A] inline-flex items-center justify-center hover:border-[#0284C7] cursor-pointer active:scale-95"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Remover ${entry.item.name}`}
                          onClick={() => onRemoveItem(entry.cartKey)}
                          className="w-8 h-8 rounded-sm text-[#64748B] hover:text-[#0284C7] inline-flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-slate-900/[0.08] space-y-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.22em] text-[#475569] mb-2">
                    Modalidade
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`py-2.5 px-3 min-h-[42px] text-[11px] uppercase tracking-[0.14em] font-medium rounded-sm border cursor-pointer transition-colors ${
                        fulfillment === 'delivery'
                          ? 'bg-[#0284C7] text-white border-[#0284C7] font-semibold'
                          : 'bg-[#F6F8FC] text-[#475569] border-slate-900/10'
                      }`}
                    >
                      Leva &amp; Traz / Entrega
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`py-2.5 px-3 min-h-[42px] text-[11px] uppercase tracking-[0.14em] font-medium rounded-sm border cursor-pointer transition-colors ${
                        fulfillment === 'pickup'
                          ? 'bg-[#0284C7] text-white border-[#0284C7] font-semibold'
                          : 'bg-[#F6F8FC] text-[#475569] border-slate-900/10'
                      }`}
                    >
                      Retirar na Boutique
                    </button>
                  </div>
                </div>

                {fulfillment === 'delivery' && (
                  <div>
                    <label
                      htmlFor="delivery-address"
                      className="block text-xs text-[#475569] mb-1.5"
                    >
                      Endereço para busca ou entrega (opcional)
                    </label>
                    <input
                      id="delivery-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Rua, número e complemento"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm rounded-sm bg-[#F6F8FC] border border-slate-900/12 text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0284C7]"
                    />
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {items.length > 0 && !orderSent && (
          <div className="p-6 border-t border-slate-900/[0.08] bg-[#F6F8FC] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#475569]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatBRL(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#475569]">
                <span>Taxa Leva &amp; Traz / Frete</span>
                <span className="tabular-nums">
                  {deliveryFee > 0 ? formatBRL(deliveryFee) : 'Cortesia'}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#0F172A] pt-2 border-t border-slate-900/[0.08]">
                <span>Total estimado</span>
                <span className="text-[#0284C7] tabular-nums">
                  {formatBRL(total)}
                </span>
              </div>
            </div>

            <LuxuryButton
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => setOrderSent(true)}
              icon={<MessageCircle className="w-4 h-4" aria-hidden="true" />}
            >
              Finalizar Pedido via WhatsApp
            </LuxuryButton>
          </div>
        )}
      </div>
    </div>
  );
}

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('Pequeno');
  const [time, setTime] = useState('14:00');
  const [area, setArea] = useState<'Banho & Spa' | 'Tosa / Vet'>(
    'Banho & Spa',
  );
  const [error, setError] = useState<string | null>(null);
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || phone.trim().length < 8) {
      setError(
        'Preencha o nome do tutor e telefone/WhatsApp para solicitar o horário.',
      );
      return;
    }
    setError(null);
    setConfirmedCode('AP-1420');
  };

  const resetAndClose = () => {
    setConfirmedCode(null);
    setError(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={resetAndClose}
      className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          animation:
            'modalScaleIn 340ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
        className="w-full max-w-lg rounded-sm bg-white border border-slate-900/10 shadow-[0_28px_80px_rgba(15,23,42,0.2)] overflow-hidden"
      >
        <div className="px-6 py-5 border-b border-slate-900/[0.08] flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#0284C7]">
              Agendamento de Horário
            </p>
            <h2
              id="reservation-modal-title"
              className="font-serif text-2xl font-medium text-[#0F172A]"
            >
              Ateliê Jardins · São Paulo
            </h2>
          </div>

          <button
            type="button"
            aria-label="Fechar modal de agendamento"
            onClick={resetAndClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-slate-900/12 bg-[#F6F8FC] text-[#0F172A] hover:border-[#0284C7]/60 cursor-pointer active:scale-95"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {!confirmedCode ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#475569] mb-1.5"
                  >
                    Tutor &amp; Nome do Pet
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Mariana e Bento"
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm rounded-sm bg-[#F6F8FC] border border-slate-900/12 text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0284C7]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#475569] mb-1.5"
                  >
                    WhatsApp
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm rounded-sm bg-[#F6F8FC] border border-slate-900/12 text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0284C7]"
                  />
                </div>
              </div>

              <div>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#475569] mb-2">
                  Porte do Pet
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {['Mini / Gato', 'Pequeno', 'Médio', 'Grande'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setGuests(opt)}
                      className={`py-2 px-2 min-h-[40px] text-xs font-medium rounded-sm border cursor-pointer transition-colors ${
                        guests === opt
                          ? 'bg-[#0284C7] text-white border-[#0284C7] font-semibold'
                          : 'bg-[#F6F8FC] text-[#475569] border-slate-900/10 hover:text-[#0F172A]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-[#475569] mb-2">
                    Horário sugerido
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {['09:30', '14:00', '17:30'].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`py-2 min-h-[40px] text-xs font-mono rounded-sm border cursor-pointer transition-colors ${
                          time === slot
                            ? 'bg-[#0284C7]/10 text-[#0284C7] border-[#0284C7] font-semibold'
                            : 'bg-[#F6F8FC] text-[#475569] border-slate-900/10'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-[#475569] mb-2">
                    Atendimento
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Banho & Spa', 'Tosa / Vet'] as const).map((place) => (
                      <button
                        key={place}
                        type="button"
                        onClick={() => setArea(place)}
                        className={`py-2 px-2 min-h-[40px] text-xs font-medium rounded-sm border cursor-pointer transition-colors ${
                          area === place
                            ? 'bg-[#0284C7]/10 text-[#0284C7] border-[#0284C7] font-semibold'
                            : 'bg-[#F6F8FC] text-[#475569] border-slate-900/10'
                        }`}
                      >
                        {place}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {error && (
                <p className="flex items-center gap-2 text-xs text-[#0369A1]">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              )}

              <div className="pt-2">
                <LuxuryButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  Confirmar Agendamento
                </LuxuryButton>
              </div>
            </form>
          ) : (
            <div className="py-6 text-center space-y-4 animate-panel-in">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0284C7]/12 text-[#0284C7]">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-3xl font-medium text-[#0F172A]">
                Horário Solicitado
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Protocolo{' '}
                <strong className="text-[#0284C7]">{confirmedCode}</strong> para
                porte <strong className="text-[#0F172A]">{guests}</strong> às{' '}
                <strong className="text-[#0F172A]">{time}</strong> ({area}) em
                nome de <strong className="text-[#0F172A]">{name}</strong>.
              </p>
              <LuxuryButton
                variant="subtle"
                size="md"
                onClick={resetAndClose}
              >
                Concluir
              </LuxuryButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface MobileFloatingBarProps {
  cartCount: number;
  cartPulse?: boolean;
  onGoMenu: () => void;
  onOpenReservation: () => void;
  onOpenCart: () => void;
}

export function MobileFloatingBar({
  cartCount,
  cartPulse = false,
  onGoMenu,
  onOpenReservation,
  onOpenCart,
}: MobileFloatingBarProps) {
  const { scrollY } = useScrollProgress();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const threshold =
      typeof window !== 'undefined' ? window.innerHeight * 0.65 : 420;
    setVisible(scrollY > threshold);
  }, [scrollY]);

  return (
    <nav
      aria-label="Atalhos rápidos mobile"
      className="md:hidden fixed bottom-4 left-4 right-4 z-40 pointer-events-none flex justify-center"
    >
      <div
        className="pointer-events-auto w-full max-w-sm backdrop-blur-xl bg-white/92 border border-slate-900/12 rounded-full shadow-[0_14px_38px_rgba(15,23,42,0.16)] px-2.5 py-2 flex items-center justify-between gap-1.5 will-change-transform"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible
            ? 'translate3d(0, 0, 0)'
            : 'translate3d(0, 120%, 0)',
          pointerEvents: visible ? 'auto' : 'none',
          transition:
            'transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease',
        }}
      >
        <button
          type="button"
          onClick={onGoMenu}
          className="flex-1 min-h-[42px] px-3 rounded-full inline-flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-medium text-[#0F172A] hover:bg-slate-900/5 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
        >
          <PawPrint
            className="w-3.5 h-3.5 text-[#0284C7]"
            aria-hidden="true"
          />
          <span>Serviços</span>
        </button>

        <button
          type="button"
          onClick={onOpenReservation}
          className="flex-1 min-h-[42px] px-3 rounded-full inline-flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-medium text-[#0F172A] hover:bg-slate-900/5 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
        >
          <CalendarCheck
            className="w-3.5 h-3.5 text-[#0284C7]"
            aria-hidden="true"
          />
          <span>Agendar</span>
        </button>

        <button
          id="mobile-cart-target"
          type="button"
          onClick={onOpenCart}
          className={`flex-1 min-h-[42px] px-3 rounded-full bg-[#0284C7] text-white inline-flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold active:scale-95 transition-all cursor-pointer whitespace-nowrap ${
            cartPulse ? 'scale-110 shadow-[0_0_24px_rgba(14,165,233,0.75)]' : ''
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Sacola</span>
          {cartCount > 0 && (
            <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-white text-[#0284C7] text-[10px] font-bold tabular-nums inline-flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
