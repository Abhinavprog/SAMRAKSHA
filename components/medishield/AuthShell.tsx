'use client';

import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { AuthMedicalIllustration } from './MedicalIllustrations';

interface AuthShellProps {
  role: 'doctor' | 'patient' | 'pharmacist';
  roleLabel: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  maxWidth?: 'md' | '2xl' | '3xl';
  children: React.ReactNode;
}

export function AuthShell({
  role,
  roleLabel,
  title,
  subtitle,
  icon,
  maxWidth = 'md',
  children,
}: AuthShellProps) {
  const widthClass =
    maxWidth === '3xl'
      ? 'max-w-3xl'
      : maxWidth === '2xl'
        ? 'max-w-2xl'
        : 'max-w-md';

  return (
    <div className="min-h-screen ms-bg-canvas flex flex-col justify-between py-8 px-4 sm:px-6">
      {/* Compact Top Bar */}
      <div className={`${widthClass} w-full mx-auto flex items-center justify-between mb-6`}>
        <BrandLogo href="/" size="sm" subtitle="MediShield Verification" />
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] hover:text-[#2563B8] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Main Card */}
      <main className={`${widthClass} w-full mx-auto my-auto`}>
        <div className="ms-card overflow-hidden">
          {/* Clinical Header Banner inside Card */}
          <div className="bg-[#EAF4FC]/70 border-b border-[#DCE7EF] px-6 py-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white border border-[#DCE7EF] text-xs font-semibold text-[#2563B8] mb-2.5">
                  <span className="w-4 h-4 flex items-center justify-center">{icon}</span>
                  <span>{roleLabel}</span>
                </div>
                <h1 className="text-2xl font-display font-bold text-[#17324D] tracking-tight">
                  {title}
                </h1>
                <p className="text-sm text-[#64748B] mt-1">{subtitle}</p>
              </div>
              {maxWidth !== 'md' && (
                <div className="hidden sm:block shrink-0 w-44">
                  <AuthMedicalIllustration role={role} />
                </div>
              )}
            </div>
            {maxWidth === 'md' && (
              <div className="mt-4 pt-4 border-t border-[#DCE7EF]/80">
                <AuthMedicalIllustration role={role} />
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 bg-white">{children}</div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#64748B]">
          <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
          <span>AES-256 Encrypted Healthcare Verification Portal</span>
        </div>
      </main>

      <div className="h-4" />
    </div>
  );
}
