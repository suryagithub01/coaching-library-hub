import React from 'react';
import {
  Armchair,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageCircle,
  Sparkles,
  Users,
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
  studyLogs,
  notices,
  onNavigate,
}) => {
  const totalShiftSlots = LIBRARY_SEATS.length * 4;
  const freeShiftSlots = Math.max(0, totalShiftSlots - bookings.length);
  const openCoachingSeats = batches.reduce(
    (sum, b) => sum + Math.max(0, b.totalSeats - b.occupiedSeats),
    0
  );
  const activeReaders = studyLogs.filter((l) => l.isActiveNow).length;

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-800 via-indigo-700 to-violet-700 text-white p-6 sm:p-10 shadow-xl">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-20 w-72 h-72 bg-violet-400/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold bg-white/15 backdrop-blur px-3.5 py-1.5 rounded-full border border-white/25">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>A Part of SPB • Satish Pustak Bhandar</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">
              {settings.instituteName}
            </h2>

            <p className="text-sm sm:text-base text-indigo-100 max-w-2xl leading-relaxed">
              Your complete academic & competitive exam hub. Book silent library seats in <strong>4-hour shifts (6 AM – 10 PM)</strong> like movie tickets, or join <strong>Class 5th–12th coaching batches</strong> with instant parent WhatsApp transparency.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onNavigate('library')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-indigo-700 text-sm font-bold hover:bg-indigo-50 transition shadow-md cursor-pointer"
              >
                <Armchair className="w-4 h-4" />
                Book Library Seat
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('coaching')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600/60 text-white border border-white/30 text-sm font-bold hover:bg-indigo-600 transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Coaching Admissions
              </button>
            </div>
          </div>

          {/* Live Stats Cards */}
          <div className="lg:col-span-5 grid grid-cols-3 lg:grid-cols-1 gap-3">
            <div className="bg-white/12 backdrop-blur border border-white/20 rounded-2xl p-4 flex flex-col lg:flex-row items-center lg:justify-between text-center lg:text-left gap-2">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-400/20 text-emerald-300 hidden sm:block">
                  <Armchair className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-indigo-100 font-medium">Library Shift Slots Free</div>
                  <div className="text-[11px] text-indigo-200 hidden sm:block">6:00 AM – 10:00 PM</div>
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-300">
                {freeShiftSlots}
              </div>
            </div>

            <div className="bg-white/12 backdrop-blur border border-white/20 rounded-2xl p-4 flex flex-col lg:flex-row items-center lg:justify-between text-center lg:text-left gap-2">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-400/20 text-amber-300 hidden sm:block">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-indigo-100 font-medium">Coaching Seats Open</div>
                  <div className="text-[11px] text-indigo-200 hidden sm:block">Class 5th to 12th</div>
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-300">
                {openCoachingSeats}
              </div>
            </div>

            <div className="bg-white/12 backdrop-blur border border-white/20 rounded-2xl p-4 flex flex-col lg:flex-row items-center lg:justify-between text-center lg:text-left gap-2">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-sky-400/20 text-sky-300 hidden sm:block">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-indigo-100 font-medium">Studying Right Now</div>
                  <div className="text-[11px] text-indigo-200 hidden sm:block">Live Desk Check-Ins</div>
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-sky-300">
                {activeReaders}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notice Board */}
      {notices.length > 0 && (
        <section className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center gap-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl shrink-0 self-start md:self-auto">
            <Bell className="w-3.5 h-3.5" />
            Latest Notices
          </div>
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-slate-700">
            {notices.slice(0, 3).map((n) => (
              <div key={n.id} className="bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
                <span className="font-bold text-indigo-600 mr-1.5">[{n.category}]</span>
                <span>{n.title}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3 Pillars Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-indigo-300 transition flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
              <Armchair className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Silent Study Library (6 AM – 10 PM)
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Dedicated for UPSC, SSC, Banking & State PCS aspirants. Choose any 4-hour shift or combine multiple shifts on our interactive movie-hall seat map.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                AC Cabin, Silent Zone & Window Desks
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                Daily QR Check-In & Study Hours Tracker
              </li>
            </ul>
          </div>
          <button
            onClick={() => onNavigate('library')}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
          >
            View Live Seat Map <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-indigo-300 transition flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Coaching Classes (5th to 12th)
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Strong foundation for Class 5th–10th and focused Science & Commerce batches for Class 11th & 12th with small batch sizes and regular Sunday tests.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                Live Batch Seat Availability & Online Admission
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                0% Fee UPI QR Payment Support
              </li>
            </ul>
          </div>
          <button
            onClick={() => onNavigate('coaching')}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
          >
            Explore Batches <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-indigo-300 transition flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Parent WhatsApp Connect
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Complete transparency for parents. Instant WhatsApp fee receipts, monthly fee reminders, and daily absentee alerts directly from our centralized Admin Center.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                1-Click Digital Fee Receipts
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                Direct Parent-Teacher Communication
              </li>
            </ul>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-800 cursor-pointer"
          >
            Contact Us <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Part of SPB Banner */}
      <section className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 uppercase tracking-wider">
            <Award className="w-4 h-4" />
            Proud Part of SPB (Satish Pustak Bhandar)
          </div>
          <h3 className="text-xl sm:text-2xl font-bold">
            Need NCERT Books, Exam Guides, or Stationary Kits?
          </h3>
          <p className="text-sm text-slate-300">
            All coaching and library students get priority access to textbooks, registers, and competitive exam material at our sister store, Satish Pustak Bhandar (SPB).
          </p>
        </div>
        <a
          href="https://satish-pustak1.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm hover:bg-amber-300 transition shrink-0"
        >
          Visit SPB Stationary Store
          <ExternalLink className="w-4 h-4" />
        </a>
      </section>
    </div>
  );
};
