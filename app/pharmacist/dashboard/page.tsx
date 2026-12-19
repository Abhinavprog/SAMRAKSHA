'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Pill,
  QrCode,
  FileText,
  CheckCircle,
  XCircle,
  Search,
  MapPin,
  Home,
  Hash,
  Loader2,
  ShieldCheck,
  AlertTriangle,
  Info,
  Upload,
  X
} from 'lucide-react';
import { Html5Qrcode, Html5QrcodeSupportedFormats } from 'html5-qrcode';
import { extractEncryptedPayload } from '@/lib/prescriptionPayload';
import { decodeQrFromImageFileRobust } from '@/lib/qrDecode';
import { PharmacistPrescriptionFromQrCard } from '@/components/prescription/PharmacistPrescriptionFromQrCard';
import { PortalHeader } from '@/components/medishield/PortalHeader';
import type { PharmacistFromQRView } from '@/lib/pharmacistPrescriptionView';

interface PharmacistUser {
  name: string;
  pharmacyName: string;
  city: string;
  state: string;
  address: string;
  pincode: string;
}

interface PrescriptionMedicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

interface VerifiedPrescription {
  id: string;
  doctorName: string;
  doctorNMC: string;
  patientName: string;
  patientAge: string | number;
  patientGender: string;
  diagnosis: string;
  medicines: PrescriptionMedicine[];
}

interface VerificationResult {
  valid: boolean;
  reason?: string;
  error?: string;
  message?: string;
  fromQR?: PharmacistFromQRView;
  prescription?: VerifiedPrescription;
}

interface RecentVerification {
  id: string;
  doctorName: string;
  patientName: string;
  diagnosis: string;
  createdAt: string;
  isUsed: boolean;
}

export default function PharmacistDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<PharmacistUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [prescriptionData, setPrescriptionData] = useState('');
  const [stats, setStats] = useState({
    verifiedToday: 0,
    scanned: 0,
    prescriptions: 0,
    invalid: 0
  });
  const [recentVerifications, setRecentVerifications] = useState<RecentVerification[]>([]);
  const [showScanner, setShowScanner] = useState(false);
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [scannerStatus, setScannerStatus] = useState('');
  const html5QrCodeRef = useRef<Html5Qrcode | null>(null);
  const verifyPrescriptionRef = useRef<(data: string) => Promise<void>>(async () => {});
  const scanInProgressRef = useRef(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/pharmacist/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'pharmacist') {
      router.push('/');
      return;
    }

    setUser(parsedUser);
    fetchStats(token);
    fetchRecentVerifications(token);
  }, [router]);

  const fetchStats = async (token: string) => {
    try {
      const response = await fetch('/api/pharmacist/stats', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  };

  const fetchRecentVerifications = async (token: string) => {
    try {
      const response = await fetch('/api/pharmacist/verifications', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setRecentVerifications(data.verifications || []);
      }
    } catch (err) {
      console.error('Failed to fetch verifications:', err);
    }
  };

  const verifyPrescription = async (encryptedData: string) => {
    const extracted = extractEncryptedPayload(encryptedData);
    if (!extracted || !extracted.trim()) {
      setError('No prescription data provided');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');
    setVerificationResult(null);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please login again');
        setLoading(false);
        return;
      }

      const response = await fetch('/api/prescription/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ encryptedData: extracted })
      });

      const ct = response.headers.get('content-type');
      if (!ct || !ct.includes('application/json')) {
        setError('Server error: invalid response. Please try again.');
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        setError(result?.error || 'Verification failed');
        return;
      }

      setVerificationResult(result);
      if (result?.valid) {
        setSuccess('Scanned and dispensed successfully.');
      }

      await fetchStats(token);
      await fetchRecentVerifications(token);
    } catch (err) {
      setError('Failed to verify prescription. Please try again.');
      console.error('Verification error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    verifyPrescriptionRef.current = verifyPrescription;
  });

  const decodeQrFromImageFile = (file: File) =>
    decodeQrFromImageFileRobust(file, 'hidden-file-scanner');

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const ext = '.' + (file.name.split('.').pop() || '').toLowerCase();
    const allowedExt = ['.png', '.jpg', '.jpeg'];
    const looksLikeImage =
      allowedExt.includes(ext) || !file.type || file.type.startsWith('image/');

    if (!looksLikeImage) {
      setError('Please upload a PNG or JPG image.');
      event.target.value = '';
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('File too large. Use an image under 10MB.');
      event.target.value = '';
      return;
    }

    event.target.value = '';
    setError('');
    setSuccess('');
    setLoading(true);
    setShowFileUpload(false);

    try {
      const decodedText = await decodeQrFromImageFile(file);

      if (!decodedText) {
        setError('No QR code visible in this image. Use a clear, full QR (PNG/JPG from the portal).');
        return;
      }

      const payload = extractEncryptedPayload(decodedText);
      if (decodedText.startsWith('INVALID_QR_')) {
        setError('This QR is a test/invalid code. Use a real prescription QR from a doctor.');
        return;
      }

      setPrescriptionData(payload);
      await verifyPrescription(payload);
    } catch (err) {
      const errMessage = err instanceof Error ? err.message : String(err);
      const msg = errMessage.toLowerCase();
      if (
        msg.includes('notfound') ||
        msg.includes('no multiformat') ||
        msg.includes('no qr') ||
        msg.includes('unable to detect')
      ) {
        setError('No QR code visible in this image. Try a sharper photo or the original download.');
      } else {
        setError('Could not read QR from image. Try another file or use the camera scanner. ' + errMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!showScanner) {
      setScannerStatus('');
      return;
    }

    let cancelled = false;

    const run = async () => {
      setScannerStatus('Preparing camera…');
      scanInProgressRef.current = false;
      for (let i = 0; i < 60; i++) {
        if (cancelled) return;
        if (document.getElementById('scanner-container')) break;
        await new Promise((r) => setTimeout(r, 30));
      }

      if (cancelled || !document.getElementById('scanner-container')) {
        setError('Scanner did not load. Close and tap Scan Prescription again.');
        setScannerStatus('');
        setShowScanner(false);
        return;
      }

      const html5QrCode = new Html5Qrcode('scanner-container', {
        verbose: false,
        formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
        experimentalFeatures: {
          useBarCodeDetectorIfSupported: true,
        },
      });
      html5QrCodeRef.current = html5QrCode;

      const onDecode = async (decodedText: string) => {
        if (!decodedText?.trim() || cancelled || scanInProgressRef.current) return;
        scanInProgressRef.current = true;
        cancelled = true;
        setScannerStatus('QR detected — verifying…');
        try {
          await html5QrCode.stop();
        } catch {
          /* ignore */
        }
        try {
          await html5QrCode.clear();
        } catch {
          /* ignore */
        }
        html5QrCodeRef.current = null;
        setShowScanner(false);
        setScannerStatus('');
        const payload = extractEncryptedPayload(decodedText);
        setPrescriptionData(payload);
        await verifyPrescriptionRef.current(payload);
      };

      const config = {
        fps: 12,
        qrbox: (viewfinderWidth: number, viewfinderHeight: number) => {
          const s = Math.floor(Math.min(viewfinderWidth, viewfinderHeight) * 0.82);
          const box = Math.max(200, Math.min(s, 520));
          return { width: box, height: box };
        },
        aspectRatio: 1,
      };

      const tryStart = async (constraints: { facingMode: string } | { deviceId: { exact: string } }) => {
        await html5QrCode.start(
          constraints,
          config,
          onDecode,
          () => {}
        );
      };

      try {
        setScannerStatus('Requesting camera (back camera)…');
        try {
          await tryStart({ facingMode: 'environment' });
        } catch {
          if (cancelled) return;
          setScannerStatus('Back camera unavailable — trying available cameras…');
          let started = false;
          const cameras = await Html5Qrcode.getCameras();
          const backCamera = cameras.find((cam) => /back|rear|environment/i.test(cam.label));
          if (backCamera?.id) {
            try {
              await tryStart({ deviceId: { exact: backCamera.id } });
              started = true;
            } catch {
              /* continue fallback */
            }
          }
          if (!started) {
            setScannerStatus('Trying front/default camera…');
            await tryStart({ facingMode: 'user' });
          }
        }
        if (!cancelled) setScannerStatus('Camera on — point at the QR code. It will scan automatically.');
      } catch (e) {
        if (!cancelled) {
          const msg = e instanceof Error ? (e.message || e.name) : 'Unknown error';
          setError(
            `Camera could not start (${msg}). Allow camera access in the browser, or use Upload QR / Manual paste.`
          );
          setShowScanner(false);
        }
        html5QrCodeRef.current = null;
        setScannerStatus('');
      }
    };

    void run();

    return () => {
      cancelled = true;
      setScannerStatus('');
      const qr = html5QrCodeRef.current;
      html5QrCodeRef.current = null;
      if (qr) {
        void Promise.resolve(qr.stop()).catch(() => {});
        void Promise.resolve(qr.clear()).catch(() => {});
      }
    };
  }, [showScanner]);

  const startScanner = () => {
    setError('');
    setSuccess('');
    setVerificationResult(null);
    setScannerStatus('Opening scanner…');
    setShowScanner(true);
  };

  const stopScanner = async () => {
    const qr = html5QrCodeRef.current;
    html5QrCodeRef.current = null;
    if (qr) {
      try {
        await Promise.resolve(qr.stop());
      } catch {
        /* ignore */
      }
      try {
        await Promise.resolve(qr.clear());
      } catch {
        /* ignore */
      }
    }
    setShowScanner(false);
    scanInProgressRef.current = false;
  };

  const handleManualVerify = () => {
    if (!prescriptionData.trim()) {
      setError('Please enter prescription data');
      return;
    }
    verifyPrescription(prescriptionData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/pharmacist/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen ms-bg-canvas flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-[#2563B8] border-t-transparent mx-auto"></div>
          <p className="mt-3 text-sm font-medium text-[#64748B]">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen ms-bg-canvas text-[#17324D]">
      <PortalHeader
        subtitle="Pharmacist Verification"
        badgeTitle={`Pharmacist: ${user?.name || 'Loading...'}`}
        badgeSubtitle={user?.pharmacyName || ''}
        badgeIcon={<Pill className="h-4 w-4" />}
        navItems={[
          { label: 'Dashboard', href: '/pharmacist/dashboard', active: true },
          { label: 'Scanner', href: '/pharmacist/scanner', active: false },
        ]}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Welcome Section */}
        <section className="ms-card p-6 sm:p-7 bg-gradient-to-r from-white via-white to-[#EAF4FC]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#EAF4FC] border border-[#DCE7EF] text-[#0891B2] flex items-center justify-center shrink-0">
                <Pill className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#17324D]">
                  Welcome, {user.name}
                </h1>
                <p className="text-sm font-medium text-[#64748B] mt-0.5">{user.pharmacyName}</p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#DFF5EE] text-[#16A34A] text-sm font-semibold self-start md:self-center">
              <CheckCircle className="h-4 w-4 shrink-0" />
              <span>License Verified</span>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#DCE7EF] grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-[#64748B]">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#2563B8] shrink-0" />
              <span>{user.city}, {user.state}</span>
            </div>
            <div className="flex items-center gap-2">
              <Home className="h-4 w-4 text-[#0891B2] shrink-0" />
              <span>{user.address}</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs sm:text-sm">
              <Hash className="h-4 w-4 text-[#2563B8] shrink-0" />
              <span>{user.pincode}</span>
            </div>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="ms-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Verified Today
              </p>
              <p className="text-2xl font-display font-bold text-[#17324D] tabular-nums mt-0.5">
                {stats.verifiedToday}
              </p>
              <p className="text-xs text-[#64748B] mt-0.5">Valid QR you dispensed today</p>
            </div>
          </div>

          <div className="ms-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center shrink-0">
              <Search className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Scanned
              </p>
              <p className="text-2xl font-display font-bold text-[#17324D] tabular-nums mt-0.5">
                {stats.scanned}
              </p>
              <p className="text-xs text-[#64748B] mt-0.5">Distinct Rx you scanned</p>
            </div>
          </div>

          <div className="ms-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] text-[#0891B2] flex items-center justify-center shrink-0">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Prescriptions
              </p>
              <p className="text-2xl font-display font-bold text-[#17324D] tabular-nums mt-0.5">
                {stats.prescriptions}
              </p>
              <p className="text-xs text-[#64748B] mt-0.5">Total in system</p>
            </div>
          </div>

          <div className="ms-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-50 text-[#DC2626] flex items-center justify-center shrink-0">
              <XCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Invalid
              </p>
              <p className="text-2xl font-display font-bold text-[#17324D] tabular-nums mt-0.5">
                {stats.invalid}
              </p>
              <p className="text-xs text-[#64748B] mt-0.5">Expired or already used</p>
            </div>
          </div>
        </section>

        {/* Action Buttons */}
        <section className="flex flex-wrap gap-3.5">
          <button
            onClick={startScanner}
            disabled={loading}
            className="ms-btn-primary inline-flex items-center gap-2.5 px-6 py-3 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <QrCode className="h-5 w-5" />
            <span>Scan Prescription</span>
          </button>

          <button
            onClick={() => setShowFileUpload(!showFileUpload)}
            disabled={loading}
            className="ms-btn-secondary inline-flex items-center gap-2.5 px-6 py-3 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <Upload className="h-5 w-5 text-[#2563B8]" />
            <span>{loading ? 'Processing...' : 'Upload QR Code (PNG/JPG)'}</span>
          </button>
        </section>

        {/* Off-screen but in layout — display:none breaks html5-qrcode file scan on some browsers */}
        <div
          id="hidden-file-scanner"
          className="fixed left-0 top-0 -z-10 h-[min(90vw,640px)] w-[min(90vw,640px)] max-h-[640px] max-w-[640px] overflow-hidden opacity-0 pointer-events-none"
          aria-hidden
        />

        {/* File Upload Modal */}
        {showFileUpload && (
          <div className="fixed inset-0 bg-[#17324D]/45 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
            <div className="ms-card w-full max-w-md overflow-hidden animate-fadeIn">
              <div className="px-6 py-4 bg-[#EAF4FC]/70 border-b border-[#DCE7EF] flex justify-between items-center">
                <h3 className="text-base font-display font-bold text-[#17324D]">
                  Upload QR Code Image
                </h3>
                <button
                  onClick={() => setShowFileUpload(false)}
                  className="text-[#64748B] hover:text-[#17324D] p-1 rounded-lg hover:bg-white transition-colors"
                  aria-label="Close upload modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6">
                <div className="border-2 border-dashed border-[#2563B8]/35 rounded-2xl p-6 text-center bg-[#F5F9FC]">
                  <Upload className="h-8 w-8 text-[#2563B8] mx-auto mb-3" />
                  <input
                    type="file"
                    accept=".png,.jpg,.jpeg,image/png,image/jpeg"
                    onChange={handleFileUpload}
                    className="w-full text-sm text-[#17324D] file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#2563B8] file:text-white hover:file:bg-[#1D4FA0] cursor-pointer"
                  />
                  <p className="text-xs text-[#64748B] mt-3">
                    Accepts PNG, JPG, JPEG files from doctor portal
                  </p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Ensure QR code is clear and visible in the image
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Camera Scanner Container */}
        {showScanner && (
          <section className="ms-card p-6 border-2 border-[#2563B8]/25 animate-fadeIn">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center">
                  <QrCode className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-display font-bold text-[#17324D]">Camera Scanner</h3>
              </div>
              <button
                type="button"
                onClick={stopScanner}
                className="text-[#64748B] hover:text-[#17324D] p-1.5 rounded-lg hover:bg-[#F5F9FC] transition-colors"
                aria-label="Close scanner"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {scannerStatus && (
              <div className="mb-4 flex items-center gap-2 rounded-xl bg-[#EAF4FC] border border-[#DCE7EF] px-4 py-2.5 text-sm text-[#17324D]">
                <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#2563B8]" />
                <span>{scannerStatus}</span>
              </div>
            )}
            <div className="rounded-2xl p-2 bg-[#F5F9FC] border border-[#DCE7EF] max-w-lg mx-auto">
              <div
                id="scanner-container"
                className="w-full rounded-xl bg-[#17324D] overflow-hidden min-h-[min(70vh,520px)]"
              />
            </div>
          </section>
        )}

        {/* Manual Input */}
        <section className="ms-card p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <ShieldCheck className="h-5 w-5 text-[#2563B8]" />
            <h3 className="text-lg font-display font-bold text-[#17324D]">Manual Verification</h3>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Paste encrypted prescription data here..."
              value={prescriptionData}
              onChange={(e) => setPrescriptionData(e.target.value)}
              className="ms-input flex-1 px-4 py-3 text-sm font-mono"
            />
            <button
              onClick={handleManualVerify}
              disabled={loading || !prescriptionData.trim()}
              className="ms-btn-primary px-6 py-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
            >
              {loading ? 'Verifying...' : 'Verify'}
            </button>
          </div>
        </section>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 border-l-4 border-l-[#DC2626] text-[#DC2626] px-5 py-4 rounded-xl">
            <p className="font-semibold text-sm">Error:</p>
            <p className="text-sm mt-0.5">{error}</p>
          </div>
        )}

        {success && (
          <div className="bg-[#DFF5EE] border border-emerald-200 border-l-4 border-l-[#16A34A] text-[#16A34A] px-5 py-4 rounded-xl">
            <p className="font-semibold text-sm">{success}</p>
          </div>
        )}

        {/* Verification Result */}
        {verificationResult && (
          <section
            className={`rounded-2xl border p-6 shadow-sm animate-fadeIn ${
              verificationResult.valid
                ? 'border-emerald-200 bg-[#DFF5EE]/50'
                : verificationResult.reason === 'EXPIRED' ||
                    verificationResult.reason === 'ALREADY_USED' ||
                    verificationResult.reason === 'ALREADY_DISPENSED_BY_OTHER'
                  ? 'border-amber-200 bg-amber-50/70'
                  : verificationResult.reason === 'NOT_FOUND'
                    ? 'border-[#DCE7EF] bg-[#EAF4FC]/70'
                    : 'border-red-200 bg-red-50/70'
            }`}
          >
            <div className="flex items-start gap-3 mb-2">
              {verificationResult.valid ? (
                <CheckCircle className="h-6 w-6 text-[#16A34A] shrink-0 mt-0.5" />
              ) : verificationResult.reason === 'EXPIRED' ||
                verificationResult.reason === 'ALREADY_USED' ||
                verificationResult.reason === 'ALREADY_DISPENSED_BY_OTHER' ? (
                <AlertTriangle className="h-6 w-6 text-[#D97706] shrink-0 mt-0.5" />
              ) : verificationResult.reason === 'NOT_FOUND' ? (
                <Info className="h-6 w-6 text-[#0891B2] shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-6 w-6 text-[#DC2626] shrink-0 mt-0.5" />
              )}
              <div>
                <h3
                  className={`text-xl font-display font-bold ${
                    verificationResult.valid
                      ? 'text-[#16A34A]'
                      : verificationResult.reason === 'EXPIRED' ||
                          verificationResult.reason === 'ALREADY_USED' ||
                          verificationResult.reason === 'ALREADY_DISPENSED_BY_OTHER'
                        ? 'text-[#D97706]'
                        : verificationResult.reason === 'NOT_FOUND'
                          ? 'text-[#0891B2]'
                          : 'text-[#DC2626]'
                  }`}
                >
                  {verificationResult.valid
                    ? 'Prescription Verified'
                    : verificationResult.reason === 'EXPIRED'
                      ? 'Prescription Expired'
                      : verificationResult.reason === 'ALREADY_USED'
                        ? 'Already Verified by Your Pharmacy'
                        : verificationResult.reason === 'ALREADY_DISPENSED_BY_OTHER'
                          ? 'Already Verified by Another Pharmacy'
                          : verificationResult.reason === 'NOT_FOUND'
                            ? 'Decrypted but not in this database'
                            : verificationResult.reason === 'INVALID_FORMAT'
                              ? 'Unreadable QR / wrong payload'
                              : verificationResult.reason === 'TAMPERED_DATA'
                                ? 'Could not decrypt payload'
                                : 'Invalid Prescription'}
                </h3>
                <p className="mt-1 text-sm text-[#17324D]">
                  {verificationResult.error || verificationResult.message}
                </p>
              </div>
            </div>

            {verificationResult.fromQR && (
              <PharmacistPrescriptionFromQrCard
                title={
                  verificationResult.reason === 'NOT_FOUND'
                    ? 'Full details decoded from this QR (not found in database)'
                    : verificationResult.valid
                      ? 'Prescription details (read from QR — verified)'
                      : 'Prescription details read from this QR'
                }
                data={verificationResult.fromQR}
              />
            )}

            {verificationResult.valid && verificationResult.prescription?.id && (
              <p className="mt-3 text-xs text-[#64748B]">
                System record ID:{' '}
                <span className="font-mono text-[#17324D]">
                  {String(verificationResult.prescription.id)}
                </span>
              </p>
            )}

            {!verificationResult.fromQR && verificationResult.prescription && (
              <div className="space-y-4 mt-5 ms-rx-sheet p-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#F5F9FC] p-4 rounded-xl border border-[#DCE7EF]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#2563B8] mb-1">
                      Doctor
                    </p>
                    <p className="font-bold text-[#17324D]">
                      {verificationResult.prescription.doctorName}
                    </p>
                    <p className="text-sm font-mono text-[#64748B]">
                      NMC: {verificationResult.prescription.doctorNMC}
                    </p>
                  </div>
                  <div className="bg-[#F5F9FC] p-4 rounded-xl border border-[#DCE7EF]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0891B2] mb-1">
                      Patient
                    </p>
                    <p className="font-bold text-[#17324D]">
                      {verificationResult.prescription.patientName}
                    </p>
                    <p className="text-sm text-[#64748B]">
                      {verificationResult.prescription.patientAge} years,{' '}
                      {verificationResult.prescription.patientGender}
                    </p>
                  </div>
                </div>

                <div className="bg-[#EAF4FC]/50 p-4 rounded-xl border border-[#DCE7EF]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2563B8] mb-1">
                    Diagnosis
                  </p>
                  <p className="font-semibold text-[#17324D]">
                    {verificationResult.prescription.diagnosis}
                  </p>
                </div>

                <div className="rounded-xl border border-[#DCE7EF] overflow-hidden bg-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#17324D] px-4 py-2.5 bg-[#F5F9FC] border-b border-[#DCE7EF]">
                    Medicines
                  </p>
                  <div className="divide-y divide-[#DCE7EF]">
                    {verificationResult.prescription.medicines.map((medicine, index) => (
                      <div key={index} className="flex justify-between px-4 py-3">
                        <div>
                          <p className="font-semibold text-[#17324D]">{medicine.name}</p>
                          <p className="text-sm text-[#64748B]">{medicine.dosage}</p>
                        </div>
                        <div className="text-right text-sm text-[#64748B]">
                          <p>{medicine.frequency}</p>
                          <p>{medicine.duration}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Recent Verifications */}
        <section className="ms-card p-6">
          <h3 className="text-lg font-display font-bold text-[#17324D] mb-4">
            Recent Verifications
          </h3>
          {recentVerifications.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-[#DCE7EF]">
              <table className="min-w-full divide-y divide-[#DCE7EF] text-sm">
                <thead className="bg-[#F5F9FC]">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">Doctor</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">Patient</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">Diagnosis</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">Date</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#64748B]">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-[#DCE7EF]">
                  {recentVerifications.map((rx) => (
                    <tr key={rx.id} className="hover:bg-[#F5F9FC]/60 transition-colors">
                      <td className="px-4 py-3.5 font-semibold text-[#17324D]">{rx.doctorName}</td>
                      <td className="px-4 py-3.5 text-[#17324D]">{rx.patientName}</td>
                      <td className="px-4 py-3.5 text-[#64748B]">{rx.diagnosis}</td>
                      <td className="px-4 py-3.5 text-[#64748B] whitespace-nowrap">
                        {new Date(rx.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            rx.isUsed
                              ? 'bg-[#DFF5EE] text-[#16A34A]'
                              : 'bg-amber-50 text-[#D97706] border border-amber-200'
                          }`}
                        >
                          {rx.isUsed ? 'Verified' : 'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-10 bg-[#F5F9FC] rounded-xl border border-[#DCE7EF]">
              <QrCode className="h-10 w-10 text-[#64748B]/45 mx-auto mb-3" />
              <p className="text-sm font-medium text-[#17324D]">No recent verifications</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
