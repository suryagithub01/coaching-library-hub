import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AdminDashboard } from './components/AdminDashboard';
import { CoachingSection } from './components/CoachingSection';
import { ContactPage } from './components/ContactPage';
import { HomePage } from './components/HomePage';
import { LibrarySection } from './components/LibrarySection';
import { type ActiveTab, Navbar } from './components/Navbar';
import {
  DEFAULT_SETTINGS,
  INITIAL_BATCHES,
  INITIAL_BOOKINGS,
  INITIAL_NOTICES,
  INITIAL_STUDENTS,
  INITIAL_STUDY_LOGS,
  LIBRARY_SHIFTS,
} from './data/seedData';
import type {
  AppSettings,
  CoachingBatch,
  CoachingStudent,
  ExamPrep,
  LibraryBooking,
  LibraryShift,
  NoticeItem,
  StudyLog,
} from './types';
import { storage } from './utils/storage';

function isAdminPath(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.replace(/\/+$/, '') === '/admin';
}

export function App() {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(isAdminPath);
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [settings, setSettings] = useState<AppSettings>(() =>
    storage.getSettings(DEFAULT_SETTINGS)
  );
  const [shifts, setShifts] = useState<LibraryShift[]>(() =>
    storage.getShifts(LIBRARY_SHIFTS)
  );
  const [bookings, setBookings] = useState<LibraryBooking[]>(() =>
    storage.getBookings(INITIAL_BOOKINGS)
  );
  const [studyLogs, setStudyLogs] = useState<StudyLog[]>(() =>
    storage.getStudyLogs(INITIAL_STUDY_LOGS)
  );
  const [batches, setBatches] = useState<CoachingBatch[]>(() =>
    storage.getBatches(INITIAL_BATCHES)
  );
  const [students, setStudents] = useState<CoachingStudent[]>(() =>
    storage.getStudents(INITIAL_STUDENTS)
  );
  const [notices, setNotices] = useState<NoticeItem[]>(() =>
    storage.getNotices(INITIAL_NOTICES)
  );

  useEffect(() => {
    const onPopState = () => setIsAdminRoute(isAdminPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    storage.setSettings(settings);
  }, [settings]);

  useEffect(() => {
    storage.setShifts(shifts);
  }, [shifts]);

  useEffect(() => {
    storage.setBookings(bookings);
  }, [bookings]);

  useEffect(() => {
    storage.setStudyLogs(studyLogs);
  }, [studyLogs]);

  useEffect(() => {
    storage.setBatches(batches);
  }, [batches]);

  useEffect(() => {
    storage.setStudents(students);
  }, [students]);

  useEffect(() => {
    storage.setNotices(notices);
  }, [notices]);

  useEffect(() => {
    const metaMap: Record<ActiveTab, { title: string; desc: string }> = {
      home: {
        title: `${settings.instituteName} | Class 5th–12th Coaching & Silent Study Library in Dalmianagar`,
        desc: 'SPB Coaching & Library at Ekta Chowk, Dalmianagar. Class 5th–12th coaching batches and 4-hour silent library shifts (6 AM–10 PM).',
      },
      coaching: {
        title: `Coaching Classes (5th–12th) | ${settings.instituteName}`,
        desc: 'Check live seat availability for Class 5th–10th and 11th–12th Science & Commerce batches and apply online.',
      },
      library: {
        title: `Silent Study Library (6 AM–10 PM) | ${settings.instituteName}`,
        desc: 'Book silent library seats in 4-hour shifts (6–10 AM, 10–2 PM, 2–6 PM, 6–10 PM) for UPSC, SSC & Banking prep.',
      },
      about: {
        title: `About Us | ${settings.instituteName} (Part of SPB)`,
        desc: 'Learn about SPB Coaching & Library, our AC cabins, Wi-Fi, 4-hour library shifts, and Class 5th–12th faculty.',
      },
      contact: {
        title: `Contact Us | ${settings.instituteName} — Ekta Chowk, Dalmianagar`,
        desc: `Contact SPB Coaching & Library at ${settings.address}. Call or WhatsApp +91 ${settings.adminWhatsapp} or email ${settings.email}.`,
      },
    };
    const current = isAdminRoute
      ? {
          title: `Owner Admin | ${settings.instituteName}`,
          desc: 'Owner Admin Portal for SPB Coaching & Library.',
        }
      : metaMap[activeTab];
    document.title = current.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', current.desc);
  }, [activeTab, isAdminRoute, settings]);

  const handleExitAdmin = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
    setActiveTab('home');
  };

  const handleAddBookings = (newBookings: LibraryBooking[]) => {
    setBookings((prev) => [...newBookings, ...prev]);
  };

  const handleRemoveBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  const handleRenewBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        const d = new Date(b.expiryDate);
        d.setDate(d.getDate() + 30);
        return {
          ...b,
          expiryDate: d.toISOString().split('T')[0],
          status: 'Active',
        };
      })
    );
  };

  const handleUpdateShiftFee = (shiftId: string, fee: number) => {
    setShifts((prev) =>
      prev.map((s) => (s.id === shiftId ? { ...s, monthlyFee: fee } : s))
    );
  };

  const handleCheckIn = (
    studentName: string,
    seatNumber: string,
    examPrep: ExamPrep
  ) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    const newLog: StudyLog = {
      id: `sl-${Date.now()}`,
      studentName,
      seatNumber,
      examPrep,
      date: now.toISOString().split('T')[0],
      checkInTime: timeStr,
      hoursLogged: 0.5,
      streakDays: 1,
      isActiveNow: true,
    };
    setStudyLogs((prev) => [newLog, ...prev]);
  };

  const handleCheckOut = (logId: string) => {
    const timeStr = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    setStudyLogs((prev) =>
      prev.map((log) =>
        log.id === logId
          ? {
              ...log,
              isActiveNow: false,
              checkOutTime: timeStr,
              hoursLogged: Number((log.hoursLogged + 3.5).toFixed(1)),
            }
          : log
      )
    );
  };

  const handleAddStudent = (student: CoachingStudent, batchId: string) => {
    setStudents((prev) => [student, ...prev]);
    setBatches((prev) =>
      prev.map((b) =>
        b.id === batchId
          ? { ...b, occupiedSeats: Math.min(b.totalSeats, b.occupiedSeats + 1) }
          : b
      )
    );
  };

  const handleDeleteStudent = (studentId: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== studentId));
  };

  const handleToggleFeeStatus = (studentId: string) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === studentId
          ? { ...s, feeStatus: s.feeStatus === 'Paid' ? 'Due' : 'Paid' }
          : s
      )
    );
  };

  const handleToggleAttendance = (studentId: string) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === studentId ? { ...s, presentToday: !s.presentToday } : s
      )
    );
  };

  const handleAddBatch = (batch: CoachingBatch) => {
    setBatches((prev) => [batch, ...prev]);
  };

  const handleDeleteBatch = (batchId: string) => {
    setBatches((prev) => prev.filter((b) => b.id !== batchId));
  };

  const handleAddNotice = (notice: NoticeItem) => {
    setNotices((prev) => [notice, ...prev]);
  };

  const handleDeleteNotice = (noticeId: string) => {
    setNotices((prev) => prev.filter((n) => n.id !== noticeId));
  };

  const handleResetDemo = () => {
    storage.resetAll();
    setSettings(DEFAULT_SETTINGS);
    setShifts(LIBRARY_SHIFTS);
    setBookings(INITIAL_BOOKINGS);
    setStudyLogs(INITIAL_STUDY_LOGS);
    setBatches(INITIAL_BATCHES);
    setStudents(INITIAL_STUDENTS);
    setNotices(INITIAL_NOTICES);
  };

  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-slate-50">
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/images/spb-logo.jpg"
                alt="SPB Logo"
                className="w-9 h-9 rounded-lg object-cover border border-slate-200 bg-white shrink-0"
              />
              <div>
                <h1 className="text-sm sm:text-base font-bold text-slate-900">
                  {settings.instituteName} — Owner Admin
                </h1>
                <p className="text-[11px] text-slate-500">Centralized Management Portal</p>
              </div>
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <AdminDashboard
            students={students}
            batches={batches}
            bookings={bookings}
            shifts={shifts}
            studyLogs={studyLogs}
            notices={notices}
            settings={settings}
            onToggleFeeStatus={handleToggleFeeStatus}
            onToggleAttendance={handleToggleAttendance}
            onDeleteStudent={handleDeleteStudent}
            onAddBatch={handleAddBatch}
            onDeleteBatch={handleDeleteBatch}
            onRemoveBooking={handleRemoveBooking}
            onRenewBooking={handleRenewBooking}
            onUpdateShiftFee={handleUpdateShiftFee}
            onCheckIn={handleCheckIn}
            onCheckOut={handleCheckOut}
            onAddNotice={handleAddNotice}
            onDeleteNotice={handleDeleteNotice}
            onUpdateSettings={setSettings}
            onResetDemo={handleResetDemo}
            onExitAdmin={handleExitAdmin}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 pb-20 md:pb-0">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        settings={settings}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'home' && (
          <HomePage
            settings={settings}
            bookings={bookings}
            batches={batches}
            studyLogs={studyLogs}
            notices={notices}
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === 'library' && (
          <LibrarySection
            shifts={shifts}
            bookings={bookings}
            onAddBookings={handleAddBookings}
            settings={settings}
          />
        )}
        {activeTab === 'coaching' && (
          <CoachingSection
            batches={batches}
            onAddStudent={handleAddStudent}
            settings={settings}
          />
        )}
        {activeTab === 'about' && (
          <AboutPage settings={settings} onNavigate={setActiveTab} />
        )}
        {activeTab === 'contact' && <ContactPage settings={settings} />}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <img
              src="/images/spb-logo.jpg"
              alt="SPB Logo"
              className="w-10 h-10 rounded-lg object-cover border border-slate-200 bg-white shrink-0 hidden sm:block"
            />
            <div className="space-y-0.5">
              <div>
                <strong className="text-slate-800">{settings.instituteName}</strong> • A Part of{' '}
                <a
                  href="https://satish-pustak1.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-600 font-semibold hover:underline"
                >
                  SPB (Satish Pustak Bhandar)
                </a>
              </div>
              <div>
                {settings.address} • +91 {settings.adminWhatsapp} • {settings.email}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-medium">
            <button onClick={() => setActiveTab('home')} className="hover:text-slate-900 cursor-pointer">
              Home
            </button>
            <button onClick={() => setActiveTab('coaching')} className="hover:text-indigo-600 cursor-pointer">
              Coaching
            </button>
            <button onClick={() => setActiveTab('library')} className="hover:text-teal-600 cursor-pointer">
              Library
            </button>
            <button onClick={() => setActiveTab('about')} className="hover:text-slate-900 cursor-pointer">
              About Us
            </button>
            <button onClick={() => setActiveTab('contact')} className="hover:text-slate-900 cursor-pointer">
              Contact Us
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
