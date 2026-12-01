import React from 'react';
import {
  Armchair,
  ArrowRight,
  Award,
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
    <div className="space-y-8">
      {/* Colorful Rectangular Hero Section with Image */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 via-blue-700 to-teal-600 text-white shadow-lg">
        {/* Decorative Rectangular Color Bars */}
        <div className="flex h-2 w-full">
          <div className="flex-1 bg-amber-400" />
          <div className="flex-1 bg-rose-500" />
          <div className="flex-1 bg-emerald-400" />
          <div className="flex-1 bg-sky-400" />
        </div>

        <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-block bg-amber-400 text-slate-950 text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-md shadow-xs">
              Smart Study & Coaching Hub
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              {settings.instituteName}
            </h2>

            <p className="text-sm sm:text-base text-blue-100 leading-relaxed max-w-xl">
              Two separate, focused spaces — <strong>Class 5th–12th Coaching</strong> with live batch tracking and a <strong>Silent Study Library (6 AM – 10 PM)</strong> with 4-hour shift seat booking.
            </p>

            {/* Colorful Rectangular Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
              <div className="bg-indigo-900/50 border-l-4 border-amber-400 rounded-md px-3.5 py-2.5">
                <div className="text-xl font-extrabold text-amber-300">{openCoachingSeats}</div>
                <div className="text-[11px] text-blue-100 font-medium">Coaching Seats Open</div>
              </div>
              <div className="bg-teal-900/50 border-l-4 border-emerald-400 rounded-md px-3.5 py-2.5">
                <div className="text-xl font-extrabold text-emerald-300">{freeShiftSlots}</div>
                <div className="text-[11px] text-blue-100 font-medium">Library Slots Free</div>
              </div>
              <div className="col-span-2 sm:col-span-1 bg-blue-900/50 border-l-4 border-sky-400 rounded-md px-3.5 py-2.5">
                <div className="text-xl font-extrabold text-sky-300">6AM–10PM</div>
                <div className="text-[11px] text-blue-100 font-medium">4-Hour Shift Batches</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onNavigate('coaching')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-amber-400 text-slate-950 text-sm font-extrabold hover:bg-amber-300 transition shadow-sm cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Coaching Admissions
              </button>
              <button
                onClick={() => onNavigate('library')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-teal-800 text-sm font-extrabold hover:bg-teal-50 transition shadow-sm cursor-pointer"
              >
                <Armchair className="w-4 h-4" />
                Book Library Seat
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border-4 border-white/25 shadow-xl bg-white">
              <img
                src="/images/hero-study.jpg"
                alt="SPB Coaching and Study Library"
                className="w-full h-56 sm:h-72 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Two Separate Wing Cards with Images & Rectangular Color Accents */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Coaching Wing — Indigo & Amber Rectangular Design */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div className="h-2 bg-gradient-to-r from-indigo-600 via-blue-600 to-amber-500" />
            <div className="relative h-48 overflow-hidden bg-indigo-50">
              <img
                src="/images/coaching-wing.jpg"
                alt="Coaching Classes 5th to 12th"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-indigo-700 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow">
                Coaching Wing
              </div>
              <div className="absolute top-3 right-3 bg-amber-400 text-slate-950 text-xs font-extrabold px-2.5 py-1 rounded-md shadow">
                {openCoachingSeats} Seats Open
              </div>
            </div>

            <div className="p-6 space-y-3">
              <h3 className="text-xl font-extrabold text-slate-900">
                Coaching Classes (Class 5th – 12th)
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Structured batches for Class 5th–8th, Class 9th–10th Board, and Class 11th–12th (Science & Commerce) with online admission and parent WhatsApp connect.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pt-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                  Live batch seat availability
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                  0%-fee UPI QR & WhatsApp receipts
                </li>
              </ul>
            </div>
          </div>

          <div className="px-6 pb-6">
            <button
              onClick={() => onNavigate('coaching')}
              className="w-full py-3 px-5 rounded-lg bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 transition inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Explore Coaching Batches
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Library Wing — Teal & Emerald Rectangular Design */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div className="h-2 bg-gradient-to-r from-teal-600 via-emerald-500 to-sky-500" />
            <div className="relative h-48 overflow-hidden bg-teal-50">
              <img
                src="/images/library-wing.jpg"
                alt="Silent Study Library"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-teal-700 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow">
                Library Wing
              </div>
              <div className="absolute top-3 right-3 bg-emerald-400 text-slate-950 text-xs font-extrabold px-2.5 py-1 rounded-md shadow">
                {freeShiftSlots} Slots Free
              </div>
            </div>

            <div className="p-6 space-y-3">
              <h3 className="text-xl font-extrabold text-slate-900">
                Silent Study Library (6 AM – 10 PM)
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dedicated silent cubicles for competitive exam preparation. Pick your exact seat on our movie-hall seat map in flexible 4-hour shifts.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pt-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  4-hour shifts (6–10 AM, 10–2 PM, 2–6 PM, 6–10 PM)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  AC Cabin, Silent Zone & Window Desks
                </li>
              </ul>
            </div>
          </div>

          <div className="px-6 pb-6">
            <button
              onClick={() => onNavigate('library')}
              className="w-full py-3 px-5 rounded-lg bg-teal-600 text-white text-sm font-bold hover:bg-teal-700 transition inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              View Library Seat Map
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Colorful Notice Strip */}
      {notices.length > 0 && (
        <section className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-rose-500 p-4 flex flex-col md:flex-row md:items-center gap-3 shadow-xs">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white bg-rose-500 px-3 py-1.5 rounded-md shrink-0 self-start md:self-auto">
            <Bell className="w-3.5 h-3.5" />
            Notices
          </div>
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-slate-700">
            {notices.slice(0, 3).map((n) => (
              <div key={n.id} className="bg-slate-50 rounded-md px-3 py-2 border border-slate-100">
                <span className="font-bold text-indigo-700 mr-1">[{n.category}]</span>
                <span>{n.title}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Campus & Student Life Visual Gallery */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md">
              Inside Our Campus
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mt-1.5">
              Built for Focus, Results & Parent Trust
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              img: '/images/coaching-wing.jpg',
              label: 'Smart Classrooms (5th–12th)',
              color: 'bg-indigo-600',
            },
            {
              img: '/images/library-wing.jpg',
              label: 'Silent Library Cubicles',
              color: 'bg-teal-600',
            },
            {
              img: '/images/student-success.jpg',
              label: 'Weekly Tests & Top Results',
              color: 'bg-amber-500',
            },
            {
              img: '/images/contact-desk.jpg',
              label: 'Parent Help & Counseling',
              color: 'bg-rose-500',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition"
            >
              <img
                src={item.img}
                alt={item.label}
                className="w-full h-36 sm:h-40 object-cover"
              />
              <div className={`h-1.5 ${item.color}`} />
              <div className="p-3 text-xs sm:text-sm font-bold text-slate-800">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Part of SPB — Bottom Colorful Rectangular Banner */}
      <section className="rounded-xl overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white p-6 sm:p-8 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-md">
            <Award className="w-4 h-4" />
            A Part of SPB • Satish Pustak Bhandar
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold">
            Books, Guides & Stationary — All From SPB
          </h3>
          <p className="text-xs sm:text-sm text-amber-50">
            SPB Coaching & Library is a proud part of Satish Pustak Bhandar. Get textbooks, notebooks, and competitive exam material directly from our SPB Stationary store.
          </p>
        </div>
        <a
          href="https://satish-pustak1.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white text-orange-700 font-extrabold text-sm hover:bg-amber-50 transition shadow shrink-0 self-start md:self-auto"
        >
          Visit SPB Stationary
          <ExternalLink className="w-4 h-4" />
        </a>
      </section>
    </div>
  );
};
