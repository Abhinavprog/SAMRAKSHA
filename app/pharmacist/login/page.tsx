'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Pill, Mail, Lock, AlertCircle } from 'lucide-react';
import { AuthShell } from '@/components/medishield/AuthShell';

export default function PharmacistLogin() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/pharmacist/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        router.push('/pharmacist/dashboard');
      } else {
        setError(data.error || 'Login failed');
        setShowPopup(true);
        // Hide popup after 3 seconds
        setTimeout(() => setShowPopup(false), 3000);
      }
    } catch {
      setError('An error occurred. Please try again.');
      setShowPopup(true);
      // Hide popup after 3 seconds
      setTimeout(() => setShowPopup(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {showPopup && (
        <div className="fixed top-4 right-4 bg-[#DC2626] text-white px-5 py-3.5 rounded-xl shadow-lg z-50 animate-fadeIn flex items-center gap-2.5 border border-red-700/20">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span className="text-sm font-medium">{error}</span>
          <button
            onClick={() => setShowPopup(false)}
            className="ml-2 text-white/80 hover:text-white font-bold"
          >
            ×
          </button>
        </div>
      )}

      <AuthShell
        role="pharmacist"
        roleLabel="Pharmacist Portal"
        title="Pharmacist Login"
        subtitle="Access your verified pharmacist account"
        icon={<Pill className="h-3.5 w-3.5" />}
        maxWidth="md"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Mail className="h-4 w-4 text-[#64748B]" />
              </div>
              <input
                type="email"
                required
                className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-[#64748B]" />
              </div>
              <input
                type="password"
                required
                className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label htmlFor="remember-me" className="inline-flex items-center gap-2 text-[#64748B] cursor-pointer">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 accent-[#2563B8] border-[#DCE7EF] rounded"
              />
              <span>Remember me</span>
            </label>
            <a href="#" className="font-medium text-[#2563B8] hover:text-[#1D4FA0]">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="ms-btn-primary w-full py-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="inline-flex items-center justify-center gap-2">
                <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                Logging in...
              </span>
            ) : (
              'Login to Dashboard'
            )}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#DCE7EF] text-center">
          <p className="text-sm text-[#64748B]">
            Don&apos;t have an account?{' '}
            <Link href="/pharmacist/signup" className="text-[#2563B8] hover:text-[#1D4FA0] font-semibold hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </AuthShell>
    </>
  );
}
