import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileText,
  Globe,
  Lock,
  LogOut,
  Plus,
  Search,
  Settings,
  Stethoscope,
  Trash2,
  Users,
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext.tsx';
import { apiFetch } from '../utils/apiFetch.ts';
import type {
  AppointmentStatus,
  ClinicDatabase,
  DoctorProfile,
  FaqItem,
  GalleryItem,
  TestimonialItem,
  TreatmentItem,
} from '../types/clinic.ts';

type AdminTab =
  | 'appointments'
  | 'settings'
  | 'treatments'
  | 'doctors'
  | 'blocked'
  | 'media'
  | 'seo';

type AdminDbPayload = Omit<ClinicDatabase, 'adminPasscodeHash'>;

const STATUS_STYLES: Record<AppointmentStatus, string> = {
  Pending: 'bg-amber-50 text-amber-900 border-amber-200',
  Confirmed: 'bg-emerald-50 text-emerald-900 border-emerald-200',
  Rescheduled: 'bg-sky-50 text-sky-900 border-sky-200',
  Completed: 'bg-slate-100 text-slate-800 border-slate-200',
  Cancelled: 'bg-red-50 text-red-900 border-red-200',
};

export const AdminDashboardPage: React.FC = () => {
  const { refreshData, navigate } = useClinic();
  const [token, setToken] = useState<string>('');
  const [authStatus, setAuthStatus] = useState<{
    configured: boolean;
    envOverride: boolean;
    loaded: boolean;
  }>({ configured: true, envOverride: false, loaded: false });

  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [adminDb, setAdminDb] = useState<AdminDbPayload | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('appointments');
  const [statusBanner, setStatusBanner] = useState<string>('');
  const [errorBanner, setErrorBanner] = useState<string>('');

  // Confirm delete dialog state
  const [confirmDelete, setConfirmDelete] = useState<{
    label: string;
    onConfirm: () => Promise<void>;
  } | null>(null);

  // Appointments filters
  const [apptSearch, setApptSearch] = useState('');
  const [apptStatusFilter, setApptStatusFilter] = useState<'All' | AppointmentStatus>('All');

  // Selected editors
  const [editingTreatment, setEditingTreatment] = useState<TreatmentItem | null>(null);
  const [editingDoctor, setEditingDoctor] = useState<DoctorProfile | null>(null);
  const [newBlockedDate, setNewBlockedDate] = useState({ date: '', reasonEn: '', reasonBn: '' });
  const [mediaSubTab, setMediaSubTab] = useState<'testimonials' | 'gallery' | 'faqs' | 'blog'>(
    'testimonials'
  );
  const [newFaq, setNewFaq] = useState({ qEn: '', qBn: '', aEn: '', aBn: '' });
  const [newBlog, setNewBlog] = useState({
    slug: '',
    titleEn: '',
    titleBn: '',
    summaryEn: '',
    summaryBn: '',
    bodyEn: '',
    bodyBn: '',
  });

  const checkAuthStatus = useCallback(async () => {
    try {
      const res = await apiFetch('/api/admin/auth-status');
      if (res.ok) {
        const json = (await res.json()) as {
          configured: boolean;
          envOverride: boolean;
        };
        setAuthStatus({
          configured: json.configured,
          envOverride: json.envOverride,
          loaded: true,
        });
      }
    } catch {
      setAuthStatus((prev) => ({ ...prev, loaded: true }));
    }
  }, []);

  useEffect(() => {
    void checkAuthStatus();
  }, [checkAuthStatus]);

  const loadDashboard = useCallback(
    async (bearer: string) => {
      try {
        const res = await apiFetch('/api/admin/dashboard', {
          headers: { Authorization: `Bearer ${bearer}` },
        });
        if (res.status === 401) {
          setToken('');
          setAdminDb(null);
          return;
        }
        if (res.ok) {
          const json = (await res.json()) as AdminDbPayload;
          setAdminDb(json);
        }
      } catch {
        setErrorBanner('Failed to load clinic administration data.');
      }
    },
    []
  );

  const authFetch = useCallback(
    async (url: string, options: RequestInit = {}) => {
      setErrorBanner('');
      setStatusBanner('');
      const res = await apiFetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          ...(options.headers || {}),
        },
      });
      if (res.status === 401) {
        setToken('');
        setAdminDb(null);
        throw new Error('Session expired. Please sign in again.');
      }
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload.error || 'Operation failed');
      }
      return payload;
    },
    [token]
  );

  const handleBootstrap = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passcodeInput.length < 8) {
      setAuthError('Passcode must be at least 8 characters.');
      return;
    }
    if (passcodeInput !== confirmPasscodeInput) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await apiFetch('/api/admin/bootstrap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const json = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !json.token) {
        setAuthError(json.error || 'Could not set passcode.');
        return;
      }
      setToken(json.token);
      setPasscodeInput('');
      setConfirmPasscodeInput('');
      await checkAuthStatus();
      await loadDashboard(json.token);
    } catch {
      setAuthError('Network error during admin setup.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await apiFetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const json = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !json.token) {
        setAuthError(json.error || 'Invalid passcode.');
        return;
      }
      setToken(json.token);
      setPasscodeInput('');
      await loadDashboard(json.token);
    } catch {
      setAuthError('Network error during login.');
    } finally {
      setAuthBusy(false);
    }
  };

  const filteredAppointments = useMemo(() => {
    if (!adminDb) return [];
    const q = apptSearch.trim().toLowerCase();
    return adminDb.appointments.filter((a) => {
      if (apptStatusFilter !== 'All' && a.status !== apptStatusFilter) return false;
      if (!q) return true;
      return (
        a.fullName.toLowerCase().includes(q) ||
        a.mobileNormalized.toLowerCase().includes(q) ||
        a.mobileRaw.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q) ||
        a.preferredTreatmentName.toLowerCase().includes(q)
      );
    });
  }, [adminDb, apptSearch, apptStatusFilter]);

  const notifySaved = async (msg: string) => {
    setStatusBanner(msg);
    await loadDashboard(token);
    await refreshData();
  };

  // --- AUTH SCREEN ---
  if (!authStatus.loaded) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center text-sm text-slate-600">
        Checking administration session...
      </div>
    );
  }

  if (!token || !adminDb) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 md:py-24">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E8F6F4] text-[#103B4A] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl text-[#103B4A]">
                {authStatus.configured
                  ? 'CrownDent Staff Portal'
                  : 'Initial Staff Passcode Setup'}
              </h1>
              <p className="text-xs text-slate-500">
                {authStatus.configured
                  ? 'Authorized clinic staff authentication'
                  : 'Create the primary clinic staff passcode to lock the CMS'}
              </p>
            </div>
          </div>

          {authError && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-800">
              {authError}
            </div>
          )}

          {!authStatus.configured ? (
            <form onSubmit={handleBootstrap} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#172B38] mb-1">
                  New Staff Admin Passcode (min. 8 characters)
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B38] mb-1">
                  Confirm Passcode
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={confirmPasscodeInput}
                  onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-2.5 rounded-lg bg-[#103B4A] text-white text-sm font-semibold hover:bg-[#159C98] disabled:opacity-60"
              >
                {authBusy ? 'Saving...' : 'Claim Staff Admin Access'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#172B38] mb-1">
                  Staff Passcode
                </label>
                <input
                  type="password"
                  required
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter clinic staff passcode"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-2.5 rounded-lg bg-[#103B4A] text-white text-sm font-semibold hover:bg-[#159C98] disabled:opacity-60"
              >
                {authBusy ? 'Verifying...' : 'Sign In to CMS'}
              </button>
            </form>
          )}

          <div className="pt-2 border-t border-slate-100 text-center">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-xs font-medium text-[#159C98] hover:underline"
            >
              Return to Public Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- AUTHENTICATED DASHBOARD ---
  const navTabs: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'settings', label: 'Clinic Info & Hours', icon: Settings },
    { id: 'treatments', label: 'Treatments & Fees', icon: Stethoscope },
    { id: 'doctors', label: 'Doctors & Schedules', icon: Users },
    { id: 'blocked', label: 'Blocked Dates', icon: AlertTriangle },
    { id: 'media', label: 'Reviews, Gallery & Blog', icon: FileText },
    { id: 'seo', label: 'SEO & Launch Checklist', icon: Globe },
  ];

  const pendingApprovals = adminDb.approvalChecklist.filter((c) => c.status === 'pending').length;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Confirmation Modal for Destructive Actions */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-[#103B4A]">Confirm Deletion</h2>
            <p className="text-sm text-slate-600">{confirmDelete.label}</p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  const fn = confirmDelete.onConfirm;
                  setConfirmDelete(null);
                  await fn();
                }}
                className="px-4 py-2 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <p className="text-xs text-[#159C98] font-medium">
              CrownDent Staff Portal · {pendingApprovals} checklist items pending approval
            </p>
            <h1 className="font-display font-bold text-2xl text-[#103B4A] mt-0.5">
              Clinic Administration & Content Management
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#103B4A] hover:bg-slate-50"
            >
              View Public Site
            </button>
            <button
              type="button"
              onClick={() => {
                setToken('');
                setAdminDb(null);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 text-white text-xs font-semibold hover:bg-slate-900"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {statusBanner && (
          <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              {statusBanner}
            </span>
            <button
              type="button"
              onClick={() => setStatusBanner('')}
              className="text-xs font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {errorBanner && (
          <div className="mt-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-900 flex items-center justify-between">
            <span>{errorBanner}</span>
            <button
              type="button"
              onClick={() => setErrorBanner('')}
              className="text-xs font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 rounded-xl border border-slate-200 bg-white p-2 space-y-1">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors text-left ${
                    active
                      ? 'bg-[#103B4A] text-white'
                      : 'text-[#172B38] hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </aside>

          {/* Workspace */}
          <div className="lg:col-span-9 space-y-6">
            {/* 1. APPOINTMENTS TAB */}
            {activeTab === 'appointments' && (
              <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="font-display font-semibold text-lg text-[#103B4A]">
                    Appointment Requests ({adminDb.appointments.length})
                  </h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={apptSearch}
                        onChange={(e) => setApptSearch(e.target.value)}
                        placeholder="Search name, phone, ID..."
                        className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs w-52"
                      />
                    </div>
                    <select
                      value={apptStatusFilter}
                      onChange={(e) =>
                        setApptStatusFilter(e.target.value as 'All' | AppointmentStatus)
                      }
                      className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                    >
                      <option value="All">All Statuses</option>
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Rescheduled">Rescheduled</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                {filteredAppointments.length === 0 ? (
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-8 text-center text-sm text-slate-600">
                    No appointment requests match the current filter. Requests submitted via the public booking form appear here immediately.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500">
                          <th className="py-2.5 pr-3 font-semibold">Ref / Patient</th>
                          <th className="py-2.5 px-3 font-semibold">Phone</th>
                          <th className="py-2.5 px-3 font-semibold">Treatment & Doctor</th>
                          <th className="py-2.5 px-3 font-semibold">Preferred Slot</th>
                          <th className="py-2.5 px-3 font-semibold">Status</th>
                          <th className="py-2.5 pl-3 font-semibold text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredAppointments.map((a) => (
                          <tr key={a.id} className="hover:bg-slate-50/70 align-top">
                            <td className="py-3 pr-3">
                              <div className="font-semibold text-[#103B4A]">{a.fullName}</div>
                              <div className="text-slate-500 tabular-nums">{a.id}</div>
                            </td>
                            <td className="py-3 px-3 tabular-nums">
                              <a
                                href={`tel:${a.mobileNormalized}`}
                                className="text-[#159C98] font-medium hover:underline"
                              >
                                {a.mobileNormalized}
                              </a>
                            </td>
                            <td className="py-3 px-3">
                              <div className="font-medium text-[#172B38]">
                                {a.preferredTreatmentName}
                              </div>
                              <div className="text-slate-500">{a.preferredDoctorName}</div>
                            </td>
                            <td className="py-3 px-3 tabular-nums">
                              <div className="font-medium">{a.preferredDate}</div>
                              <div className="text-slate-500">{a.preferredTime}</div>
                            </td>
                            <td className="py-3 px-3">
                              <select
                                value={a.status}
                                onChange={async (e) => {
                                  try {
                                    await authFetch(`/api/admin/appointments/${a.id}`, {
                                      method: 'PATCH',
                                      body: JSON.stringify({ status: e.target.value }),
                                    });
                                    await notifySaved(`Updated ${a.id} status to ${e.target.value}.`);
                                  } catch (err) {
                                    setErrorBanner((err as Error).message);
                                  }
                                }}
                                className={`px-2.5 py-1 rounded-md border text-xs font-semibold ${
                                  STATUS_STYLES[a.status]
                                }`}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="Rescheduled">Rescheduled</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td className="py-3 pl-3 text-right">
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmDelete({
                                    label: `Delete appointment request ${a.id} for ${a.fullName}?`,
                                    onConfirm: async () => {
                                      await authFetch(`/api/admin/appointments/${a.id}`, {
                                        method: 'DELETE',
                                      });
                                      await notifySaved(`Deleted appointment ${a.id}.`);
                                    },
                                  })
                                }
                                className="p-1.5 text-slate-400 hover:text-red-600"
                                title="Delete appointment"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {/* 2. CLINIC INFO & HOURS TAB */}
            {activeTab === 'settings' && (
              <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
                <h2 className="font-display font-semibold text-lg text-[#103B4A]">
                  Clinic Information, Operating Hours & Notices
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Address (English)
                    </label>
                    <input
                      type="text"
                      value={adminDb.settings.address.en}
                      onChange={(e) =>
                        setAdminDb({
                          ...adminDb,
                          settings: {
                            ...adminDb.settings,
                            address: { ...adminDb.settings.address, en: e.target.value },
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Address (Bangla)
                    </label>
                    <input
                      type="text"
                      value={adminDb.settings.address.bn}
                      onChange={(e) =>
                        setAdminDb({
                          ...adminDb,
                          settings: {
                            ...adminDb.settings,
                            address: { ...adminDb.settings.address, bn: e.target.value },
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Contact Numbers (comma separated)
                    </label>
                    <input
                      type="text"
                      value={adminDb.settings.phones.join(', ')}
                      onChange={(e) =>
                        setAdminDb({
                          ...adminDb,
                          settings: {
                            ...adminDb.settings,
                            phones: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Primary Appointment Email
                    </label>
                    <input
                      type="email"
                      value={adminDb.settings.appointmentEmail}
                      onChange={(e) =>
                        setAdminDb({
                          ...adminDb,
                          settings: { ...adminDb.settings, appointmentEmail: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Official WhatsApp Number (International e.g. +8801817545869)
                    </label>
                    <input
                      type="text"
                      value={adminDb.settings.whatsappNumber}
                      onChange={(e) =>
                        setAdminDb({
                          ...adminDb,
                          settings: { ...adminDb.settings, whatsappNumber: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 tabular-nums"
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-5">
                    <input
                      id="chk-wa"
                      type="checkbox"
                      checked={adminDb.settings.whatsappVerified}
                      onChange={(e) =>
                        setAdminDb({
                          ...adminDb,
                          settings: { ...adminDb.settings, whatsappVerified: e.target.checked },
                        })
                      }
                    />
                    <label htmlFor="chk-wa" className="text-xs font-semibold text-[#103B4A]">
                      Publish WhatsApp button (only enable after clinic confirms official number)
                    </label>
                  </div>

                  <div className="md:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <input
                        id="chk-hours"
                        type="checkbox"
                        checked={adminDb.settings.hoursConfirmed}
                        onChange={(e) =>
                          setAdminDb({
                            ...adminDb,
                            settings: { ...adminDb.settings, hoursConfirmed: e.target.checked },
                          })
                        }
                      />
                      <label htmlFor="chk-hours" className="text-xs font-semibold text-[#103B4A]">
                        Publish Confirmed Visiting Hours (uncheck to display "Please call to confirm visiting hours.")
                      </label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Confirmed Hours (English)"
                        value={adminDb.settings.confirmedHours.en}
                        onChange={(e) =>
                          setAdminDb({
                            ...adminDb,
                            settings: {
                              ...adminDb.settings,
                              confirmedHours: {
                                ...adminDb.settings.confirmedHours,
                                en: e.target.value,
                              },
                            },
                          })
                        }
                        className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Confirmed Hours (Bangla)"
                        value={adminDb.settings.confirmedHours.bn}
                        onChange={(e) =>
                          setAdminDb({
                            ...adminDb,
                            settings: {
                              ...adminDb.settings,
                              confirmedHours: {
                                ...adminDb.settings.confirmedHours,
                                bn: e.target.value,
                              },
                            },
                          })
                        }
                        className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <input
                        id="chk-notice"
                        type="checkbox"
                        checked={adminDb.settings.emergencyNoticeActive}
                        onChange={(e) =>
                          setAdminDb({
                            ...adminDb,
                            settings: {
                              ...adminDb.settings,
                              emergencyNoticeActive: e.target.checked,
                            },
                          })
                        }
                      />
                      <label htmlFor="chk-notice" className="text-xs font-semibold text-[#103B4A]">
                        Show Holiday / Emergency Notice Banner at Top of Website
                      </label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={adminDb.settings.emergencyNotice.en}
                        onChange={(e) =>
                          setAdminDb({
                            ...adminDb,
                            settings: {
                              ...adminDb.settings,
                              emergencyNotice: {
                                ...adminDb.settings.emergencyNotice,
                                en: e.target.value,
                              },
                            },
                          })
                        }
                        className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                      />
                      <input
                        type="text"
                        value={adminDb.settings.emergencyNotice.bn}
                        onChange={(e) =>
                          setAdminDb({
                            ...adminDb,
                            settings: {
                              ...adminDb.settings,
                              emergencyNotice: {
                                ...adminDb.settings.emergencyNotice,
                                bn: e.target.value,
                              },
                            },
                          })
                        }
                        className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <input
                        id="chk-fee"
                        type="checkbox"
                        checked={adminDb.settings.consultationFeePublished}
                        onChange={(e) =>
                          setAdminDb({
                            ...adminDb,
                            settings: {
                              ...adminDb.settings,
                              consultationFeePublished: e.target.checked,
                            },
                          })
                        }
                      />
                      <label htmlFor="chk-fee" className="text-xs font-semibold text-[#103B4A]">
                        Publish Consultation Fee on Booking Page (Keep unchecked until BDT 300 / 15 min is confirmed)
                      </label>
                    </div>
                    <input
                      type="text"
                      value={adminDb.settings.consultationFeeNote.en}
                      onChange={(e) =>
                        setAdminDb({
                          ...adminDb,
                          settings: {
                            ...adminDb.settings,
                            consultationFeeNote: {
                              ...adminDb.settings.consultationFeeNote,
                              en: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Hero Headline (English)
                    </label>
                    <input
                      type="text"
                      value={adminDb.settings.heroHeadline.en}
                      onChange={(e) =>
                        setAdminDb({
                          ...adminDb,
                          settings: {
                            ...adminDb.settings,
                            heroHeadline: {
                              ...adminDb.settings.heroHeadline,
                              en: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Hero Headline (Bangla)
                    </label>
                    <input
                      type="text"
                      value={adminDb.settings.heroHeadline.bn}
                      onChange={(e) =>
                        setAdminDb({
                          ...adminDb,
                          settings: {
                            ...adminDb.settings,
                            heroHeadline: {
                              ...adminDb.settings.heroHeadline,
                              bn: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Official Clinic Logo URL (leave blank for vector emblem)
                    </label>
                    <input
                      type="url"
                      value={adminDb.settings.clinicLogoUrl}
                      onChange={(e) =>
                        setAdminDb({
                          ...adminDb,
                          settings: { ...adminDb.settings, clinicLogoUrl: e.target.value },
                        })
                      }
                      placeholder="https://..."
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await authFetch('/api/admin/settings', {
                        method: 'PUT',
                        body: JSON.stringify(adminDb.settings),
                      });
                      await notifySaved('Clinic settings saved and published.');
                    } catch (err) {
                      setErrorBanner((err as Error).message);
                    }
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#103B4A] text-white text-xs font-semibold hover:bg-[#159C98]"
                >
                  Save Clinic Settings
                </button>
              </section>
            )}

            {/* 3. TREATMENTS & PRICING TAB */}
            {activeTab === 'treatments' && (
              <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-semibold text-lg text-[#103B4A]">
                    Treatments & Draft Services ({adminDb.treatments.length})
                  </h2>
                </div>

                {editingTreatment ? (
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-sm text-[#103B4A]">
                        Editing: {editingTreatment.name.en} (/{editingTreatment.slug})
                      </h3>
                      <button
                        type="button"
                        onClick={() => setEditingTreatment(null)}
                        className="text-xs text-slate-600 underline"
                      >
                        Back to list
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block font-semibold mb-1">Name (EN)</label>
                        <input
                          type="text"
                          value={editingTreatment.name.en}
                          onChange={(e) =>
                            setEditingTreatment({
                              ...editingTreatment,
                              name: { ...editingTreatment.name, en: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Name (BN)</label>
                        <input
                          type="text"
                          value={editingTreatment.name.bn}
                          onChange={(e) =>
                            setEditingTreatment({
                              ...editingTreatment,
                              name: { ...editingTreatment.name, bn: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Card Description (EN)</label>
                        <textarea
                          rows={2}
                          value={editingTreatment.cardDescription.en}
                          onChange={(e) =>
                            setEditingTreatment({
                              ...editingTreatment,
                              cardDescription: {
                                ...editingTreatment.cardDescription,
                                en: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Card Description (BN)</label>
                        <textarea
                          rows={2}
                          value={editingTreatment.cardDescription.bn}
                          onChange={(e) =>
                            setEditingTreatment({
                              ...editingTreatment,
                              cardDescription: {
                                ...editingTreatment.cardDescription,
                                bn: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Pricing / Fee Note (EN)</label>
                        <input
                          type="text"
                          value={editingTreatment.pricingNote.en}
                          onChange={(e) =>
                            setEditingTreatment({
                              ...editingTreatment,
                              pricingNote: { ...editingTreatment.pricingNote, en: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div className="flex items-center gap-4 pt-4">
                        <label className="inline-flex items-center gap-2 font-semibold">
                          <input
                            type="checkbox"
                            checked={editingTreatment.pricingPublished}
                            onChange={(e) =>
                              setEditingTreatment({
                                ...editingTreatment,
                                pricingPublished: e.target.checked,
                              })
                            }
                          />
                          Publish fee note
                        </label>
                        <select
                          value={editingTreatment.status}
                          onChange={(e) =>
                            setEditingTreatment({
                              ...editingTreatment,
                              status: e.target.value as 'published' | 'draft',
                            })
                          }
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold"
                        >
                          <option value="published">Published</option>
                          <option value="draft">Draft (Unpublished)</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await authFetch(`/api/admin/treatments/${editingTreatment.slug}`, {
                            method: 'PUT',
                            body: JSON.stringify(editingTreatment),
                          });
                          setEditingTreatment(null);
                          await notifySaved('Treatment updated.');
                        } catch (err) {
                          setErrorBanner((err as Error).message);
                        }
                      }}
                      className="px-4 py-2 rounded-lg bg-[#103B4A] text-white text-xs font-semibold hover:bg-[#159C98]"
                    >
                      Save Treatment
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {adminDb.treatments.map((t) => (
                      <div
                        key={t.slug}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <span className="font-semibold text-[#103B4A] text-sm">{t.name.en}</span>
                          <span className="mx-2 text-slate-300">·</span>
                          <span
                            className={
                              t.status === 'published'
                                ? 'text-emerald-700 font-semibold'
                                : 'text-amber-700 font-semibold'
                            }
                          >
                            {t.status === 'published' ? 'Published' : 'Draft'}
                          </span>
                          <div className="text-slate-500 mt-0.5">{t.category.en}</div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setEditingTreatment(t)}
                            className="px-3 py-1.5 rounded-lg border border-slate-300 font-semibold text-[#103B4A] hover:bg-slate-50"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDelete({
                                label: `Remove treatment "${t.name.en}"?`,
                                onConfirm: async () => {
                                  await authFetch(`/api/admin/treatments/${t.slug}`, {
                                    method: 'DELETE',
                                  });
                                  await notifySaved(`Deleted treatment ${t.name.en}.`);
                                },
                              })
                            }
                            className="p-1.5 text-slate-400 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* 4. DOCTORS & SCHEDULES TAB */}
            {activeTab === 'doctors' && (
              <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
                <h2 className="font-display font-semibold text-lg text-[#103B4A]">
                  Doctors, Credentials & Schedules ({adminDb.doctors.length})
                </h2>

                {editingDoctor ? (
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-sm text-[#103B4A]">
                        Editing: {editingDoctor.name.en}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setEditingDoctor(null)}
                        className="underline text-slate-600"
                      >
                        Back to doctors
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold mb-1">Full Name (EN)</label>
                        <input
                          type="text"
                          value={editingDoctor.name.en}
                          onChange={(e) =>
                            setEditingDoctor({
                              ...editingDoctor,
                              name: { ...editingDoctor.name, en: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Qualifications</label>
                        <input
                          type="text"
                          value={editingDoctor.qualifications}
                          onChange={(e) =>
                            setEditingDoctor({ ...editingDoctor, qualifications: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Designation (EN)</label>
                        <input
                          type="text"
                          value={editingDoctor.designation.en}
                          onChange={(e) =>
                            setEditingDoctor({
                              ...editingDoctor,
                              designation: { ...editingDoctor.designation, en: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">BMDC Registration No.</label>
                        <input
                          type="text"
                          value={editingDoctor.bmdcNumber}
                          onChange={(e) =>
                            setEditingDoctor({ ...editingDoctor, bmdcNumber: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Schedule Summary (EN)</label>
                        <input
                          type="text"
                          value={editingDoctor.scheduleSummary.en}
                          onChange={(e) =>
                            setEditingDoctor({
                              ...editingDoctor,
                              scheduleSummary: {
                                ...editingDoctor.scheduleSummary,
                                en: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Approved Portrait URL</label>
                        <input
                          type="url"
                          value={editingDoctor.photoUrl}
                          onChange={(e) =>
                            setEditingDoctor({ ...editingDoctor, photoUrl: e.target.value })
                          }
                          placeholder="https://..."
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block font-semibold mb-1">Biography (EN)</label>
                        <textarea
                          rows={3}
                          value={editingDoctor.biography.en}
                          onChange={(e) =>
                            setEditingDoctor({
                              ...editingDoctor,
                              biography: { ...editingDoctor.biography, en: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Publication Status</label>
                        <select
                          value={editingDoctor.status}
                          onChange={(e) =>
                            setEditingDoctor({
                              ...editingDoctor,
                              status: e.target.value as 'published' | 'draft',
                            })
                          }
                          className="px-3 py-2 rounded-lg border border-slate-300 bg-white font-semibold"
                        >
                          <option value="published">Published</option>
                          <option value="draft">Draft (Unpublished)</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await authFetch(`/api/admin/doctors/${editingDoctor.slug}`, {
                            method: 'PUT',
                            body: JSON.stringify(editingDoctor),
                          });
                          setEditingDoctor(null);
                          await notifySaved('Doctor profile updated.');
                        } catch (err) {
                          setErrorBanner((err as Error).message);
                        }
                      }}
                      className="px-4 py-2 rounded-lg bg-[#103B4A] text-white font-semibold hover:bg-[#159C98]"
                    >
                      Save Doctor Profile
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {adminDb.doctors.map((doc) => (
                      <div
                        key={doc.slug}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <span className="font-semibold text-sm text-[#103B4A]">{doc.name.en}</span>
                          <span className="mx-2 text-slate-300">·</span>
                          <span
                            className={
                              doc.status === 'published'
                                ? 'text-emerald-700 font-semibold'
                                : 'text-amber-700 font-semibold'
                            }
                          >
                            {doc.status === 'published' ? 'Published' : 'Draft'}
                          </span>
                          <div className="text-slate-500 mt-0.5">
                            {doc.qualifications} · BMDC: {doc.bmdcNumber}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setEditingDoctor(doc)}
                            className="px-3 py-1.5 rounded-lg border border-slate-300 font-semibold text-[#103B4A] hover:bg-slate-50"
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* 5. BLOCKED DATES TAB */}
            {activeTab === 'blocked' && (
              <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
                <h2 className="font-display font-semibold text-lg text-[#103B4A]">
                  Blocked Dates & Clinic Holidays
                </h2>
                <p className="text-xs text-slate-600">
                  Fridays are automatically blocked in the booking system. Add public holidays or special clinic closures below.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                  <input
                    type="date"
                    value={newBlockedDate.date}
                    onChange={(e) => setNewBlockedDate({ ...newBlockedDate, date: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-300 tabular-nums"
                  />
                  <input
                    type="text"
                    placeholder="Reason (English)"
                    value={newBlockedDate.reasonEn}
                    onChange={(e) =>
                      setNewBlockedDate({ ...newBlockedDate, reasonEn: e.target.value })
                    }
                    className="px-3 py-2 rounded-lg border border-slate-300"
                  />
                  <input
                    type="text"
                    placeholder="Reason (Bangla)"
                    value={newBlockedDate.reasonBn}
                    onChange={(e) =>
                      setNewBlockedDate({ ...newBlockedDate, reasonBn: e.target.value })
                    }
                    className="px-3 py-2 rounded-lg border border-slate-300"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await authFetch('/api/admin/blocked-dates', {
                          method: 'POST',
                          body: JSON.stringify(newBlockedDate),
                        });
                        setNewBlockedDate({ date: '', reasonEn: '', reasonBn: '' });
                        await notifySaved('Blocked date added.');
                      } catch (err) {
                        setErrorBanner((err as Error).message);
                      }
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#103B4A] text-white font-semibold hover:bg-[#159C98]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Block Date
                  </button>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  {adminDb.blockedDates.length === 0 ? (
                    <p className="py-4 text-slate-500">No extra blocked dates configured.</p>
                  ) : (
                    adminDb.blockedDates.map((b) => (
                      <div key={b.id} className="py-3 flex items-center justify-between">
                        <div>
                          <span className="font-semibold tabular-nums text-[#103B4A]">{b.date}</span>
                          <span className="mx-2 text-slate-300">·</span>
                          <span className="text-slate-600">{b.reason.en}</span>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await authFetch(`/api/admin/blocked-dates/${b.id}`, {
                              method: 'DELETE',
                            });
                            await notifySaved('Blocked date removed.');
                          }}
                          className="text-red-600 hover:underline font-medium"
                        >
                          Remove
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </section>
            )}

            {/* 6. MEDIA, TESTIMONIALS, BLOG & FAQS TAB */}
            {activeTab === 'media' && (
              <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
                <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
                  {(
                    [
                      ['testimonials', 'Testimonials'],
                      ['gallery', 'Gallery Photos'],
                      ['faqs', 'FAQs'],
                      ['blog', 'Blog Posts'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setMediaSubTab(id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold ${
                        mediaSubTab === id
                          ? 'bg-white text-[#103B4A] shadow-xs'
                          : 'text-slate-600'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {mediaSubTab === 'testimonials' && (
                  <div className="space-y-4 text-xs">
                    <p className="text-slate-600">
                      Only publish patient testimonials after obtaining written consent and verifying wording.
                    </p>
                    {adminDb.testimonials.map((t: TestimonialItem) => (
                      <div
                        key={t.id}
                        className="rounded-xl border border-slate-200 p-4 space-y-3 bg-[#F8FAFC]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm text-[#103B4A]">
                            {t.patientName} · {t.treatmentLabel.en}
                          </span>
                          <span className="font-semibold text-amber-700">{t.status}</span>
                        </div>
                        <textarea
                          rows={2}
                          value={t.quote.en}
                          onChange={(e) => {
                            const updated = adminDb.testimonials.map((item) =>
                              item.id === t.id
                                ? { ...item, quote: { ...item.quote, en: e.target.value } }
                                : item
                            );
                            setAdminDb({ ...adminDb, testimonials: updated });
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <label className="inline-flex items-center gap-2 font-semibold">
                            <input
                              type="checkbox"
                              checked={t.consentVerified}
                              onChange={(e) => {
                                const updated = adminDb.testimonials.map((item) =>
                                  item.id === t.id
                                    ? { ...item, consentVerified: e.target.checked }
                                    : item
                                );
                                setAdminDb({ ...adminDb, testimonials: updated });
                              }}
                            />
                            Patient consent verified
                          </label>
                          <div className="flex items-center gap-2">
                            <select
                              value={t.status}
                              onChange={(e) => {
                                const updated = adminDb.testimonials.map((item) =>
                                  item.id === t.id
                                    ? {
                                        ...item,
                                        status: e.target.value as 'published' | 'draft',
                                      }
                                    : item
                                );
                                setAdminDb({ ...adminDb, testimonials: updated });
                              }}
                              className="px-2.5 py-1 rounded border border-slate-300 bg-white"
                            >
                              <option value="draft">Draft</option>
                              <option value="published">Published</option>
                            </select>
                            <button
                              type="button"
                              onClick={async () => {
                                await authFetch(`/api/admin/testimonials/${t.id}`, {
                                  method: 'PUT',
                                  body: JSON.stringify(t),
                                });
                                await notifySaved(`Saved testimonial for ${t.patientName}.`);
                              }}
                              className="px-3 py-1.5 rounded bg-[#103B4A] text-white font-semibold"
                            >
                              Save
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {mediaSubTab === 'gallery' && (
                  <div className="space-y-4 text-xs">
                    {adminDb.gallery.map((g: GalleryItem) => (
                      <div
                        key={g.id}
                        className="rounded-xl border border-slate-200 p-4 space-y-2.5 bg-[#F8FAFC]"
                      >
                        <div className="font-semibold text-sm text-[#103B4A]">{g.title.en}</div>
                        <input
                          type="url"
                          placeholder="Approved clinic image URL (https://...)"
                          value={g.imageUrl}
                          onChange={(e) => {
                            const updated = adminDb.gallery.map((item) =>
                              item.id === g.id ? { ...item, imageUrl: e.target.value } : item
                            );
                            setAdminDb({ ...adminDb, gallery: updated });
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                        <div className="flex items-center justify-between">
                          <label className="inline-flex items-center gap-2 font-semibold">
                            <input
                              type="checkbox"
                              checked={g.consentVerified}
                              onChange={(e) => {
                                const updated = adminDb.gallery.map((item) =>
                                  item.id === g.id
                                    ? { ...item, consentVerified: e.target.checked }
                                    : item
                                );
                                setAdminDb({ ...adminDb, gallery: updated });
                              }}
                            />
                            Real clinic photo verified
                          </label>
                          <button
                            type="button"
                            onClick={async () => {
                              try {
                                await authFetch(`/api/admin/gallery/${g.id}`, {
                                  method: 'PUT',
                                  body: JSON.stringify(g),
                                });
                                await notifySaved(`Updated gallery slot "${g.title.en}".`);
                              } catch (err) {
                                setErrorBanner((err as Error).message);
                              }
                            }}
                            className="px-3 py-1.5 rounded bg-[#103B4A] text-white font-semibold"
                          >
                            Save Photo
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {mediaSubTab === 'faqs' && (
                  <div className="space-y-4 text-xs">
                    <div className="rounded-xl border border-slate-200 p-4 bg-[#F8FAFC] space-y-2.5">
                      <div className="font-semibold text-[#103B4A]">Add New FAQ</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Question (EN)"
                          value={newFaq.qEn}
                          onChange={(e) => setNewFaq({ ...newFaq, qEn: e.target.value })}
                          className="px-3 py-2 rounded border border-slate-300 bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Question (BN)"
                          value={newFaq.qBn}
                          onChange={(e) => setNewFaq({ ...newFaq, qBn: e.target.value })}
                          className="px-3 py-2 rounded border border-slate-300 bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Answer (EN)"
                          value={newFaq.aEn}
                          onChange={(e) => setNewFaq({ ...newFaq, aEn: e.target.value })}
                          className="px-3 py-2 rounded border border-slate-300 bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Answer (BN)"
                          value={newFaq.aBn}
                          onChange={(e) => setNewFaq({ ...newFaq, aBn: e.target.value })}
                          className="px-3 py-2 rounded border border-slate-300 bg-white"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await authFetch('/api/admin/faqs', {
                              method: 'POST',
                              body: JSON.stringify({
                                question: { en: newFaq.qEn, bn: newFaq.qBn },
                                answer: { en: newFaq.aEn, bn: newFaq.aBn },
                                category: { en: 'General', bn: 'সাধারণ' },
                                status: 'published',
                              }),
                            });
                            setNewFaq({ qEn: '', qBn: '', aEn: '', aBn: '' });
                            await notifySaved('FAQ added.');
                          } catch (err) {
                            setErrorBanner((err as Error).message);
                          }
                        }}
                        className="px-3.5 py-2 rounded bg-[#103B4A] text-white font-semibold"
                      >
                        Add FAQ
                      </button>
                    </div>

                    {adminDb.faqs.map((f: FaqItem) => (
                      <div
                        key={f.id}
                        className="py-2.5 border-b border-slate-100 flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-semibold text-[#103B4A]">{f.question.en}</div>
                          <div className="text-slate-500 mt-0.5">{f.answer.en}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDelete({
                              label: `Delete FAQ "${f.question.en}"?`,
                              onConfirm: async () => {
                                await authFetch(`/api/admin/faqs/${f.id}`, { method: 'DELETE' });
                                await notifySaved('FAQ deleted.');
                              },
                            })
                          }
                          className="text-slate-400 hover:text-red-600 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {mediaSubTab === 'blog' && (
                  <div className="space-y-4 text-xs">
                    <div className="rounded-xl border border-slate-200 p-4 bg-[#F8FAFC] space-y-2.5">
                      <div className="font-semibold text-[#103B4A]">Create Dental Health Article</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="URL Slug (e.g. brushing-guide)"
                          value={newBlog.slug}
                          onChange={(e) => setNewBlog({ ...newBlog, slug: e.target.value })}
                          className="px-3 py-2 rounded border border-slate-300 bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Title (EN)"
                          value={newBlog.titleEn}
                          onChange={(e) => setNewBlog({ ...newBlog, titleEn: e.target.value })}
                          className="px-3 py-2 rounded border border-slate-300 bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Title (BN)"
                          value={newBlog.titleBn}
                          onChange={(e) => setNewBlog({ ...newBlog, titleBn: e.target.value })}
                          className="px-3 py-2 rounded border border-slate-300 bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Summary (EN)"
                          value={newBlog.summaryEn}
                          onChange={(e) => setNewBlog({ ...newBlog, summaryEn: e.target.value })}
                          className="px-3 py-2 rounded border border-slate-300 bg-white"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await authFetch('/api/admin/blog', {
                              method: 'POST',
                              body: JSON.stringify({
                                slug: newBlog.slug,
                                title: { en: newBlog.titleEn, bn: newBlog.titleBn },
                                summary: { en: newBlog.summaryEn, bn: newBlog.summaryBn },
                                content: {
                                  en: [newBlog.summaryEn],
                                  bn: [newBlog.summaryBn || newBlog.summaryEn],
                                },
                                category: { en: 'Oral Health', bn: 'মৌখিক স্বাস্থ্য' },
                                publishedDate: new Date().toISOString().slice(0, 10),
                                readMinutes: 3,
                                seoTitle: `${newBlog.titleEn} | CrownDent Dental Care`,
                                metaDescription: newBlog.summaryEn,
                                status: 'draft',
                              }),
                            });
                            setNewBlog({
                              slug: '',
                              titleEn: '',
                              titleBn: '',
                              summaryEn: '',
                              summaryBn: '',
                              bodyEn: '',
                              bodyBn: '',
                            });
                            await notifySaved('Draft blog article created.');
                          } catch (err) {
                            setErrorBanner((err as Error).message);
                          }
                        }}
                        className="px-3.5 py-2 rounded bg-[#103B4A] text-white font-semibold"
                      >
                        Save as Draft Article
                      </button>
                    </div>

                    {adminDb.blogPosts.map((post) => (
                      <div
                        key={post.id}
                        className="py-3 border-b border-slate-100 flex items-center justify-between gap-3"
                      >
                        <div>
                          <span className="font-semibold text-[#103B4A]">{post.title.en}</span>
                          <span className="mx-2 text-slate-300">·</span>
                          <span className="font-semibold text-[#159C98]">{post.status}</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={async () => {
                              const nextStatus =
                                post.status === 'published' ? 'draft' : 'published';
                              await authFetch(`/api/admin/blog/${post.id}`, {
                                method: 'PUT',
                                body: JSON.stringify({ status: nextStatus }),
                              });
                              await notifySaved(`Blog status set to ${nextStatus}.`);
                            }}
                            className="px-2.5 py-1 rounded border border-slate-300 font-semibold"
                          >
                            {post.status === 'published' ? 'Unpublish' : 'Publish'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDelete({
                                label: `Delete article "${post.title.en}"?`,
                                onConfirm: async () => {
                                  await authFetch(`/api/admin/blog/${post.id}`, {
                                    method: 'DELETE',
                                  });
                                  await notifySaved('Article deleted.');
                                },
                              })
                            }
                            className="text-slate-400 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* 7. SEO & CLIENT APPROVAL CHECKLIST TAB */}
            {activeTab === 'seo' && (
              <div className="space-y-6">
                <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <ClipboardList className="w-5 h-5 text-[#159C98]" />
                    <h2 className="font-display font-semibold text-lg text-[#103B4A]">
                      Pre-Launch Client Approval Checklist
                    </h2>
                  </div>
                  <div className="divide-y divide-slate-100 text-xs">
                    {adminDb.approvalChecklist.map((item) => (
                      <div
                        key={item.id}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <span className="font-semibold text-[#159C98]">{item.area}</span>
                          <div className="font-medium text-[#103B4A] mt-0.5">{item.label}</div>
                          <div className="text-slate-500 mt-0.5">{item.note}</div>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            const next = item.status === 'approved' ? 'pending' : 'approved';
                            await authFetch(`/api/admin/checklist/${item.id}`, {
                              method: 'PUT',
                              body: JSON.stringify({ status: next }),
                            });
                            await notifySaved(`Checklist "${item.area}" marked ${next}.`);
                          }}
                          className={`px-3 py-1.5 rounded-lg border font-semibold whitespace-nowrap shrink-0 ${
                            item.status === 'approved'
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                              : 'bg-amber-50 border-amber-200 text-amber-800'
                          }`}
                        >
                          {item.status === 'approved' ? 'Client Approved' : 'Pending Approval'}
                        </button>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                  <h2 className="font-display font-semibold text-lg text-[#103B4A]">
                    Page SEO Titles & Meta Descriptions
                  </h2>
                  <div className="space-y-4 text-xs">
                    {adminDb.seoPages.map((seo, idx) => (
                      <div
                        key={seo.route}
                        className="rounded-lg border border-slate-200 p-3.5 space-y-2 bg-[#F8FAFC]"
                      >
                        <div className="font-semibold text-[#103B4A]">
                          {seo.label} ({seo.route})
                        </div>
                        <input
                          type="text"
                          value={seo.seoTitle}
                          onChange={(e) => {
                            const next = [...adminDb.seoPages];
                            next[idx] = { ...seo, seoTitle: e.target.value };
                            setAdminDb({ ...adminDb, seoPages: next });
                          }}
                          className="w-full px-3 py-1.5 rounded border border-slate-300 bg-white"
                        />
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={seo.metaDescription}
                            onChange={(e) => {
                              const next = [...adminDb.seoPages];
                              next[idx] = { ...seo, metaDescription: e.target.value };
                              setAdminDb({ ...adminDb, seoPages: next });
                            }}
                            className="flex-1 px-3 py-1.5 rounded border border-slate-300 bg-white"
                          />
                          <button
                            type="button"
                            onClick={async () => {
                              await authFetch(`/api/admin/seo/${idx}`, {
                                method: 'PUT',
                                body: JSON.stringify(adminDb.seoPages[idx]),
                              });
                              await notifySaved(`SEO updated for ${seo.route}.`);
                            }}
                            className="px-3 py-1.5 rounded bg-[#103B4A] text-white font-semibold shrink-0"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
