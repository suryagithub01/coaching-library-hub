import React from 'react';
import {
  Armchair,
  Bell,
  BookOpen,
  Clock,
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

interface HeroBannerProps {
  settings: AppSettings;
  bookings: LibraryBooking[];
  batches: CoachingBatch[];
  studyLogs: StudyLog[];
  notices: NoticeItem[];
  onNavigate: (tab: ActiveTab) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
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
    <section className="space-y-4 mb-6">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-700 text-white p-6 sm:p-8 shadow-lg">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-16 w-64 h-64 bg-violet-400/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 backdrop-blur px-3 py-1 rounded-full border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              100% Transparent Live Seats • Zero Paperwork
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              {settings.instituteName}
            </h2>
            <p className="text-sm sm:text-base text-indigo-100">
              Book your silent library seat by 4-hour shift (6 AM – 10 PM) like a movie ticket, or join Class 5th–12th coaching batches with instant parent WhatsApp updates.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onNavigate('library')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-indigo-700 text-sm font-bold hover:bg-indigo-50 transition shadow-sm cursor-pointer"
              >
                <Armchair className="w-4 h-4" />
                Book Library Seat
              </button>
              <button
                onClick={() => onNavigate('coaching')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-500/40 text-white border border-white/25 text-sm font-bold hover:bg-indigo-500/60 transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Coaching Admissions (5th–12th)
              </button>
            </div>
          </div>

          {/* Live Stats Grid */}
          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-white/12 backdrop-blur border border-white/15 rounded-2xl p-3.5 text-center">
              <Armchair className="w-5 h-5 text-emerald-300 mx-auto mb-1" />
              <div className="text-xl sm:text-2xl font-extrabold">{freeShiftSlots}</div>
              <div className="text-[11px] text-indigo-100 leading-tight">
                Library Shift Slots Free
              </div>
            </div>
            <div className="bg-white/12 backdrop-blur border border-white/15 rounded-2xl p-3.5 text-center">
              <Users className="w-5 h-5 text-amber-300 mx-auto mb-1" />
              <div className="text-xl sm:text-2xl font-extrabold">{openCoachingSeats}</div>
              <div className="text-[11px] text-indigo-100 leading-tight">
                Coaching Seats Open
              </div>
            </div>
            <div className="bg-white/12 backdrop-blur border border-white/15 rounded-2xl p-3.5 text-center">
              <Clock className="w-5 h-5 text-sky-300 mx-auto mb-1" />
              <div className="text-xl sm:text-2xl font-extrabold">{activeReaders}</div>
              <div className="text-[11px] text-indigo-100 leading-tight">
                Studying Right Now
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Notice Board */}
      {notices.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 px-4 py-3 shadow-xs flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg shrink-0 self-start sm:self-auto">
            <Bell className="w-3.5 h-3.5" />
            Notice Board
          </div>
          <div className="flex-1 flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-slate-700">
            {notices.slice(0, 3).map((n) => (
              <div key={n.id} className="flex items-center gap-1.5">
                <span className="font-semibold text-indigo-600">[{n.category}]</span>
                <span>{n.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
