import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  Headphones,
  Instagram,
  MessageCircle,
  Package,
  Play,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Users,
} from 'lucide-react';
import {
  BIOSITES_BRAND,
  FAQ_ITEMS,
  FINAL_TRUST_PILLARS,
  PRICING_PLANS,
  PricingPlan,
  TESTIMONIALS,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/biositesData';
import { BiositesLogo, PixIcon, SectionHeading, WhatsAppIcon } from './BrandMark';
import { SafeImage } from './SafeImage';

interface TestimonialsPlansFaqFooterProps {
  onAddPlanToCart: (plan: PricingPlan) => void;
  onScrollToSection: (sectionId: string) => void;
}

export const TestimonialsPlansFaqFooter: React.FC<
  TestimonialsPlansFaqFooterProps
> = ({ onAddPlanToCart, onScrollToSection }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [addedPlanId, setAddedPlanId] = useState<string | null>(null);

  const handleAddClick = (plan: PricingPlan) => {
    onAddPlanToCart(plan);
    setAddedPlanId(plan.id);
    window.setTimeout(() => setAddedPlanId(null), 1800);
  };

  const finalOrderUrl = buildWhatsAppUrl(
    'Quero meu BiositesAI - Cartão de Visitas Digital NFC'
  );

  return (
    <>
      {/* H. Depoimentos ("Quem usa, recomenda") */}
      <section
        id="depoimentos"
        className="px-4 sm:px-8 pt-14 scroll-mt-20"
        aria-label="Depoimentos de clientes BiositesAI"
      >
        <SectionHeading
          kicker="Depoimentos"
          title="Quem usa,"
          accentWord="recomenda"
          subtitle="Profissionais reais que modernizaram seu networking com o BiositesAI."
          align="center"
        />

        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-[#14100C] rounded-[24px] border border-[#2C1F14] shadow-boutique p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="w-13 h-13 rounded-full overflow-hidden border-2 border-[#F97316]/70 bg-[#1C140E] shrink-0">
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-bold text-[#F5F5F4] leading-tight">
                      {item.name}
                    </h3>
                    <p className="text-[13px] font-medium text-[#FB923C] mt-0.5">
                      {item.role}
                    </p>
                  </div>
                </div>

                <div
                  className="mt-3.5 flex items-center gap-1"
                  aria-label="5 de 5 estrelas"
                >
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-[#F97316] text-[#F97316]"
                    />
                  ))}
                </div>

                <p className="mt-3.5 text-[14px] leading-[1.65] text-[#C9C0B8]">
                  {item.quote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* I. Planos & Preços */}
      <section
        id="planos"
        className="px-4 sm:px-8 pt-14 scroll-mt-20"
        aria-label="Planos e preços BiositesAI"
      >
        <SectionHeading
          kicker="Planos & Preços"
          title="Escolha o modelo ideal para"
          accentWord="seu negócio"
          subtitle="Tenha seu cartão físico NFC inteligente integrado a um mini site completo BiositesAI."
          align="center"
        />

        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isAdded = addedPlanId === plan.id;
            const whatsappHref = buildWhatsAppUrl(plan.whatsappMessage);

            return (
              <article
                key={plan.id}
                className={`rounded-[26px] border p-6 sm:p-7 flex flex-col justify-between transition-shadow ${
                  plan.recommended
                    ? 'bg-[#17110C] border-[#F97316]/60 shadow-[0_18px_46px_rgba(249,115,22,0.14)]'
                    : 'bg-[#14100C] border-[#2C1F14] shadow-boutique'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#2C1F14]">
                    <span
                      className={`text-[11.5px] font-bold uppercase tracking-[0.14em] ${
                        plan.recommended ? 'text-[#F97316]' : 'text-[#FB923C]'
                      }`}
                    >
                      {plan.badge}
                    </span>
                    <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#D6CFC9]">
                      {plan.shippingBadge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-[22px] font-bold text-[#F5F5F4] leading-tight">
                    {plan.name}
                  </h3>

                  <div className="mt-3">
                    <p className="font-serif text-[38px] font-bold leading-none text-white tabular-nums">
                      {formatBRL(plan.price)}
                    </p>
                    <p className="mt-1.5 text-[13.5px] font-semibold text-[#FB923C]">
                      {plan.priceNote}
                    </p>
                  </div>

                  <p className="mt-3 text-[14px] leading-relaxed text-[#B8AFA8] md:min-h-[46px]">
                    {plan.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#E7E0D9]"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#26180B] border border-[#4A2D14] text-[#F97316] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[2.5]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-[#2C1F14] space-y-2.5">
                  <div className="flex items-center justify-center gap-3 text-[12px] font-medium text-[#A8A29E]">
                    <span className="inline-flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-[#F97316]" />
                      Entrega rápida
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#F97316]" />
                      Compra segura
                    </span>
                  </div>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full min-h-[48px] px-5 py-3 rounded-xl text-[15px] font-bold inline-flex items-center justify-center gap-2 transition-all active:scale-[0.985] ${
                      plan.recommended
                        ? 'bg-[#F97316] hover:bg-[#FB923C] text-[#120A04] shadow-[0_8px_24px_rgba(249,115,22,0.3)]'
                        : 'bg-[#261A10] hover:bg-[#332214] text-white border border-[#4A301A]'
                    }`}
                  >
                    <WhatsAppIcon className="w-4.5 h-4.5 shrink-0" />
                    <span>{plan.ctaLabel}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleAddClick(plan)}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#1A130D] border border-[#382617] text-[13.5px] font-semibold text-[#F5F5F4] hover:border-[#F97316]/60 hover:bg-[#231911] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#F97316]" />
                    <span>
                      {isAdded
                        ? '✓ Adicionado ao seu pedido!'
                        : 'Adicionar ao carrinho / Pix'}
                    </span>
                  </button>

                  <p className="text-center text-[12px] text-[#A8A29E]">
                    Pagamento via WhatsApp · {BIOSITES_BRAND.shippingNote}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* J. Perguntas Frequentes (FAQ Accordion) */}
      <section
        id="faq"
        className="px-4 sm:px-8 pt-14 scroll-mt-20"
        aria-label="Perguntas frequentes sobre o BiositesAI"
      >
        <SectionHeading
          kicker="Perguntas Frequentes"
          title="Dúvidas sobre o"
          accentWord="BiositesAI"
          subtitle="Tudo o que você precisa saber antes de modernizar seu networking."
          align="center"
        />

        <div className="mt-7 max-w-3xl mx-auto space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={item.question}
                className="bg-[#14100C] rounded-[18px] border border-[#2C1F14] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-start gap-3 px-5 py-4 text-left min-h-[56px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F97316]"
                >
                  <Play
                    className={`w-3 h-3 mt-1.5 fill-[#F97316] text-[#F97316] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                  />
                  <span className="text-[15.5px] font-semibold text-[#F5F5F4] leading-snug">
                    {item.question}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4.5 pl-11 text-[14px] leading-relaxed text-[#B8AFA8]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* K. CTA Final ("Transforme seu networking agora!") */}
      <section className="px-4 sm:px-8 pt-14" aria-label="Comece agora">
        <div className="bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.14),transparent_65%),linear-gradient(180deg,#16100B_0%,#110C08_100%)] rounded-[28px] border border-[#382515] px-6 py-10 text-center">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#FB923C]">
            Pronto para começar
          </p>
          <h2 className="mt-2 font-serif text-[28px] sm:text-[34px] font-bold leading-tight text-[#F5F5F4] [text-wrap:balance]">
            Transforme seu networking{' '}
            <span className="italic font-semibold text-[#F97316]">agora!</span>
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#C9C0B8] max-w-xl mx-auto">
            Peça seu cartão de visitas digital infinito BiositesAI NFC e
            conecte-se com estilo, tecnologia e atendimento 24h com a LIA.
          </p>

          <div className="mt-6">
            <a
              href={finalOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[52px] px-8 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#FB923C] text-[#120A04] text-[15.5px] font-bold inline-flex items-center justify-center gap-2.5 shadow-[0_12px_28px_rgba(249,115,22,0.3)] active:scale-[0.985] transition-all"
            >
              <span>Quero meu BiositesAI agora</span>
              <ArrowRight className="w-4.5 h-4.5 shrink-0" />
            </a>
          </div>

          <p className="mt-4 text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#A8A29E]">
            MODERNO · EFICIENTE · RÁPIDO
          </p>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left max-w-3xl mx-auto">
            {FINAL_TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-[#18120D] rounded-[18px] border border-[#322215] p-4 flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[#26180B] border border-[#4A2D14] text-[#F97316] flex items-center justify-center shrink-0">
                  {pillar.id === 'seguro' ? (
                    <ShieldCheck className="w-4.5 h-4.5" />
                  ) : pillar.id === 'confiavel' ? (
                    <Users className="w-4.5 h-4.5" />
                  ) : (
                    <Headphones className="w-4.5 h-4.5" />
                  )}
                </div>
                <div>
                  <p className="text-[12px] font-bold tracking-[0.08em] text-[#F5F5F4]">
                    {pillar.title}
                  </p>
                  <p className="text-[13px] text-[#B8AFA8] mt-0.5 leading-snug">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* L. Dark Espresso-Amber Editorial Footer */}
      <footer className="mt-12 rounded-t-[32px] bg-gradient-to-b from-[#130D09] via-[#18100A] to-[#21150C] border-t border-[#342214] text-white px-5 sm:px-8 pt-10 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Summary */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3">
              <BiositesLogo size="md" />
              <span className="font-sans text-[26px] font-bold tracking-[-0.01em] text-white">
                Biosites<span className="text-[#F97316]">AI</span>
              </span>
            </div>
            <p className="mt-3 text-[14.5px] text-[#C9C0B8] leading-relaxed max-w-sm">
              Cartão de visitas digital infinito com tecnologia NFC, QR Code e
              Agente de IA LIA. Compartilhe seus contatos, serviços e venda 24
              horas por dia.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 text-[12.5px] text-[#E7E0D9] font-medium">
              <span className="inline-flex items-center gap-1">
                <PixIcon className="w-3.5 h-3.5 text-[#F97316]" />
                Pix
              </span>
              <span aria-hidden="true" className="opacity-60">
                ·
              </span>
              <span>Cartão de Crédito</span>
              <span aria-hidden="true" className="opacity-60">
                ·
              </span>
              <span>{BIOSITES_BRAND.shippingNote}</span>
            </div>
          </div>

          {/* Produto Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#FB923C]">
              Produto
            </h3>
            <ul className="space-y-2 text-[14.5px] text-[#E7E0D9] font-medium">
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('modelos')}
                  className="hover:text-[#F97316] hover:underline underline-offset-4 transition-colors"
                >
                  Nossos modelos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('beneficios')}
                  className="hover:text-[#F97316] hover:underline underline-offset-4 transition-colors"
                >
                  Tecnologia NFC
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('cartao-nfc')}
                  className="hover:text-[#F97316] hover:underline underline-offset-4 transition-colors"
                >
                  QR Code Inteligente
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('agente-ia')}
                  className="hover:text-[#F97316] hover:underline underline-offset-4 transition-colors"
                >
                  Agente de IA LIA
                </button>
              </li>
            </ul>
          </div>

          {/* Contato & Suporte Info Cards */}
          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#FB923C]">
              Contato &amp; Suporte
            </h3>
            <div className="space-y-2.5">
              <a
                href={`https://api.whatsapp.com/send?phone=${BIOSITES_BRAND.whatsappNumberRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 rounded-[16px] bg-[#22160D] border border-[#3E2816] hover:border-[#F97316]/60 transition-colors"
              >
                <MessageCircle className="w-4.5 h-4.5 text-[#F97316] shrink-0" />
                <span className="text-[14.5px] font-semibold text-white tabular-nums">
                  WhatsApp: {BIOSITES_BRAND.whatsappNumberDisplay}
                </span>
              </a>

              <a
                href={BIOSITES_BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 rounded-[16px] bg-[#1A120B] border border-[#302013] hover:border-[#E1306C]/60 transition-colors"
              >
                <Instagram className="w-4.5 h-4.5 text-[#FB923C] shrink-0" />
                <span className="text-[14px] text-[#E7E0D9] font-medium">
                  Instagram: {BIOSITES_BRAND.instagramHandle}
                </span>
              </a>

              <div className="flex items-center gap-3 px-4 py-3 rounded-[16px] bg-[#1A120B] border border-[#302013]">
                <Headphones className="w-4.5 h-4.5 text-[#F97316] shrink-0" />
                <span className="text-[13.5px] text-[#D6CFC9] font-medium">
                  Suporte humanizado e parcerias corporativas
                </span>
              </div>

              <div className="flex items-center gap-3 px-4 py-3 rounded-[16px] bg-[#1A120B] border border-[#302013]">
                <Package className="w-4.5 h-4.5 text-[#F97316] shrink-0" />
                <span className="text-[13.5px] text-[#D6CFC9] font-medium">
                  {BIOSITES_BRAND.shippingNote}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#2E1F13]">
          <a
            href={buildWhatsAppUrl(
              'Olá! Gostaria de agendar um horário online.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="max-w-2xl mx-auto group flex items-center justify-between gap-3.5 px-4 sm:px-5 py-4 rounded-[18px] bg-[#120D09] hover:bg-[#1B130C] border border-[#382515] hover:border-[#F97316] transition-all shadow-boutique active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-[12px] bg-[#24170E] border border-[#4A2D14] text-[#F97316] flex items-center justify-center shrink-0">
                <CalendarDays className="w-5.5 h-5.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[15.5px] font-bold text-white leading-snug group-hover:text-[#FB923C] transition-colors">
                  Agendar horário online
                </p>
                <p className="text-[12.5px] text-[#B8AFA8] mt-0.5 leading-snug">
                  Escolha o dia e a hora pelo WhatsApp em poucos toques
                </p>
              </div>
            </div>

            <span
              className="w-9 h-9 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 text-[#25D366] flex items-center justify-center shrink-0 group-hover:bg-[#25D366] group-hover:text-[#0B0806] transition-colors"
              aria-hidden="true"
            >
              <WhatsAppIcon className="w-4.5 h-4.5" />
            </span>
          </a>
        </div>

        <div className="mt-8 pt-5 border-t border-[#2E1F13] text-center space-y-1">
          <p className="text-[13px] text-[#E7E0D9] font-medium">
            © 2026 BiositesAI. Todos os direitos reservados.
          </p>
          <p className="text-[12.5px] text-[#A8A29E]">
            Feito para profissionais que valorizam conexões reais.
          </p>
        </div>
      </footer>
    </>
  );
};
