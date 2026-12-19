import { useId } from 'react';

interface BrandMarkProps {
  size?: 'header' | 'footer';
}

export function BrandMark({ size = 'header' }: BrandMarkProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `gs-gold-${uid}`;
  const isFooter = size === 'footer';

  return (
    <span className="inline-flex flex-col items-center leading-none select-none shrink-0">
      <svg
        width={isFooter ? 46 : 44}
        height={isFooter ? 34 : 32}
        viewBox="0 0 64 46"
        fill="none"
        aria-hidden="true"
        className="mb-0.5"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="64" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f4e0b4" />
            <stop offset="50%" stopColor="#d4ae69" />
            <stop offset="100%" stopColor="#9f7836" />
          </linearGradient>
        </defs>
        <text
          x="19"
          y="30"
          fill={`url(#${gradId})`}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="37"
          fontWeight="600"
        >
          G
        </text>
        <text
          x="29"
          y="39"
          fill={`url(#${gradId})`}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="37"
          fontWeight="500"
        >
          S
        </text>
      </svg>
      <span
        className={`font-script gold-text tracking-normal whitespace-nowrap ${
          isFooter ? 'text-[1.7rem] leading-[0.82]' : 'text-[1.55rem] leading-[0.82]'
        }`}
      >
        Gilmara Sena
      </span>
      <span className="mt-1 text-[0.58rem] font-normal tracking-[0.26em] text-[#d4bd8d] uppercase whitespace-nowrap">
        Hair Stylist
      </span>
    </span>
  );
}
