'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Users,
  FileText,
  Download,
  Search,
  User,
  Phone,
  MapPin,
  Stethoscope,
  Calendar,
  CheckCircle,
  AlertCircle,
  Hash,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  X
} from 'lucide-react';
import { getSpecialtyShortcut } from '@/lib/specialtyShortcuts';
import { PortalHeader } from '@/components/medishield/PortalHeader';

interface PatientUser {
  name: string;
  phone: string;
}

interface PrescriptionMedicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

interface PatientPrescription {
  id: string;
  doctorName: string;
  doctorNMC: string;
  diagnosis: string;
  createdAt: string;
  expiryDate: string;
  encryptedData?: string;
  medicines?: PrescriptionMedicine[];
}

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  nmcRegistrationNumber: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

interface PatientAppointment {
  id: string;
  doctorName: string;
  doctorNMC: string;
  doctorSpecialization: string;
  doctorAddress: string;
  doctorCity: string;
  doctorState: string;
  doctorPincode: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  status: string;
  createdAt: string;
}

interface DoctorVerification {
  isValid: boolean;
  doctor?: {
    name: string;
    specialization: string;
    nmcRegistrationNumber: string;
  };
}

interface SpecialtyPrediction {
  specialty: string;
  confidence: number;
  shortcut?: string;
}

interface SymptomDoctorResponse {
  error?: string;
  message?: string;
  predictions?: SpecialtyPrediction[];
  doctors?: Doctor[];
}

export default function PatientDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<PatientUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [nmcNumber, setNmcNumber] = useState('');
  const [showManualNmcInput, setShowManualNmcInput] = useState(false);
  const [doctorVerification, setDoctorVerification] = useState<DoctorVerification | null>(null);
  const [prescriptions, setPrescriptions] = useState<PatientPrescription[]>([]);

  // Doctor filtering states
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);
  const [filterName, setFilterName] = useState('');
  const [filterSpecialization, setFilterSpecialization] = useState('');
  const [filterCity, setFilterCity] = useState('');
  const [showDoctorList, setShowDoctorList] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalDoctors, setTotalDoctors] = useState(0);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPrevPage, setHasPrevPage] = useState(false);

  // Appointment states
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [appointmentReason, setAppointmentReason] = useState('');
  const [appointments, setAppointments] = useState<PatientAppointment[]>([]);
  const [showAppointments, setShowAppointments] = useState(false);

  // Prescriptions state
  const [showPrescriptions, setShowPrescriptions] = useState(false);

  // Symptom → specialty ML (server-side Naive Bayes) + matching doctors
  const [symptomText, setSymptomText] = useState('');
  const [symptomLoading, setSymptomLoading] = useState(false);
  const [symptomError, setSymptomError] = useState('');
  const [symptomPredictions, setSymptomPredictions] = useState<SpecialtyPrediction[]>([]);
  const [symptomDoctors, setSymptomDoctors] = useState<Doctor[]>([]);
  const [symptomInfoMessage, setSymptomInfoMessage] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/patient/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'patient') {
      router.push('/');
      return;
    }

    setUser(parsedUser);
    loadPrescriptions(parsedUser.phone);
  }, [router]);

  const loadPrescriptions = async (phone: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/patient?phone=${phone}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        console.log('✅ Prescriptions loaded:', data.prescriptions.length, 'items');
        data.prescriptions.forEach((p: PatientPrescription, i: number) => {
          console.log(`  [${i}] ID: ${p.id}, Doctor: ${p.doctorName}, Has QR Data: ${!!p.encryptedData}`);
        });
        setPrescriptions(data.prescriptions);
      }
    } catch {
      console.error('Failed to load prescriptions');
    }
  };

  const loadDoctors = async (page: number = 1) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      setLoading(true);

      const params = new URLSearchParams();
      if (filterName) params.append('name', filterName);
      if (filterSpecialization) params.append('specialization', filterSpecialization);
      if (filterCity) params.append('city', filterCity);
      params.append('page', page.toString());
      params.append('limit', '10');

      const queryString = `?${params.toString()}`;

      const response = await fetch(`/api/patient/doctors${queryString}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setDoctors(data.doctors);
        setFilteredDoctors(data.doctors);
        setCurrentPage(data.pagination.currentPage);
        setTotalPages(data.pagination.totalPages);
        setTotalDoctors(data.pagination.totalDoctors);
        setHasNextPage(data.pagination.hasNextPage);
        setHasPrevPage(data.pagination.hasPrevPage);
      } else {
        console.error('Failed to load doctors', await response.text());
        setDoctors([]);
        setFilteredDoctors([]);
        setCurrentPage(1);
        setTotalPages(1);
        setTotalDoctors(0);
        setHasNextPage(false);
        setHasPrevPage(false);
      }
    } catch (err) {
      console.error('Failed to load doctors', err);
      setDoctors([]);
      setFilteredDoctors([]);
      setCurrentPage(1);
      setTotalPages(1);
      setTotalDoctors(0);
      setHasNextPage(false);
      setHasPrevPage(false);
    } finally {
      setLoading(false);
    }
  };

  const findDoctorsFromSymptoms = async () => {
    const trimmed = symptomText.trim();
    if (!trimmed) {
      setSymptomError('Please describe your symptoms.');
      return;
    }
    setSymptomError('');
    setSymptomInfoMessage('');
    setSymptomLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setSymptomError('Please log in again.');
        return;
      }
      const response = await fetch('/api/patient/symptom-doctors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ symptoms: trimmed }),
      });
      const rawText = await response.text();
      let data: SymptomDoctorResponse | null = null;
      try {
        data = rawText ? JSON.parse(rawText) : null;
      } catch {
        data = null;
      }
      if (!response.ok) {
        const apiError =
          (data && typeof data.error === 'string' && data.error) ||
          (data && typeof data.message === 'string' && data.message) ||
          (rawText && rawText.slice(0, 160)) ||
          `Could not analyze symptoms (HTTP ${response.status}).`;
        setSymptomError(apiError);
        setSymptomPredictions([]);
        setSymptomDoctors([]);
        return;
      }
      setSymptomPredictions((data && data.predictions) ?? []);
      setSymptomDoctors((data && data.doctors) ?? []);
      setSymptomInfoMessage((data && data.message) || '');
    } catch {
      setSymptomError('Something went wrong. Please try again.');
      setSymptomPredictions([]);
      setSymptomDoctors([]);
    } finally {
      setSymptomLoading(false);
    }
  };

  const loadAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch('/api/patient/appointments', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        const sortedAppointments = data.appointments.sort((a: PatientAppointment, b: PatientAppointment) =>
          new Date(b.appointmentDate).getTime() - new Date(a.appointmentDate).getTime()
        );
        setAppointments(sortedAppointments);
      } else {
        console.error('Failed to load appointments', await response.text());
        setAppointments([]);
      }
    } catch (err) {
      console.error('Failed to load appointments', err);
      setAppointments([]);
    }
  };

  const filterDoctors = useCallback(() => {
    if (doctors.length === 0) return;

    let filtered = doctors;

    if (filterName) {
      filtered = filtered.filter(doctor =>
        doctor.name.toLowerCase().includes(filterName.toLowerCase())
      );
    }

    if (filterSpecialization) {
      filtered = filtered.filter(doctor =>
        doctor.specialization.toLowerCase().includes(filterSpecialization.toLowerCase())
      );
    }

    if (filterCity) {
      filtered = filtered.filter(doctor =>
        doctor.city.toLowerCase().includes(filterCity.toLowerCase())
      );
    }

    setFilteredDoctors(filtered);
  }, [doctors, filterName, filterSpecialization, filterCity]);

  const requestAppointment = async () => {
    if (!selectedDoctor || !appointmentDate || !appointmentTime || !appointmentReason) {
      setError('Please fill all appointment details');
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Authentication error. Please log in again.');
        return;
      }

      const response = await fetch('/api/patient/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          doctorId: selectedDoctor.id,
          appointmentDate,
          appointmentTime,
          reason: appointmentReason
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert('Appointment request sent successfully!');
        setShowAppointmentModal(false);
        setAppointmentDate('');
        setAppointmentTime('');
        setAppointmentReason('');
        loadAppointments();
      } else {
        setError(data.error || 'Failed to request appointment');
      }
    } catch {
      setError('Failed to request appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    filterDoctors();
  }, [filterDoctors]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/patient/login');
  };

  const verifyDoctor = async (providedNmc?: string) => {
    const targetNmc = (providedNmc ?? nmcNumber).trim();
    if (!targetNmc) {
      setError('Please enter NMC number');
      return;
    }

    setNmcNumber(targetNmc);
    setError('');
    setLoading(true);
    setDoctorVerification(null);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/patient', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ nmcNumber: targetNmc })
      });

      const data = await response.json();
      setDoctorVerification(data);
    } catch {
      setError('Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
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
        subtitle="Patient Portal"
        badgeTitle={user.name}
        badgeSubtitle="Patient"
        badgeIcon={<Users className="h-4 w-4" />}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Welcome Section */}
        <section className="ms-card p-6 sm:p-7 bg-gradient-to-r from-white via-[#EAF4FC]/45 to-[#DFF5EE]/55">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#DFF5EE] border border-[#DCE7EF] text-[#16A34A] flex items-center justify-center shrink-0">
                <Users className="h-7 w-7" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EAF4FC] text-[#2563B8] text-xs font-semibold mb-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Protected Patient Record</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#17324D]">
                  Welcome, {user.name}
                </h1>
                <p className="text-sm text-[#64748B] mt-0.5">
                  Manage your prescriptions and verify doctors
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-[#DCE7EF] text-sm font-medium text-[#17324D] self-start md:self-center">
              <Phone className="h-4 w-4 text-[#0891B2]" />
              <span className="font-mono">{user.phone}</span>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <button
            type="button"
            className="ms-card-interactive p-5 text-left flex items-center gap-4 cursor-pointer"
            onClick={() => {
              loadDoctors(1);
              setShowDoctorList(true);
            }}
          >
            <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center shrink-0">
              <Search className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-[#17324D]">Find Doctors</h3>
              <p className="text-sm text-[#64748B]">Search by name, specialization</p>
            </div>
          </button>

          <button
            type="button"
            className="ms-card-interactive p-5 text-left flex items-center gap-4 cursor-pointer"
            onClick={() => {
              loadAppointments();
              setShowAppointments(true);
            }}
          >
            <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] text-[#0891B2] flex items-center justify-center shrink-0">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-[#17324D]">My Appointments</h3>
              <p className="text-sm text-[#64748B]">View and manage appointments</p>
            </div>
          </button>

          <button
            type="button"
            className="ms-card-interactive p-5 text-left flex items-center gap-4 cursor-pointer"
            onClick={() => {
              loadPrescriptions(user.phone);
              setShowPrescriptions(true);
            }}
          >
            <div className="w-12 h-12 rounded-xl bg-[#DFF5EE] text-[#16A34A] flex items-center justify-center shrink-0">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-[#17324D]">My Prescriptions</h3>
              <p className="text-sm text-[#64748B]">View all prescriptions</p>
            </div>
          </button>
        </section>

        {/* Symptom-based doctor finder (ML) */}
        <section className="ms-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center shrink-0">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-display font-bold text-[#17324D]">
                Find doctors from your symptoms
              </h2>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                Your symptoms
              </label>
              <textarea
                rows={4}
                className="ms-input w-full px-4 py-3 text-sm"
                placeholder="e.g. chest tightness and shortness of breath when walking uphill"
                value={symptomText}
                onChange={(e) => setSymptomText(e.target.value)}
              />
            </div>

            {symptomError && (
              <div className="bg-red-50 border border-red-200 text-[#DC2626] px-4 py-3 rounded-xl flex items-center gap-2 text-sm">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{symptomError}</span>
              </div>
            )}

            <button
              type="button"
              onClick={findDoctorsFromSymptoms}
              disabled={symptomLoading}
              className="ms-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm disabled:opacity-50"
            >
              {symptomLoading ? (
                <>
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  <span>Analyzing…</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Find matching doctors</span>
                </>
              )}
            </button>

            {symptomPredictions.length > 0 && (
              <div className="rounded-xl border border-[#DCE7EF] bg-[#EAF4FC]/60 p-4">
                <p className="text-sm font-semibold text-[#17324D] mb-2.5">
                  Predicted specialties (model confidence)
                </p>
                <ul className="space-y-2">
                  {symptomPredictions.map((p, idx) => {
                    const short =
                      p.shortcut && p.shortcut.trim() !== ''
                        ? p.shortcut.trim()
                        : getSpecialtyShortcut(p.specialty);
                    return (
                      <li
                        key={`${p.specialty}-${idx}`}
                        className="flex items-center justify-between gap-3 text-sm bg-white border border-[#DCE7EF] rounded-lg px-3.5 py-2"
                      >
                        <span className="font-medium text-[#17324D]">
                          {p.specialty}
                          {short !== p.specialty && (
                            <span className="text-[#64748B] font-normal"> ({short})</span>
                          )}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#EAF4FC] text-[#2563B8] font-semibold text-xs tabular-nums">
                          {p.confidence}%
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {symptomInfoMessage && (
              <p className="text-sm text-[#D97706] bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                {symptomInfoMessage}
              </p>
            )}

            {symptomDoctors.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-base font-display font-bold text-[#17324D] flex items-center gap-2">
                  <Stethoscope className="h-4 w-4 text-[#2563B8]" />
                  <span>Matching verified doctors</span>
                </h3>
                {symptomDoctors.map((doctor) => (
                  <div
                    key={doctor.id}
                    className="border border-[#DCE7EF] bg-[#F5F9FC]/60 rounded-xl p-4 hover:bg-white transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                      <div>
                        <h4 className="font-display font-bold text-[#17324D]">{doctor.name}</h4>
                        <p className="text-xs font-mono text-[#64748B] mt-0.5">
                          NMC: {doctor.nmcRegistrationNumber}
                        </p>
                        <p className="text-sm font-medium text-[#0891B2] mt-1">{doctor.specialization}</p>
                        <p className="text-sm text-[#64748B] mt-1">Phone: {doctor.phone}</p>
                        <p className="text-xs text-[#64748B] mt-1">
                          {doctor.address}, {doctor.city}, {doctor.state} - {doctor.pincode}
                        </p>
                      </div>
                      <div className="flex flex-row gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setShowManualNmcInput(true);
                            setNmcNumber('');
                            setDoctorVerification(null);
                            setTimeout(() => {
                              const el = document.getElementById('doctor-verification');
                              el?.scrollIntoView({ behavior: 'smooth' });
                            }, 100);
                          }}
                          className="ms-btn-secondary px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
                        >
                          <User className="w-3.5 h-3.5 text-[#2563B8]" />
                          <span>Verify</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedDoctor(doctor);
                            setShowAppointmentModal(true);
                          }}
                          className="ms-btn-primary px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Book</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Prescriptions Section */}
        {showPrescriptions && (
          <section className="ms-card p-6 animate-fadeIn">
            <div className="flex justify-between items-center mb-5 pb-3 border-b border-[#DCE7EF]">
              <h2 className="text-lg font-display font-bold text-[#17324D] flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#16A34A]" />
                <span>My Prescriptions</span>
              </h2>
              <button
                onClick={() => setShowPrescriptions(false)}
                className="text-xs font-semibold text-[#64748B] hover:text-[#17324D] px-2.5 py-1 rounded-lg hover:bg-[#F5F9FC]"
              >
                Close
              </button>
            </div>

            <div className="space-y-4">
              {prescriptions.length > 0 ? (
                prescriptions.map((prescription) => (
                  <div key={prescription.id} className="ms-rx-sheet p-5">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display font-bold text-[#17324D] text-base">
                            {prescription.doctorName}
                          </h3>
                          <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-[#EAF4FC] text-[#2563B8]">
                            NMC: {prescription.doctorNMC}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#0891B2] mt-1.5">
                          {prescription.diagnosis}
                        </p>
                        <p className="text-xs text-[#64748B] mt-1">
                          Issued: {new Date(prescription.createdAt).toLocaleDateString()}
                        </p>

                        <div className="mt-4 bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl p-3.5">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                            Medications
                          </h4>
                          <ul className="space-y-1.5">
                            {prescription.medicines &&
                              prescription.medicines.map((med, index) => (
                                <li key={index} className="text-sm text-[#17324D] flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563B8] shrink-0" />
                                  <span>
                                    <strong className="font-semibold">{med.name}</strong> — {med.dosage},{' '}
                                    {med.frequency} for {med.duration}
                                  </span>
                                </li>
                              ))}
                          </ul>
                        </div>
                      </div>

                      <div className="sm:text-right shrink-0 flex flex-row sm:flex-col items-center sm:items-end gap-3">
                        <button
                          onClick={async () => {
                            try {
                              const token = localStorage.getItem('token');
                              if (!token) {
                                alert('Authentication error. Please log in again.');
                                return;
                              }

                              console.log('📋 Prescription object:', prescription);
                              console.log('🆔 Prescription ID being used:', prescription.id);
                              console.log('Prescription ID type:', typeof prescription.id);
                              console.log('Prescription ID length:', prescription.id?.length);
                              console.log('Downloading QR for prescription:', prescription.id);
                              console.log('Full URL will be:', `/api/patient/download-qr/${prescription.id}`);

                              const response = await fetch(`/api/patient/download-qr/${prescription.id}`, {
                                headers: {
                                  'Authorization': `Bearer ${token}`
                                }
                              });

                              if (response.ok) {
                                const data = await response.json();
                                console.log('QR code generated successfully');
                                const link = document.createElement('a');
                                link.href = data.prescription.qrCode;
                                link.download = `prescription-${prescription.id}.png`;
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                              } else {
                                const errorData = await response.json();
                                console.error('Download failed:', errorData.error);
                                alert(`Failed to download QR code: ${errorData.error || 'Prescription not found'}`);
                              }
                            } catch (err) {
                              console.error('Download error:', err);
                              alert('Failed to download QR code. Please try again.');
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#DFF5EE] text-[#16A34A] hover:bg-emerald-200/70 transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download QR</span>
                        </button>
                        <p className="text-xs text-[#64748B]">
                          Valid until: {new Date(prescription.expiryDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 bg-[#F5F9FC] rounded-xl border border-[#DCE7EF]">
                  <FileText className="h-10 w-10 text-[#64748B]/45 mx-auto mb-3" />
                  <p className="text-sm font-medium text-[#17324D]">No prescriptions found</p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Your prescriptions from doctors will appear here
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Appointments Section */}
        {showAppointments && (
          <section className="ms-card p-6 animate-fadeIn">
            <div className="flex justify-between items-center mb-5 pb-3 border-b border-[#DCE7EF]">
              <h2 className="text-lg font-display font-bold text-[#17324D] flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#2563B8]" />
                <span>My Appointments</span>
              </h2>
              <button
                onClick={() => setShowAppointments(false)}
                className="text-xs font-semibold text-[#64748B] hover:text-[#17324D] px-2.5 py-1 rounded-lg hover:bg-[#F5F9FC]"
              >
                Close
              </button>
            </div>

            <div className="space-y-3">
              {appointments.length > 0 ? (
                appointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="border border-[#DCE7EF] bg-[#F5F9FC]/60 rounded-xl p-4 hover:bg-white transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                      <div>
                        <h3 className="font-display font-bold text-[#17324D]">{appointment.doctorName}</h3>
                        <p className="text-xs font-mono text-[#64748B]">NMC: {appointment.doctorNMC}</p>
                        <p className="text-sm font-medium text-[#0891B2] mt-1">
                          {appointment.doctorSpecialization}
                        </p>
                        <p className="text-xs text-[#64748B] mt-1">
                          {appointment.doctorAddress}, {appointment.doctorCity}, {appointment.doctorState} -{' '}
                          {appointment.doctorPincode}
                        </p>
                        <p className="text-sm text-[#17324D] font-medium mt-2">
                          {new Date(appointment.appointmentDate).toLocaleDateString()} at{' '}
                          {appointment.appointmentTime}
                        </p>
                        <p className="text-xs text-[#64748B] mt-1">Reason: {appointment.reason}</p>
                      </div>
                      <div className="sm:text-right shrink-0">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            appointment.status === 'pending'
                              ? 'bg-amber-50 text-[#D97706] border border-amber-200'
                              : appointment.status === 'approved'
                                ? 'bg-[#DFF5EE] text-[#16A34A]'
                                : appointment.status === 'rejected'
                                  ? 'bg-red-50 text-[#DC2626] border border-red-200'
                                  : 'bg-[#EAF4FC] text-[#2563B8]'
                          }`}
                        >
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </span>
                        <p className="text-xs text-[#64748B] mt-2">
                          Requested: {new Date(appointment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 bg-[#F5F9FC] rounded-xl border border-[#DCE7EF]">
                  <User className="h-10 w-10 text-[#64748B]/45 mx-auto mb-3" />
                  <p className="text-sm font-medium text-[#17324D]">No appointments found</p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Request an appointment with a doctor to see it here
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Doctor List Section */}
        {showDoctorList && (
          <section className="ms-card p-6 animate-fadeIn">
            <div className="flex justify-between items-center mb-5 pb-3 border-b border-[#DCE7EF]">
              <h2 className="text-lg font-display font-bold text-[#17324D] flex items-center gap-2">
                <Stethoscope className="h-5 w-5 text-[#2563B8]" />
                <span>Find Doctors</span>
              </h2>
              <button
                onClick={() => setShowDoctorList(false)}
                className="text-xs font-semibold text-[#64748B] hover:text-[#17324D] px-2.5 py-1 rounded-lg hover:bg-[#F5F9FC]"
              >
                Close
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                loadDoctors(1);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-semibold text-[#17324D] mb-1.5">
                    Doctor Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <User className="h-4 w-4 text-[#64748B]" />
                    </div>
                    <input
                      type="text"
                      className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                      placeholder="Search by name"
                      value={filterName}
                      onChange={(e) => setFilterName(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#17324D] mb-1.5">
                    Specialization
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Stethoscope className="h-4 w-4 text-[#64748B]" />
                    </div>
                    <input
                      type="text"
                      className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                      placeholder="Search by specialization"
                      value={filterSpecialization}
                      onChange={(e) => setFilterSpecialization(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#17324D] mb-1.5">
                    City
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <MapPin className="h-4 w-4 text-[#64748B]" />
                    </div>
                    <input
                      type="text"
                      className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                      placeholder="Search by city"
                      value={filterCity}
                      onChange={(e) => setFilterCity(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end mb-6">
                <button
                  type="submit"
                  className="ms-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
                >
                  <Search className="h-4 w-4" />
                  <span>Search Doctors</span>
                </button>
              </div>
            </form>

            <div className="space-y-3">
              {filteredDoctors.length > 0 ? (
                <>
                  {filteredDoctors.map((doctor) => (
                    <div
                      key={doctor.id}
                      className="border border-[#DCE7EF] bg-[#F5F9FC]/60 rounded-xl p-4 hover:bg-white transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                        <div>
                          <h3 className="font-display font-bold text-[#17324D]">{doctor.name}</h3>
                          <p className="text-xs font-mono text-[#64748B]">
                            NMC: {doctor.nmcRegistrationNumber}
                          </p>
                          <p className="text-sm font-medium text-[#0891B2] mt-1">{doctor.specialization}</p>
                          <p className="text-sm text-[#64748B] mt-1">Phone: {doctor.phone}</p>
                          <p className="text-xs text-[#64748B] mt-1">
                            {doctor.address}, {doctor.city}, {doctor.state} - {doctor.pincode}
                          </p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button
                            onClick={() => {
                              setShowManualNmcInput(true);
                              setNmcNumber('');
                              setDoctorVerification(null);
                              setShowDoctorList(false);
                              setTimeout(() => {
                                const element = document.getElementById('doctor-verification');
                                if (element) {
                                  element.scrollIntoView({ behavior: 'smooth' });
                                }
                              }, 100);
                            }}
                            className="ms-btn-secondary px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
                          >
                            <User className="w-3.5 h-3.5 text-[#2563B8]" />
                            <span>Verify</span>
                          </button>
                          <button
                            onClick={() => {
                              setSelectedDoctor(doctor);
                              setShowAppointmentModal(true);
                            }}
                            className="ms-btn-primary px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Book</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Pagination Controls */}
                  <div className="flex flex-wrap justify-between items-center gap-3 mt-6 pt-4 border-t border-[#DCE7EF]">
                    <div className="text-xs font-medium text-[#64748B]">
                      Showing {filteredDoctors.length} of {totalDoctors} doctors
                    </div>
                    {totalPages > 1 ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => loadDoctors(currentPage - 1)}
                          disabled={!hasPrevPage}
                          className={`inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
                            hasPrevPage
                              ? 'bg-[#EAF4FC] text-[#2563B8] hover:bg-blue-100'
                              : 'bg-[#F5F9FC] text-[#64748B]/50 cursor-not-allowed'
                          }`}
                        >
                          <ChevronLeft className="h-4 w-4 mr-1" />
                          Previous
                        </button>

                        <span className="text-xs font-medium text-[#64748B] px-2">
                          Page {currentPage} of {totalPages}
                        </span>

                        <button
                          onClick={() => loadDoctors(currentPage + 1)}
                          disabled={!hasNextPage}
                          className={`inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
                            hasNextPage
                              ? 'bg-[#EAF4FC] text-[#2563B8] hover:bg-blue-100'
                              : 'bg-[#F5F9FC] text-[#64748B]/50 cursor-not-allowed'
                          }`}
                        >
                          Next
                          <ChevronRight className="h-4 w-4 ml-1" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs font-medium text-[#64748B]">
                        Page {currentPage} of {totalPages}
                      </span>
                    )}
                  </div>
                </>
              ) : (
                <div className="text-center py-10 bg-[#F5F9FC] rounded-xl border border-[#DCE7EF]">
                  <Stethoscope className="h-10 w-10 text-[#64748B]/45 mx-auto mb-3" />
                  <p className="text-sm font-medium text-[#17324D]">No doctors available</p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Please try again later or adjust your search filters
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Appointment Modal */}
        {showAppointmentModal && (
          <div className="fixed inset-0 bg-[#17324D]/45 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
            <div className="ms-card w-full max-w-md overflow-hidden animate-fadeIn">
              <div className="px-6 py-4 bg-[#EAF4FC]/70 border-b border-[#DCE7EF] flex justify-between items-center">
                <h3 className="text-base font-display font-bold text-[#17324D]">Request Appointment</h3>
                <button
                  onClick={() => setShowAppointmentModal(false)}
                  className="text-[#64748B] hover:text-[#17324D] p-1 rounded-lg hover:bg-white transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                {selectedDoctor && (
                  <div className="bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl p-4 mb-4">
                    <h4 className="font-display font-bold text-[#17324D]">{selectedDoctor.name}</h4>
                    <p className="text-sm text-[#0891B2] font-medium">{selectedDoctor.specialization}</p>
                    <p className="text-xs font-mono text-[#64748B] mt-0.5">
                      NMC: {selectedDoctor.nmcRegistrationNumber}
                    </p>
                  </div>
                )}

                {error && (
                  <div className="bg-red-50 border border-red-200 text-[#DC2626] px-4 py-3 rounded-xl mb-4 text-sm">
                    {error}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                      Appointment Date
                    </label>
                    <input
                      type="date"
                      className="ms-input w-full px-3.5 py-2.5 text-sm"
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                      Appointment Time
                    </label>
                    <input
                      type="time"
                      className="ms-input w-full px-3.5 py-2.5 text-sm"
                      value={appointmentTime}
                      onChange={(e) => setAppointmentTime(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                      Reason for Appointment
                    </label>
                    <textarea
                      rows={3}
                      className="ms-input w-full px-3.5 py-2.5 text-sm"
                      placeholder="Briefly describe the reason for your appointment"
                      value={appointmentReason}
                      onChange={(e) => setAppointmentReason(e.target.value)}
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      onClick={() => setShowAppointmentModal(false)}
                      className="ms-btn-secondary px-4 py-2 text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={requestAppointment}
                      disabled={loading}
                      className="ms-btn-primary px-4 py-2 text-sm disabled:opacity-50"
                    >
                      {loading ? 'Requesting...' : 'Request Appointment'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Doctor Verification Section */}
        <section className="ms-card p-6">
          <h2
            className="text-lg font-display font-bold text-[#17324D] mb-5 flex items-center gap-2"
            id="doctor-verification"
          >
            <ShieldCheck className="h-5 w-5 text-[#2563B8]" />
            <span>Verify Doctor</span>
          </h2>

          <div className="max-w-lg space-y-4">
            <div className="bg-[#EAF4FC] border border-[#DCE7EF] rounded-xl p-4">
              <p className="text-sm text-[#17324D]">
                Verify only from registered doctors. You can search doctors first, then verify with one click.
              </p>
              <button
                type="button"
                onClick={() => {
                  loadDoctors(1);
                  setShowDoctorList(true);
                }}
                className="ms-btn-primary mt-3 inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm"
              >
                <Search className="h-4 w-4" />
                <span>Search Doctors to Verify</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowManualNmcInput((prev) => !prev)}
              className="text-sm text-[#2563B8] hover:text-[#1D4FA0] font-semibold"
            >
              {showManualNmcInput ? 'Hide manual NMC entry' : 'Enter NMC manually'}
            </button>

            {showManualNmcInput && (
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Hash className="h-4 w-4 text-[#64748B]" />
                  </div>
                  <input
                    type="text"
                    autoComplete="off"
                    className="ms-input w-full pl-10 pr-4 py-2.5 text-sm font-mono"
                    placeholder="Patient should enter doctor NMC number"
                    value={nmcNumber}
                    onChange={(e) => setNmcNumber(e.target.value)}
                  />
                </div>
                <button
                  onClick={() => verifyDoctor()}
                  disabled={loading}
                  className="ms-btn-primary px-5 py-2.5 text-sm disabled:opacity-50 inline-flex items-center"
                >
                  {loading ? (
                    <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  ) : (
                    'Verify'
                  )}
                </button>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-[#DC2626] px-4 py-3 rounded-xl flex items-center gap-2 text-sm">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {doctorVerification && (
              <div
                className={`border rounded-xl p-4 ${
                  doctorVerification.isValid
                    ? 'bg-[#DFF5EE] border-emerald-200'
                    : 'bg-red-50 border-red-200'
                }`}
              >
                {doctorVerification.isValid ? (
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#16A34A]" />
                    <span className="text-[#16A34A] font-semibold text-sm">Valid Doctor</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-[#DC2626]" />
                    <span className="text-[#DC2626] font-semibold text-sm">Invalid Doctor</span>
                  </div>
                )}
                {doctorVerification.doctor && (
                  <div className="mt-3 text-sm text-[#17324D] space-y-1 bg-white/80 rounded-lg p-3 border border-[#DCE7EF]">
                    <p>
                      <span className="font-semibold">Name:</span> {doctorVerification.doctor.name}
                    </p>
                    <p>
                      <span className="font-semibold">Specialization:</span>{' '}
                      {doctorVerification.doctor.specialization}
                    </p>
                    <p className="font-mono text-xs">
                      <span className="font-sans font-semibold text-sm">NMC:</span>{' '}
                      {doctorVerification.doctor.nmcRegistrationNumber}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
