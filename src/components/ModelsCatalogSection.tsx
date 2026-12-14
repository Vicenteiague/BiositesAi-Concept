import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ExternalLink,
  LayoutGrid,
  List,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  CATALOG_MODELS,
  CatalogCategoryId,
  CatalogModel,
  PricingPlan,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/biositesData';
import {
  CatalogSortOption,
  CatalogViewMode,
  filterAndSortCatalogModels,
  formatSixInstallments,
} from '../utils/catalogUtils';
import { SectionHeading, WhatsAppIcon } from './BrandMark';
import { SafeImage } from './SafeImage';

interface ModelsCatalogSectionProps {
  onAddPlanToCart: (plan: PricingPlan) => void;
}

function modelToPricingPlan(model: CatalogModel): PricingPlan {
  return {
    id: model.id,
    badge: model.categoryLabel,
    recommended: model.includesAiMaintenance,
    name: model.name,
    price: model.price,
    priceNote: model.priceNote,
    summary: model.description,
    shippingBadge: 'Frete Grátis',
    features: model.highlights,
    ctaLabel: 'Quero este modelo',
    whatsappMessage: `Quero o modelo ${model.name} (${formatBRL(model.price)})`,
    image: model.image,
  };
}

export const ModelsCatalogSection: React.FC<ModelsCatalogSectionProps> = ({
  onAddPlanToCart,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<CatalogCategoryId>('tudo');
  const [sortBy, setSortBy] = useState<CatalogSortOption>('relevance');
  const [viewMode, setViewMode] = useState<CatalogViewMode>('grid');
  const [addedModelId, setAddedModelId] = useState<string | null>(null);
  const [detailModel, setDetailModel] = useState<CatalogModel | null>(null);

  const visibleModels = useMemo(
    () => filterAndSortCatalogModels(CATALOG_MODELS, selectedCategory, sortBy),
    [selectedCategory, sortBy]
  );

  const handleAddModel = (model: CatalogModel) => {
    onAddPlanToCart(modelToPricingPlan(model));
    setAddedModelId(model.id);
    window.setTimeout(() => {
      setAddedModelId((curr) => (curr === model.id ? null : curr));
    }, 1600);
  };

  return (
    <section
      id="modelos"
      className="px-4 sm:px-8 pt-12 scroll-mt-20"
      aria-label="Nossos modelos BiositesAI"
    >
      <SectionHeading
        title="Nossos"
        accentWord="modelos"
        subtitle="Escolha os modelos, toque em Adicionar e envie o pedido pelo WhatsApp."
      />

      {/* Horizontal Circular Category Filter Buttons */}
      <div
        className="mt-6 flex items-start gap-4 overflow-x-auto no-scrollbar pb-2"
        role="tablist"
        aria-label="Filtrar modelos por categoria"
      >
        {CATALOG_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category.id)}
              className="group flex flex-col items-center gap-1.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] rounded-xl"
            >
              <div
                className={`w-[68px] h-[68px] rounded-full p-[3px] transition-all duration-200 ${
                  isActive
                    ? 'border-2 border-[#F97316] shadow-[0_0_0_2px_rgba(249,115,22,0.2)]'
                    : 'border border-[#382515] group-hover:border-[#6A4524]'
                }`}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-[#18120C] flex items-center justify-center">
                  {category.image ? (
                    <SafeImage
                      src={category.image}
                      alt={category.label}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <LayoutGrid
                      className={`w-6 h-6 transition-colors ${
                        isActive ? 'text-[#F97316]' : 'text-[#C9C0B8]'
                      }`}
                    />
                  )}
                </div>
              </div>
              <span
                className={`text-[12.5px] leading-tight whitespace-nowrap transition-colors ${
                  isActive
                    ? 'font-bold text-[#FB923C]'
                    : 'font-medium text-[#B8AFA8] group-hover:text-white'
                }`}
              >
                {category.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sort Dropdown + Grid/List Segmented View Toggle */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="relative">
          <select
            aria-label="Ordenar modelos"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as CatalogSortOption)}
            className="appearance-none min-h-[44px] pl-4 pr-10 py-2 rounded-full bg-[#14100C] border border-[#382515] text-[14px] font-medium text-[#F5F5F4] hover:border-[#F97316]/60 focus:outline-none focus:border-[#F97316] cursor-pointer"
          >
            <option value="relevance">Relevância</option>
            <option value="price-asc">Menor preço</option>
            <option value="price-desc">Maior preço</option>
          </select>
          <ChevronDown
            className="w-4 h-4 text-[#B8AFA8] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 rounded-full bg-[#14100C] border border-[#382515]"
          role="group"
          aria-label="Modo de exibição dos modelos"
        >
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-label="Exibir em grade"
            aria-pressed={viewMode === 'grid'}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
              viewMode === 'grid'
                ? 'bg-[#F97316] text-[#120A04] shadow-sm'
                : 'text-[#B8AFA8] hover:text-white'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-label="Exibir em lista"
            aria-pressed={viewMode === 'list'}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
              viewMode === 'list'
                ? 'bg-[#F97316] text-[#120A04] shadow-sm'
                : 'text-[#B8AFA8] hover:text-white'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Item Counter */}
      <p className="mt-3 text-[13px] text-[#A8A29E] tabular-nums">
        Exibindo {visibleModels.length}{' '}
        {visibleModels.length === 1 ? 'modelo' : 'modelos'}
      </p>

      {/* Models Grid or List */}
      {viewMode === 'grid' ? (
        <div className="mt-3.5 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {visibleModels.map((model) => {
            const isAdded = addedModelId === model.id;
            return (
              <article
                key={model.id}
                className="bg-[#14100C] rounded-[22px] border border-[#2C1F14] shadow-boutique overflow-hidden flex flex-col justify-between hover:border-[#4D331D] transition-colors"
              >
                <div>
                  <div
                    className={`aspect-[3/4] sm:aspect-[4/4] w-full overflow-hidden ${
                      model.imageContain
                        ? 'bg-black p-2.5 flex items-center justify-center'
                        : 'bg-[#1A130D]'
                    }`}
                  >
                    {model.imageContain ? (
                      <div
                        className={`h-full ${
                          model.imageFrameClass ?? 'aspect-[999/1574]'
                        } max-w-full rounded-[14px] overflow-hidden bg-black border border-[#2C1F14]`}
                      >
                        <SafeImage
                          src={model.image}
                          alt={model.name}
                          className={`w-full h-full object-center ${
                            model.imageBleedScale
                              ? 'object-cover scale-[1.03]'
                              : 'object-contain'
                          }`}
                        />
                      </div>
                    ) : (
                      <SafeImage
                        src={model.image}
                        alt={model.name}
                        className={`w-full h-full object-cover ${
                          model.imagePositionClass ?? 'object-top'
                        }`}
                      />
                    )}
                  </div>

                  <div className="p-3.5 sm:p-4">
                    <h3 className="text-[15px] sm:text-[16px] font-bold text-[#F5F5F4] leading-snug line-clamp-3">
                      {model.name}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-[#B8AFA8] line-clamp-5">
                      {model.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => setDetailModel(model)}
                      className="mt-1.5 text-[12.5px] font-semibold text-[#FB923C] underline underline-offset-4 hover:text-[#F97316] transition-colors"
                    >
                      Ver mais
                    </button>
                  </div>
                </div>

                <div className="px-3.5 sm:px-4 pb-4 pt-1">
                  <div className="pt-2.5 border-t border-[#261A10]">
                    <p className="text-[11px] text-[#A8A29E]">A partir de</p>
                    <p className="font-serif text-[20px] sm:text-[22px] font-bold text-white leading-tight tabular-nums">
                      {formatBRL(model.price)}
                    </p>
                    <p className="text-[11.5px] text-[#B8AFA8] tabular-nums mt-0.5">
                      {formatSixInstallments(model.price)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddModel(model)}
                    className={`mt-3 w-full min-h-[42px] px-3 py-2 rounded-full text-[13.5px] font-semibold transition-all active:scale-[0.98] ${
                      isAdded
                        ? 'bg-[#2E7D4F] text-white border border-[#2E7D4F]'
                        : 'bg-[#1D150E] text-[#F5F5F4] border border-[#4A2D14] hover:bg-[#F97316] hover:text-[#120A04] hover:border-[#F97316]'
                    }`}
                  >
                    {isAdded ? '✓ Adicionado' : 'Adicionar'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-3.5 flex flex-col gap-3.5">
          {visibleModels.map((model) => {
            const isAdded = addedModelId === model.id;
            return (
              <article
                key={model.id}
                className="bg-[#14100C] rounded-[22px] border border-[#2C1F14] shadow-boutique overflow-hidden grid grid-cols-[126px_1fr] sm:grid-cols-[190px_1fr] hover:border-[#4D331D] transition-colors"
              >
                <div
                  className={`h-full min-h-[205px] w-full overflow-hidden ${
                    model.imageContain
                      ? 'bg-black p-2.5 flex items-center justify-center'
                      : 'bg-[#1A130D]'
                  }`}
                >
                  {model.imageContain ? (
                    <div
                      className={`h-full max-h-[200px] ${
                        model.imageFrameClass ?? 'aspect-[999/1574]'
                      } max-w-full rounded-[12px] overflow-hidden bg-black border border-[#2C1F14]`}
                    >
                      <SafeImage
                        src={model.image}
                        alt={model.name}
                        className={`w-full h-full object-center ${
                          model.imageBleedScale
                            ? 'object-cover scale-[1.03]'
                            : 'object-contain'
                        }`}
                      />
                    </div>
                  ) : (
                    <SafeImage
                      src={model.image}
                      alt={model.name}
                      className={`w-full h-full object-cover ${
                        model.imagePositionClass ?? 'object-top'
                      }`}
                    />
                  )}
                </div>

                <div className="p-3.5 sm:p-5 flex flex-col justify-between min-w-0">
                  <div>
                    <h3 className="text-[16px] sm:text-[18px] font-bold text-[#F5F5F4] leading-snug">
                      {model.name}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#B8AFA8] line-clamp-2">
                      {model.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => setDetailModel(model)}
                      className="mt-1.5 text-[12.5px] font-semibold text-[#FB923C] underline underline-offset-4 hover:text-[#F97316] transition-colors"
                    >
                      Ver mais
                    </button>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#261A10]">
                    <p className="text-[11px] text-[#A8A29E]">A partir de</p>
                    <p className="font-serif text-[21px] sm:text-[23px] font-bold text-white leading-tight tabular-nums">
                      {formatBRL(model.price)}
                    </p>
                    <p className="text-[12px] text-[#B8AFA8] tabular-nums mt-0.5">
                      {formatSixInstallments(model.price)}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleAddModel(model)}
                      className={`mt-3 w-full min-h-[42px] px-4 py-2 rounded-full text-[14px] font-semibold transition-all active:scale-[0.985] ${
                        isAdded
                          ? 'bg-[#2E7D4F] text-white border border-[#2E7D4F]'
                          : 'bg-[#1D150E] text-[#F5F5F4] border border-[#4A2D14] hover:bg-[#F97316] hover:text-[#120A04] hover:border-[#F97316]'
                      }`}
                    >
                      {isAdded ? '✓ Adicionado' : 'Adicionar'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Model Details Quick-View Modal */}
      {detailModel && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-[3px] p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Detalhes de ${detailModel.name}`}
          onClick={() => setDetailModel(null)}
        >
          <div
            className="w-full max-w-[520px] max-h-[90vh] bg-[#14100C] rounded-t-[28px] sm:rounded-[28px] border border-[#382515] overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`relative h-60 sm:h-64 w-full shrink-0 ${
                detailModel.imageContain
                  ? 'bg-black p-3 flex items-center justify-center'
                  : 'bg-[#1A130D]'
              }`}
            >
              {detailModel.imageContain ? (
                <div
                  className={`h-full ${
                    detailModel.imageFrameClass ?? 'aspect-[999/1574]'
                  } max-w-full rounded-[14px] overflow-hidden bg-black border border-[#2C1F14]`}
                >
                  <SafeImage
                    src={detailModel.image}
                    alt={detailModel.name}
                    className={`w-full h-full object-center ${
                      detailModel.imageBleedScale
                        ? 'object-cover scale-[1.03]'
                        : 'object-contain'
                    }`}
                  />
                </div>
              ) : (
                <SafeImage
                  src={detailModel.image}
                  alt={detailModel.name}
                  className={`w-full h-full object-cover ${
                    detailModel.imagePositionClass ?? 'object-top'
                  }`}
                />
              )}
              {!detailModel.imageContain && (
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#14100C] via-transparent to-black/30"
                  aria-hidden="true"
                />
              )}
              <button
                type="button"
                onClick={() => setDetailModel(null)}
                aria-label="Fechar detalhes"
                className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-black/60 border border-white/15 text-white flex items-center justify-center hover:bg-black/80"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FB923C]">
                  {detailModel.categoryLabel}
                </p>
                <h3 className="mt-1 font-serif text-[23px] font-bold text-white leading-tight">
                  {detailModel.name}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#C9C0B8]">
                  {detailModel.fullDescription}
                </p>
              </div>

              <ul className="space-y-2 pt-1">
                {detailModel.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13.5px] text-[#E7E0D9]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#26180B] border border-[#4A2D14] text-[#F97316] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[#2C1F14] flex items-end justify-between gap-3">
                <div>
                  <p className="text-[11.5px] text-[#A8A29E]">A partir de</p>
                  <p className="font-serif text-[26px] font-bold text-white tabular-nums leading-none">
                    {formatBRL(detailModel.price)}
                  </p>
                  <p className="text-[12px] text-[#FB923C] mt-1">
                    {detailModel.priceNote}
                  </p>
                </div>

                {detailModel.liveDemoUrl && (
                  <a
                    href={detailModel.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#FB923C] hover:text-[#F97316] underline underline-offset-4 shrink-0"
                  >
                    <span>Ver ao vivo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    handleAddModel(detailModel);
                    setDetailModel(null);
                  }}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#FB923C] text-[#120A04] text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>Adicionar ao pedido</span>
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Olá! Tenho interesse no modelo ${detailModel.name} (${formatBRL(
                      detailModel.price
                    )}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#1D150E] border border-[#382617] hover:border-[#F97316]/60 text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>Pedir no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
