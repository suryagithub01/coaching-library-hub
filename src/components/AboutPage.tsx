import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  Sparkles,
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
      icon: <Clock className="w-5 h-5 text-indigo-600" />,
      title: 'Flexible 4-Hour Shifts (6 AM – 10 PM)',
      desc: 'Book 1 shift or combine multiple shifts for 8, 12, or 16 hours of uninterrupted study.',
    },
    {
      icon: <Wifi className="w-5 h-5 text-indigo-600" />,
      title: 'High-Speed Wi-Fi & Power Backup',
      desc: 'Every desk has individual charging points, bright study lighting, and high-speed internet.',
    },
    {
      icon: <BookOpen className="w-5 h-5 text-indigo-600" />,
      title: 'Class 5th to 12th Concept Coaching',
      desc: 'Small batches with personal attention, weekly tests, and board exam preparation.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-indigo-600" />,
      title: '100% Parent Transparency',
      desc: 'Instant WhatsApp updates for fee receipts, attendance, and library seat renewals.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          About Us • A Part of SPB
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          {settings.instituteName}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-3 max-w-3xl leading-relaxed">
          Born as an educational initiative and <strong>a proud part of SPB (Satish Pustak Bhandar)</strong>, our mission is to give students in our community a disciplined, peaceful, and technology-enabled environment—whether they are building strong school fundamentals from <strong>Class 5th to 12th</strong> or preparing tirelessly for <strong>UPSC, SSC, Banking, Railways, and State PCS</strong> exams.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
          {facilities.map((f, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-4"
            >
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 shrink-0">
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

      {/* SPB Ecosystem Card */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-800">
            <Award className="w-4 h-4" />
            THE SPB ECOSYSTEM
          </div>
          <h3 className="text-xl font-bold text-slate-900">
            Books, Coaching & Silent Library Under One Roof
          </h3>
          <p className="text-sm text-slate-600">
            Because we are a part of SPB, students don&apos;t have to run around for study material. From school NCERTs to competitive exam test series, everything is available right downstairs at Satish Pustak Bhandar.
          </p>
          <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Verified Seat Availability
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Zero Hidden Charges
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a
            href="https://satish-pustak1.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-indigo-200 text-indigo-700 text-sm font-bold hover:bg-indigo-100 transition"
          >
            SPB Stationary
            <ExternalLink className="w-4 h-4" />
          </a>
          <button
            onClick={() => onNavigate('library')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 transition cursor-pointer"
          >
            Book a Seat
          </button>
        </div>
      </div>
    </div>
  );
};
