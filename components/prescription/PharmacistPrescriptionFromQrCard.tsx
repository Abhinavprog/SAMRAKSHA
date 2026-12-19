'use client';

import type { PharmacistFromQRView } from '@/lib/pharmacistPrescriptionView';
import { Stethoscope, User, FileText, Pill, Calendar, ShieldCheck } from 'lucide-react';

function formatDate(s: string) {
  if (!s) return '—';
  try {
    return new Date(s).toLocaleString();
  } catch {
    return s;
  }
}

export function PharmacistPrescriptionFromQrCard({
  title = 'Details read from this QR',
  data,
}: {
  title?: string;
  data: PharmacistFromQRView | null | undefined;
}) {
  if (!data) return null;

  return (
    <div className="mt-5 ms-rx-sheet p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#DCE7EF]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <h4 className="text-base sm:text-lg font-display font-bold tracking-tight text-[#17324D]">
            {title}
          </h4>
        </div>
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#DFF5EE] text-[#16A34A]">
          Digital Rx Payload
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#DCE7EF] bg-[#F5F9FC] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563B8] mb-1.5">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Doctor</span>
          </div>
          <p className="font-bold text-[#17324D]">{data.doctorName || '—'}</p>
          <p className="text-sm text-[#64748B] font-mono mt-0.5">
            NMC: {data.doctorNMC || '—'}
          </p>
        </div>

        <div className="rounded-xl border border-[#DCE7EF] bg-[#F5F9FC] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0891B2] mb-1.5">
            <User className="w-3.5 h-3.5" />
            <span>Patient</span>
          </div>
          <p className="font-bold text-[#17324D]">{data.patientName || '—'}</p>
          {data.patientPhone && (
            <p className="text-sm text-[#64748B] mt-0.5">Phone: {data.patientPhone}</p>
          )}
          <p className="text-sm text-[#64748B] mt-0.5 capitalize">
            {data.patientAge ? `${data.patientAge} yrs` : '—'} · {data.patientGender || '—'}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-[#DCE7EF] bg-[#EAF4FC]/45 p-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563B8] mb-1">
          <FileText className="w-3.5 h-3.5" />
          <span>Diagnosis</span>
        </div>
        <p className="font-semibold text-[#17324D]">{data.diagnosis || '—'}</p>
      </div>

      {data.notes ? (
        <div className="rounded-xl border border-[#DCE7EF] bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-1">Notes</p>
          <p className="text-sm text-[#17324D]">{data.notes}</p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-3 text-sm text-[#64748B] md:grid-cols-2 bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl px-4 py-3">
        <p className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#2563B8] shrink-0" />
          <span>
            <span className="font-semibold text-[#17324D]">Issued: </span>
            {formatDate(data.issuedAt)}
          </span>
        </p>
        <p className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#0891B2] shrink-0" />
          <span>
            <span className="font-semibold text-[#17324D]">Expires: </span>
            {formatDate(data.expiryDate)}
          </span>
        </p>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-2.5">
          <Pill className="w-4 h-4 text-[#2563B8]" />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#17324D]">
            Prescribed Medicines
          </p>
        </div>
        <div className="divide-y divide-[#DCE7EF] rounded-xl border border-[#DCE7EF] bg-white overflow-hidden">
          {data.medicines?.length ? (
            data.medicines.map((m, i) => (
              <div
                key={i}
                className="flex flex-col gap-1.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between hover:bg-[#F5F9FC]/70 transition-colors"
              >
                <div>
                  <p className="font-semibold text-[#17324D]">{m.name}</p>
                  <p className="text-sm text-[#64748B]">{m.dosage}</p>
                </div>
                <div className="text-sm text-[#17324D] sm:text-right">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#EAF4FC] text-[#2563B8] font-medium text-xs mr-2">
                    {m.frequency}
                  </span>
                  <span className="text-[#64748B] font-medium">{m.duration}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-[#64748B] p-4">No medicine rows in payload.</p>
          )}
        </div>
      </div>
    </div>
  );
}
