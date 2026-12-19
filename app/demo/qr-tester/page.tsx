'use client';

import { useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { Upload, CheckCircle, XCircle, FileText, AlertTriangle, QrCode } from 'lucide-react';
import { PortalHeader } from '@/components/medishield/PortalHeader';

interface QrFileInfo {
  name: string;
  type: string;
  size: string;
  lastModified: string;
}

interface QrScanError {
  name?: string;
  message?: string;
}

interface Html5QrcodeScanV2 {
  scanFileV2?: (file: File, showImage: boolean) => Promise<{ text?: string; result?: { text?: string } }>;
}

export default function QRCodeTester() {
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fileInfo, setFileInfo] = useState<QrFileInfo | null>(null);

  const testQRCode = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError('');
    setResult('');

    setFileInfo({
      name: file.name,
      type: file.type,
      size: (file.size / 1024).toFixed(2) + ' KB',
      lastModified: new Date(file.lastModified).toLocaleString()
    });

    console.log('🧪 QR Code Test Started');
    console.log('File:', file.name, file.type, file.size);

    try {
      const html5QrCode = new Html5Qrcode('test-scanner');
      const anyQr = html5QrCode as unknown as Html5QrcodeScanV2;

      let decodedText: string | null = null;

      try {
        console.log('Attempting to scan with scanFileV2...');
        if (typeof anyQr.scanFileV2 === 'function') {
          const scanResult = await anyQr.scanFileV2(file, false);
          console.log('✅ scanFileV2 result:', scanResult);
          decodedText = scanResult?.text || scanResult?.result?.text || null;
        } else {
          console.log('Attempting to scan with scanFile...');
          decodedText = await html5QrCode.scanFile(file, true);
          console.log('✅ scanFile result:', decodedText);
        }
      } catch (scanError) {
        const scanErr = scanError as QrScanError;
        console.error('❌ Scan error:', scanErr);
        console.error('Error name:', scanErr.name);
        console.error('Error message:', scanErr.message);

        if (scanErr.name === 'NotFoundException') {
          throw new Error('No QR code found in image. The image may be blurry, too small, or not contain a valid QR code.');
        }
        throw scanError;
      }

      await html5QrCode.clear();

      if (decodedText && decodedText.trim()) {
        console.log('📝 Decoded text length:', decodedText.length);
        console.log('📝 Decoded preview:', decodedText.substring(0, 100));

        if (decodedText.startsWith('U2FsdGVkX')) {
          console.log('✅ Valid encrypted prescription QR code');
          setResult(`✅ SUCCESS! Valid QR Code Detected\n\n📊 Details:\n• Length: ${decodedText.length} characters\n• Format: Encrypted (AES)\n• Starts with: U2FsdGVkX\n• Status: Ready for pharmacist verification\n\n📝 Preview (first 100 chars):\n${decodedText.substring(0, 100)}...`);
        } else if (decodedText.startsWith('INVALID_QR_')) {
          console.log('⚠️ Old test QR code detected');
          setError('⚠️ This is an old test QR code (INVALID_QR_). Please generate a new prescription from the doctor portal.');
        } else {
          console.log('⚠️ Unknown format');
          setResult(`⚠️ QR Code Detected but Unknown Format\n\n📊 Details:\n• Length: ${decodedText.length} characters\n• Preview: ${decodedText.substring(0, 100)}\n\nThis QR code was read successfully, but it doesn't appear to be a prescription QR code.`);
        }
      } else {
        setError('❌ No data found in QR code');
      }
    } catch (err) {
      const testError = err as QrScanError;
      console.error('❌ Test failed:', testError);
      setError(`❌ Failed to read QR code\n\nError: ${testError.message || 'Unknown error'}\n\nPossible reasons:\n• Image doesn't contain a QR code\n• QR code is too small or blurry\n• Image quality is poor\n• QR code is damaged or incomplete`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen ms-bg-canvas text-[#17324D]">
      <PortalHeader subtitle="QR Diagnostic Tool" />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <section className="ms-card p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center shrink-0">
              <QrCode className="h-5 w-5" />
            </div>
            <h1 className="text-2xl font-display font-bold text-[#17324D]">
              QR Code Scanner Test Tool
            </h1>
          </div>
          <p className="text-sm text-[#64748B] mb-6">
            Upload a QR code image to test if it can be scanned and read properly.
            This tool uses the same scanning library as the pharmacist portal.
          </p>

          <div className="border-2 border-dashed border-[#2563B8]/35 rounded-2xl p-8 text-center bg-[#F5F9FC] mb-6">
            <Upload className="h-10 w-10 mx-auto mb-3 text-[#2563B8]" />
            <p className="text-base font-display font-bold text-[#17324D] mb-1">
              Upload QR Code Image
            </p>
            <p className="text-xs text-[#64748B] mb-4">Supports PNG, JPG, JPEG files</p>
            <input
              type="file"
              accept=".png,.jpg,.jpeg,image/png,image/jpeg"
              onChange={testQRCode}
              className="block mx-auto text-sm text-[#17324D] file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#2563B8] file:text-white hover:file:bg-[#1D4FA0] cursor-pointer"
              disabled={loading}
            />
          </div>

          {fileInfo && (
            <div className="bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl p-4 mb-6">
              <h3 className="font-display font-bold text-sm text-[#17324D] mb-2.5">
                File Information
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-xs text-[#64748B]">Name</span>
                  <p className="font-medium text-[#17324D]">{fileInfo.name}</p>
                </div>
                <div>
                  <span className="text-xs text-[#64748B]">Type</span>
                  <p className="font-medium text-[#17324D]">{fileInfo.type}</p>
                </div>
                <div>
                  <span className="text-xs text-[#64748B]">Size</span>
                  <p className="font-medium text-[#17324D]">{fileInfo.size}</p>
                </div>
                <div>
                  <span className="text-xs text-[#64748B]">Modified</span>
                  <p className="font-medium text-[#17324D]">{fileInfo.lastModified}</p>
                </div>
              </div>
            </div>
          )}

          {loading && (
            <div className="bg-[#EAF4FC] border border-[#DCE7EF] border-l-4 border-l-[#2563B8] p-4 rounded-xl mb-6">
              <div className="flex items-center gap-3">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-[#2563B8] border-t-transparent"></div>
                <p className="text-sm text-[#2563B8] font-semibold">Scanning QR code...</p>
              </div>
            </div>
          )}

          {result && (
            <div className="bg-[#DFF5EE]/70 border border-emerald-200 border-l-4 border-l-[#16A34A] p-5 mb-6 rounded-xl">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-[#16A34A] mt-0.5 shrink-0" />
                <div className="whitespace-pre-line text-[#17324D]">
                  <p className="font-display font-bold text-base text-[#16A34A] mb-1.5">
                    Test Result: Success
                  </p>
                  <p className="text-sm">{result}</p>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 border-l-4 border-l-[#DC2626] p-5 mb-6 rounded-xl">
              <div className="flex items-start gap-3">
                <XCircle className="h-5 w-5 text-[#DC2626] mt-0.5 shrink-0" />
                <div className="whitespace-pre-line text-[#DC2626]">
                  <p className="font-display font-bold text-base mb-1.5">Test Result: Failed</p>
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-[#EAF4FC]/70 border border-[#DCE7EF] rounded-xl p-4">
            <h3 className="font-display font-bold text-sm text-[#17324D] mb-2 flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#2563B8]" />
              <span>How to Use This Tool</span>
            </h3>
            <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-[#64748B]">
              <li>Generate a prescription from the doctor portal</li>
              <li>Download the QR code image</li>
              <li>Upload it here to test if it&apos;s scannable</li>
              <li>If this tool can read it, the pharmacist portal will too</li>
              <li>Check browser console (F12) for detailed logs</li>
            </ol>
          </div>
        </section>

        {/* Hidden scanner element */}
        <div id="test-scanner" style={{ display: 'none' }}></div>

        <section className="ms-card p-6">
          <h2 className="text-lg font-display font-bold text-[#17324D] mb-4">Expected Results</h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-2.5">
              <CheckCircle className="h-5 w-5 text-[#16A34A] mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#16A34A]">Valid QR Code</p>
                <p className="text-xs text-[#64748B]">Shows encrypted data starting with U2FsdGVkX</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <XCircle className="h-5 w-5 text-[#DC2626] mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#DC2626]">Invalid QR Code</p>
                <p className="text-xs text-[#64748B]">NotFoundException - image quality issue or no QR code</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="h-5 w-5 text-[#D97706] mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#D97706]">Test QR Code</p>
                <p className="text-xs text-[#64748B]">Contains INVALID_QR_ - needs regeneration</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
