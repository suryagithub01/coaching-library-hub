import React, { useState } from 'react';
import {
  Bell,
  CalendarPlus,
  CheckCircle2,
  Lock,
  MessageCircle,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Trash2,
  Unlock,
  UserCheck,
  UserX,
} from 'lucide-react';
import { StudyEngagementSection } from './StudyEngagementSection';
import type {
  AppSettings,
  CoachingBatch,
  CoachingStudent,
  ExamPrep,
  LibraryBooking,
  LibraryShift,
  NoticeItem,
  StudyLog,
} from '../types';
import { buildWhatsAppUrl } from '../utils/storage';

interface AdminDashboardProps {
  students: CoachingStudent[];
  batches: CoachingBatch[];
  bookings: LibraryBooking[];
  shifts: LibraryShift[];
  studyLogs: StudyLog[];
  notices: NoticeItem[];
  settings: AppSettings;
  onToggleFeeStatus: (studentId: string) => void;
  onToggleAttendance: (studentId: string) => void;
  onDeleteStudent: (studentId: string) => void;
  onAddBatch: (batch: CoachingBatch) => void;
  onDeleteBatch: (batchId: string) => void;
  onRemoveBooking: (bookingId: string) => void;
  onRenewBooking: (bookingId: string) => void;
  onUpdateShiftFee: (shiftId: string, fee: number) => void;
  onCheckIn: (studentName: string, seatNumber: string, examPrep: ExamPrep) => void;
  onCheckOut: (logId: string) => void;
  onAddNotice: (notice: NoticeItem) => void;
  onDeleteNotice: (noticeId: string) => void;
  onUpdateSettings: (newSettings: AppSettings) => void;
  onResetDemo: () => void;
  onExitAdmin: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  students,
  batches,
  bookings,
  shifts,
  studyLogs,
  notices,
  settings,
  onToggleFeeStatus,
  onToggleAttendance,
  onDeleteStudent,
  onAddBatch,
  onDeleteBatch,
  onRemoveBooking,
  onRenewBooking,
  onUpdateShiftFee,
  onCheckIn,
  onCheckOut,
  onAddNotice,
  onDeleteNotice,
  onUpdateSettings,
  onResetDemo,
  onExitAdmin,
}) => {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('spb_admin_auth') === '1';
    } catch {
      return false;
    }
  });
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState(false);

  const [activeSubTab, setActiveSubTab] = useState<
    'coaching' | 'batches' | 'library' | 'studylogs' | 'notices' | 'settings'
  >('coaching');

  const [studentSearch, setStudentSearch] = useState('');
  const [feeFilter, setFeeFilter] = useState<'all' | 'Paid' | 'Due' | 'Pending Verification'>('all');
  const [shiftFilter, setShiftFilter] = useState<string>('all');

  // New batch form
  const [newBatchClass, setNewBatchClass] = useState('');
  const [newBatchGroup, setNewBatchGroup] = useState<'5th-8th' | '9th-10th' | '11th-12th'>('9th-10th');
  const [newBatchStream, setNewBatchStream] = useState('');
  const [newBatchTiming, setNewBatchTiming] = useState('');
  const [newBatchTeacher, setNewBatchTeacher] = useState('');
  const [newBatchSeats, setNewBatchSeats] = useState(35);
  const [newBatchFee, setNewBatchFee] = useState(1000);

  // New notice form
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeCategory, setNoticeCategory] = useState<'Coaching' | 'Library' | 'Exam Alert'>('Coaching');

  // Settings form
  const [settingsForm, setSettingsForm] = useState<AppSettings>(settings);
  const [savedNotice, setSavedNotice] = useState(false);

  const paidCount = students.filter((s) => s.feeStatus === 'Paid').length;
  const dueCount = students.filter((s) => s.feeStatus !== 'Paid').length;
  const totalFeeCollected = students
    .filter((s) => s.feeStatus === 'Paid')
    .reduce((sum, s) => sum + s.feeAmount, 0);

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.studentName.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.className.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.parentWhatsapp.includes(studentSearch);
    const matchesFee = feeFilter === 'all' || s.feeStatus === feeFilter;
    return matchesSearch && matchesFee;
  });

  const filteredBookings =
    shiftFilter === 'all'
      ? bookings
      : bookings.filter((b) => b.shiftId === shiftFilter);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      loginId.trim() === settings.adminId &&
      password === settings.adminPassword
    ) {
      setUnlocked(true);
      setAuthError(false);
      setLoginId('');
      setPassword('');
      try {
        sessionStorage.setItem('spb_admin_auth', '1');
      } catch {
        // ignore
      }
    } else {
      setAuthError(true);
    }
  };

  const handleLogout = () => {
    setUnlocked(false);
    try {
      sessionStorage.removeItem('spb_admin_auth');
    } catch {
      // ignore
    }
  };

  const handleCreateBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBatchClass.trim() || !newBatchTiming.trim()) return;
    onAddBatch({
      id: `cb-${Date.now()}`,
      className: newBatchClass.trim(),
      group: newBatchGroup,
      stream: newBatchStream.trim() || 'All Subjects',
      timing: newBatchTiming.trim(),
      days: 'Mon – Sat',
      totalSeats: Number(newBatchSeats) || 30,
      occupiedSeats: 0,
      monthlyFee: Number(newBatchFee) || 1000,
      teacher: newBatchTeacher.trim() || 'Faculty',
    });
    setNewBatchClass('');
    setNewBatchStream('');
    setNewBatchTiming('');
    setNewBatchTeacher('');
  };

  const handleCreateNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim()) return;
    onAddNotice({
      id: `n-${Date.now()}`,
      title: noticeTitle.trim(),
      category: noticeCategory,
      date: new Date().toISOString().split('T')[0],
    });
    setNoticeTitle('');
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(settingsForm);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  if (!unlocked) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-7 shadow-sm space-y-5">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">Owner Admin Login</h2>
            <p className="text-xs text-slate-500">
              {settings.instituteName} • Restricted to Owner
            </p>
          </div>
          <form onSubmit={handleUnlock} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Owner Login ID
              </label>
              <input
                type="text"
                required
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="Enter Login ID"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
            {authError && (
              <p className="text-xs text-rose-600 font-semibold text-center">
                Invalid Login ID or Password.
              </p>
            )}
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 cursor-pointer transition"
            >
              Sign In to Admin Panel
            </button>
          </form>
          <div className="pt-2 border-t border-slate-100 text-center">
            <button
              onClick={onExitAdmin}
              className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              ← Back to Public Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Coaching Students</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{students.length}</div>
          <div className="text-xs text-emerald-600 font-medium mt-1">{paidCount} Fees Paid</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Pending / Due Fees</div>
          <div className="text-2xl font-extrabold text-rose-600 mt-1">{dueCount}</div>
          <div className="text-xs text-slate-500 mt-1">1-click WhatsApp reminder</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Coaching Fee Collected</div>
          <div className="text-2xl font-extrabold text-indigo-700 mt-1">₹{totalFeeCollected}</div>
          <div className="text-xs text-slate-500 mt-1">0% gateway fee via UPI</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Library Shift Bookings</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{bookings.length}</div>
          <div className="text-xs text-slate-500 mt-1">Across 4 shifts (6AM–10PM)</div>
        </div>
      </div>

      {/* Centralized Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 mb-5">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'coaching', label: 'Students & WhatsApp' },
                { id: 'batches', label: 'Manage Batches' },
                { id: 'library', label: 'Library & Shifts' },
                { id: 'studylogs', label: 'Study Logs (Private)' },
                { id: 'notices', label: 'Notice Board' },
                { id: 'settings', label: 'UPI & Settings' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer transition ${
                  activeSubTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onExitAdmin}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Public Site
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Unlock className="w-3.5 h-3.5" />
              Logout
            </button>
            <button
              onClick={onResetDemo}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Demo
            </button>
          </div>
        </div>

        {/* 1. Coaching Students & WhatsApp */}
        {activeSubTab === 'coaching' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Search student, class, or WhatsApp..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['all', 'Paid', 'Due', 'Pending Verification'] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setFeeFilter(status)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      feeFilter === status
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {status === 'all' ? 'All' : status}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                    <th className="py-2.5 pr-3">Student & Class</th>
                    <th className="py-2.5 pr-3">Parent & WhatsApp</th>
                    <th className="py-2.5 pr-3">Today</th>
                    <th className="py-2.5 pr-3">Fee Status</th>
                    <th className="py-2.5">1-Click WhatsApp & Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((st) => {
                    const feeMsg =
                      st.feeStatus === 'Paid'
                        ? `Namaste ${st.parentName} ji, Fee Receipt from *${settings.instituteName}*: ₹${st.feeAmount} received for *${st.studentName}* (${st.className}). Thank you!`
                        : `Namaste ${st.parentName} ji, gentle reminder from *${settings.instituteName}*: Monthly coaching fee of ₹${st.feeAmount} for *${st.studentName}* (${st.className}) is pending. Please pay via UPI (${settings.upiId}) or at the desk.`;

                    const absentMsg = `Namaste ${st.parentName} ji, *${st.studentName}* is marked *ABSENT* today in ${st.className} (${st.batchLabel}) at *${settings.instituteName}*. Please let us know if everything is fine.`;

                    return (
                      <tr key={st.id} className="hover:bg-slate-50">
                        <td className="py-3 pr-3">
                          <div className="font-bold text-slate-900">{st.studentName}</div>
                          <div className="text-xs text-slate-500">
                            {st.className} • {st.batchLabel}
                          </div>
                        </td>
                        <td className="py-3 pr-3">
                          <div className="font-medium text-slate-800">{st.parentName}</div>
                          <div className="text-xs text-slate-500">{st.parentWhatsapp}</div>
                        </td>
                        <td className="py-3 pr-3">
                          <button
                            onClick={() => onToggleAttendance(st.id)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                              st.presentToday
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-rose-50 text-rose-700 border border-rose-200'
                            }`}
                          >
                            {st.presentToday ? (
                              <>
                                <UserCheck className="w-3.5 h-3.5" /> Present
                              </>
                            ) : (
                              <>
                                <UserX className="w-3.5 h-3.5" /> Absent
                              </>
                            )}
                          </button>
                        </td>
                        <td className="py-3 pr-3">
                          <button
                            onClick={() => onToggleFeeStatus(st.id)}
                            title="Click to toggle Paid / Due"
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                              st.feeStatus === 'Paid'
                                ? 'bg-emerald-100 text-emerald-800'
                                : st.feeStatus === 'Pending Verification'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            ₹{st.feeAmount} • {st.feeStatus}
                          </button>
                        </td>
                        <td className="py-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <a
                              href={buildWhatsAppUrl(st.parentWhatsapp, feeMsg)}
                              target="_blank"
                              rel="noreferrer"
                              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-white transition ${
                                st.feeStatus === 'Paid'
                                  ? 'bg-emerald-600 hover:bg-emerald-700'
                                  : 'bg-amber-600 hover:bg-amber-700'
                              }`}
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              {st.feeStatus === 'Paid' ? 'Receipt' : 'Remind'}
                            </a>

                            {!st.presentToday && (
                              <a
                                href={buildWhatsAppUrl(st.parentWhatsapp, absentMsg)}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 text-white hover:bg-rose-700 transition"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                Absent Alert
                              </a>
                            )}

                            <button
                              onClick={() => onDeleteStudent(st.id)}
                              title="Remove student"
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-200 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 2. Manage Coaching Batches */}
        {activeSubTab === 'batches' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handleCreateBatch}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3 h-fit"
            >
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-indigo-600" />
                Add New Coaching Batch
              </h4>
              <input
                type="text"
                required
                value={newBatchClass}
                onChange={(e) => setNewBatchClass(e.target.value)}
                placeholder="Class Name (e.g. Class 10th Evening)"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newBatchGroup}
                  onChange={(e) =>
                    setNewBatchGroup(e.target.value as '5th-8th' | '9th-10th' | '11th-12th')
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="5th-8th">5th–8th</option>
                  <option value="9th-10th">9th–10th</option>
                  <option value="11th-12th">11th–12th</option>
                </select>
                <input
                  type="text"
                  value={newBatchTiming}
                  onChange={(e) => setNewBatchTiming(e.target.value)}
                  placeholder="4:00 PM – 5:30 PM"
                  required
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
              <input
                type="text"
                value={newBatchStream}
                onChange={(e) => setNewBatchStream(e.target.value)}
                placeholder="Subjects (e.g. Maths & Science)"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              />
              <input
                type="text"
                value={newBatchTeacher}
                onChange={(e) => setNewBatchTeacher(e.target.value)}
                placeholder="Faculty Name"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Total Seats</label>
                  <input
                    type="number"
                    value={newBatchSeats}
                    onChange={(e) => setNewBatchSeats(Number(e.target.value))}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600">Monthly Fee (₹)</label>
                  <input
                    type="number"
                    value={newBatchFee}
                    onChange={(e) => setNewBatchFee(Number(e.target.value))}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-sm bg-white"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 cursor-pointer"
              >
                Create Batch
              </button>
            </form>

            <div className="lg:col-span-2 space-y-2.5">
              {batches.map((b) => (
                <div
                  key={b.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50"
                >
                  <div>
                    <div className="font-bold text-slate-900 text-sm">
                      {b.className}{' '}
                      <span className="text-xs font-semibold text-indigo-600">({b.group})</span>
                    </div>
                    <div className="text-xs text-slate-500">
                      {b.timing} • {b.teacher} • {b.occupiedSeats}/{b.totalSeats} seats • ₹{b.monthlyFee}/mo
                    </div>
                  </div>
                  <button
                    onClick={() => onDeleteBatch(b.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 text-rose-600 text-xs font-semibold hover:bg-rose-50 cursor-pointer self-start sm:self-auto"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Library Bookings & Shift Pricing */}
        {activeSubTab === 'library' && (
          <div className="space-y-6">
            {/* Shift Fee Editor */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {shifts.map((s) => (
                <div
                  key={s.id}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-900">{s.shortTime}</div>
                    <div className="text-[11px] text-slate-500">{s.name}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-slate-500">₹</span>
                    <input
                      type="number"
                      value={s.monthlyFee}
                      onChange={(e) =>
                        onUpdateShiftFee(s.id, Math.max(0, Number(e.target.value)))
                      }
                      className="w-16 px-2 py-1 rounded-lg border border-slate-300 text-xs font-bold bg-white text-right"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setShiftFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  shiftFilter === 'all'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                All Shifts ({bookings.length})
              </button>
              {shifts.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setShiftFilter(s.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    shiftFilter === s.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {s.shortTime}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                    <th className="py-2.5 pr-3">Seat</th>
                    <th className="py-2.5 pr-3">Shift</th>
                    <th className="py-2.5 pr-3">Student</th>
                    <th className="py-2.5 pr-3">Expiry</th>
                    <th className="py-2.5">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredBookings.map((b) => {
                    const shift = shifts.find((s) => s.id === b.shiftId);
                    const reminderMsg = `Hi ${b.studentName}, your Library Seat *${b.seatNumber}* (${shift?.timeRange}) at *${settings.instituteName}* is valid till ${b.expiryDate}. Please renew on time via UPI (${settings.upiId}).`;

                    return (
                      <tr key={b.id} className="hover:bg-slate-50">
                        <td className="py-3 pr-3 font-bold text-indigo-700">{b.seatNumber}</td>
                        <td className="py-3 pr-3 text-xs font-medium text-slate-700">
                          {shift?.timeRange}
                        </td>
                        <td className="py-3 pr-3">
                          <div className="font-semibold text-slate-900">{b.studentName}</div>
                          <div className="text-xs text-slate-500">
                            {b.examPrep} • {b.phone}
                          </div>
                        </td>
                        <td className="py-3 pr-3">
                          <span
                            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                              b.status === 'Expiring Soon'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {b.expiryDate}
                          </span>
                        </td>
                        <td className="py-3 flex flex-wrap items-center gap-2">
                          <button
                            onClick={() => onRenewBooking(b.id)}
                            title="Extend expiry +30 days"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold hover:bg-indigo-100 cursor-pointer"
                          >
                            <CalendarPlus className="w-3.5 h-3.5" />
                            +30d
                          </button>
                          <a
                            href={buildWhatsAppUrl(b.phone, reminderMsg)}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            WhatsApp
                          </a>
                          <button
                            onClick={() => onRemoveBooking(b.id)}
                            title="Release seat"
                            className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. Private Study Logs */}
        {activeSubTab === 'studylogs' && (
          <StudyEngagementSection
            studyLogs={studyLogs}
            onCheckIn={onCheckIn}
            onCheckOut={onCheckOut}
          />
        )}

        {/* 5. Notice Board Manager */}
        {activeSubTab === 'notices' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handleCreateNotice}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3 h-fit"
            >
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-indigo-600" />
                Post New Notice
              </h4>
              <select
                value={noticeCategory}
                onChange={(e) =>
                  setNoticeCategory(e.target.value as 'Coaching' | 'Library' | 'Exam Alert')
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              >
                <option value="Coaching">Coaching</option>
                <option value="Library">Library</option>
                <option value="Exam Alert">Exam Alert</option>
              </select>
              <textarea
                rows={3}
                required
                value={noticeTitle}
                onChange={(e) => setNoticeTitle(e.target.value)}
                placeholder="Write announcement for students & parents..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 cursor-pointer"
              >
                Publish Notice
              </button>
            </form>

            <div className="lg:col-span-2 space-y-2.5">
              {notices.map((n) => (
                <div
                  key={n.id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200"
                >
                  <div>
                    <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                      {n.category}
                    </span>
                    <p className="text-sm font-medium text-slate-900 mt-1">{n.title}</p>
                    <span className="text-xs text-slate-400">{n.date}</span>
                  </div>
                  <button
                    onClick={() => onDeleteNotice(n.id)}
                    className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. Settings Tab */}
        {activeSubTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="max-w-xl space-y-4">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <Settings className="w-4 h-4 text-indigo-600" />
              Institute, UPI & Admin Security Settings
            </h4>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Institute / Library Name
              </label>
              <input
                type="text"
                value={settingsForm.instituteName}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, instituteName: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Address / Location
                </label>
                <input
                  type="text"
                  value={settingsForm.address}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, address: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contact Email ID
                </label>
                <input
                  type="email"
                  value={settingsForm.email}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, email: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your UPI ID
                </label>
                <input
                  type="text"
                  value={settingsForm.upiId}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, upiId: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Admin WhatsApp
                </label>
                <input
                  type="tel"
                  value={settingsForm.adminWhatsapp}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, adminWhatsapp: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Owner Login ID
                </label>
                <input
                  type="text"
                  value={settingsForm.adminId}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, adminId: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>
            <div className="max-w-xs">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Owner Password
              </label>
              <input
                type="password"
                value={settingsForm.adminPassword}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, adminPassword: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 cursor-pointer"
              >
                Save Settings
              </button>
              {savedNotice && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" /> Saved!
                </span>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
