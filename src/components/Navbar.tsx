import React from 'react';
import {
  Armchair,
  BookOpen,
  Clock,
  ShieldCheck,
  MessageCircle,
} from 'lucide-react';
import type { AppSettings } from '../types';
import { buildWhatsAppUrl } from '../utils/storage';

export type ActiveTab = 'library' | 'coaching' | 'engagement' | 'admin';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  settings: AppSettings;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  settings,
}) => {
  const navItems: {
    id: ActiveTab;
    label: string;
    shortLabel: string;
    icon: React.ReactNode;
    badge?: string;
  }[] = [
    {
      id: 'library',
      label: 'Library Seats',
      shortLabel: 'Library',
      icon: <Armchair className="w-4 h-4" />,
      badge: '6AM–10PM',
    },
    {
      id: 'coaching',
      label: 'Coaching (5th–12th)',
      shortLabel: 'Coaching',
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      id: 'engagement',
      label: 'Study Hours & QR',
      shortLabel: 'Hours',
      icon: <Clock className="w-4 h-4" />,
    },
    {
      id: 'admin',
      label: 'Admin Center',
      shortLabel: 'Admin',
      icon: <ShieldCheck className="w-4 h-4" />,
    },
  ];

  const inquiryUrl = buildWhatsAppUrl(
    settings.adminWhatsapp,
    `Hello ${settings.instituteName}, I want to enquire about Coaching / Library seat availability.`
  );

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3 gap-3">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center font-extrabold text-base shadow-sm shrink-0">
                VS
              </div>
              <div>
                <h1 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
                  {settings.instituteName}
                </h1>
                <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-1">
                  {settings.tagline}
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1.5">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                    {item.badge && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                          isActive
                            ? 'bg-indigo-500 text-white'
                            : 'bg-indigo-50 text-indigo-700'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}

              <a
                href={inquiryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 ml-2 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire
              </a>
            </nav>

            {/* Mobile WhatsApp Button */}
            <a
              href={inquiryUrl}
              target="_blank"
              rel="noreferrer"
              className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Enquire
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-slate-200 px-2 py-1.5 grid grid-cols-4 gap-1 shadow-lg">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-semibold transition cursor-pointer ${
                isActive ? 'text-indigo-700 bg-indigo-50' : 'text-slate-500'
              }`}
            >
              {item.icon}
              <span className="mt-0.5">{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
