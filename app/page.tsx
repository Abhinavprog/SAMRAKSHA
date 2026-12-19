'use client';

import Link from 'next/link';
import { Shield, Stethoscope, Pill, Users, Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/components/medishield/BrandLogo';
import { HeroPrescriptionShieldIllustration } from '@/components/medishield/MedicalIllustrations';

export default function Home() {
  return (
    <div className="min-h-screen ms-bg-canvas text-[#17324D] flex flex-col overflow-x-hidden">
      {/* Navigation Bar */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-[#DCE7EF] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <BrandLogo href="/" size="md" />
          <div className="flex items-center gap-6">
            <p className="text-sm font-medium text-[#64748B] hidden md:block">
              Secure Medical Prescription Verification System
            </p>
            <a
              href="#portals"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-[#2563B8] bg-[#EAF4FC] hover:bg-[#dcecfb] transition-colors"
            >
              <span>Select Portal</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-16 md:pt-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 min-w-0 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-[#EAF4FC] border border-[#DCE7EF] text-[#2563B8] px-3.5 py-1.5 rounded-full mb-6">
              <Shield className="h-4 w-4 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide">
                Secure Healthcare Solution
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-display font-extrabold text-[#17324D] mb-5 leading-[1.14] tracking-tight break-words">
              Eliminating Fake Prescriptions,{' '}
              <span className="text-[#2563B8]">Protecting Patients</span>
            </h1>

            <p className="text-base sm:text-lg text-[#64748B] mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              A secure, encrypted, and multi-role medical prescription verification system
              designed to eliminate fake doctors, forged prescriptions, and unsafe medication practices.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start">
              <a
                href="#portals"
                className="ms-btn-primary px-7 py-3.5 text-sm sm:text-base inline-flex items-center justify-center gap-2"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#features"
                className="ms-btn-secondary px-7 py-3.5 text-sm sm:text-base inline-flex items-center justify-center"
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <HeroPrescriptionShieldIllustration />
          </div>
        </div>

        {/* Role-Selection Cards */}
        <div id="portals" className="grid md:grid-cols-3 gap-6 lg:gap-7 mt-16 pt-4 scroll-mt-24">
          {/* Doctor Card */}
          <div className="ms-card-interactive p-6 sm:p-7 flex flex-col justify-between">
            <Link href="/doctor/login" className="block group">
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] border border-[#DCE7EF] text-[#2563B8] flex items-center justify-center group-hover:bg-[#2563B8] group-hover:text-white transition-colors">
                  <Stethoscope className="h-6 w-6" />
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EAF4FC] text-[#2563B8]">
                  NMC Verified
                </span>
              </div>

              <h2 className="text-xl font-display font-bold text-[#17324D] mb-2 group-hover:text-[#2563B8] transition-colors">
                Doctor Portal
              </h2>
              <p className="text-sm text-[#64748B] mb-5 leading-relaxed">
                Verified with NMC Registration. Generate secure encrypted prescriptions with QR codes.
              </p>

              <ul className="text-sm text-[#17324D] space-y-2.5 mb-6">
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>NMC &amp; Aadhaar Verification</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>Generate Digital Prescriptions</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>AES-256 Encrypted QR Codes</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>Track Prescription History</span>
                </li>
              </ul>
            </Link>

            <div className="pt-4 border-t border-[#DCE7EF] flex items-center justify-between">
              <Link
                href="/doctor/login"
                className="text-sm font-semibold text-[#17324D] hover:text-[#2563B8] transition-colors"
              >
                Sign In
              </Link>
              <button
                type="button"
                onClick={() => window.open('/demo/doctor', '_blank')}
                className="text-sm font-semibold text-[#2563B8] hover:text-[#1D4FA0] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>View Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Pharmacist Card */}
          <div className="ms-card-interactive p-6 sm:p-7 flex flex-col justify-between">
            <Link href="/pharmacist/login" className="block group">
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] border border-[#DCE7EF] text-[#0891B2] flex items-center justify-center group-hover:bg-[#0891B2] group-hover:text-white transition-colors">
                  <Pill className="h-6 w-6" />
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#DFF5EE] text-[#16A34A]">
                  QR Verification
                </span>
              </div>

              <h2 className="text-xl font-display font-bold text-[#17324D] mb-2 group-hover:text-[#0891B2] transition-colors">
                Pharmacist Portal
              </h2>
              <p className="text-sm text-[#64748B] mb-5 leading-relaxed">
                Verify prescriptions by scanning QR codes. Ensure authenticity and prevent fraud.
              </p>

              <ul className="text-sm text-[#17324D] space-y-2.5 mb-6">
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>Scan QR Codes</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>Verify Prescription Authenticity</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>Check Doctor Credentials</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>Detect Expired/Forged Prescriptions</span>
                </li>
              </ul>
            </Link>

            <div className="pt-4 border-t border-[#DCE7EF] flex items-center justify-between">
              <Link
                href="/pharmacist/login"
                className="text-sm font-semibold text-[#17324D] hover:text-[#2563B8] transition-colors"
              >
                Sign In
              </Link>
              <button
                type="button"
                onClick={() => window.open('/demo/pharmacist', '_blank')}
                className="text-sm font-semibold text-[#2563B8] hover:text-[#1D4FA0] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>View Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Patient Card */}
          <div className="ms-card-interactive p-6 sm:p-7 flex flex-col justify-between">
            <Link href="/patient/login" className="block group">
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-[#DFF5EE] border border-[#DCE7EF] text-[#16A34A] flex items-center justify-center group-hover:bg-[#16A34A] group-hover:text-white transition-colors">
                  <Users className="h-6 w-6" />
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EAF4FC] text-[#2563B8]">
                  Patient Safety
                </span>
              </div>

              <h2 className="text-xl font-display font-bold text-[#17324D] mb-2 group-hover:text-[#2563B8] transition-colors">
                Patient Portal
              </h2>
              <p className="text-sm text-[#64748B] mb-5 leading-relaxed">
                View prescription history, verify doctors, and download QR codes securely.
              </p>

              <ul className="text-sm text-[#17324D] space-y-2.5 mb-6">
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>Verify Doctor by NMC ID</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>View Prescription History</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>Download QR Codes</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>Confirm Prescription Validity</span>
                </li>
              </ul>
            </Link>

            <div className="pt-4 border-t border-[#DCE7EF] flex items-center justify-between">
              <Link
                href="/patient/login"
                className="text-sm font-semibold text-[#17324D] hover:text-[#2563B8] transition-colors"
              >
                Sign In
              </Link>
              <button
                type="button"
                onClick={() => window.open('/demo/patient', '_blank')}
                className="text-sm font-semibold text-[#2563B8] hover:text-[#1D4FA0] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>View Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section (Light MediShield Surface) */}
      <section id="features" className="bg-white border-y border-[#DCE7EF] py-16 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#17324D] mb-3">
              Why Choose Samraksha?
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              Protecting patients from fake prescriptions and ensuring healthcare security
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-[#DCE7EF] bg-[#F5F9FC] p-6">
              <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center mb-4">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#17324D] mb-1.5">
                Secure Encryption
              </h3>
              <p className="text-sm text-[#64748B]">AES-256 encryption prevents tampering</p>
            </div>

            <div className="rounded-2xl border border-[#DCE7EF] bg-[#F5F9FC] p-6">
              <div className="w-12 h-12 rounded-xl bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center mb-4">
                <Stethoscope className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#17324D] mb-1.5">
                NMC Verification
              </h3>
              <p className="text-sm text-[#64748B]">Only certified doctors can prescribe</p>
            </div>

            <div className="rounded-2xl border border-[#DCE7EF] bg-[#F5F9FC] p-6">
              <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] text-[#0891B2] flex items-center justify-center mb-4">
                <Pill className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#17324D] mb-1.5">
                Fraud Prevention
              </h3>
              <p className="text-sm text-[#64748B]">Detect fake and forged prescriptions</p>
            </div>

            <div className="rounded-2xl border border-[#DCE7EF] bg-[#F5F9FC] p-6">
              <div className="w-12 h-12 rounded-xl bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#17324D] mb-1.5">
                Patient Safety
              </h3>
              <p className="text-sm text-[#64748B]">Complete prescription history tracking</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section (Light Medical Blue Banner) */}
      <section className="py-14 bg-[#EAF4FC] border-b border-[#DCE7EF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-[#DCE7EF] text-[#2563B8] mb-4 shadow-sm">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#17324D] mb-3">
            Ready to Secure Healthcare?
          </h2>
          <p className="text-[#64748B] text-base sm:text-lg mb-7 max-w-2xl mx-auto">
            Join thousands of healthcare professionals using Samraksha to protect patients
          </p>
          <a
            href="#portals"
            className="ms-btn-primary px-8 py-3.5 inline-flex items-center gap-2 text-sm sm:text-base"
          >
            <span>Get Started Today</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Footer (Light Theme) */}
      <footer className="bg-white py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <BrandLogo href="/" size="sm" />
              <p className="text-sm text-[#64748B] mt-3">Securing Healthcare Across India</p>
            </div>
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#17324D] mb-3">
                Portals
              </h3>
              <ul className="space-y-2 text-sm text-[#64748B]">
                <li>
                  <Link href="/doctor/login" className="hover:text-[#2563B8] transition-colors">
                    Doctor Portal
                  </Link>
                </li>
                <li>
                  <Link href="/pharmacist/login" className="hover:text-[#2563B8] transition-colors">
                    Pharmacist Portal
                  </Link>
                </li>
                <li>
                  <Link href="/patient/login" className="hover:text-[#2563B8] transition-colors">
                    Patient Portal
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#17324D] mb-3">
                Resources
              </h3>
              <ul className="space-y-2 text-sm text-[#64748B]">
                <li>
                  <a href="#features" className="hover:text-[#2563B8] transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-[#2563B8] transition-colors">
                    API Reference
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-[#2563B8] transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#17324D] mb-3">
                Company
              </h3>
              <ul className="space-y-2 text-sm text-[#64748B]">
                <li>
                  <a href="#portals" className="hover:text-[#2563B8] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#portals" className="hover:text-[#2563B8] transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#portals" className="hover:text-[#2563B8] transition-colors">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#DCE7EF] mt-8 pt-6 text-center text-xs sm:text-sm text-[#64748B]">
            <p>&copy; 2025 Samraksha. All rights reserved. Securing Healthcare Across India.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
