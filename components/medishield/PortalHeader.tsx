'use client';

import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

interface PortalHeaderProps {
  subtitle?: string;
  badgeTitle?: string;
  badgeSubtitle?: string;
  badgeIcon?: React.ReactNode;
  navItems?: NavItem[];
  onLogout?: () => void;
  rightSlot?: React.ReactNode;
}

export function PortalHeader({
  subtitle,
  badgeTitle,
  badgeSubtitle,
  badgeIcon,
  navItems,
  onLogout,
  rightSlot,
}: PortalHeaderProps) {
  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-[#DCE7EF] sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <BrandLogo href="/" subtitle={subtitle} size="sm" />
          {navItems && navItems.length > 0 && (
            <nav className="hidden md:flex items-center gap-1.5" aria-label="Portal navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    item.active
                      ? 'bg-[#EAF4FC] text-[#2563B8]'
                      : 'text-[#64748B] hover:text-[#17324D] hover:bg-[#F5F9FC]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-3">
          {badgeTitle && (
            <div className="hidden md:flex items-center gap-2.5 bg-[#F5F9FC] border border-[#DCE7EF] px-3.5 py-1.5 rounded-xl">
              {badgeIcon && (
                <div className="w-8 h-8 rounded-lg bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center shrink-0">
                  {badgeIcon}
                </div>
              )}
              <div className="text-left leading-tight">
                <p className="text-sm font-semibold text-[#17324D]">{badgeTitle}</p>
                {badgeSubtitle && (
                  <p className="text-xs text-[#64748B] font-mono">{badgeSubtitle}</p>
                )}
              </div>
            </div>
          )}

          {rightSlot}

          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold text-[#DC2626] bg-white border border-[#DCE7EF] hover:bg-red-50 hover:border-red-200 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
