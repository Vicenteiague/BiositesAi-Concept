import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BiositesLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  className = '',
}) => {
  const dimensions =
    size === 'lg'
      ? 'w-20 h-20'
      : size === 'md'
        ? 'w-14 h-14'
        : 'w-10 h-10';

  const iconSize =
    size === 'lg' ? 'w-7 h-7' : size === 'md' ? 'w-5 h-5' : 'w-4 h-4';

  const labelSize =
    size === 'lg'
      ? 'text-[10px] tracking-[0.1em]'
      : size === 'md'
        ? 'text-[8px] tracking-[0.08em]'
        : 'text-[6px] tracking-[0.06em]';

  return (
    <div
      className={`${dimensions} rounded-full bg-[#18110B] shadow-[0_6px_20px_rgba(249,115,22,0.22)] flex flex-col items-center justify-center select-none border border-[#F97316]/50 shrink-0 ${className}`}
      aria-label="Logotipo BiositesAI"
    >
      <svg
        viewBox="0 0 32 28"
        fill="none"
        className={`${iconSize} mb-0.5`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="biositeOrange" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="50%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        <rect
          x="4"
          y="5"
          width="24"
          height="16"
          rx="3.5"
          stroke="url(#biositeOrange)"
          strokeWidth="2"
        />
        <path
          d="M11 10.5C12.3 11.7 12.3 14.3 11 15.5M14.5 9C16.5 11.2 16.5 14.8 14.5 17M18 7.5C20.8 10.7 20.8 15.3 18 18.5"
          stroke="url(#biositeOrange)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-serif font-bold text-[#FB923C] leading-none ${labelSize}`}
      >
        BIOSITES
      </span>
    </div>
  );
};

export const WhatsAppIcon: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M16.004 3.2C8.944 3.2 3.2 8.94 3.2 16c0 2.256.588 4.458 1.706 6.398L3.1 29l6.784-1.778A12.74 12.74 0 0 0 16.004 28.8C23.06 28.8 28.8 23.06 28.8 16S23.06 3.2 16.004 3.2Zm0 23.434a10.6 10.6 0 0 1-5.41-1.482l-.388-.23-4.026 1.056 1.074-3.924-.254-.402A10.59 10.59 0 0 1 5.366 16c0-5.864 4.772-10.634 10.638-10.634 2.842 0 5.512 1.108 7.52 3.116A10.568 10.568 0 0 1 26.638 16c0 5.866-4.772 10.634-10.634 10.634Zm5.834-7.968c-.32-.16-1.894-.934-2.188-1.04-.294-.108-.508-.16-.72.16-.214.32-.826 1.04-1.014 1.254-.186.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.588-.952-.848-1.594-1.896-1.78-2.216-.186-.32-.02-.494.14-.654.144-.144.32-.374.48-.56.16-.188.214-.32.32-.534.106-.214.054-.4-.026-.56-.08-.16-.72-1.736-.988-2.376-.26-.624-.524-.54-.72-.55h-.614c-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668s1.148 3.096 1.308 3.31c.16.214 2.258 3.448 5.47 4.834.764.33 1.36.528 1.824.676.766.244 1.464.21 2.016.126.614-.092 1.894-.774 2.162-1.522.266-.746.266-1.388.186-1.522-.08-.132-.294-.212-.614-.372Z" />
  </svg>
);

export const PixIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2.8 21.2 12 12 21.2 2.8 12 12 2.8Z" />
    <path d="M8.4 8.4 15.6 15.6" />
    <path d="M15.6 8.4 8.4 15.6" />
  </svg>
);

export const SectionHeading: React.FC<{
  kicker?: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  id?: string;
  align?: 'left' | 'center';
}> = ({ kicker, title, accentWord, subtitle, id, align = 'left' }) => (
  <div
    id={id}
    className={`scroll-mt-20 ${align === 'center' ? 'text-center mx-auto max-w-2xl' : ''}`}
  >
    {kicker && (
      <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#FB923C] mb-1.5">
        {kicker}
      </p>
    )}
    <h2 className="font-serif text-[26px] md:text-[34px] leading-[1.15] font-bold text-[#F5F5F4] tracking-[-0.01em] [text-wrap:balance]">
      {title}
      {accentWord && (
        <>
          {' '}
          <span className="italic font-semibold text-[#F97316]">
            {accentWord}
          </span>
        </>
      )}
    </h2>
    <div
      className={`w-12 h-1 rounded-full bg-gradient-to-r from-[#F97316] to-[#FB923C] mt-3 mb-3 ${
        align === 'center' ? 'mx-auto' : ''
      }`}
      aria-hidden="true"
    />
    {subtitle && (
      <p className="text-[15px] leading-relaxed text-[#B8AFA8]">{subtitle}</p>
    )}
  </div>
);
