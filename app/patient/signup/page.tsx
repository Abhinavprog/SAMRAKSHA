'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Users, User, Mail, Lock, Phone, AlertCircle, CheckCircle } from 'lucide-react';
import { AuthShell } from '@/components/medishield/AuthShell';

export default function PatientSignup() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    age: '',
    gender: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    // Name: letters, spaces, hyphens, apostrophes (2–50)
    const nameRegex = /^[a-zA-Z\s\-']{2,50}$/;
    if (!nameRegex.test(formData.name.trim())) {
      setError('Invalid full name. Only letters, spaces, hyphens, and apostrophes are allowed (2–50 characters).');
      return false;
    }

    // Email basic shape
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError('Please enter a valid email address.');
      return false;
    }

    // Password minimum length
    if (!formData.password || formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return false;
    }

    // Phone: 10‑digit Indian mobile
    const cleanPhone = formData.phone.replace(/\D/g, '');
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(cleanPhone)) {
      setError('Invalid phone number. Please enter a valid 10‑digit Indian mobile number.');
      return false;
    }

    // Age: 1–120
    const ageNum = parseInt(formData.age, 10);
    if (isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      setError('Invalid age. Age must be between 1 and 120.');
      return false;
    }

    // Gender: male/female/other (backend expects lowercase)
    const genderLower = formData.gender.toLowerCase();
    if (!['male', 'female', 'other'].includes(genderLower)) {
      setError('Please select a valid gender (Male, Female, or Other).');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!validateForm()) {
      return;
    }
    setLoading(true);

    try {
      const response = await fetch('/api/auth/patient/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          age: parseInt(formData.age)
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => router.push('/patient/login'), 2000);
      } else {
        setError(data.error || 'Signup failed');
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen ms-bg-canvas flex items-center justify-center p-4">
        <div className="ms-card p-8 max-w-md w-full text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center mx-auto mb-5">
            <CheckCircle className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-display font-bold text-[#17324D] mb-2">Registration Successful!</h2>
          <p className="text-sm text-[#64748B] mb-6">Your account has been created. Redirecting to login...</p>
          <div className="w-full bg-[#EAF4FC] rounded-full h-2">
            <div className="bg-[#16A34A] h-2 rounded-full w-full animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AuthShell
      role="patient"
      roleLabel="Patient Portal"
      title="Patient Registration"
      subtitle="Create your patient account"
      icon={<Users className="h-3.5 w-3.5" />}
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="bg-red-50 border border-red-200 text-[#DC2626] px-4 py-3 rounded-xl flex items-center gap-2.5 text-sm">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
              Full Name *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <User className="h-4 w-4 text-[#64748B]" />
              </div>
              <input
                type="text"
                required
                className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
              Email Address *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Mail className="h-4 w-4 text-[#64748B]" />
              </div>
              <input
                type="email"
                required
                className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                placeholder="patient@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
              Password *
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

          <div>
            <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
              Phone Number *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Phone className="h-4 w-4 text-[#64748B]" />
              </div>
              <input
                type="tel"
                required
                className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                placeholder="+91 9876543210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
              Age *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <User className="h-4 w-4 text-[#64748B]" />
              </div>
              <input
                type="number"
                required
                min="1"
                max="120"
                className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                placeholder="e.g., 30"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
              Gender *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Users className="h-4 w-4 text-[#64748B]" />
              </div>
              <select
                required
                className="ms-input w-full pl-10 pr-4 py-2.5 text-sm appearance-none"
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-[#EAF4FC] p-4 rounded-xl border border-[#DCE7EF]">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#2563B8] mt-0.5 shrink-0" />
            <div>
              <p className="text-sm text-[#17324D] font-semibold">Privacy Notice</p>
              <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
                Your information is securely stored and only shared with verified healthcare professionals
                for prescription purposes.
              </p>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="ms-btn-primary w-full py-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="inline-flex items-center justify-center gap-2">
              <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
              Creating Account...
            </span>
          ) : (
            'Create Account'
          )}
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-[#DCE7EF] text-center">
        <p className="text-sm text-[#64748B]">
          Already have an account?{' '}
          <Link href="/patient/login" className="text-[#2563B8] font-semibold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
