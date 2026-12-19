'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Stethoscope, User, Mail, Lock, Phone, BadgeAlert, FileText, FlaskConical, MapPin, Home, Hash, AlertCircle, CheckCircle } from 'lucide-react';
import { AuthShell } from '@/components/medishield/AuthShell';

export default function DoctorSignup() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    aadhaar: '',
    nmcRegistrationNumber: '',
    specialization: '',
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
    // Name: letters, spaces, hyphens, apostrophes (2-50 chars)
    const nameRegex = /^[a-zA-Z\s\-']{2,50}$/;
    if (!nameRegex.test(formData.name.trim())) {
      showPopupMessage('Invalid full name. Only letters, spaces, hyphens, and apostrophes are allowed (2–50 characters).');
      return false;
    }

    // Basic email shape; backend will still enforce correctness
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

    // Aadhaar: 10–12 digits
    const aadhaarRegex = /^\d{10,12}$/;
    if (!aadhaarRegex.test(formData.aadhaar.replace(/\D/g, ''))) {
      showPopupMessage('Invalid Aadhaar number. It must be 10–12 digits.');
      return false;
    }

    // NMC: letters, numbers, hyphens (3–20 chars)
    const nmcRegex = /^[a-zA-Z0-9\-]{3,20}$/;
    if (!nmcRegex.test(formData.nmcRegistrationNumber.trim())) {
      showPopupMessage('Invalid NMC Registration Number. Only letters, numbers, and hyphens are allowed (3–20 characters).');
      return false;
    }

    // Specialization: letters, spaces, commas, hyphens, parentheses, periods (2–100)
    const specializationRegex = /^[a-zA-Z\s\-\,\.\(\)]{2,100}$/;
    if (!specializationRegex.test(formData.specialization.trim())) {
      showPopupMessage('Invalid specialization. Only letters, spaces, commas, hyphens, parentheses, and periods are allowed.');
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

    // Address: letters, numbers, spaces, commas, hyphens, periods, #, / (5–200)
    const addressRegex = /^[a-zA-Z0-9\s\-\,\.\(\)#\/]{5,200}$/;
    if (!addressRegex.test(formData.address.trim())) {
      showPopupMessage('Invalid address. Use only letters, numbers, spaces, commas, hyphens, periods, and common symbols.');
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
    // Front‑end validation aligned with backend rules
    if (!validateForm()) {
      return;
    }
    setLoading(true);

    try {
      const response = await fetch('/api/auth/doctor/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
        showPopupMessage('Doctor registered successfully!');
        setTimeout(() => router.push('/doctor/login'), 2000);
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
        role="doctor"
        roleLabel="Doctor Portal"
        title="Doctor Registration"
        subtitle="Register with NMC & Aadhaar Verification"
        icon={<Stethoscope className="h-3.5 w-3.5" />}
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
                  placeholder="Dr. John Doe"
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
                  placeholder="doctor@example.com"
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
                Aadhaar Number *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <BadgeAlert className="h-4 w-4 text-[#64748B]" />
                </div>
                <input
                  type="text"
                  required
                  maxLength={12}
                  placeholder="1234 5678 9012"
                  className="ms-input w-full pl-10 pr-4 py-2.5 text-sm font-mono"
                  value={formData.aadhaar}
                  onChange={(e) => setFormData({ ...formData, aadhaar: e.target.value.replace(/\D/g, '') })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                NMC Registration Number *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <FileText className="h-4 w-4 text-[#2563B8]" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g., NMC123456"
                  className="ms-input w-full pl-10 pr-4 py-2.5 text-sm font-mono"
                  value={formData.nmcRegistrationNumber}
                  onChange={(e) => setFormData({ ...formData, nmcRegistrationNumber: e.target.value })}
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                Specialization *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <FlaskConical className="h-4 w-4 text-[#64748B]" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g., General Physician, Cardiologist"
                  className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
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

          <div className="bg-[#EAF4FC] p-4 rounded-xl border border-[#DCE7EF]">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-[#2563B8] mt-0.5 shrink-0" />
              <div>
                <p className="text-sm text-[#17324D] font-semibold">Important Note</p>
                <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
                  Your Aadhaar and NMC Registration Number will be verified against the NMC registry.
                  Only verified doctors can access the prescription generation system. NMC number must be unique for every doctor.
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
            <Link href="/doctor/login" className="text-[#2563B8] font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </AuthShell>
    </>
  );
}
