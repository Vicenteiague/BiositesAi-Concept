import React from 'react';
import {
  ArrowRight,
  Check,
  Layout,
  Leaf,
  RefreshCw,
  Share2,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  BENEFITS_LIST,
  BIOSITES_IMAGES,
  BIOSITES_TAGS,
  BenefitItem,
  CARD_SHOWCASE_POINTS,
  buildWhatsAppUrl,
} from '../data/biositesData';
import { SectionHeading } from './BrandMark';
import { SafeImage } from './SafeImage';

interface BenefitsStepsAndCardProps {
  onScrollToSection: (sectionId: string) => void;
}

function renderBenefitIcon(icon: BenefitItem['icon']) {
  switch (icon) {
    case 'share':
      return <Share2 className="w-5 h-5" />;
    case 'users':
      return <Users className="w-5 h-5" />;
    case 'trending':
      return <TrendingUp className="w-5 h-5" />;
    case 'refresh':
      return <RefreshCw className="w-5 h-5" />;
    case 'leaf':
      return <Leaf className="w-5 h-5" />;
    case 'layout':
      return <Layout className="w-5 h-5" />;
  }
}

export const BenefitsStepsAndCard: React.FC<BenefitsStepsAndCardProps> = ({
  onScrollToSection,
}) => {
  const orderCardUrl = buildWhatsAppUrl(
    'Quero meu BiositesAI - Cartão de Visitas Digital NFC'
  );

  return (
    <>
      {/* E. Por que BiositesAI (6 Benefits) */}
      <section
        id="beneficios"
        className="px-4 sm:px-8 pt-14 scroll-mt-20"
        aria-label="Benefícios do BiositesAI"
      >
        <SectionHeading
          kicker="Por que BiositesAI"
          title="Mais do que um Biosite com Agente de IA,"
          accentWord="uma estrutura completa de vendas"
          subtitle="Modernize a apresentação do seu negócio com tecnologia de aproximação e mini site responsivo."
          align="center"
        />

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BENEFITS_LIST.map((benefit) => (
            <article
              key={benefit.id}
              className="bg-[#14100C] rounded-[22px] border border-[#2C1F14] shadow-boutique p-5 flex flex-col gap-3 hover:border-[#4D331D] transition-colors"
            >
              <div className="w-11 h-11 rounded-[14px] bg-[#26180B] border border-[#4A2D14] text-[#F97316] flex items-center justify-center shrink-0">
                {renderBenefitIcon(benefit.icon)}
              </div>
              <h3 className="text-[16.5px] font-semibold text-[#F5F5F4] leading-snug">
                {benefit.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-[#B8AFA8]">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* G. Card Showcase ("Seu mundo conectado em um único cartão") */}
      <section
        id="cartao-nfc"
        className="px-4 sm:px-8 pt-14 scroll-mt-20"
        aria-label="Cartão Digital NFC BiositesAI"
      >
        <div className="bg-[#14100C] rounded-[28px] border border-[#342316] shadow-boutique overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[380px] bg-[#1C140E]">
            <SafeImage
              src={BIOSITES_IMAGES.nfcCard}
              alt="Cartão BiositesAI com tecnologia NFC e QR Code"
              fallbackLabel="Cartão NFC BiositesAI"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#FB923C]">
              Premium · Elegante · Infinito
            </p>
            <h2 className="mt-2 font-serif text-[26px] sm:text-[32px] font-bold leading-[1.15] text-[#F5F5F4] [text-wrap:balance]">
              Seu mundo conectado em um único cartão
            </h2>

            <ul className="mt-5 space-y-3">
              {CARD_SHOWCASE_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[14.5px] text-[#E7E0D9]"
                >
                  <span className="w-5 h-5 rounded-full bg-[#26180B] border border-[#4A2D14] text-[#F97316] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.4]" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <a
                href={orderCardUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[#F97316] hover:bg-[#FB923C] text-[#120A04] text-[15px] font-bold inline-flex items-center justify-center gap-2 shadow-[0_8px_22px_rgba(249,115,22,0.28)] active:scale-[0.985] transition-all"
              >
                <span>Quero meu BiositesAI</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            {/* Interactive Quick Navigation Keywords */}
            <div className="mt-6 pt-5 border-t border-[#2C1F14] flex flex-wrap gap-2">
              {BIOSITES_TAGS.map((tag) => (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => onScrollToSection(tag.sectionId)}
                  className="px-3 py-1.5 rounded-lg bg-[#1C150F] border border-[#382617] text-[11px] font-semibold tracking-[0.06em] uppercase text-[#FB923C] hover:bg-[#261A10] hover:border-[#F97316]/60 transition-colors"
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
