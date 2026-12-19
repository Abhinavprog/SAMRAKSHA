'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Pill, User, Mail, Lock, Phone, BadgeAlert, MapPin, Home, Hash, AlertCircle, CheckCircle } from 'lucide-react';
import { AuthShell } from '@/components/medishield/AuthShell';

export default function PharmacistSignup() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    pharmacyName: '',
    licenseNumber: '',
    city: '',
    state: '',
    address: '',
    pincode: ''
  });
  const [, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  const showPopupMessage = (message: string) => {
    setPopupMessage(message);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 5000);
  };

  const validateForm = () => {
    // Name: letters, spaces, hyphens, apostrophes (2–50)
    const nameRegex = /^[a-zA-Z\s\-']{2,50}$/;
    if (!nameRegex.test(formData.name.trim())) {
      showPopupMessage('Invalid full name. Only letters, spaces, hyphens, and apostrophes are allowed (2–50 characters).');
      return false;
    }

    // Email basic shape
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      showPopupMessage('Please enter a valid email address.');
      return false;
    }

    // Password minimum length
    if (!formData.password || formData.password.length < 6) {
      showPopupMessage('Password must be at least 6 characters long.');
      return false;
    }

    // Phone: 10‑digit Indian mobile
    const cleanPhone = formData.phone.replace(/\D/g, '');
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(cleanPhone)) {
      showPopupMessage('Invalid phone number. Please enter a valid 10‑digit Indian mobile number.');
      return false;
    }

    // Pharmacy name: at least 3 characters
    if (!formData.pharmacyName.trim() || formData.pharmacyName.trim().length < 3) {
      showPopupMessage('Pharmacy name must be at least 3 characters long.');
      return false;
    }

    // License number: at least 3 chars (backend only checks presence + uniqueness)
    if (!formData.licenseNumber.trim() || formData.licenseNumber.trim().length < 3) {
      showPopupMessage('License number must be at least 3 characters long.');
      return false;
    }

    // City / State: letters, spaces, hyphens (2–50)
    const cityStateRegex = /^[a-zA-Z\s\-]{2,50}$/;
    if (!cityStateRegex.test(formData.city.trim())) {
      showPopupMessage('Invalid city. Only letters, spaces, and hyphens are allowed.');
      return false;
    }
    if (!cityStateRegex.test(formData.state.trim())) {
      showPopupMessage('Invalid state. Only letters, spaces, and hyphens are allowed.');
      return false;
    }

    // Address: 5–200 characters
    if (!formData.address.trim() || formData.address.trim().length < 5) {
      showPopupMessage('Address must be at least 5 characters long.');
      return false;
    }

    // Pincode: exactly 6 digits
    const pincodeRegex = /^\d{6}$/;
    if (!pincodeRegex.test(formData.pincode.replace(/\D/g, ''))) {
      showPopupMessage('Invalid pincode. It must be exactly 6 digits.');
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
      const response = await fetch('/api/auth/pharmacist/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
        showPopupMessage('Pharmacist registered successfully!');
        setTimeout(() => router.push('/pharmacist/login'), 2000);
      } else {
        showPopupMessage(data.error || 'Signup failed');
      }
    } catch {
      showPopupMessage('An error occurred. Please try again.');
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
          <p className="text-sm text-[#64748B] mb-6">Your account has been verified. Redirecting to login...</p>
          <div className="w-full bg-[#EAF4FC] rounded-full h-2">
            <div className="bg-[#16A34A] h-2 rounded-full w-full animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {showPopup && (
        <div className="fixed top-4 right-4 z-50 animate-fadeIn">
          <div className="bg-[#DC2626] text-white px-5 py-3.5 rounded-xl shadow-lg flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span className="text-sm font-medium">{popupMessage}</span>
          </div>
        </div>
      )}

      <AuthShell
        role="pharmacist"
        roleLabel="Pharmacist Portal"
        title="Pharmacist Registration"
        subtitle="Register with Pharmacy License Verification"
        icon={<Pill className="h-3.5 w-3.5" />}
        maxWidth="3xl"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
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
                  placeholder="John Smith"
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
                  placeholder="pharmacist@example.com"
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
                Pharmacy Name *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Pill className="h-4 w-4 text-[#0891B2]" />
                </div>
                <input
                  type="text"
                  required
                  className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                  placeholder="e.g., HealthCare Pharmacy"
                  value={formData.pharmacyName}
                  onChange={(e) => setFormData({ ...formData, pharmacyName: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                License Number *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <BadgeAlert className="h-4 w-4 text-[#2563B8]" />
                </div>
                <input
                  type="text"
                  required
                  className="ms-input w-full pl-10 pr-4 py-2.5 text-sm font-mono"
                  placeholder="e.g., PHA123456"
                  value={formData.licenseNumber}
                  onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                City *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <MapPin className="h-4 w-4 text-[#64748B]" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g., Mumbai"
                  className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                State *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <MapPin className="h-4 w-4 text-[#64748B]" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g., Maharashtra"
                  className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                Address *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Home className="h-4 w-4 text-[#64748B]" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g., 123 Main Street, Sector 5"
                  className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                Pincode *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Hash className="h-4 w-4 text-[#64748B]" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g., 400001"
                  className="ms-input w-full pl-10 pr-4 py-2.5 text-sm font-mono"
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })}
                  maxLength={6}
                />
              </div>
            </div>
          </div>

          <div className="bg-[#DFF5EE]/70 p-4 rounded-xl border border-[#DCE7EF]">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-[#16A34A] mt-0.5 shrink-0" />
              <div>
                <p className="text-sm text-[#17324D] font-semibold">Verification Notice</p>
                <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
                  Your license will be verified against the pharmacy board registry.
                  Only verified pharmacists can access prescription verification features. License number must be unique for every pharmacist.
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
                Registering...
              </span>
            ) : (
              'Register & Verify'
            )}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#DCE7EF] text-center">
          <p className="text-sm text-[#64748B]">
            Already have an account?{' '}
            <Link href="/pharmacist/login" className="text-[#2563B8] font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </AuthShell>
    </>
  );
}
