import React from 'react';
import {
  Armchair,
  ArrowRight,
  Bell,
  BookOpen,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { LIBRARY_SEATS } from '../data/seedData';
import type {
  AppSettings,
  CoachingBatch,
  LibraryBooking,
  NoticeItem,
  StudyLog,
} from '../types';
import type { ActiveTab } from './Navbar';

interface HomePageProps {
  settings: AppSettings;
  bookings: LibraryBooking[];
  batches: CoachingBatch[];
  studyLogs: StudyLog[];
  notices: NoticeItem[];
  onNavigate: (tab: ActiveTab) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  settings,
  bookings,
  batches,
  notices,
  onNavigate,
}) => {
  const totalShiftSlots = LIBRARY_SEATS.length * 4;
  const freeShiftSlots = Math.max(0, totalShiftSlots - bookings.length);
  const openCoachingSeats = batches.reduce(
    (sum, b) => sum + Math.max(0, b.totalSeats - b.occupiedSeats),
    0
  );

  return (
    <div className="space-y-10">
      {/* Minimal Clean Hero */}
      <section className="text-center max-w-3xl mx-auto pt-4 sm:pt-8 space-y-4">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-100 px-3.5 py-1 rounded-full">
          A Part of SPB • Satish Pustak Bhandar
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          {settings.instituteName}
        </h2>
        <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
          Two dedicated wings under one trusted name — <strong>School Coaching (Class 5th–12th)</strong> and a <strong>Silent Study Library (6 AM – 10 PM)</strong> for competitive exam aspirants.
        </p>
      </section>

      {/* Two Separate Vertical Cards (Distinct Colors & Clear Actions) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Coaching Card — Indigo Theme */}
        <div className="bg-white rounded-3xl border-2 border-indigo-100 p-6 sm:p-8 shadow-xs hover:border-indigo-300 transition flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full">
                <BookOpen className="w-3.5 h-3.5" />
                Coaching Wing
              </div>
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">
                {openCoachingSeats} seats open
              </span>
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900">
              Coaching Classes (5th – 12th)
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Separate batches for Class 5th–8th, Class 9th–10th Board, and Class 11th–12th (Science & Commerce) with live seat tracking and parent WhatsApp updates.
            </p>

            <ul className="space-y-2 text-sm text-slate-700 pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                Live batch-wise seat availability
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                Online admission & 0%-fee UPI payment
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                WhatsApp fee receipts & attendance alerts
              </li>
            </ul>
          </div>

          <button
            onClick={() => onNavigate('coaching')}
            className="mt-6 w-full py-3 px-5 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 transition inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            Explore Coaching Batches
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Library Card — Teal Theme */}
        <div className="bg-white rounded-3xl border-2 border-teal-100 p-6 sm:p-8 shadow-xs hover:border-teal-300 transition flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                <Armchair className="w-3.5 h-3.5" />
                Library Wing
              </div>
              <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-lg">
                {freeShiftSlots} shift slots free
              </span>
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900">
              Silent Study Library (6 AM – 10 PM)
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Built for UPSC, SSC, Banking, Railways & State PCS students. Pick your exact seat on our movie-hall seat map in flexible 4-hour shifts.
            </p>

            <ul className="space-y-2 text-sm text-slate-700 pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                4-hour shifts (6–10 AM, 10–2 PM, 2–6 PM, 6–10 PM)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                AC Cabin, Silent Zone & Window Desks
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                Daily Desk QR Check-in & study hours tracker
              </li>
            </ul>
          </div>

          <button
            onClick={() => onNavigate('library')}
            className="mt-6 w-full py-3 px-5 rounded-xl bg-teal-600 text-white text-sm font-bold hover:bg-teal-700 transition inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            View Library Seat Map
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Minimal Notice Strip */}
      {notices.length > 0 && (
        <section className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col md:flex-row md:items-center gap-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100 px-3 py-1.5 rounded-xl shrink-0 self-start md:self-auto">
            <Bell className="w-3.5 h-3.5" />
            Notices
          </div>
          <div className="flex-1 flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-slate-600">
            {notices.slice(0, 3).map((n) => (
              <div key={n.id}>
                <span className="font-bold text-slate-900 mr-1">[{n.category}]</span>
                <span>{n.title}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Subtle Part of SPB Stationary Link */}
      <section className="bg-slate-100 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-sm text-slate-700">
          <strong className="text-slate-900">Part of SPB:</strong> Need textbooks, registers, or competitive exam guides? Visit our stationary store.
        </div>
        <a
          href="https://satish-pustak1.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs font-bold hover:bg-slate-50 transition shrink-0 self-start sm:self-auto"
        >
          Visit SPB Stationary
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>
    </div>
  );
};
