'use client';

import { useState } from 'react';
import {
  Users,
  FileText,
  Calendar,
  CheckCircle,
  Download,
  Search,
  QrCode,
  ShieldCheck
} from 'lucide-react';
import { PortalHeader } from '@/components/medishield/PortalHeader';

export default function PatientDemo() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen ms-bg-canvas text-[#17324D]">
      <PortalHeader
        subtitle="Patient Portal Demo"
        badgeTitle="Rajesh Kumar"
        badgeSubtitle="Patient"
        badgeIcon={<Users className="h-4 w-4" />}
        rightSlot={
          <button
            onClick={() => window.close()}
            className="ms-btn-secondary px-4 py-2 text-xs sm:text-sm"
          >
            Close
          </button>
        }
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Welcome / Walkthrough Banner matching Patient Portal */}
        <section className="ms-card p-6 sm:p-7 bg-gradient-to-r from-white via-[#EAF4FC]/45 to-[#DFF5EE]/55">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#DFF5EE] border border-[#DCE7EF] text-[#16A34A] flex items-center justify-center shrink-0">
                <Users className="h-7 w-7" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EAF4FC] text-[#2563B8] text-xs font-semibold mb-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Interactive Demo Mode</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#17324D]">
                  Patient Portal Walkthrough
                </h1>
                <p className="text-sm text-[#64748B] mt-0.5 max-w-2xl">
                  See how patients can manage prescriptions, verify doctors, and securely access healthcare with Samraksha.
                </p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="inline-flex bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl p-1 self-start md:self-center">
              <button
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'overview'
                    ? 'bg-[#2563B8] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#17324D]'
                }`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'doctors'
                    ? 'bg-[#2563B8] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#17324D]'
                }`}
                onClick={() => setActiveTab('doctors')}
              >
                Doctors
              </button>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'prescriptions'
                    ? 'bg-[#2563B8] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#17324D]'
                }`}
                onClick={() => setActiveTab('prescriptions')}
              >
                Prescriptions
              </button>
            </div>
          </div>
        </section>

        {/* Content based on active tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <section className="ms-card p-6 sm:p-8">
              <h2 className="text-xl font-display font-bold text-[#17324D] mb-6">Portal Features</h2>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F5F9FC] border border-[#DCE7EF]">
                  <div className="w-11 h-11 rounded-xl bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#17324D] mb-1">Doctor Verification</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      Verify any doctor&apos;s credentials through the National Medical Commission database.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F5F9FC] border border-[#DCE7EF]">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#17324D] mb-1">Prescription Access</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      View complete prescription history with secure access to encrypted QR codes.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F5F9FC] border border-[#DCE7EF]">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF4FC] text-[#0891B2] flex items-center justify-center shrink-0">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#17324D] mb-1">Appointment Booking</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      Book appointments with verified doctors and manage your healthcare schedule.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F5F9FC] border border-[#DCE7EF]">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center shrink-0">
                    <Download className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#17324D] mb-1">QR Code Management</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      Download and share prescription QR codes securely with pharmacists.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="ms-card p-6 sm:p-8 bg-[#EAF4FC]/60">
              <h2 className="text-xl font-display font-bold text-[#17324D] mb-5">How It Works</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white border border-[#DCE7EF] rounded-xl p-4 flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#2563B8] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#17324D] mb-1">Register &amp; Login</h3>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      Patients create an account with basic information and can log in securely.
                    </p>
                  </div>
                </div>
                <div className="bg-white border border-[#DCE7EF] rounded-xl p-4 flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#2563B8] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#17324D] mb-1">Find &amp; Verify Doctors</h3>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      Search for doctors and verify their credentials through NMC registration.
                    </p>
                  </div>
                </div>
                <div className="bg-white border border-[#DCE7EF] rounded-xl p-4 flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#2563B8] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#17324D] mb-1">Book Appointments</h3>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      Request appointments with verified doctors and receive confirmation.
                    </p>
                  </div>
                </div>
                <div className="bg-white border border-[#DCE7EF] rounded-xl p-4 flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#2563B8] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    4
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#17324D] mb-1">Access Prescriptions</h3>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      View, download, and share prescription QR codes with pharmacists.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'doctors' && (
          <section className="ms-card p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-display font-bold text-[#17324D]">Doctor Verification</h2>

            <div>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-5">
                <h3 className="font-display font-bold text-[#17324D]">Find Doctors</h3>
                <div className="relative w-full sm:w-64">
                  <input
                    type="text"
                    placeholder="Search by name, specialty..."
                    className="ms-input w-full pl-10 pr-4 py-2 text-sm"
                  />
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-2.5" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="border border-[#DCE7EF] bg-[#F5F9FC]/60 rounded-xl p-5 hover:bg-white transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] border border-[#DCE7EF] text-[#2563B8] font-display font-bold flex items-center justify-center shrink-0">
                      PS
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-display font-bold text-[#17324D]">Dr. Priya Sharma</h4>
                        <span className="bg-[#DFF5EE] text-[#16A34A] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                          Verified
                        </span>
                      </div>
                      <p className="text-sm text-[#0891B2] font-medium">Cardiologist</p>
                      <p className="text-xs font-mono text-[#64748B] mt-1">NMC: NMC123456</p>
                      <div className="mt-2.5 flex items-center gap-2 text-xs text-[#64748B]">
                        <span className="bg-amber-50 text-[#D97706] border border-amber-200 px-2 py-0.5 rounded font-semibold">
                          4.8 ★
                        </span>
                        <span>10+ years experience</span>
                      </div>
                      <div className="mt-2.5 text-xs text-[#64748B]">
                        <p className="font-semibold text-[#17324D]">Apollo Hospitals</p>
                        <p>Bangalore, Karnataka</p>
                      </div>
                      <button className="ms-btn-primary mt-4 w-full py-2 text-xs">
                        Book Appointment
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#DCE7EF] pt-6">
              <h3 className="font-display font-bold text-[#17324D] mb-4">Verify Doctor Credentials</h3>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                    Enter Doctor&apos;s NMC Number
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="ms-input flex-1 px-3.5 py-2.5 text-sm font-mono"
                      placeholder="e.g., NMC123456"
                      defaultValue="NMC123456"
                    />
                    <button className="ms-btn-primary px-5 py-2.5 text-sm">Verify</button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                    Verification Result
                  </label>
                  <div className="bg-[#DFF5EE] border border-emerald-200 rounded-xl p-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-[#16A34A]" />
                      <span className="font-semibold text-sm text-[#16A34A]">Doctor is Verified</span>
                    </div>
                    <p className="text-xs text-[#17324D] mt-1">
                      Dr. Priya Sharma is a registered practitioner with NMC.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'prescriptions' && (
          <section className="ms-card p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-display font-bold text-[#17324D]">My Prescriptions</h2>

            <div>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-4">
                <h3 className="font-display font-bold text-[#17324D]">Recent Prescriptions</h3>
                <div className="relative w-full sm:w-64">
                  <input
                    type="text"
                    placeholder="Search prescriptions..."
                    className="ms-input w-full pl-10 pr-4 py-2 text-sm"
                  />
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-2.5" />
                </div>
              </div>

              <div className="ms-rx-sheet p-5">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#EAF4FC] text-[#2563B8] font-display font-bold text-sm flex items-center justify-center shrink-0">
                        PS
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-[#17324D]">Dr. Priya Sharma</h4>
                        <p className="text-xs text-[#64748B]">Cardiologist • Dec 12, 2025</p>
                      </div>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm font-semibold text-[#0891B2]">Diagnosis: Acute Bronchitis</p>
                      <div className="mt-2.5 space-y-2">
                        <div className="flex justify-between items-center p-3 bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl">
                          <div>
                            <p className="font-semibold text-sm text-[#17324D]">Azithromycin</p>
                            <p className="text-xs text-[#64748B]">500mg • Once daily</p>
                          </div>
                          <CheckCircle className="h-4 w-4 text-[#16A34A]" />
                        </div>
                        <div className="flex justify-between items-center p-3 bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl">
                          <div>
                            <p className="font-semibold text-sm text-[#17324D]">Paracetamol</p>
                            <p className="text-xs text-[#64748B]">650mg • Twice daily</p>
                          </div>
                          <CheckCircle className="h-4 w-4 text-[#16A34A]" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="sm:text-right flex flex-row sm:flex-col items-center sm:items-end gap-2.5 shrink-0">
                    <button className="ms-btn-secondary px-3.5 py-2 text-xs inline-flex items-center gap-1.5">
                      <QrCode className="w-3.5 h-3.5 text-[#2563B8]" />
                      <span>Show QR</span>
                    </button>
                    <button className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#DFF5EE] text-[#16A34A] hover:bg-emerald-200/70 inline-flex items-center gap-1.5 transition-colors">
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </button>
                    <p className="text-xs text-[#64748B]">Valid until: Dec 31, 2025</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#DCE7EF] pt-6">
              <h3 className="font-display font-bold text-[#17324D] mb-4">Prescription Statistics</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-[#EAF4FC] border border-[#DCE7EF] rounded-xl p-4 text-center">
                  <div className="text-2xl font-display font-bold text-[#2563B8] tabular-nums">12</div>
                  <div className="text-xs font-semibold text-[#17324D] mt-0.5">Total Prescriptions</div>
                </div>
                <div className="bg-[#DFF5EE] border border-emerald-200 rounded-xl p-4 text-center">
                  <div className="text-2xl font-display font-bold text-[#16A34A] tabular-nums">8</div>
                  <div className="text-xs font-semibold text-[#17324D] mt-0.5">Active Prescriptions</div>
                </div>
                <div className="bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl p-4 text-center">
                  <div className="text-2xl font-display font-bold text-[#64748B] tabular-nums">4</div>
                  <div className="text-xs font-semibold text-[#64748B] mt-0.5">Expired Prescriptions</div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
