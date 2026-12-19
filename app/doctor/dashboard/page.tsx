'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Stethoscope,
  Plus,
  FileText,
  User,
  Phone,
  Calendar,
  Heart,
  Pill,
  Download,
  CheckCircle,
  AlertCircle,
  MapPin,
  Home,
  Hash,
  Eye,
  Trash2
} from 'lucide-react';
import Image from 'next/image';
import { PortalHeader } from '@/components/medishield/PortalHeader';

interface DoctorUser {
  name: string;
  nmcNumber: string;
  specialization: string;
}

interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  appointmentDate: string;
  appointmentTime: string;
  doctorAddress: string;
  doctorCity: string;
  doctorState: string;
  doctorPincode: string;
  reason: string;
  status: string;
}

interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

interface Prescription {
  id: string;
  patientName: string;
  diagnosis: string;
  createdAt: Date;
  isUsed: boolean;
  expiryDate?: string | Date;
}

export default function DoctorDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<DoctorUser | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [qrCode, setQrCode] = useState('');
  const [encryptedData, setEncryptedData] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [medicines, setMedicines] = useState<Medicine[]>([{ name: '', dosage: '', frequency: '', duration: '' }]);
  const [formData, setFormData] = useState({
    patientName: '',
    patientPhone: '',
    patientAge: '',
    patientGender: 'male',
    diagnosis: '',
    notes: '',
    validityDays: '7'
  });
  const [stats, setStats] = useState({
    totalPrescriptions: 0,
    verifiedToday: 0,
    patientsServed: 0
  });
  const [recentPrescriptions, setRecentPrescriptions] = useState<Prescription[]>([]);

  // Appointment states
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [showAppointments, setShowAppointments] = useState(false);

  // Profile states
  const [showProfile, setShowProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    city: '',
    state: '',
    address: '',
    pincode: ''
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/doctor/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'doctor') {
      router.push('/');
      return;
    }

    setUser(parsedUser);
    fetchStats();
    fetchRecentPrescriptions(token!);
    loadAppointments();
    loadProfile();
  }, [router]);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch('/api/doctor/stats', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  };

  const fetchRecentPrescriptions = async (token: string) => {
    try {
      const response = await fetch('/api/doctor/prescriptions', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setRecentPrescriptions(data.prescriptions || []);
      }
    } catch (err) {
      console.error('Failed to fetch prescriptions:', err);
    }
  };

  const loadAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch('/api/doctor/appointments', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setAppointments(data.appointments);
      }
    } catch {
      console.error('Failed to load appointments');
    }
  };

  const loadProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch('/api/doctor/profile', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setProfileData({
          city: data.doctor.city || '',
          state: data.doctor.state || '',
          address: data.doctor.address || '',
          pincode: data.doctor.pincode || ''
        });
      }
    } catch {
      console.error('Failed to load profile');
    }
  };

  const updateProfile = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Authentication error. Please log in again.');
        return;
      }

      const response = await fetch('/api/doctor/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(profileData)
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Profile updated successfully!');
        const userData = localStorage.getItem('user');
        if (userData) {
          const parsedUser = JSON.parse(userData);
          parsedUser.city = profileData.city;
          parsedUser.state = profileData.state;
          localStorage.setItem('user', JSON.stringify(parsedUser));
        }
        setTimeout(() => {
          setSuccess('');
        }, 3000);
      } else {
        setError(data.error || 'Failed to update profile');
      }
    } catch {
      setError('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateAppointmentStatus = async (appointmentId: string, status: 'approved' | 'rejected' | 'completed') => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Authentication error. Please log in again.');
        return;
      }

      const response = await fetch('/api/doctor/appointments', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          appointmentId,
          status
        })
      });

      const data = await response.json();

      if (response.ok) {
        setAppointments(prev => prev.map(app =>
          app.id === appointmentId ? { ...app, status } : app
        ));
        alert(`Appointment ${status} successfully!`);
      } else {
        setError(data.error || `Failed to ${status} appointment`);
      }
    } catch {
      setError(`Failed to ${status} appointment. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/doctor/login');
  };

  const addMedicine = () => {
    setMedicines([...medicines, { name: '', dosage: '', frequency: '', duration: '' }]);
  };

  const removeMedicine = (index: number) => {
    if (medicines.length > 1) {
      setMedicines(medicines.filter((_, i) => i !== index));
    }
  };

  const updateMedicine = (index: number, field: keyof Medicine, value: string) => {
    const updated = [...medicines];
    updated[index][field] = value;
    setMedicines(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (!formData.patientName.trim()) {
      setError('Patient name is required');
      setLoading(false);
      return;
    }

    if (!formData.patientPhone.trim()) {
      setError('Patient phone number is required');
      setLoading(false);
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(formData.patientPhone.replace(/\D/g, ''))) {
      setError('Invalid phone number format. Please enter a valid 10-digit Indian mobile number.');
      setLoading(false);
      return;
    }

    if (!formData.patientAge.trim()) {
      setError('Patient age is required');
      setLoading(false);
      return;
    }

    const age = parseInt(formData.patientAge);
    if (isNaN(age) || age < 1 || age > 120) {
      setError('Invalid age. Please enter a valid age between 1 and 120 years.');
      setLoading(false);
      return;
    }

    const validMedicines = [];
    for (const medicine of medicines) {
      if (!medicine.name || !medicine.dosage || !medicine.frequency || !medicine.duration) {
        setError('Please fill in all fields for each medicine');
        setLoading(false);
        return;
      }

      const medicineNameRegex = /^[a-zA-Z0-9\s\-\(\)\.]+$/;
      if (!medicineNameRegex.test(medicine.name)) {
        setError('Invalid medicine name. Only letters, numbers, spaces, hyphens, parentheses, and periods are allowed.');
        setLoading(false);
        return;
      }

      const dosageRegex = /^[0-9\s\+\-\*\/\(\)\.a-zA-Z]+$/;
      if (!dosageRegex.test(medicine.dosage)) {
        setError('Invalid dosage format. Only numbers, operators, and letters are allowed.');
        setLoading(false);
        return;
      }

      const frequencyRegex = /^[a-zA-Z0-9\s\-\,\(\)\.\/]+$/;
      if (!frequencyRegex.test(medicine.frequency)) {
        setError('Invalid frequency format. Only letters, numbers, spaces, commas, hyphens, and slashes are allowed.');
        setLoading(false);
        return;
      }

      const durationRegex = /^[a-zA-Z0-9\s\-\,\(\)\.\/]+$/;
      if (!durationRegex.test(medicine.duration)) {
        setError('Invalid duration format. Only letters, numbers, spaces, commas, hyphens, and slashes are allowed.');
        setLoading(false);
        return;
      }

      validMedicines.push(medicine);
    }

    if (validMedicines.length === 0) {
      setError('Please add at least one medicine');
      setLoading(false);
      return;
    }

    const diagnosisRegex = /^[a-zA-Z0-9\s\-\,\.\(\)\[\]\:\;\/\']+$/;
    if (!diagnosisRegex.test(formData.diagnosis)) {
      setError('Invalid diagnosis format. Only letters, numbers, spaces, and common punctuation are allowed.');
      setLoading(false);
      return;
    }

    const patientNameRegex = /^[a-zA-Z\s\-\']{2,50}$/;
    if (!patientNameRegex.test(formData.patientName)) {
      setError('Invalid patient name. Only letters, spaces, hyphens, and apostrophes are allowed.');
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Authentication error. Please log in again.');
        setLoading(false);
        return;
      }

      const response = await fetch('/api/prescription/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          patientAge: parseInt(formData.patientAge),
          validityDays: parseInt(formData.validityDays),
          medicines: validMedicines
        })
      });

      const data = await response.json();

      if (response.ok) {
        setQrCode(data.prescription.qrCode);
        setEncryptedData(data.prescription.encryptedData);
        setSuccess('Prescription generated successfully!');
        setFormData({
          patientName: '',
          patientPhone: '',
          patientAge: '',
          patientGender: 'male',
          diagnosis: '',
          notes: '',
          validityDays: '7'
        });
        setMedicines([{ name: '', dosage: '', frequency: '', duration: '' }]);

        setTimeout(() => {
          fetchStats();
          const token = localStorage.getItem('token');
          if (token) {
            fetchRecentPrescriptions(token);
          }
        }, 1000);
      } else {
        setError(data.error || 'Failed to generate prescription');
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const downloadQR = () => {
    const link = document.createElement('a');
    link.href = qrCode;
    link.download = `prescription-${formData.patientName || 'patient'}.png`;
    link.click();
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
        subtitle="Doctor Workspace"
        badgeTitle={`Dr. ${user.name}`}
        badgeSubtitle={`NMC: ${user.nmcNumber}`}
        badgeIcon={<Stethoscope className="h-4 w-4" />}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Welcome Banner */}
        <section className="ms-card p-6 sm:p-7 bg-gradient-to-r from-white via-white to-[#EAF4FC]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#EAF4FC] border border-[#DCE7EF] text-[#2563B8] flex items-center justify-center shrink-0">
                <Stethoscope className="h-7 w-7" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DFF5EE] text-[#16A34A] text-xs font-semibold mb-1.5">
                  <CheckCircle className="h-3.5 w-3.5" />
                  <span>NMC Verified Practitioner</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#17324D]">
                  Welcome, Dr. {user.name}
                </h1>
                <p className="text-sm text-[#64748B] mt-0.5">
                  Specialization: <span className="font-medium text-[#17324D]">{user.specialization}</span>
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-[#DCE7EF] text-sm font-medium text-[#17324D] self-start md:self-center">
              <Calendar className="h-4 w-4 text-[#2563B8]" />
              <span>
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="ms-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center shrink-0">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Total Prescriptions
              </p>
              <p className="text-2xl font-display font-bold text-[#17324D] tabular-nums mt-0.5">
                {stats.totalPrescriptions}
              </p>
            </div>
          </div>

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
            </div>
          </div>

          <div className="ms-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#EAF4FC] text-[#0891B2] flex items-center justify-center shrink-0">
              <User className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Patients Served
              </p>
              <p className="text-2xl font-display font-bold text-[#17324D] tabular-nums mt-0.5">
                {stats.patientsServed}
              </p>
            </div>
          </div>
        </section>

        {/* Action Bar */}
        <section className="flex flex-wrap gap-3">
          <button
            onClick={() => setShowForm(!showForm)}
            className="ms-btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm"
          >
            <Plus className="h-4 w-4" />
            <span>{showForm ? 'Hide Prescription Form' : 'Generate New Prescription'}</span>
          </button>

          <button
            onClick={() => {
              loadAppointments();
              setShowAppointments(!showAppointments);
              setShowProfile(false);
            }}
            className="ms-btn-secondary inline-flex items-center gap-2 px-5 py-3 text-sm"
          >
            <Calendar className="h-4 w-4 text-[#2563B8]" />
            <span>{showAppointments ? 'Hide Appointments' : 'Manage Appointments'}</span>
          </button>

          <button
            onClick={() => {
              loadProfile();
              setShowProfile(!showProfile);
              setShowAppointments(false);
            }}
            className="ms-btn-secondary inline-flex items-center gap-2 px-5 py-3 text-sm"
          >
            <MapPin className="h-4 w-4 text-[#0891B2]" />
            <span>{showProfile ? 'Hide Profile' : 'Update Location'}</span>
          </button>
        </section>

        {/* Profile Section */}
        {showProfile && (
          <section className="ms-card p-6 animate-fadeIn">
            <h3 className="text-lg font-display font-bold text-[#17324D] mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#2563B8]" />
              <span>Update Location Information</span>
            </h3>

            {error && (
              <div className="bg-red-50 border border-red-200 text-[#DC2626] px-4 py-3 rounded-xl mb-5 flex items-center gap-2 text-sm">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="bg-[#DFF5EE] border border-emerald-200 text-[#16A34A] px-4 py-3 rounded-xl mb-5 flex items-center gap-2 text-sm font-medium">
                <CheckCircle className="h-4 w-4 shrink-0" />
                <span>{success}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#17324D] mb-1.5">City *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <MapPin className="h-4 w-4 text-[#64748B]" />
                  </div>
                  <input
                    type="text"
                    required
                    className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                    placeholder="e.g., Mumbai"
                    value={profileData.city}
                    onChange={(e) => setProfileData({ ...profileData, city: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#17324D] mb-1.5">State *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <MapPin className="h-4 w-4 text-[#64748B]" />
                  </div>
                  <input
                    type="text"
                    required
                    className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                    placeholder="e.g., Maharashtra"
                    value={profileData.state}
                    onChange={(e) => setProfileData({ ...profileData, state: e.target.value })}
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-[#17324D] mb-1.5">Full Address *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Home className="h-4 w-4 text-[#64748B]" />
                  </div>
                  <input
                    type="text"
                    required
                    className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                    placeholder="e.g., 123 Main Street, Sector 5"
                    value={profileData.address}
                    onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#17324D] mb-1.5">Pincode *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Hash className="h-4 w-4 text-[#64748B]" />
                  </div>
                  <input
                    type="text"
                    required
                    className="ms-input w-full pl-10 pr-4 py-2.5 text-sm font-mono"
                    placeholder="e.g., 400001"
                    value={profileData.pincode}
                    onChange={(e) => setProfileData({ ...profileData, pincode: e.target.value.replace(/\D/g, '') })}
                    maxLength={6}
                  />
                </div>
              </div>
            </div>

            <div className="mt-5">
              <button
                onClick={updateProfile}
                disabled={loading}
                className="ms-btn-primary w-full md:w-auto px-6 py-2.5 text-sm disabled:opacity-50"
              >
                {loading ? 'Updating...' : 'Update Location'}
              </button>
            </div>
          </section>
        )}

        {/* Appointments Section */}
        {showAppointments && (
          <section className="ms-card p-6 animate-fadeIn">
            <h3 className="text-lg font-display font-bold text-[#17324D] mb-4 flex items-center gap-2">
              <User className="h-5 w-5 text-[#2563B8]" />
              <span>Patient Appointments</span>
            </h3>

            {appointments.length > 0 ? (
              <div className="overflow-x-auto rounded-xl border border-[#DCE7EF]">
                <table className="min-w-full divide-y divide-[#DCE7EF] text-sm">
                  <thead className="bg-[#F5F9FC]">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">Patient</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">Schedule &amp; Clinic</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">Reason</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">Status</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#64748B]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-[#DCE7EF]">
                    {appointments.map((appointment) => (
                      <tr key={appointment.id} className="hover:bg-[#F5F9FC]/60 transition-colors">
                        <td className="px-4 py-3.5 align-top">
                          <p className="font-semibold text-[#17324D]">{appointment.patientName}</p>
                          <p className="text-xs text-[#64748B] mt-0.5">Phone: {appointment.patientPhone}</p>
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <p className="font-medium text-[#17324D]">
                            {new Date(appointment.appointmentDate).toLocaleDateString()} at {appointment.appointmentTime}
                          </p>
                          <p className="text-xs text-[#64748B] mt-0.5">
                            {appointment.doctorAddress}, {appointment.doctorCity}, {appointment.doctorState} - {appointment.doctorPincode}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 align-top text-[#64748B] max-w-xs">
                          {appointment.reason}
                        </td>
                        <td className="px-4 py-3.5 align-top">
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
                        </td>
                        <td className="px-4 py-3.5 align-top text-right whitespace-nowrap">
                          {appointment.status === 'pending' && (
                            <div className="inline-flex gap-2">
                              <button
                                onClick={() => updateAppointmentStatus(appointment.id, 'approved')}
                                disabled={loading}
                                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#DFF5EE] text-[#16A34A] hover:bg-emerald-200/70 transition-colors"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => updateAppointmentStatus(appointment.id, 'rejected')}
                                disabled={loading}
                                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-red-50 text-[#DC2626] hover:bg-red-100 transition-colors"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                          {appointment.status === 'approved' && (
                            <button
                              onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                              disabled={loading}
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#EAF4FC] text-[#2563B8] hover:bg-blue-100 transition-colors"
                            >
                              Mark as Completed
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-10 bg-[#F5F9FC] rounded-xl border border-[#DCE7EF]">
                <User className="h-10 w-10 text-[#64748B]/50 mx-auto mb-3" />
                <p className="text-sm font-medium text-[#17324D]">No appointment requests</p>
                <p className="text-xs text-[#64748B] mt-1">Patients will appear here when they request appointments</p>
              </div>
            )}
          </section>
        )}

        {/* Success Message */}
        {success && (
          <div className="bg-[#DFF5EE] border border-emerald-200 text-[#16A34A] px-4 py-3.5 rounded-xl flex flex-wrap items-center gap-3">
            <CheckCircle className="h-5 w-5 shrink-0" />
            <span className="text-sm font-semibold">{success}</span>
            {qrCode && (
              <button
                onClick={downloadQR}
                className="ml-auto bg-[#16A34A] text-white px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-emerald-700 inline-flex items-center gap-1.5 transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download QR</span>
              </button>
            )}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-[#DC2626] px-4 py-3.5 rounded-xl flex items-center gap-2.5 text-sm font-medium">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* QR Code Display */}
        {qrCode && (
          <section className="ms-rx-sheet p-6 animate-fadeIn">
            <div className="flex flex-wrap justify-between items-center gap-3 pb-4 mb-5 border-b border-[#DCE7EF]">
              <h3 className="text-lg font-display font-bold text-[#17324D] flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#2563B8]" />
                <span>Generated Prescription QR Code</span>
              </h3>
              <button
                onClick={() => {
                  const viewerUrl = `/demo/qr-viewer?image=${encodeURIComponent(qrCode)}&data=${encodeURIComponent(encryptedData)}&info=${encodeURIComponent(JSON.stringify({
                    doctorName: user.name,
                    patientName: formData.patientName || 'Patient',
                    diagnosis: formData.diagnosis || '',
                    createdAt: new Date().toISOString(),
                    expiryDate: new Date(Date.now() + (parseInt(formData.validityDays || '7') * 24 * 60 * 60 * 1000)).toISOString(),
                    validityDays: formData.validityDays || '7'
                  }))}`;
                  window.open(viewerUrl, '_blank');
                }}
                className="ms-btn-secondary inline-flex items-center gap-2 px-4 py-2 text-sm"
              >
                <Eye className="h-4 w-4 text-[#2563B8]" />
                <span>View Full Screen</span>
              </button>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="bg-[#F5F9FC] border border-[#DCE7EF] p-4 rounded-2xl shrink-0">
                <Image src={qrCode} alt="Prescription QR Code" width={176} height={176} unoptimized className="w-44 h-44 rounded-lg bg-white p-1" />
              </div>
              <div className="space-y-4">
                <p className="text-sm text-[#64748B] leading-relaxed max-w-lg">
                  Share this QR code with your patient. They can download it from their portal or show it at the pharmacy.
                </p>
                <button
                  onClick={downloadQR}
                  className="ms-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
                >
                  <Download className="h-4 w-4" />
                  <span>Download QR Code</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Prescription Form */}
        {showForm && (
          <section className="ms-rx-sheet p-6 sm:p-8 animate-fadeIn">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#DCE7EF]">
              <h2 className="text-xl font-display font-bold text-[#17324D] flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#EAF4FC] text-[#2563B8] flex items-center justify-center">
                  <FileText className="h-5 w-5" />
                </span>
                <span>New Prescription</span>
              </h2>
              <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-full bg-[#EAF4FC] text-[#2563B8]">
                AES-256 Encrypted Rx
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Patient Information */}
              <div className="bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl p-5 sm:p-6">
                <h3 className="text-base font-display font-bold text-[#17324D] mb-1.5 flex items-center gap-2">
                  <User className="h-4 w-4 text-[#2563B8]" />
                  <span>Patient Information</span>
                </h3>
                <p className="text-xs text-[#64748B] mb-4">
                  Note: All patient information must be accurate and properly formatted to generate a valid prescription.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                      Patient Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="ms-input w-full px-3.5 py-2.5 text-sm"
                      placeholder="Enter full patient name"
                      value={formData.patientName}
                      onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Phone className="h-4 w-4 text-[#64748B]" />
                      </div>
                      <input
                        type="tel"
                        required
                        className="ms-input w-full pl-10 pr-4 py-2.5 text-sm"
                        placeholder="10-digit mobile number (e.g., 9876543210)"
                        value={formData.patientPhone}
                        onChange={(e) => setFormData({ ...formData, patientPhone: e.target.value.replace(/\D/g, '') })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                      Age *
                    </label>
                    <input
                      type="text"
                      required
                      inputMode="numeric"
                      pattern="[0-9]*"
                      className="ms-input w-full px-3.5 py-2.5 text-sm"
                      placeholder="Age between 1-120 years"
                      value={formData.patientAge}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '');
                        if (value === '' || (parseInt(value) >= 1 && parseInt(value) <= 120)) {
                          setFormData({ ...formData, patientAge: value });
                        }
                      }}
                      onBlur={(e) => {
                        const value = e.target.value.replace(/\D/g, '');
                        if (value && (parseInt(value) < 1 || parseInt(value) > 120)) {
                          setFormData({ ...formData, patientAge: '' });
                        }
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                      Gender *
                    </label>
                    <select
                      className="ms-input w-full px-3.5 py-2.5 text-sm"
                      value={formData.patientGender}
                      onChange={(e) => setFormData({ ...formData, patientGender: e.target.value })}
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Diagnosis */}
              <div className="bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl p-5 sm:p-6">
                <h3 className="text-base font-display font-bold text-[#17324D] mb-4 flex items-center gap-2">
                  <Heart className="h-4 w-4 text-[#0891B2]" />
                  <span>Diagnosis</span>
                </h3>
                <div>
                  <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                    Diagnosis *
                  </label>
                  <textarea
                    required
                    rows={3}
                    className="ms-input w-full px-3.5 py-2.5 text-sm"
                    placeholder="Enter diagnosis"
                    value={formData.diagnosis}
                    onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                    Notes
                  </label>
                  <textarea
                    rows={2}
                    className="ms-input w-full px-3.5 py-2.5 text-sm"
                    placeholder="Additional notes (optional)"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-semibold text-[#17324D] mb-1.5">
                    Prescription Validity (Days) *
                  </label>
                  <select
                    className="ms-input w-full md:w-1/3 px-3.5 py-2.5 text-sm"
                    value={formData.validityDays}
                    onChange={(e) => setFormData({ ...formData, validityDays: e.target.value })}
                  >
                    <option value="3">3 Days</option>
                    <option value="7">7 Days</option>
                    <option value="15">15 Days</option>
                    <option value="30">30 Days</option>
                  </select>
                </div>
              </div>

              {/* Medicines */}
              <div className="bg-[#F5F9FC] border border-[#DCE7EF] rounded-xl p-5 sm:p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-base font-display font-bold text-[#17324D] flex items-center gap-2">
                    <Pill className="h-4 w-4 text-[#2563B8]" />
                    <span>Medicines</span>
                  </h3>
                  <button
                    type="button"
                    onClick={addMedicine}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#2563B8] text-white hover:bg-[#1D4FA0] transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Medicine</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {medicines.map((medicine, index) => (
                    <div key={index} className="bg-white rounded-xl p-4 border border-[#DCE7EF]">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-sm font-semibold text-[#17324D]">Medicine {index + 1}</h4>
                        {medicines.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeMedicine(index)}
                            className="text-[#DC2626] hover:text-red-700 p-1 rounded-md hover:bg-red-50 transition-colors"
                            aria-label={`Remove Medicine ${index + 1}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-xs font-semibold text-[#64748B] mb-1">
                            Medicine Name *
                          </label>
                          <input
                            type="text"
                            required
                            className="ms-input w-full px-3 py-2 text-sm"
                            placeholder="e.g., Paracetamol"
                            value={medicine.name}
                            onChange={(e) => updateMedicine(index, 'name', e.target.value)}
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#64748B] mb-1">
                            Dosage *
                          </label>
                          <input
                            type="text"
                            required
                            className="ms-input w-full px-3 py-2 text-sm"
                            placeholder="e.g., 500mg"
                            value={medicine.dosage}
                            onChange={(e) => updateMedicine(index, 'dosage', e.target.value)}
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#64748B] mb-1">
                            Frequency *
                          </label>
                          <input
                            type="text"
                            required
                            className="ms-input w-full px-3 py-2 text-sm"
                            placeholder="e.g., Twice daily"
                            value={medicine.frequency}
                            onChange={(e) => updateMedicine(index, 'frequency', e.target.value)}
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#64748B] mb-1">
                            Duration *
                          </label>
                          <input
                            type="text"
                            required
                            className="ms-input w-full px-3 py-2 text-sm"
                            placeholder="e.g., 5 days"
                            value={medicine.duration}
                            onChange={(e) => updateMedicine(index, 'duration', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="ms-btn-primary px-6 py-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      Generating Prescription...
                    </span>
                  ) : (
                    'Generate Prescription'
                  )}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Recent Prescriptions */}
        <section className="ms-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-display font-bold text-[#17324D]">Recent Prescriptions</h3>
            <span className="text-xs font-medium text-[#64748B]">Latest 5 records</span>
          </div>

          {recentPrescriptions.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-[#DCE7EF]">
              <table className="min-w-full divide-y divide-[#DCE7EF] text-sm">
                <thead className="bg-[#F5F9FC]">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">Patient</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">Diagnosis</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">Issued Date</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#64748B]">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-[#DCE7EF]">
                  {recentPrescriptions.slice(0, 5).map((prescription) => {
                    const isExpired =
                      !prescription.isUsed &&
                      !!prescription.expiryDate &&
                      new Date(prescription.expiryDate).getTime() < Date.now();
                    const statusLabel = prescription.isUsed ? 'Verified' : isExpired ? 'Expired' : 'Pending';
                    const statusClass = prescription.isUsed
                      ? 'bg-[#DFF5EE] text-[#16A34A]'
                      : isExpired
                        ? 'bg-red-50 text-[#DC2626] border border-red-200'
                        : 'bg-amber-50 text-[#D97706] border border-amber-200';

                    return (
                      <tr key={prescription.id} className="hover:bg-[#F5F9FC]/60 transition-colors">
                        <td className="px-4 py-3.5 font-semibold text-[#17324D]">
                          {prescription.patientName}
                        </td>
                        <td className="px-4 py-3.5 text-[#64748B]">
                          {prescription.diagnosis}
                        </td>
                        <td className="px-4 py-3.5 text-[#64748B] whitespace-nowrap">
                          {new Date(prescription.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3.5 text-right whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusClass}`}>
                            {statusLabel}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-10 bg-[#F5F9FC] rounded-xl border border-[#DCE7EF]">
              <FileText className="h-10 w-10 text-[#64748B]/45 mx-auto mb-3" />
              <p className="text-sm font-medium text-[#17324D]">No recent prescriptions found</p>
              <p className="text-xs text-[#64748B] mt-1">Generate your first prescription using the form above</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
