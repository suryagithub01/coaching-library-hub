import React, { useState } from 'react';
import {
  Armchair,
  BookOpen,
  Clock,
  Home,
  Info,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import type { AppSettings } from '../types';
import { buildWhatsAppUrl } from '../utils/storage';

export type ActiveTab =
  | 'home'
  | 'coaching'
  | 'library'
  | 'engagement'
  | 'about'
  | 'contact';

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    id: ActiveTab;
    label: string;
    shortLabel: string;
    icon: React.ReactNode;
    activeClass: string;
  }[] = [
    {
      id: 'home',
      label: 'Home',
      shortLabel: 'Home',
      icon: <Home className="w-4 h-4" />,
      activeClass: 'bg-slate-900 text-white',
    },
    {
      id: 'coaching',
      label: 'Coaching',
      shortLabel: 'Coaching',
      icon: <BookOpen className="w-4 h-4" />,
      activeClass: 'bg-indigo-600 text-white',
    },
    {
      id: 'library',
      label: 'Library',
      shortLabel: 'Library',
      icon: <Armchair className="w-4 h-4" />,
      activeClass: 'bg-teal-600 text-white',
    },
    {
      id: 'engagement',
      label: 'Study Hours',
      shortLabel: 'Hours',
      icon: <Clock className="w-4 h-4" />,
      activeClass: 'bg-teal-600 text-white',
    },
    {
      id: 'about',
      label: 'About Us',
      shortLabel: 'About',
      icon: <Info className="w-4 h-4" />,
      activeClass: 'bg-slate-900 text-white',
    },
    {
      id: 'contact',
      label: 'Contact Us',
      shortLabel: 'Contact',
      icon: <Phone className="w-4 h-4" />,
      activeClass: 'bg-slate-900 text-white',
    },
  ];

  const mobileBottomItems = navItems.filter((item) =>
    ['home', 'coaching', 'library', 'about', 'contact'].includes(item.id)
  );

  const inquiryUrl = buildWhatsAppUrl(
    settings.adminWhatsapp,
    `Hello ${settings.instituteName} (Part of SPB), I want to enquire about Coaching / Library.`
  );

  const handleNavClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3.5 gap-3">
            {/* Minimal Brand */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 text-left cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-extrabold text-xs tracking-wide shrink-0">
                SPB
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
                    {settings.instituteName}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">Part of SPB</p>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                      isActive
                        ? `${item.activeClass} shadow-xs`
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <a
                href={inquiryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 ml-2 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </nav>

            {/* Mobile/Tablet Right Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={inquiryUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
              <button
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle Menu"
                className="p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile/Tablet Dropdown Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden pb-3 pt-2 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? item.activeClass
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-slate-200 px-1.5 py-1.5 grid grid-cols-5 gap-1 shadow-lg">
        {mobileBottomItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold transition cursor-pointer ${
                isActive ? 'text-slate-900 bg-slate-100' : 'text-slate-500'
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
