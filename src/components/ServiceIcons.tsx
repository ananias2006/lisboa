import type { ServiceIconKey } from '../data/siteData';

interface IconProps {
  className?: string;
}

export function ServiceGlyph({ type, className = 'h-9 w-9' }: { type: ServiceIconKey; className?: string }) {
  const stroke = 'url(#gold-glyph-grad)';
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gold-glyph-grad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f3dfb2" />
          <stop offset="55%" stopColor="#d5b06c" />
          <stop offset="100%" stopColor="#a7813f" />
        </linearGradient>
      </defs>

      {type === 'scissors' && (
        <g stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="15" cy="34" r="5" />
          <circle cx="33" cy="34" r="5" />
          <path d="M18.5 30L33 10" />
          <path d="M29.5 30L15 10" />
          <circle cx="24" cy="22.5" r="1.3" fill="#e5c88c" stroke="none" />
        </g>
      )}

      {type === 'strands' && (
        <g stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 10c-2 6 3 9 1 15s-3 8 0 13" />
          <path d="M20.5 9c-2 6 3 9 1 15s-3 9 0 15" />
          <path d="M27.5 9c2 6-3 9-1 15s3 9 0 15" />
          <path d="M34 10c2 6-3 9-1 15s3 8 0 13" />
        </g>
      )}

      {type === 'diamond' && (
        <g stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 11h20l8 9-18 19L6 20l8-9z" />
          <path d="M6 20h36" />
          <path d="M14 11l4 9 6 19 6-19 4-9" />
          <path d="M24 11l-6 9M24 11l6 9" />
        </g>
      )}

      {type === 'brush' && (
        <g stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 26c4.5-6 9.5-9 15-9s10.5 3 15 9c-4.5 6-9.5 9-15 9s-10.5-3-15-9z" />
          <circle cx="24" cy="26" r="4" />
          <path d="M14 18l-2-4M20 15.5l-1-4M28 15.5l1-4M34 18l2-4" />
        </g>
      )}

      {type === 'star' && (
        <g stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 8l4.6 9.8 10.7 1.3-7.9 7.3 2.1 10.6L24 31.8 14.5 37l2.1-10.6-7.9-7.3 10.7-1.3L24 8z" />
        </g>
      )}
    </svg>
  );
}

export function WhatsAppIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z" />
      <path d="M9.6 8.8c.2-.4.5-.4.8-.4h.6c.2 0 .5.1.6.4l.7 1.7c.1.2.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7a6.2 6.2 0 0 0 2.7 2.5c.3.1.5.1.7-.1l.6-.7c.2-.2.5-.2.7-.1l1.5.7c.3.1.4.4.3.7-.2.8-.9 1.4-1.7 1.5-1.1.1-2.5-.3-4.1-1.3a10.4 10.4 0 0 1-3-3c-.9-1.4-1.1-2.6-.7-3.4.1-.2.2-.3.4-.5z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
