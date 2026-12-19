'use client';

import { useState } from 'react';
import {
  Stethoscope,
  FileText,
  Calendar,
  Users,
  CheckCircle,
  QrCode,
  Download,
  Search,
  ShieldCheck
} from 'lucide-react';
import { PortalHeader } from '@/components/medishield/PortalHeader';

export default function DoctorDemo() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen ms-bg-canvas text-[#17324D]">
      <PortalHeader
        subtitle="Doctor Portal Demo"
        badgeTitle="Dr. Priya Sharma"
        badgeSubtitle="NMC: NMC123456"
        badgeIcon={<Stethoscope className="h-4 w-4" />}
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
        {/* Welcome / Walkthrough Banner matching Doctor Portal */}
        <section className="ms-card p-6 sm:p-7 bg-gradient-to-r from-white via-white to-[#EAF4FC]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#EAF4FC] border border-[#DCE7EF] text-[#2563B8] flex items-center justify-center shrink-0">
                <Stethoscope className="h-7 w-7" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DFF5EE] text-[#16A34A] text-xs font-semibold mb-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Interactive Demo Mode</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#17324D]">
                  Doctor Portal Walkthrough
                </h1>
                <p className="text-sm text-[#64748B] mt-0.5 max-w-2xl">
                  See how doctors can securely generate prescriptions, manage patients, and track prescription history with Samraksha.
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
                  activeTab === 'prescription'
                    ? 'bg-[#2563B8] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#17324D]'
                }`}
                onClick={() => setActiveTab('prescription')}
              >
                Prescription
              </button>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'patients'
                    ? 'bg-[#2563B8] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#17324D]'
                }`}
                onClick={() => setActiveTab('patients')}
              >
                Patients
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
                  <div className="w-11 h-11 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center shrink-0">
                    <Stethoscope className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#17324D] mb-1">NMC Verification</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      All doctors are verified through the National Medical Commission database before accessing the portal.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F5F9FC] border border-[#DCE7EF]">
                  <div className="w-11 h-11 rounded-xl bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#17324D] mb-1">Secure Prescriptions</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      Generate tamper-proof prescriptions with AES-256 encryption and QR codes.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F5F9FC] border border-[#DCE7EF]">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF4FC] text-[#0891B2] flex items-center justify-center shrink-0">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#17324D] mb-1">Appointment Management</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      Review and manage patient appointments with secure communication channels.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F5F9FC] border border-[#DCE7EF]">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center shrink-0">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#17324D] mb-1">Patient History</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      Access complete prescription history for each patient with search capabilities.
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
                    <h3 className="font-display font-bold text-sm text-[#17324D] mb-1">Login &amp; Verification</h3>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      Doctors log in with NMC credentials and undergo verification before accessing the portal.
                    </p>
                  </div>
                </div>
                <div className="bg-white border border-[#DCE7EF] rounded-xl p-4 flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#2563B8] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#17324D] mb-1">Create Prescription</h3>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      Generate digital prescriptions with patient details, medications, and dosage instructions.
                    </p>
                  </div>
                </div>
                <div className="bg-white border border-[#DCE7EF] rounded-xl p-4 flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#2563B8] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#17324D] mb-1">Encryption &amp; QR Generation</h3>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      Prescriptions are encrypted and converted to secure QR codes for patient and pharmacist use.
                    </p>
                  </div>
                </div>
                <div className="bg-white border border-[#DCE7EF] rounded-xl p-4 flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#2563B8] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    4
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#17324D] mb-1">Track &amp; Manage</h3>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      Monitor prescription usage, patient history, and appointment scheduling from the dashboard.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'prescription' && (
          <section className="ms-rx-sheet p-6 sm:p-8 space-y-8">
            <h2 className="text-xl font-display font-bold text-[#17324D]">
              Prescription Creation Process
            </h2>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="font-display font-bold text-[#17324D]">Sample Prescription Form</h3>
                <div className="flex gap-2">
                  <button className="ms-btn-secondary px-3.5 py-1.5 text-xs">Save Draft</button>
                  <button className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#DFF5EE] text-[#16A34A] hover:bg-emerald-200/70 transition-colors">
                    Generate QR
                  </button>
                </div>
              </div>

              <div className="bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl p-5 sm:p-6">
                <div className="grid md:grid-cols-2 gap-4 mb-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#17324D] mb-1.5">Patient Name</label>
                    <input
                      type="text"
                      className="ms-input w-full px-3.5 py-2.5 text-sm"
                      placeholder="Enter patient name"
                      defaultValue="Rajesh Kumar"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#17324D] mb-1.5">Patient Age</label>
                    <input
                      type="number"
                      className="ms-input w-full px-3.5 py-2.5 text-sm"
                      placeholder="Enter patient age"
                      defaultValue="45"
                    />
                  </div>
                </div>

                <div className="mb-5">
                  <label className="block text-sm font-semibold text-[#17324D] mb-1.5">Diagnosis</label>
                  <textarea
                    className="ms-input w-full px-3.5 py-2.5 text-sm"
                    rows={3}
                    placeholder="Enter diagnosis"
                    defaultValue="Acute Bronchitis"
                  ></textarea>
                </div>

                <div className="mb-5">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-display font-bold text-sm text-[#17324D]">Medications</h4>
                    <button className="text-[#2563B8] hover:text-[#1D4FA0] text-xs font-semibold">
                      + Add Medication
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div className="grid md:grid-cols-3 gap-3.5 p-4 bg-white border border-[#DCE7EF] rounded-xl">
                      <div>
                        <label className="block text-xs font-semibold text-[#64748B] mb-1">Medication</label>
                        <input
                          type="text"
                          className="ms-input w-full px-3 py-2 text-sm"
                          placeholder="Medication name"
                          defaultValue="Azithromycin"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#64748B] mb-1">Dosage</label>
                        <input
                          type="text"
                          className="ms-input w-full px-3 py-2 text-sm"
                          placeholder="Dosage"
                          defaultValue="500mg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#64748B] mb-1">Frequency</label>
                        <select className="ms-input w-full px-3 py-2 text-sm">
                          <option>Once daily</option>
                          <option>Twice daily</option>
                          <option>Thrice daily</option>
                          <option>As needed</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-3.5 p-4 bg-white border border-[#DCE7EF] rounded-xl">
                      <div>
                        <label className="block text-xs font-semibold text-[#64748B] mb-1">Medication</label>
                        <input
                          type="text"
                          className="ms-input w-full px-3 py-2 text-sm"
                          placeholder="Medication name"
                          defaultValue="Paracetamol"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#64748B] mb-1">Dosage</label>
                        <input
                          type="text"
                          className="ms-input w-full px-3 py-2 text-sm"
                          placeholder="Dosage"
                          defaultValue="650mg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#64748B] mb-1">Frequency</label>
                        <select className="ms-input w-full px-3 py-2 text-sm">
                          <option>Twice daily</option>
                          <option>Once daily</option>
                          <option>Thrice daily</option>
                          <option>As needed</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button className="ms-btn-secondary px-4 py-2 text-sm">Cancel</button>
                  <button className="ms-btn-primary px-5 py-2 text-sm">Save Prescription</button>
                </div>
              </div>
            </div>

            <div className="border-t border-[#DCE7EF] pt-6">
              <h3 className="font-display font-bold text-[#17324D] mb-4">Generated Prescription</h3>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 ms-card p-6">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-5 pb-4 border-b border-[#DCE7EF]">
                    <div>
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] border border-[#DCE7EF] text-[#2563B8] font-display font-bold flex items-center justify-center">
                          PS
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-[#17324D]">Dr. Priya Sharma</h4>
                          <p className="text-sm text-[#0891B2] font-medium">Cardiologist</p>
                          <p className="text-xs font-mono text-[#64748B]">NMC: NMC123456</p>
                        </div>
                      </div>
                      <div className="mt-4 text-sm">
                        <p className="font-semibold text-[#17324D]">Patient: Rajesh Kumar (45)</p>
                        <p className="text-[#64748B]">Diagnosis: Acute Bronchitis</p>
                      </div>
                    </div>
                    <div className="text-left sm:text-right text-xs text-[#64748B] space-y-1">
                      <p>Date: Dec 12, 2025</p>
                      <p>Valid Until: Dec 31, 2025</p>
                    </div>
                  </div>

                  <div className="space-y-2.5 mb-5">
                    <div className="flex justify-between items-center p-3 bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl">
                      <div>
                        <p className="font-semibold text-sm text-[#17324D]">Azithromycin</p>
                        <p className="text-xs text-[#64748B]">500mg • Once daily</p>
                      </div>
                      <CheckCircle className="h-5 w-5 text-[#16A34A]" />
                    </div>
                    <div className="flex justify-between items-center p-3 bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl">
                      <div>
                        <p className="font-semibold text-sm text-[#17324D]">Paracetamol</p>
                        <p className="text-xs text-[#64748B]">650mg • Twice daily</p>
                      </div>
                      <CheckCircle className="h-5 w-5 text-[#16A34A]" />
                    </div>
                  </div>

                  <div className="text-xs text-[#64748B] pt-2 border-t border-[#DCE7EF] flex items-center justify-between">
                    <span>Digital Signature Verified</span>
                    <span className="font-mono text-[#2563B8] font-semibold">Dr. P. Sharma (NMC123456)</span>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center ms-card p-6 md:w-64">
                  <div className="bg-[#EAF4FC] border border-[#DCE7EF] rounded-2xl w-40 h-40 mb-4 flex items-center justify-center">
                    <QrCode className="h-20 w-20 text-[#2563B8]" />
                  </div>
                  <button className="ms-btn-primary w-full px-4 py-2 text-xs inline-flex items-center justify-center gap-1.5">
                    <Download className="h-4 w-4" />
                    <span>Download QR</span>
                  </button>
                  <p className="text-xs text-[#64748B] mt-2.5 text-center">
                    Share this QR code with your patient
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'patients' && (
          <section className="ms-card p-6 sm:p-8 space-y-8">
            <h2 className="text-xl font-display font-bold text-[#17324D]">Patient Management</h2>

            <div>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-5">
                <h3 className="font-display font-bold text-[#17324D]">Recent Patients</h3>
                <div className="relative w-full sm:w-64">
                  <input
                    type="text"
                    placeholder="Search patients..."
                    className="ms-input w-full pl-10 pr-4 py-2 text-sm"
                  />
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-2.5" />
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { initials: 'RK', name: 'Rajesh Kumar', visit: 'Dec 12, 2025', count: '5 prescriptions', active: '2 active' },
                  { initials: 'PM', name: 'Priya Menon', visit: 'Dec 10, 2025', count: '3 prescriptions', active: '1 active' },
                  { initials: 'AR', name: 'Anil Reddy', visit: 'Dec 8, 2025', count: '7 prescriptions', active: '3 active' },
                ].map((pt) => (
                  <div
                    key={pt.name}
                    className="border border-[#DCE7EF] bg-[#F5F9FC]/60 rounded-xl p-4 hover:bg-white transition-colors"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-[#EAF4FC] text-[#2563B8] font-display font-bold text-sm flex items-center justify-center">
                          {pt.initials}
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-[#17324D]">{pt.name}</h4>
                          <p className="text-xs text-[#64748B]">Last visit: {pt.visit}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-[#17324D]">{pt.count}</p>
                        <p className="text-xs text-[#16A34A] font-medium">{pt.active}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#DCE7EF] pt-6">
              <h3 className="font-display font-bold text-[#17324D] mb-4">Appointment Requests</h3>
              <div className="border border-[#DCE7EF] bg-[#F5F9FC]/60 rounded-xl p-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#DFF5EE] text-[#16A34A] font-display font-bold text-sm flex items-center justify-center">
                      SV
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-[#17324D]">Sunita Verma</h4>
                      <p className="text-xs text-[#64748B]">Request sent: Dec 12, 2025</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-3.5 py-1.5 bg-red-50 text-[#DC2626] border border-red-200 rounded-lg text-xs font-semibold hover:bg-red-100 transition-colors">
                      Decline
                    </button>
                    <button className="px-3.5 py-1.5 bg-[#DFF5EE] text-[#16A34A] rounded-lg text-xs font-semibold hover:bg-emerald-200/70 transition-colors">
                      Approve
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
