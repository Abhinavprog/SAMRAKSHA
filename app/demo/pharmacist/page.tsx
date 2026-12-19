'use client';

import { useState } from 'react';
import {
  Pill,
  Scan,
  CheckCircle,
  AlertCircle,
  Clock,
  Upload,
  Download,
  Search,
  ShieldCheck
} from 'lucide-react';
import { PortalHeader } from '@/components/medishield/PortalHeader';

interface PrescriptionData {
  valid: boolean;
  prescriptionId: string;
  patientName: string;
  doctorName: string;
  doctorNMC: string;
  medications: Array<{
    name: string;
    dosage: string;
    frequency: string;
  }>;
  validUntil: string;
  scannedAt: string;
}

export default function PharmacistDemo() {
  const [activeTab, setActiveTab] = useState('overview');
  const [scanResult, setScanResult] = useState<PrescriptionData | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScanResult({
        valid: true,
        prescriptionId: 'RX-789456',
        patientName: 'Rajesh Kumar',
        doctorName: 'Dr. Priya Sharma',
        doctorNMC: 'NMC123456',
        medications: [
          { name: 'Azithromycin', dosage: '500mg', frequency: 'Once daily' },
          { name: 'Paracetamol', dosage: '650mg', frequency: 'Twice daily' }
        ],
        validUntil: 'December 31, 2025',
        scannedAt: new Date().toLocaleString()
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen ms-bg-canvas text-[#17324D]">
      <PortalHeader
        subtitle="Pharmacist Portal Demo"
        badgeTitle="HealthCare Pharmacy"
        badgeSubtitle="License Verified"
        badgeIcon={<Pill className="h-4 w-4" />}
        rightSlot={
          <div className="flex items-center gap-2.5">
            <a
              href="/pharmacist/scanner"
              className="ms-btn-primary px-4 py-2 text-xs sm:text-sm"
              target="_blank"
            >
              Open Scanner
            </a>
            <button
              onClick={() => window.close()}
              className="ms-btn-secondary px-4 py-2 text-xs sm:text-sm"
            >
              Close
            </button>
          </div>
        }
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Welcome / Walkthrough Banner matching Pharmacist Portal */}
        <section className="ms-card p-6 sm:p-7 bg-gradient-to-r from-white via-white to-[#EAF4FC]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#EAF4FC] border border-[#DCE7EF] text-[#0891B2] flex items-center justify-center shrink-0">
                <Pill className="h-7 w-7" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DFF5EE] text-[#16A34A] text-xs font-semibold mb-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Interactive Demo Mode</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#17324D]">
                  Pharmacist Portal Walkthrough
                </h1>
                <p className="text-sm text-[#64748B] mt-0.5 max-w-2xl">
                  See how pharmacists can verify prescriptions and prevent fraud with Samraksha&apos;s secure platform.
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
                  activeTab === 'verification'
                    ? 'bg-[#2563B8] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#17324D]'
                }`}
                onClick={() => setActiveTab('verification')}
              >
                Verification
              </button>
              <button
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'history'
                    ? 'bg-[#2563B8] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#17324D]'
                }`}
                onClick={() => setActiveTab('history')}
              >
                History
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
                    <Scan className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#17324D] mb-1">QR Code Scanning</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      Instantly verify prescriptions by scanning QR codes with built-in camera or file upload.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F5F9FC] border border-[#DCE7EF]">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center shrink-0">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#17324D] mb-1">Doctor Verification</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      Automatically verify doctor credentials through the National Medical Commission database.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F5F9FC] border border-[#DCE7EF]">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF4FC] text-[#0891B2] flex items-center justify-center shrink-0">
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#17324D] mb-1">Fraud Detection</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      Identify expired, forged, or duplicate prescriptions with advanced detection algorithms.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F5F9FC] border border-[#DCE7EF]">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#17324D] mb-1">Verification History</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed">
                      Track all prescription verifications with timestamps and detailed logs.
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
                    <h3 className="font-display font-bold text-sm text-[#17324D] mb-1">Receive Prescription</h3>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      Patient presents a printed prescription or shows the QR code on their mobile device.
                    </p>
                  </div>
                </div>
                <div className="bg-white border border-[#DCE7EF] rounded-xl p-4 flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#2563B8] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#17324D] mb-1">Scan QR Code</h3>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      Use the built-in scanner to capture the QR code or upload an image file.
                    </p>
                  </div>
                </div>
                <div className="bg-white border border-[#DCE7EF] rounded-xl p-4 flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#2563B8] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#17324D] mb-1">Automatic Verification</h3>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      System decrypts the prescription and verifies doctor credentials in real-time.
                    </p>
                  </div>
                </div>
                <div className="bg-white border border-[#DCE7EF] rounded-xl p-4 flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#2563B8] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    4
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#17324D] mb-1">Review Results</h3>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      Check verification results and medication details before dispensing.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'verification' && (
          <section className="ms-card p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-display font-bold text-[#17324D]">Prescription Verification</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-[#DCE7EF] bg-[#F5F9FC]/60 rounded-xl p-6">
                <h3 className="font-display font-bold text-[#17324D] mb-4">Scan QR Code</h3>

                <div className="mb-5">
                  <div className="border-2 border-dashed border-[#2563B8]/35 bg-white rounded-xl p-8 text-center cursor-pointer hover:border-[#2563B8] transition-colors">
                    <Scan className="h-10 w-10 text-[#2563B8] mx-auto mb-3" />
                    <p className="text-sm font-medium text-[#17324D] mb-1">
                      Click to scan QR code with camera
                    </p>
                    <p className="text-xs text-[#64748B]">or drag &amp; drop QR image here</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all ${
                      isScanning ? 'bg-[#EAF4FC] text-[#2563B8]' : 'ms-btn-primary'
                    }`}
                    onClick={handleScan}
                    disabled={isScanning}
                  >
                    {isScanning ? (
                      <>
                        <span className="h-4 w-4 rounded-full border-2 border-[#2563B8] border-t-transparent animate-spin" />
                        <span>Scanning...</span>
                      </>
                    ) : (
                      <>
                        <Scan className="h-4 w-4" />
                        <span>Scan QR Code</span>
                      </>
                    )}
                  </button>

                  <button className="ms-btn-secondary px-4 py-2.5 text-sm inline-flex items-center gap-2">
                    <Upload className="h-4 w-4 text-[#2563B8]" />
                    <span>Upload</span>
                  </button>
                </div>
              </div>

              <div className="border border-[#DCE7EF] bg-[#F5F9FC]/60 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-[#17324D] mb-4">Manual Entry</h3>
                  <div>
                    <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                      Prescription ID
                    </label>
                    <input
                      type="text"
                      className="ms-input w-full px-3.5 py-2.5 text-sm font-mono"
                      placeholder="Enter prescription ID"
                    />
                  </div>
                </div>

                <button className="ms-btn-primary w-full py-2.5 text-sm mt-5">
                  Verify Prescription
                </button>
              </div>
            </div>

            {scanResult && (
              <div className="border-t border-[#DCE7EF] pt-6 animate-fadeIn">
                <h3 className="font-display font-bold text-[#17324D] mb-4">Verification Result</h3>

                {scanResult.valid ? (
                  <div className="bg-[#DFF5EE]/60 border border-emerald-200 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-5">
                      <CheckCircle className="h-7 w-7 text-[#16A34A]" />
                      <div>
                        <h4 className="font-display font-bold text-[#16A34A] text-lg">
                          Prescription Valid
                        </h4>
                        <p className="text-sm text-[#17324D]">
                          This prescription is authentic and verified
                        </p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5 ms-rx-sheet p-5">
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                            Prescription ID
                          </p>
                          <p className="font-mono font-semibold text-[#17324D]">{scanResult.prescriptionId}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                            Patient Name
                          </p>
                          <p className="font-semibold text-[#17324D]">{scanResult.patientName}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                            Doctor
                          </p>
                          <p className="font-semibold text-[#17324D]">{scanResult.doctorName}</p>
                          <p className="text-xs font-mono text-[#64748B]">NMC: {scanResult.doctorNMC}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                            Valid Until
                          </p>
                          <p className="font-semibold text-[#17324D]">{scanResult.validUntil}</p>
                        </div>
                      </div>

                      <div className="flex flex-col justify-between">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2.5">
                            Medications
                          </p>
                          <div className="space-y-2">
                            {scanResult.medications.map((med, index) => (
                              <div
                                key={index}
                                className="flex justify-between items-center p-3 bg-[#F5F9FC] rounded-xl border border-[#DCE7EF]"
                              >
                                <div>
                                  <p className="font-semibold text-sm text-[#17324D]">{med.name}</p>
                                  <p className="text-xs text-[#64748B]">
                                    {med.dosage} • {med.frequency}
                                  </p>
                                </div>
                                <CheckCircle className="h-4 w-4 text-[#16A34A]" />
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-4 flex justify-end">
                          <button className="ms-btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5">
                            <Download className="h-4 w-4" />
                            <span>Dispense Medication</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <AlertCircle className="h-7 w-7 text-[#DC2626]" />
                      <div>
                        <h4 className="font-display font-bold text-[#DC2626] text-lg">
                          Invalid Prescription
                        </h4>
                        <p className="text-sm text-[#DC2626]">
                          This prescription could not be verified
                        </p>
                      </div>
                    </div>

                    <div className="bg-white border border-red-200 p-4 rounded-xl">
                      <p className="text-sm font-semibold text-[#17324D] mb-2">Possible reasons:</p>
                      <ul className="list-disc list-inside text-xs sm:text-sm text-[#64748B] space-y-1">
                        <li>Prescription has expired</li>
                        <li>Doctor credentials could not be verified</li>
                        <li>QR code has been tampered with</li>
                        <li>Prescription has already been used</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {activeTab === 'history' && (
          <section className="ms-card p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-display font-bold text-[#17324D]">Verification History</h2>

            <div>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-4">
                <h3 className="font-display font-bold text-[#17324D]">Recent Verifications</h3>
                <div className="relative w-full sm:w-64">
                  <input
                    type="text"
                    placeholder="Search verifications..."
                    className="ms-input w-full pl-10 pr-4 py-2 text-sm"
                  />
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-2.5" />
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-[#DCE7EF]">
                <table className="min-w-full divide-y divide-[#DCE7EF] text-sm">
                  <thead className="bg-[#F5F9FC]">
                    <tr>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                        Prescription
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                        Patient
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                        Doctor
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-[#DCE7EF]">
                    <tr className="hover:bg-[#F5F9FC]/60">
                      <td className="px-5 py-3.5 whitespace-nowrap font-mono font-semibold text-[#17324D]">
                        RX-789456
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap text-[#17324D]">Rajesh Kumar</td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <div className="font-medium text-[#17324D]">Dr. Priya Sharma</div>
                        <div className="text-xs font-mono text-[#64748B]">NMC123456</div>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span className="px-2.5 py-0.5 inline-flex text-xs font-semibold rounded-full bg-[#DFF5EE] text-[#16A34A]">
                          Valid
                        </span>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap text-xs text-[#64748B]">
                        Dec 12, 2025 14:30
                      </td>
                    </tr>
                    <tr className="hover:bg-[#F5F9FC]/60">
                      <td className="px-5 py-3.5 whitespace-nowrap font-mono font-semibold text-[#17324D]">
                        RX-246810
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap text-[#17324D]">Priya Menon</td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <div className="font-medium text-[#17324D]">Dr. Anil Reddy</div>
                        <div className="text-xs font-mono text-[#64748B]">NMC654321</div>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span className="px-2.5 py-0.5 inline-flex text-xs font-semibold rounded-full bg-red-50 text-[#DC2626] border border-red-200">
                          Invalid
                        </span>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap text-xs text-[#64748B]">
                        Dec 12, 2025 11:15
                      </td>
                    </tr>
                    <tr className="hover:bg-[#F5F9FC]/60">
                      <td className="px-5 py-3.5 whitespace-nowrap font-mono font-semibold text-[#17324D]">
                        RX-135792
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap text-[#17324D]">Sunita Verma</td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <div className="font-medium text-[#17324D]">Dr. Priya Sharma</div>
                        <div className="text-xs font-mono text-[#64748B]">NMC123456</div>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span className="px-2.5 py-0.5 inline-flex text-xs font-semibold rounded-full bg-[#DFF5EE] text-[#16A34A]">
                          Valid
                        </span>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap text-xs text-[#64748B]">
                        Dec 11, 2025 16:45
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="border-t border-[#DCE7EF] pt-6">
              <h3 className="font-display font-bold text-[#17324D] mb-4">Statistics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#DFF5EE] border border-emerald-200 rounded-xl p-4 text-center">
                  <div className="text-2xl font-display font-bold text-[#16A34A] tabular-nums">127</div>
                  <div className="text-xs font-semibold text-[#17324D] mt-0.5">Total Verified</div>
                </div>
                <div className="bg-[#EAF4FC] border border-[#DCE7EF] rounded-xl p-4 text-center">
                  <div className="text-2xl font-display font-bold text-[#2563B8] tabular-nums">89</div>
                  <div className="text-xs font-semibold text-[#17324D] mt-0.5">Today</div>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
                  <div className="text-2xl font-display font-bold text-[#D97706] tabular-nums">12</div>
                  <div className="text-xs font-semibold text-[#17324D] mt-0.5">Suspicious</div>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
                  <div className="text-2xl font-display font-bold text-[#DC2626] tabular-nums">3</div>
                  <div className="text-xs font-semibold text-[#17324D] mt-0.5">Invalid</div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
