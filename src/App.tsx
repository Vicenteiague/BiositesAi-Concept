import { useEffect, useState } from 'react';
import {
  BIOSITES_BRAND,
  PricingPlan,
} from './data/biositesData';
import { CartItem } from './utils/liaAssistant';
import { BiositeHeaderAndHero } from './components/BiositeHeaderAndHero';
import { InstagramSection } from './components/InstagramSection';
import { ModelsCatalogSection } from './components/ModelsCatalogSection';
import { GoogleReviewCard } from './components/GoogleReviewCard';
import { LiaInteractiveDemo } from './components/LiaInteractiveDemo';
import { BenefitsStepsAndCard } from './components/BenefitsStepsAndCard';
import { TestimonialsPlansFaqFooter } from './components/TestimonialsPlansFaqFooter';
import { CartDrawer } from './components/CartDrawer';
import { WhatsAppIcon } from './components/BrandMark';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [queuedLiaPrompt, setQueuedLiaPrompt] = useState<{
    id: number;
    text: string;
  } | null>(null);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAskLiaPrompt = (prompt: string) => {
    setQueuedLiaPrompt({ id: Date.now(), text: prompt });
    scrollToSection('agente-ia');
  };

  const handleAddPlanToCart = (plan: PricingPlan) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.plan.id === plan.id);
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + 1,
        };
        return next;
      }
      return [...prev, { plan, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (planId: string, delta: number) => {
    setCart((prev) => {
      const index = prev.findIndex((item) => item.plan.id === planId);
      if (index < 0) return prev;
      const nextQty = prev[index].quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((_, idx) => idx !== index);
      }
      const next = [...prev];
      next[index] = { ...next[index], quantity: nextQty };
      return next;
    });
  };

  const handleClearCart = () => {
    setCart([]);
    setCartOpen(false);
  };

  return (
    <div className="min-h-screen w-full bg-[#070606] lg:py-6 lg:px-6">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <div className="max-w-[1120px] mx-auto min-h-screen bg-[#0B0806] lg:rounded-[32px] shadow-[0_24px_80px_rgba(0,0,0,0.8)] border border-[#2A1D12] relative overflow-x-clip">
        <BiositeHeaderAndHero
          onAskLiaPrompt={handleAskLiaPrompt}
          onScrollToSection={scrollToSection}
        />

        <main>
          <InstagramSection />

          <ModelsCatalogSection onAddPlanToCart={handleAddPlanToCart} />

          <GoogleReviewCard />

          <LiaInteractiveDemo queuedPrompt={queuedLiaPrompt} />

          <BenefitsStepsAndCard onScrollToSection={scrollToSection} />

          <TestimonialsPlansFaqFooter
            onAddPlanToCart={handleAddPlanToCart}
            onScrollToSection={scrollToSection}
          />
        </main>
      </div>

      {/* Floating Order Bar & Checkout Drawer */}
      <CartDrawer
        cart={cart}
        isOpen={cartOpen}
        onOpen={() => setCartOpen(true)}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
      />

      {/* Floating WhatsApp Quick-Action Button */}
      {!cartOpen && (
        <div className="fixed bottom-4 right-4 sm:right-6 z-40">
          <a
            href={`https://api.whatsapp.com/send?phone=${BIOSITES_BRAND.whatsappNumberRaw}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fale conosco no WhatsApp"
            title="Fale conosco no WhatsApp"
            className="w-[54px] h-[54px] rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] flex items-center justify-center hover:bg-[#1EBE5C] active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
          >
            <WhatsAppIcon className="w-7 h-7 text-white" />
          </a>
        </div>
      )}
    </div>
  );
}
