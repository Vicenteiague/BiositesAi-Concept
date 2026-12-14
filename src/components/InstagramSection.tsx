import React, { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  Instagram,
  MessageCircle,
  Play,
  Send,
} from 'lucide-react';
import { BIOSITES_BRAND, INSTAGRAM_HIGHLIGHTS } from '../data/biositesData';
import { BiositesLogo, SectionHeading } from './BrandMark';
import { SafeImage } from './SafeImage';

export const InstagramSection: React.FC = () => {
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollCarousel = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const step = 280;
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="instagram"
      className="px-4 sm:px-8 pt-10 scroll-mt-20"
      aria-label="Novidades no Instagram @biositesaipp"
    >
      <SectionHeading title="Novidades no" accentWord="Instagram" />

      {/* Instagram Profile Row + Gradient "Seguir" Button */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <a
          href={BIOSITES_BRAND.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 min-w-0 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] rounded-xl"
        >
          <div className="p-[2.5px] rounded-full bg-gradient-to-tr from-[#F59E0B] via-[#E1306C] to-[#8B5CF6] shrink-0 shadow-[0_6px_18px_rgba(225,48,108,0.25)]">
            <div className="p-[2px] rounded-full bg-[#0B0806]">
              <BiositesLogo size="sm" />
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-[16px] font-bold text-[#F5F5F4] leading-tight truncate group-hover:text-white">
              {BIOSITES_BRAND.name}
            </p>
            <p className="text-[13.5px] font-medium text-[#B8AFA8] truncate mt-0.5">
              {BIOSITES_BRAND.instagramHandle}
            </p>
          </div>
        </a>

        <a
          href={BIOSITES_BRAND.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[42px] px-6 py-2 rounded-full bg-gradient-to-r from-[#F97316] via-[#E1306C] to-[#C13584] hover:brightness-110 text-white text-[14px] font-bold inline-flex items-center justify-center gap-1.5 shadow-[0_8px_22px_rgba(225,48,108,0.32)] active:scale-[0.97] transition-all whitespace-nowrap shrink-0"
        >
          <span>Seguir</span>
        </a>
      </div>

      {/* Horizontal Scrollable Instagram Frame Carousel */}
      <div className="mt-5 relative">
        <button
          type="button"
          onClick={() => scrollCarousel('prev')}
          aria-label="Card anterior"
          className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-[#14100C]/90 border border-[#3B2818] text-[#F5F5F4] hover:border-[#F97316] hover:text-[#FB923C] shadow-[0_8px_20px_rgba(0,0,0,0.55)] backdrop-blur-sm absolute -left-3 top-[42%] -translate-y-1/2 z-10 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollCarousel('next')}
          aria-label="Próximo card"
          className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-[#14100C]/90 border border-[#3B2818] text-[#F5F5F4] hover:border-[#F97316] hover:text-[#FB923C] shadow-[0_8px_20px_rgba(0,0,0,0.55)] backdrop-blur-sm absolute -right-3 top-[42%] -translate-y-1/2 z-10 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={carouselRef}
          className="flex gap-3.5 overflow-x-auto no-scrollbar pb-2 scroll-smooth snap-x snap-mandatory"
        >
          {INSTAGRAM_HIGHLIGHTS.map((post) => {
            const isLiked = !!likedIds[post.id];
            const isSaved = !!savedIds[post.id];

            return (
              <article
                key={post.id}
                className="group w-[235px] sm:w-[252px] rounded-[20px] overflow-hidden border border-[#2C1F14] bg-white shrink-0 snap-start shadow-boutique flex flex-col hover:border-[#F97316]/70 transition-colors"
              >
              {/* Media Frame */}
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${post.title} — Abrir site`}
                className="relative aspect-[4/5] w-full overflow-hidden bg-[#14100C] block"
              >
                <SafeImage
                  src={post.image}
                  alt={post.alt}
                  className="w-full h-full object-cover object-[50%_27%] group-hover:scale-[1.03] transition-transform duration-300"
                />

                <span
                  className="absolute top-3 right-3 w-8 h-8 rounded-[10px] bg-black/55 backdrop-blur-sm border border-white/15 text-white flex items-center justify-center"
                  aria-hidden="true"
                >
                  <Instagram className="w-4 h-4" />
                </span>

                {post.isReel && (
                  <span
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    aria-hidden="true"
                  >
                    <span className="w-12 h-12 rounded-full bg-black/45 backdrop-blur-[2px] border border-white/20 flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                    </span>
                  </span>
                )}
              </a>

              {/* Classic Instagram White Post Footer Frame */}
              <div className="px-3.5 py-3 bg-white text-[#18181B] flex-1 flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleLike(post.id)}
                      aria-label={isLiked ? `Descurtir ${post.title}` : `Curtir ${post.title}`}
                      aria-pressed={isLiked}
                      className="text-[#18181B] hover:opacity-75 active:scale-90 transition-transform"
                    >
                      <Heart
                        className={`w-[19px] h-[19px] ${
                          isLiked ? 'fill-[#E1306C] text-[#E1306C]' : ''
                        }`}
                      />
                    </button>

                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver projeto ${post.title}`}
                      className="text-[#18181B] hover:opacity-70 transition-opacity"
                    >
                      <MessageCircle className="w-[19px] h-[19px]" />
                    </a>

                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir link ${post.title}`}
                      className="text-[#18181B] hover:opacity-70 transition-opacity"
                    >
                      <Send className="w-[18px] h-[18px]" />
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSave(post.id)}
                    aria-label={isSaved ? `Remover dos salvos ${post.title}` : `Salvar ${post.title}`}
                    aria-pressed={isSaved}
                    className="text-[#18181B] hover:opacity-75 active:scale-90 transition-transform"
                  >
                    <Bookmark
                      className={`w-[19px] h-[19px] ${
                        isSaved ? 'fill-[#18181B] text-[#18181B]' : ''
                      }`}
                    />
                  </button>
                </div>

                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12.5px] leading-[1.35] text-[#27272A] line-clamp-2 hover:underline decoration-[#D4D4D8]"
                >
                  <span className="font-bold text-[#09090B]">biositesaipp</span>{' '}
                  {post.title}
                </a>
              </div>
            </article>
            );
          })}
        </div>
      </div>

      {/* Bottom Full-Width "Ver tudo no Instagram ↗" Button matching reference */}
      <div className="mt-4">
        <a
          href={BIOSITES_BRAND.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[46px] px-5 py-3 rounded-[16px] bg-[#14100C] border border-[#2C1F14] hover:border-[#F97316]/60 hover:bg-[#1A130D] text-[14px] font-semibold text-[#F5F5F4] inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          <span>Ver tudo no Instagram</span>
          <ArrowUpRight className="w-4 h-4 text-[#FB923C]" />
        </a>
      </div>
    </section>
  );
};
