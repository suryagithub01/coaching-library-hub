import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AdminDashboard } from './components/AdminDashboard';
import { CoachingSection } from './components/CoachingSection';
import { ContactPage } from './components/ContactPage';
import { HomePage } from './components/HomePage';
import { LibrarySection } from './components/LibrarySection';
import { type ActiveTab, Navbar } from './components/Navbar';
import { StudyEngagementSection } from './components/StudyEngagementSection';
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

export function App() {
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

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 pb-20 md:pb-0">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        settings={settings}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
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
        {activeTab === 'engagement' && (
          <StudyEngagementSection
            studyLogs={studyLogs}
            onCheckIn={handleCheckIn}
            onCheckOut={handleCheckOut}
          />
        )}
        {activeTab === 'about' && (
          <AboutPage settings={settings} onNavigate={setActiveTab} />
        )}
        {activeTab === 'contact' && <ContactPage settings={settings} />}
        {activeTab === 'admin' && (
          <AdminDashboard
            students={students}
            batches={batches}
            bookings={bookings}
            shifts={shifts}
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
            onAddNotice={handleAddNotice}
            onDeleteNotice={handleDeleteNotice}
            onUpdateSettings={setSettings}
            onResetDemo={handleResetDemo}
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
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
          <div className="flex flex-wrap items-center gap-4 font-medium">
            <button onClick={() => setActiveTab('home')} className="hover:text-indigo-600 cursor-pointer">
              Home
            </button>
            <button onClick={() => setActiveTab('about')} className="hover:text-indigo-600 cursor-pointer">
              About Us
            </button>
            <button onClick={() => setActiveTab('contact')} className="hover:text-indigo-600 cursor-pointer">
              Contact Us
            </button>
            <button onClick={() => setActiveTab('library')} className="hover:text-indigo-600 cursor-pointer">
              Library
            </button>
            <button onClick={() => setActiveTab('coaching')} className="hover:text-indigo-600 cursor-pointer">
              Coaching
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
