import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import type { AppSettings } from '../types';
import type { ActiveTab } from './Navbar';

interface AboutPageProps {
  settings: AppSettings;
  onNavigate: (tab: ActiveTab) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ settings, onNavigate }) => {
  const facilities = [
    {
      icon: <Clock className="w-5 h-5 text-teal-600" />,
      border: 'border-l-4 border-l-teal-500',
      title: 'Flexible 4-Hour Shifts (6 AM – 10 PM)',
      desc: 'Book 1 shift or combine multiple shifts for 8, 12, or 16 hours of uninterrupted study.',
    },
    {
      icon: <Wifi className="w-5 h-5 text-sky-600" />,
      border: 'border-l-4 border-l-sky-500',
      title: 'High-Speed Wi-Fi & Power Backup',
      desc: 'Every desk has individual charging points, bright study lighting, and high-speed internet.',
    },
    {
      icon: <BookOpen className="w-5 h-5 text-indigo-600" />,
      border: 'border-l-4 border-l-indigo-500',
      title: 'Class 5th to 12th Concept Coaching',
      desc: 'Small batches with personal attention, weekly tests, and board exam preparation.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-amber-600" />,
      border: 'border-l-4 border-l-amber-500',
      title: '100% Parent Transparency',
      desc: 'Instant WhatsApp updates for fee receipts, attendance, and library seat renewals.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="h-2 bg-gradient-to-r from-indigo-600 via-teal-500 to-amber-500" />
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-white bg-indigo-600 px-3 py-1 rounded-md">
              About Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {settings.instituteName}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Our mission is to give students a disciplined, peaceful, and smartly managed learning space — whether they are building strong school fundamentals from <strong>Class 5th to 12th</strong> or preparing tirelessly for competitive exams in our <strong>Silent Study Library</strong>.
            </p>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/images/hero-study.jpg"
              alt="About SPB Coaching and Library"
              className="w-full h-52 object-cover rounded-xl border border-slate-200 shadow-xs"
            />
          </div>
        </div>

        <div className="px-6 sm:px-8 pb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {facilities.map((f, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-lg bg-slate-50 border border-slate-200 ${f.border} flex items-start gap-4`}
            >
              <div className="p-2.5 rounded-lg bg-white border border-slate-200 shrink-0">
                {f.icon}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                  {f.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Part of SPB Rectangular Banner */}
      <div className="rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-md">
            <Award className="w-4 h-4" />
            A Part of SPB • Satish Pustak Bhandar
          </div>
          <h3 className="text-xl font-extrabold">
            Books, Coaching & Silent Library Under One Roof
          </h3>
          <p className="text-sm text-amber-50">
            Because we are a part of SPB, students get textbooks, registers, and exam guides right from Satish Pustak Bhandar.
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-xs font-bold">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Verified Seat Availability
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Zero Hidden Charges
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a
            href="https://satish-pustak1.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white text-orange-700 text-sm font-extrabold hover:bg-amber-50 transition"
          >
            SPB Stationary
            <ExternalLink className="w-4 h-4" />
          </a>
          <button
            onClick={() => onNavigate('library')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition cursor-pointer"
          >
            Book a Seat
          </button>
        </div>
      </div>
    </div>
  );
};
