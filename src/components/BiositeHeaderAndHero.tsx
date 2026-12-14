import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Link2,
  Menu,
  MessageSquare,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  BIOSITES_BRAND,
  BIOSITES_IMAGES,
  HERO_FEATURES,
  HeroFeature,
  buildWhatsAppUrl,
} from '../data/biositesData';
import { BiositesLogo, PixIcon, WhatsAppIcon } from './BrandMark';
import { SafeImage } from './SafeImage';
import { PixQrCode } from './PixQrCode';

interface BiositeHeaderAndHeroProps {
  onAskLiaPrompt: (prompt: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

const MARQUEE_PHRASES = [
  'MINI SITE INTELIGENTE',
  'AGENTE DE IA LIA 24H',
  'CARTÃO DIGITAL NFC INFINITO',
  'QR CODE DINÂMICO',
  'FRETE GRÁTIS BRASIL',
];

const NAV_ITEMS = [
  { label: 'Modelos', id: 'modelos' },
  { label: 'Benefícios', id: 'beneficios' },
  { label: 'Depoimentos', id: 'depoimentos' },
  { label: 'Preço', id: 'planos' },
  { label: 'FAQ', id: 'faq' },
];

function renderHeroFeatureIcon(icon: HeroFeature['icon']) {
  switch (icon) {
    case 'link':
      return <Link2 className="w-5 h-5" />;
    case 'bot':
      return <Bot className="w-5 h-5" />;
    case 'clock':
      return <Clock className="w-5 h-5" />;
    case 'trending':
      return <TrendingUp className="w-5 h-5" />;
  }
}

export const BiositeHeaderAndHero: React.FC<BiositeHeaderAndHeroProps> = ({
  onAskLiaPrompt,
  onScrollToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pixOpen, setPixOpen] = useState(false);
  const [pixCopied, setPixCopied] = useState(false);

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(BIOSITES_BRAND.pixPayload);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = BIOSITES_BRAND.pixPayload;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setPixCopied(true);
    window.setTimeout(() => setPixCopied(false), 2600);
  };

  const orderCardUrl = buildWhatsAppUrl(
    'Quero meu BiositesAI - Cartão de Visitas Digital NFC'
  );

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <>
      {/* Top Bar Contract: [Brand wordmark] — [5 concise nav links] — [1 primary CTA] */}
      <header className="sticky top-0 z-40 bg-[#0D0A08]/95 backdrop-blur-md border-b border-[#2A1D12]">
        <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] rounded-lg"
          >
            <BiositesLogo size="sm" />
            <span className="font-sans text-[20px] font-bold tracking-tight text-white">
              Biosites<span className="text-[#F97316]">AI</span>
            </span>
          </a>

          <nav
            className="hidden md:flex items-center gap-6 text-[14px] font-medium text-[#D6CFC9]"
            aria-label="Navegação principal"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="whitespace-nowrap shrink-0 hover:text-white hover:underline underline-offset-4 decoration-[#F97316] transition-colors py-1"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={orderCardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-xl bg-[#F97316] hover:bg-[#FB923C] text-[#120A04] text-[13.5px] font-bold whitespace-nowrap shrink-0 shadow-[0_6px_18px_rgba(249,115,22,0.28)] transition-all"
            >
              Pedir Cartão
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-11 h-11 rounded-xl bg-[#18110B] border border-[#382515] text-white flex items-center justify-center hover:border-[#F97316]/60 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#2A1D12] bg-[#14100C] px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="w-full text-left px-3 py-2.5 rounded-xl text-[15px] font-medium text-[#F5F5F4] hover:bg-[#1E160F] transition-colors"
              >
                {item.label}
              </button>
            ))}
            <a
              href={orderCardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F97316] text-[#120A04] text-[14.5px] font-bold flex items-center justify-center gap-2"
            >
              <span>Pedir Cartão</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </header>

      {/* A. Hero Section with Warm Amber Radial Glow & Organic Bottom Wave */}
      <section
        id="top"
        className="relative overflow-hidden bg-[#0D0906] text-white"
      >
        <div className="absolute inset-0">
          <SafeImage
            src={BIOSITES_IMAGES.heroEditorial}
            alt="Cartão NFC BiositesAI ao lado de smartphone exibindo mini site digital"
            className="w-full h-full object-cover object-center opacity-22"
          />
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.18),transparent_55%),linear-gradient(180deg,rgba(10,7,5,0.86)_0%,rgba(16,11,7,0.92)_60%,rgba(11,8,6,0.98)_100%)]"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 px-5 sm:px-8 lg:px-12 pt-10 pb-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Hero Copy Column */}
            <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
              <p className="inline-flex items-center gap-2 mx-auto lg:mx-0 w-fit px-3.5 py-1.5 rounded-xl bg-[#1C1209] border border-[#4A2D14] text-[11px] sm:text-[11.5px] font-semibold tracking-[0.16em] uppercase text-[#FB923C]">
                <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
                <span>{BIOSITES_BRAND.kicker}</span>
              </p>

              <h1 className="mt-4 font-serif text-[32px] sm:text-[40px] lg:text-[46px] font-bold leading-[1.1] tracking-[-0.015em] text-[#F5F5F4] [text-wrap:balance]">
                {BIOSITES_BRAND.heroHeadlineStart}{' '}
                <span className="italic font-semibold text-[#F97316]">
                  {BIOSITES_BRAND.heroHeadlineAccent}
                </span>
              </h1>

              <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#C9C0B8] max-w-xl mx-auto lg:mx-0">
                Mini site profissional integrado à{' '}
                <strong className="font-semibold text-white">LIA</strong>, sua
                agente de IA que tira dúvidas na hora e transforma visitantes em
                vendas.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <a
                  href={BIOSITES_BRAND.demoModelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#FB923C] text-[#120A04] text-[15.5px] font-bold inline-flex items-center justify-center gap-2.5 shadow-[0_12px_30px_rgba(249,115,22,0.32)] active:scale-[0.985] transition-all whitespace-nowrap"
                >
                  <span>{BIOSITES_BRAND.heroCtaLabel}</span>
                  <ArrowRight className="w-4.5 h-4.5 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={() => onScrollToSection('planos')}
                  className="w-full sm:w-auto min-h-[52px] px-6 py-3.5 rounded-xl bg-[#1A130D] border border-[#3B2818] text-[#F5F5F4] text-[15px] font-semibold inline-flex items-center justify-center gap-2 hover:border-[#F97316]/60 hover:bg-[#231911] transition-colors whitespace-nowrap"
                >
                  <span>Ver planos</span>
                </button>
              </div>

              <p className="mt-3 text-[13px] text-[#A8A29E]">
                {BIOSITES_BRAND.heroCtaSubtext}
              </p>
            </div>

            {/* Hero LIA Spotlight Card */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex-1 rounded-[24px] bg-[#0B0705] border border-[#3A2717] shadow-[0_24px_60px_rgba(0,0,0,0.7)] overflow-hidden flex flex-col">
                <div className="relative h-[300px] sm:h-[340px] lg:h-[360px] w-full overflow-hidden bg-[#090604]">
                  <SafeImage
                    src={BIOSITES_IMAGES.liaPortrait}
                    alt="LIA — Agente de Inteligência Artificial do BiositesAI"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0705] to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="px-4 pb-4 -mt-3 relative z-10 flex-1 flex flex-col justify-end">
                  <div className="rounded-[18px] bg-[#14100C]/95 border border-[#3A2717] p-4 flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#FB923C]">
                        <span className="text-white">LIA</span> · Agente IA
                      </p>
                      <span className="text-[12px] font-semibold text-[#4ADE80] bg-[#0F291A]/90 border border-[#22C55E]/35 px-2.5 py-0.5 rounded-md">
                        Online
                      </span>
                    </div>

                    <p className="text-[14px] leading-relaxed text-[#E7E0D9]">
                      &ldquo;Olá! Como posso ajudar sua empresa hoje?&rdquo;
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onAskLiaPrompt('Quais são os serviços?')}
                        className="min-h-[42px] px-3 py-2 rounded-xl bg-[#1D1610] border border-[#362516] text-[12.5px] font-medium text-[#F5F5F4] hover:border-[#F97316]/60 hover:bg-[#261C14] transition-colors text-left"
                      >
                        Quais são os serviços?
                      </button>
                      <button
                        type="button"
                        onClick={() => onAskLiaPrompt('Quanto custa?')}
                        className="min-h-[42px] px-3 py-2 rounded-xl bg-[#1D1610] border border-[#362516] text-[12.5px] font-medium text-[#F5F5F4] hover:border-[#F97316]/60 hover:bg-[#261C14] transition-colors text-left"
                      >
                        Quero um orçamento
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Organic Wave Divider */}
        <div
          className="relative z-10 -mb-px w-full leading-none pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1120 42"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-[26px] sm:h-[34px] block"
          >
            <path
              d="M0 18C180 42 360 4 560 16C760 28 940 36 1120 10V42H0V18Z"
              fill="#0B0806"
            />
          </svg>
        </div>
      </section>

      {/* B. Animated Tilted Marquee Strip */}
      <div className="relative overflow-hidden py-3 -mt-1">
        <div className="-rotate-1 scale-[1.03] bg-[#18110B] border-y border-[#3A2615] py-2.5 overflow-hidden shadow-[0_6px_18px_rgba(0,0,0,0.4)]">
          <div className="animate-marquee flex items-center whitespace-nowrap">
            {[0, 1].map((loopIndex) => (
              <div key={loopIndex} className="flex items-center">
                {MARQUEE_PHRASES.map((phrase, idx) => (
                  <span
                    key={`${loopIndex}-${idx}`}
                    className="inline-flex items-center text-[12px] font-semibold tracking-[0.12em] uppercase text-[#F5EDE4]"
                  >
                    <span className="px-4">{phrase}</span>
                    <span
                      className="text-[#F97316] text-[11px]"
                      aria-hidden="true"
                    >
                      ★
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* C. 4 Core Capability Pillars + Quick Trust Strip */}
      <section className="px-4 sm:px-8 pt-5" aria-label="Destaques BiositesAI">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {HERO_FEATURES.map((feat) => (
            <article
              key={feat.id}
              className="bg-[#14100C] rounded-[20px] border border-[#2C1F14] shadow-boutique p-4.5 flex flex-col gap-2.5 hover:border-[#4D331D] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#26180B] border border-[#4A2D14] text-[#F97316] flex items-center justify-center shrink-0">
                {renderHeroFeatureIcon(feat.icon)}
              </div>
              <h3 className="text-[16px] font-semibold text-[#F5F5F4] leading-snug">
                {feat.title}
              </h3>
              <p className="text-[13.5px] leading-relaxed text-[#B8AFA8]">
                {feat.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* D. Biosite Remix Quick Actions: Featured WhatsApp Shimmer + Quick Links + Pix */}
      <section
        className="px-4 sm:px-8 pt-6"
        aria-label="Acesso rápido BiositesAI"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start">
          {/* Left: Featured WhatsApp Metallic Shimmer Card + Quick Links */}
          <div className="lg:col-span-6 space-y-3">
            <a
              href={orderCardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-4 w-full rounded-[22px] p-4 bg-whatsapp-featured text-white shadow-[0_12px_32px_rgba(234,88,12,0.28)] border border-[#FB923C]/40 overflow-hidden transition-transform duration-200 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"
              />

              <div className="relative z-10 w-13 h-13 rounded-2xl bg-black/25 backdrop-blur-xs flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-7 h-7 text-white" />
              </div>

              <div className="relative z-10 flex-1 min-w-0">
                <p className="text-[11.5px] font-medium text-white/95">
                  Atendimento rápido · {BIOSITES_BRAND.whatsappNumberDisplay}
                </p>
                <p className="text-[17px] font-bold leading-tight text-white mt-0.5">
                  Chamar no WhatsApp
                </p>
                <p className="text-[13px] text-white/90 mt-0.5 leading-snug">
                  Peça seu cartão NFC e tire dúvidas agora
                </p>
              </div>

              <ChevronRight className="relative z-10 w-5 h-5 text-white/90 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => onScrollToSection('agente-ia')}
              className="w-full flex items-center gap-3.5 p-3.5 bg-[#14100C] rounded-[20px] border border-[#2C1F14] shadow-boutique text-left transition-all duration-200 hover:border-[#F97316]/50 active:scale-[0.99]"
            >
              <div className="w-12 h-12 rounded-[14px] bg-[#26180B] border border-[#4A2D14] text-[#F97316] flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[15.5px] font-semibold text-[#F5F5F4] leading-tight">
                  Conversar com a LIA
                </p>
                <p className="text-[13px] text-[#B8AFA8] mt-0.5 truncate">
                  Experimente o atendimento inteligente 24h
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#A8A29E] shrink-0" />
            </button>
          </div>

          {/* Right: Live Demo Link + Expandable Pix Accordion */}
          <div className="lg:col-span-6 space-y-3">
            <a
              href={BIOSITES_BRAND.demoModelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-3.5 p-3.5 bg-[#14100C] rounded-[20px] border border-[#2C1F14] shadow-boutique text-left transition-all duration-200 hover:border-[#F97316]/50 active:scale-[0.99]"
            >
              <div className="w-12 h-12 rounded-[14px] bg-[#26180B] border border-[#4A2D14] text-[#F97316] flex items-center justify-center shrink-0">
                <ExternalLink className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[15.5px] font-semibold text-[#F5F5F4] leading-tight">
                  Testar modelo ao vivo
                </p>
                <p className="text-[13px] text-[#B8AFA8] mt-0.5 truncate">
                  Veja um BiositesAI em funcionamento
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#A8A29E] shrink-0" />
            </a>

            {/* Pagar com Pix Accordion */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setPixOpen((prev) => !prev)}
                aria-expanded={pixOpen}
                aria-controls="pix-accordion-panel"
                className="w-full flex items-center gap-3.5 p-3.5 bg-[#14100C] rounded-[20px] border border-[#2C1F14] shadow-boutique text-left transition-all duration-200 hover:border-[#F97316]/50 active:scale-[0.99]"
              >
                <div className="w-12 h-12 rounded-[14px] bg-[#26180B] border border-[#4A2D14] text-[#F97316] flex items-center justify-center shrink-0">
                  <PixIcon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[15.5px] font-semibold text-[#F5F5F4] leading-tight">
                    Pagar com Pix
                  </p>
                  <p className="text-[13px] text-[#B8AFA8] mt-0.5 truncate">
                    QR Code e Pix copia e cola
                  </p>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#A8A29E] shrink-0 transition-transform duration-200 ${
                    pixOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {pixOpen && (
                <div
                  id="pix-accordion-panel"
                  className="bg-[#14100C] rounded-[22px] border border-[#382515] shadow-boutique px-5 py-6 text-center"
                >
                  <PixQrCode payload={BIOSITES_BRAND.pixPayload} size={188} />

                  <p className="mt-4 text-[14.5px] text-[#F5F5F4]">
                    Recebedor:{' '}
                    <strong className="font-semibold text-[#FB923C]">
                      {BIOSITES_BRAND.pixReceiver}
                    </strong>
                  </p>

                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#B8AFA8] max-w-[320px] mx-auto">
                    Copie o código e use{' '}
                    <strong className="font-semibold text-white">
                      Pix copia e cola
                    </strong>{' '}
                    ou leia o QR Code no aplicativo do seu banco.
                  </p>

                  <button
                    type="button"
                    onClick={handleCopyPix}
                    className={`mt-4 w-full min-h-[48px] px-5 py-3 rounded-xl font-bold text-[15px] inline-flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.985] ${
                      pixCopied
                        ? 'bg-[#2E7D4F] text-white shadow-[0_6px_18px_rgba(46,125,79,0.3)]'
                        : 'bg-[#F97316] hover:bg-[#FB923C] text-[#120A04] shadow-[0_6px_18px_rgba(249,115,22,0.28)]'
                    }`}
                  >
                    {pixCopied ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" />
                        <span>Código Pix copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" />
                        <span>Copiar código Pix</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
