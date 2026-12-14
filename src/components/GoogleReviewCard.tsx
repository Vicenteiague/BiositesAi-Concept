import React from 'react';
import { Star } from 'lucide-react';
import { BIOSITES_BRAND } from '../data/biositesData';

export const GoogleReviewCard: React.FC = () => {
  return (
    <section
      id="avaliacao-google"
      className="px-4 sm:px-8 pt-10 scroll-mt-20"
      aria-label="Avaliação no Google BiositesAI"
    >
      <div className="bg-[#14100C] rounded-[24px] border border-[#2C1F14] shadow-boutique px-6 py-8 sm:px-10 sm:py-9 text-center">
        <div
          className="inline-flex items-center justify-center gap-1.5 text-[#F97316]"
          aria-label="Avaliação 5 de 5 estrelas no Google"
        >
          {[0, 1, 2, 3, 4].map((index) => (
            <Star
              key={index}
              className="w-5 h-5 fill-[#F97316] text-[#F97316]"
              aria-hidden="true"
            />
          ))}
        </div>

        <h2 className="mt-3 font-serif text-[26px] sm:text-[30px] font-bold leading-tight text-[#F5F5F4]">
          Gostou do atendimento?
        </h2>

        <p className="mt-1.5 text-[14px] font-semibold text-[#F5F5F4]">
          5,0 no Google <span className="text-[#FB923C]">·</span> Avaliações de clientes
        </p>

        <p className="mt-2.5 text-[14px] leading-relaxed text-[#B8AFA8] max-w-[360px] mx-auto">
          Sua avaliação no Google ajuda outras pessoas a nos encontrar.
        </p>

        <a
          href={BIOSITES_BRAND.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 min-h-[48px] px-7 py-3 rounded-xl bg-[#F97316] hover:bg-[#FB923C] text-[#120A04] text-[15px] font-bold inline-flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(249,115,22,0.28)] active:scale-[0.985] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
        >
          <Star className="w-4 h-4 fill-[#120A04] text-[#120A04] shrink-0" aria-hidden="true" />
          <span>Avaliar no Google</span>
        </a>
      </div>
    </section>
  );
};
