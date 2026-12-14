import React, { useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl, formatBRL } from '../data/biositesData';
import {
  CartItem,
  buildOrderWhatsAppMessage,
  calculateCartTotals,
} from '../utils/liaAssistant';
import { WhatsAppIcon } from './BrandMark';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  cart: CartItem[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onUpdateQuantity: (planId: string, delta: number) => void;
  onClearCart: () => void;
}

type PaymentMethod = 'Pix' | 'Cartão de Crédito' | 'Link de Pagamento';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  cart,
  isOpen,
  onOpen,
  onClose,
  onUpdateQuantity,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [businessSegment, setBusinessSegment] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Pix');

  const { totalItems, subtotal, hasAiMaintenance } = calculateCartTotals(cart);

  const orderUrl = buildWhatsAppUrl(
    buildOrderWhatsAppMessage({
      cart,
      customerName,
      businessSegment,
      paymentMethod,
    })
  );

  return (
    <>
      {/* Floating Compact Order Bar (visible when plans are added) */}
      {totalItems > 0 && !isOpen && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-22 w-full max-w-[460px] sm:w-auto sm:min-w-[300px] px-4 sm:px-0 z-40 pointer-events-none">
          <div className="pr-16 sm:pr-0 pointer-events-auto">
            <button
              type="button"
              onClick={onOpen}
              className="w-full min-h-[54px] px-4 py-2.5 rounded-2xl bg-[#18120C] border border-[#F97316]/50 text-white shadow-[0_12px_28px_rgba(0,0,0,0.65)] flex items-center justify-between gap-3 active:scale-[0.985] transition-transform"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-[#F97316] text-[#120A04] font-bold text-[13px] flex items-center justify-center shrink-0 tabular-nums">
                  {totalItems}
                </span>
                <div className="text-left min-w-0">
                  <p className="text-[13px] font-semibold leading-tight truncate">
                    Ver pedido BiositesAI
                  </p>
                  <p className="text-[11.5px] text-[#B8AFA8] leading-tight tabular-nums">
                    {formatBRL(subtotal)} · Frete Grátis
                  </p>
                </div>
              </div>

              <span className="text-[12.5px] font-semibold text-[#FB923C] whitespace-nowrap shrink-0">
                Finalizar →
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Order Drawer Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-label="Seu pedido BiositesAI"
          onClick={onClose}
        >
          <div
            className="w-full max-w-[460px] max-h-[90vh] bg-[#0F0B08] rounded-t-[28px] sm:rounded-[28px] flex flex-col overflow-hidden shadow-2xl border border-[#382515]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-[#15100B] border-b border-[#2C1F14]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#F97316]" />
                <h2 className="font-serif text-[20px] font-bold text-white">
                  Seu pedido ({totalItems})
                </h2>
              </div>
              <div className="flex items-center gap-1">
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    aria-label="Limpar pedido"
                    className="w-9 h-9 rounded-full text-[#B8AFA8] hover:bg-[#231911] flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar pedido"
                  className="w-9 h-9 rounded-full text-white hover:bg-[#231911] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {cart.length === 0 ? (
                <div className="py-10 text-center">
                  <ShoppingBag className="w-10 h-10 text-[#F97316] mx-auto mb-3" />
                  <p className="text-[15px] font-semibold text-white">
                    Nenhum plano selecionado
                  </p>
                  <p className="text-[13px] text-[#B8AFA8] mt-1">
                    Escolha um modelo BiositesAI na seção de Planos &amp; Preços.
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.plan.id}
                        className="flex gap-3 p-3 bg-[#15100B] rounded-2xl border border-[#2C1F14]"
                      >
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#1D150E] shrink-0">
                          <SafeImage
                            src={item.plan.image}
                            alt={item.plan.name}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <p className="text-[14px] font-bold text-white truncate">
                              {item.plan.name}
                            </p>
                            <p className="text-[12px] text-[#B8AFA8] truncate">
                              {item.plan.priceNote}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            <span className="font-serif text-[16px] font-bold text-[#FB923C] tabular-nums">
                              {formatBRL(item.plan.price * item.quantity)}
                            </span>

                            <div className="inline-flex items-center gap-2 bg-[#1D1610] rounded-full px-1.5 py-1 border border-[#382515]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.plan.id, -1)}
                                aria-label={`Diminuir quantidade de ${item.plan.name}`}
                                className="w-6 h-6 rounded-full bg-[#2A1E14] text-white flex items-center justify-center"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-[13px] font-semibold w-4 text-center text-white tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.plan.id, 1)}
                                aria-label={`Aumentar quantidade de ${item.plan.name}`}
                                className="w-6 h-6 rounded-full bg-[#F97316] text-[#120A04] flex items-center justify-center"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Personalization details */}
                  <div className="bg-[#15100B] rounded-2xl border border-[#2C1F14] p-4 space-y-3.5">
                    <div>
                      <label
                        htmlFor="order-customer-name"
                        className="block text-[12.5px] font-semibold text-[#F5F5F4] mb-1.5"
                      >
                        Seu nome (para gravação no cartão)
                      </label>
                      <input
                        id="order-customer-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex: Mariana Souza"
                        className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#0C0907] border border-[#362516] text-[14px] text-white placeholder:text-[#8E847D] focus:outline-none focus:border-[#F97316]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="order-segment"
                        className="block text-[12.5px] font-semibold text-[#F5F5F4] mb-1.5"
                      >
                        Profissão ou Empresa (opcional)
                      </label>
                      <input
                        id="order-segment"
                        type="text"
                        value={businessSegment}
                        onChange={(e) => setBusinessSegment(e.target.value)}
                        placeholder="Ex: Corretor de Imóveis, Clínica, Loja"
                        className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#0C0907] border border-[#362516] text-[14px] text-white placeholder:text-[#8E847D] focus:outline-none focus:border-[#F97316]"
                      />
                    </div>

                    <div>
                      <p className="text-[12.5px] font-semibold text-[#F5F5F4] mb-1.5">
                        Forma de pagamento preferida
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            'Pix',
                            'Cartão de Crédito',
                            'Link de Pagamento',
                          ] as PaymentMethod[]
                        ).map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            className={`min-h-[38px] px-2 py-1.5 rounded-xl text-[12px] font-semibold leading-tight transition-all ${
                              paymentMethod === method
                                ? 'bg-[#2B1B0D] text-[#FB923C] border border-[#F97316]'
                                : 'bg-[#0C0907] text-[#B8AFA8] border border-[#362516]'
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 bg-[#15100B] border-t border-[#2C1F14]">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-[14px] text-[#B8AFA8]">Total</span>
                    {hasAiMaintenance && (
                      <p className="text-[11px] text-[#A8A29E]">
                        + R$ 49,90/mês manutenção IA
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-[22px] font-bold text-white leading-tight tabular-nums">
                      {formatBRL(subtotal)}
                    </p>
                    <p className="text-[11.5px] text-[#4ADE80] font-semibold">
                      Frete Grátis para todo o Brasil
                    </p>
                  </div>
                </div>

                <a
                  href={orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5C] text-white text-[15px] font-bold inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(37,211,102,0.3)] active:scale-[0.985] transition-all"
                >
                  <WhatsAppIcon className="w-5 h-5 text-white" />
                  <span>Enviar pedido pelo WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
