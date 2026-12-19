'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { QrCode, Download, ArrowLeft, Eye, Smartphone, CheckCircle, AlertTriangle, Info, XCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PortalHeader } from '@/components/medishield/PortalHeader';

interface PrescriptionInfo {
  doctorName?: string;
  patientName?: string;
  diagnosis?: string;
  createdAt?: string;
  expiryDate?: string;
  validityDays?: number;
}

export default function QRCodeViewerClient() {
  const searchParams = useSearchParams();

  const qrParam = searchParams.get('data');
  const imageParam = searchParams.get('image');
  const infoParam = searchParams.get('info');

  let qrData = '';
  let error = '';
  if (qrParam) {
    try {
      qrData = decodeURIComponent(qrParam);
    } catch {
      error = 'Invalid QR data';
    }
  }

  const qrImage = imageParam ? decodeURIComponent(imageParam) : '';

  let prescriptionInfo: PrescriptionInfo | null = null;
  if (infoParam) {
    try {
      prescriptionInfo = JSON.parse(decodeURIComponent(infoParam)) as PrescriptionInfo;
    } catch {
      console.error('Failed to parse prescription info');
    }
  }

  const [loading] = useState(false);

  const handleDownload = () => {
    if (qrImage) {
      const link = document.createElement('a');
      link.href = qrImage;
      link.download = `prescription-qr-${Date.now()}.png`;
      link.click();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center ms-bg-canvas">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-[#2563B8] border-t-transparent mx-auto"></div>
          <p className="mt-3 text-sm font-medium text-[#64748B]">Loading QR Code...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center ms-bg-canvas p-4">
        <div className="ms-card p-8 max-w-md w-full text-center">
          <div className="bg-red-50 border border-red-200 text-[#DC2626] p-3.5 rounded-2xl w-14 h-14 mx-auto mb-4 flex items-center justify-center">
            <XCircle className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-display font-bold text-[#17324D] mb-2">Error Loading QR Code</h2>
          <p className="text-sm text-[#64748B] mb-6">{error}</p>
          <Link
            href="/doctor/dashboard"
            className="ms-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen ms-bg-canvas text-[#17324D]">
      <PortalHeader
        subtitle="Prescription QR Viewer"
        rightSlot={
          <div className="flex items-center gap-2.5">
            <Link
              href="/doctor/dashboard"
              className="ms-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </Link>
            <button
              onClick={handleDownload}
              className="ms-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm"
            >
              <Download className="h-4 w-4" />
              <span>Download</span>
            </button>
          </div>
        }
      />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Main QR Display */}
        <section className="ms-rx-sheet p-6 sm:p-8">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-[#EAF4FC] border border-[#DCE7EF] text-[#2563B8] inline-flex items-center justify-center mb-3">
              <QrCode className="h-6 w-6" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#17324D] mb-1">
              Prescription QR Code
            </h1>
            <p className="text-sm text-[#64748B]">
              Show this QR code to be scanned or download it
            </p>
          </div>

          <div className="bg-[#F5F9FC] border border-[#DCE7EF] rounded-2xl p-6 mb-7">
            {qrImage ? (
              <div className="relative pb-2">
                <Image
                  src={qrImage}
                  alt="Prescription QR Code"
                  width={800}
                  height={800}
                  unoptimized
                  className="w-full max-w-sm mx-auto rounded-xl bg-white p-3 border border-[#DCE7EF] shadow-sm"
                  style={{ imageRendering: 'crisp-edges' }}
                />
                <div className="mt-4 text-center">
                  <span className="inline-flex items-center bg-[#2563B8] text-white px-4 py-1 rounded-full text-xs font-semibold">
                    Scan This QR Code
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <QrCode className="h-20 w-20 mx-auto text-[#64748B]/40 mb-3" />
                <p className="text-sm text-[#64748B]">No QR code image available</p>
              </div>
            )}
          </div>

          <div className="bg-[#EAF4FC]/60 border border-[#DCE7EF] rounded-xl p-5 mb-6">
            <h3 className="font-display font-bold text-sm text-[#17324D] mb-3.5 flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-[#2563B8]" />
              <span>How to Use This QR Code</span>
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-[#2563B8] text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 text-xs font-bold">
                  1
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#17324D]">Show on Screen</p>
                  <p className="text-xs text-[#64748B]">Keep this page open on your phone or computer</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-[#2563B8] text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 text-xs font-bold">
                  2
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#17324D]">Pharmacist Scans It</p>
                  <p className="text-xs text-[#64748B]">Pharmacist will scan using their portal</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-[#2563B8] text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 text-xs font-bold">
                  3
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#17324D]">Or Download &amp; Share</p>
                  <p className="text-xs text-[#64748B]">Click download button to save and share the image</p>
                </div>
              </div>
            </div>
          </div>

          {prescriptionInfo && (
            <div className="bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl p-5 mb-6">
              <h3 className="font-display font-bold text-sm text-[#17324D] mb-3.5 flex items-center gap-2">
                <Eye className="h-4 w-4 text-[#0891B2]" />
                <span>Prescription Details</span>
              </h3>
              <div className="space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-[#64748B]">Doctor</p>
                    <p className="font-semibold text-[#17324D]">{prescriptionInfo.doctorName || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Patient</p>
                    <p className="font-semibold text-[#17324D]">{prescriptionInfo.patientName || 'N/A'}</p>
                  </div>
                </div>
                {prescriptionInfo.diagnosis && (
                  <div>
                    <p className="text-xs text-[#64748B]">Diagnosis</p>
                    <p className="font-semibold text-[#17324D]">{prescriptionInfo.diagnosis}</p>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-[#64748B]">Created</p>
                    <p className="font-semibold text-[#17324D]">
                      {prescriptionInfo.createdAt
                        ? new Date(prescriptionInfo.createdAt).toLocaleDateString()
                        : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Expires</p>
                    <p className="font-semibold text-[#17324D]">
                      {prescriptionInfo.expiryDate
                        ? new Date(prescriptionInfo.expiryDate).toLocaleDateString()
                        : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {qrData && (
            <details className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <summary className="cursor-pointer font-semibold text-sm text-[#D97706]">
                View Encrypted Data (Technical)
              </summary>
              <div className="mt-3">
                <p className="text-xs text-[#64748B] mb-2">This is the encrypted prescription data:</p>
                <div className="bg-white rounded-lg p-3 border border-amber-200">
                  <p className="text-xs font-mono break-all text-[#17324D]">{qrData.substring(0, 200)}...</p>
                </div>
                <p className="text-xs text-[#64748B] mt-2 font-mono">
                  Length: {qrData.length} characters | Starts with: {qrData.substring(0, 10)}
                </p>
              </div>
            </details>
          )}
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={handleDownload}
            className="ms-btn-primary flex items-center justify-center gap-2 px-6 py-3.5 text-sm"
          >
            <Download className="h-4 w-4" />
            <span>Download PNG</span>
          </button>
          <Link
            href="/demo/qr-tester"
            className="ms-btn-secondary flex items-center justify-center gap-2 px-6 py-3.5 text-sm"
          >
            <QrCode className="h-4 w-4 text-[#2563B8]" />
            <span>Test QR Code</span>
          </Link>
        </div>

        <section className="ms-card p-6">
          <h3 className="font-display font-bold text-base text-[#17324D] mb-3 flex items-center gap-2">
            <Info className="h-4 w-4 text-[#2563B8]" />
            <span>About This QR Code</span>
          </h3>
          <ul className="space-y-2 text-sm text-[#64748B]">
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-[#16A34A] shrink-0" />
              <span>Contains encrypted prescription data</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-[#16A34A] shrink-0" />
              <span>Can be scanned by pharmacist portal</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-[#16A34A] shrink-0" />
              <span>High quality 800x800 pixel image</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-[#16A34A] shrink-0" />
              <span>Valid for {prescriptionInfo?.validityDays || 7} days from creation</span>
            </li>
            <li className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[#D97706] shrink-0" />
              <span>Can only be used once by a pharmacy</span>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
