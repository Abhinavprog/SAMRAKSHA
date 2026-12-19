import { Suspense } from 'react';
import QRCodeViewerClient from './QRCodeViewerClient';

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center ms-bg-canvas">
          <div className="text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-2 border-[#2563B8] border-t-transparent mx-auto"></div>
            <p className="mt-3 text-sm font-medium text-[#64748B]">Loading QR Viewer...</p>
          </div>
        </div>
      }
    >
      <QRCodeViewerClient />
    </Suspense>
  );
}
