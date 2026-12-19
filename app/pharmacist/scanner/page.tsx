'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { FileText, ArrowLeft, Loader2, Camera, Pill, CheckCircle, AlertTriangle, Upload, X } from 'lucide-react';
import Link from 'next/link';
import { Html5Qrcode, Html5QrcodeSupportedFormats } from 'html5-qrcode';
import { extractEncryptedPayload } from '@/lib/prescriptionPayload';
import { decodeQrFromImageFileRobust } from '@/lib/qrDecode';
import { PharmacistPrescriptionFromQrCard } from '@/components/prescription/PharmacistPrescriptionFromQrCard';
import { PortalHeader } from '@/components/medishield/PortalHeader';
import type { PharmacistFromQRView } from '@/lib/pharmacistPrescriptionView';

interface PharmacistUser {
  name: string;
  pharmacyName: string;
}

interface ScannerVerificationResult {
  valid: boolean;
  error?: string;
  message?: string;
  fromQR?: PharmacistFromQRView;
}

export default function PharmacistScanner() {
  const router = useRouter();
  const [user, setUser] = useState<PharmacistUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [verificationResult, setVerificationResult] = useState<ScannerVerificationResult | null>(null);
  const [, setPrescriptionData] = useState('');
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [scannerStatus, setScannerStatus] = useState('');
  const [cameraActive, setCameraActive] = useState(false);
  const [success, setSuccess] = useState('');
  const html5QrCodeRef = useRef<Html5Qrcode | null>(null);
  const startingRef = useRef(false);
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
  }, [router]);

  const stopCamera = useCallback(async () => {
    const qr = html5QrCodeRef.current;
    html5QrCodeRef.current = null;
    setCameraActive(false);
    if (!qr) {
      setScannerStatus('');
      return;
    }
    try {
      await qr.stop();
    } catch {
      /* ignore */
    }
    try {
      await qr.clear();
    } catch {
      /* ignore */
    }
    setScannerStatus('');
  }, []);

  const verifyPrescription = useCallback(async (encryptedData: string) => {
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
        return;
      }

      const response = await fetch('/api/prescription/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ encryptedData: extracted }),
      });

      const ct = response.headers.get('content-type');
      if (!ct || !ct.includes('application/json')) {
        setError('Server error: invalid response.');
        return;
      }

      const result = await response.json();
      setVerificationResult(result);
      if (response.ok && result?.valid) {
        setSuccess('Scanned and dispensed successfully.');
      }
      if (!response.ok) setError(result?.error || 'Verification failed');
    } catch {
      setError('Failed to verify prescription. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const startCamera = useCallback(async () => {
    if (startingRef.current || html5QrCodeRef.current) return;
    startingRef.current = true;
    setError('');
    setSuccess('');
    setScannerStatus('Preparing camera...');
    scanInProgressRef.current = false;

    try {
      if (!window.isSecureContext) {
        throw new Error('Camera requires secure context. Open this app on http://localhost:3000 or HTTPS.');
      }
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Camera API is not available in this browser.');
      }

      for (let i = 0; i < 60; i++) {
        if (document.getElementById('camera-scanner')) break;
        await new Promise((r) => setTimeout(r, 30));
      }
      if (!document.getElementById('camera-scanner')) throw new Error('Scanner container did not load.');

      const html5QrCode = new Html5Qrcode('camera-scanner', {
        verbose: false,
        formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
        experimentalFeatures: {
          useBarCodeDetectorIfSupported: true,
        },
      });
      html5QrCodeRef.current = html5QrCode;

      const onDecode = async (decodedText: string) => {
        if (!decodedText?.trim() || scanInProgressRef.current) return;
        scanInProgressRef.current = true;
        setScannerStatus('QR detected. Verifying...');
        const payload = extractEncryptedPayload(decodedText);
        await stopCamera();
        setPrescriptionData(payload);
        await verifyPrescription(payload);
      };

      const config = {
        fps: 12,
        qrbox: (vw: number, vh: number) => {
          const s = Math.floor(Math.min(vw, vh) * 0.82);
          const box = Math.max(200, Math.min(s, 520));
          return { width: box, height: box };
        },
        aspectRatio: 1,
      };

      setScannerStatus('Requesting back camera...');
      try {
        await html5QrCode.start({ facingMode: 'environment' }, config, onDecode, () => {});
      } catch {
        setScannerStatus('Back camera unavailable. Trying available cameras...');
        let started = false;
        const cameras = await Html5Qrcode.getCameras();
        const backCamera = cameras.find((cam) => /back|rear|environment/i.test(cam.label));
        if (backCamera?.id) {
          try {
            await html5QrCode.start({ deviceId: { exact: backCamera.id } }, config, onDecode, () => {});
            started = true;
          } catch {
            /* continue fallback */
          }
        }
        if (!started) {
          setScannerStatus('Trying front/default camera...');
          await html5QrCode.start({ facingMode: 'user' }, config, onDecode, () => {});
        }
      }

      setCameraActive(true);
      setScannerStatus('Camera live. Point at the QR code.');
    } catch (e) {
      await stopCamera();
      setError(e instanceof Error ? e.message : 'Failed to start camera.');
      scanInProgressRef.current = false;
    } finally {
      startingRef.current = false;
    }
  }, [stopCamera, verifyPrescription]);

  useEffect(() => {
    if (!user) return;
    void startCamera();
    return () => {
      void stopCamera();
    };
  }, [user, startCamera, stopCamera]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const ext = '.' + (file.name.split('.').pop() || '').toLowerCase();
    const allowedExt = ['.png', '.jpg', '.jpeg'];
    const okType = !file.type || file.type.startsWith('image/');

    if (!allowedExt.includes(ext) && !okType) {
      setError('Only PNG, JPG, and JPEG files are allowed.');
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
    setScannerStatus('Decoding uploaded image...');

    try {
      const decodedText = await decodeQrFromImageFileRobust(file, 'hidden-scanner');
      if (!decodedText) {
        setError('No QR detected. Use the original Download QR PNG or a clearer image.');
        return;
      }

      const payload = extractEncryptedPayload(decodedText);
      setPrescriptionData(payload);
      await verifyPrescription(payload);
    } catch (err) {
      setError('Could not read QR from image. ' + (err instanceof Error ? err.message : ''));
    } finally {
      setLoading(false);
      if (!cameraActive) setScannerStatus('');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/pharmacist/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen ms-bg-canvas flex items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-[#2563B8]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen ms-bg-canvas text-[#17324D]">
      <PortalHeader
        subtitle="Pharmacist Scanner"
        badgeTitle={user.name}
        badgeSubtitle={user.pharmacyName || ''}
        badgeIcon={<Pill className="h-4 w-4" />}
        navItems={[
          { label: 'Dashboard', href: '/pharmacist/dashboard', active: false },
          { label: 'Scanner', href: '/pharmacist/scanner', active: true },
        ]}
        rightSlot={
          <Link
            href="/pharmacist/dashboard"
            className="ms-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back to Dashboard</span>
          </Link>
        }
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <section className="ms-card p-6 sm:p-7 bg-gradient-to-r from-white via-white to-[#EAF4FC]">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#17324D]">
            Prescription Scanner
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Scan QR codes and verify authentic prescription data
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="ms-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-display font-bold text-[#17324D] flex items-center gap-2">
                <Camera className="h-5 w-5 text-[#2563B8]" />
                <span>Camera Scanner</span>
              </h3>
              <button
                type="button"
                onClick={() => void (cameraActive ? stopCamera() : startCamera())}
                disabled={loading}
                className="ms-btn-primary px-3.5 py-2 text-xs sm:text-sm disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {cameraActive ? 'Stop Camera' : 'Start Camera'}
              </button>
            </div>
            {scannerStatus && (
              <div className="mb-3 flex items-center gap-2 rounded-xl border border-[#DCE7EF] bg-[#EAF4FC] px-3.5 py-2.5 text-sm text-[#17324D]">
                <Loader2 className="h-4 w-4 animate-spin text-[#2563B8] shrink-0" />
                <span>{scannerStatus}</span>
              </div>
            )}
            <div className="rounded-2xl p-2 bg-[#F5F9FC] border border-[#DCE7EF]">
              <div
                id="camera-scanner"
                className="w-full min-h-[min(70vh,520px)] rounded-xl bg-[#17324D] overflow-hidden"
              />
            </div>
            {!cameraActive && (
              <p className="mt-2.5 text-xs text-[#64748B]">
                If it does not start, allow camera permission and use <strong>localhost</strong>, not network IP.
              </p>
            )}
          </div>

          <div className="ms-card p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-display font-bold text-[#17324D] mb-2 flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#0891B2]" />
                <span>Upload QR Code</span>
              </h3>
              <p className="text-sm text-[#64748B] mb-5">
                Select a downloaded PNG or JPG prescription QR image from your computer to decode and verify.
              </p>
              <div className="border-2 border-dashed border-[#DCE7EF] bg-[#F5F9FC] rounded-2xl p-8 text-center mb-5">
                <Upload className="h-10 w-10 text-[#2563B8] mx-auto mb-3" />
                <button
                  onClick={() => setShowFileUpload(true)}
                  disabled={loading}
                  className="ms-btn-primary w-full px-6 py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? 'Processing...' : 'Select Image File'}
                </button>
                <p className="text-xs text-[#64748B] mt-3">Accepts PNG, JPG, JPEG files</p>
              </div>
            </div>
          </div>
        </section>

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
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6">
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,image/png,image/jpeg"
                  onChange={handleFileUpload}
                  className="w-full mb-4 text-sm text-[#17324D] file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#2563B8] file:text-white hover:file:bg-[#1D4FA0] cursor-pointer"
                />
                <button
                  onClick={() => setShowFileUpload(false)}
                  className="ms-btn-secondary px-4 py-2 text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div
          id="hidden-scanner"
          className="fixed left-0 top-0 -z-10 h-[min(90vw,640px)] w-[min(90vw,640px)] max-h-[640px] max-w-[640px] overflow-hidden opacity-0 pointer-events-none"
          aria-hidden
        />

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

        {verificationResult && (
          <section
            className={`rounded-2xl border p-6 shadow-sm animate-fadeIn ${
              verificationResult.valid
                ? 'border-emerald-200 bg-[#DFF5EE]/50'
                : 'border-red-200 bg-red-50/60'
            }`}
          >
            <div className="flex items-start gap-3 mb-2">
              {verificationResult.valid ? (
                <CheckCircle className="h-6 w-6 text-[#16A34A] shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="h-6 w-6 text-[#DC2626] shrink-0 mt-0.5" />
              )}
              <div>
                <h3
                  className={`text-xl font-display font-bold ${
                    verificationResult.valid ? 'text-[#16A34A]' : 'text-[#DC2626]'
                  }`}
                >
                  {verificationResult.valid ? 'Verified' : 'Verification Result'}
                </h3>
                <p className="text-sm text-[#17324D] mt-1">
                  {verificationResult.error || verificationResult.message}
                </p>
              </div>
            </div>
            {verificationResult.fromQR && (
              <PharmacistPrescriptionFromQrCard data={verificationResult.fromQR} />
            )}
          </section>
        )}
      </main>
    </div>
  );
}
