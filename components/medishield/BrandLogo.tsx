'use client';

import Link from 'next/link';

interface BrandLogoProps {
  href?: string;
  subtitle?: string;
  size?: 'sm' | 'md';
}

export function MediShieldEmblem({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="#2563B8" />
      <path
        d="M20 7.5L10.5 11.4V19.2C10.5 25.4 14.55 31.05 20 32.7C25.45 31.05 29.5 25.4 29.5 19.2V11.4L20 7.5Z"
        fill="#FFFFFF"
        fillOpacity="0.16"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M16.2 20.1L18.8 22.7L24.2 17.1"
        stroke="#DFF5EE"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandLogo({ href = '/', subtitle, size = 'md' }: BrandLogoProps) {
  const iconClass = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const titleClass = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <Link href={href} className="inline-flex items-center gap-3 group focus:outline-none">
      <MediShieldEmblem className={`${iconClass} shrink-0 transition-transform duration-200 group-hover:scale-[1.03]`} />
      <div className="flex flex-col">
        <span className={`${titleClass} font-display font-bold tracking-tight text-[#17324D] leading-none`}>
          Samraksha
        </span>
        {subtitle && (
          <span className="text-[11px] font-medium text-[#64748B] tracking-wide mt-0.5">
            {subtitle}
          </span>
        )}
      </div>
    </Link>
  );
}
