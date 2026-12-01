import React, { useState } from 'react';
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import type { AppSettings } from '../types';
import { buildWhatsAppUrl } from '../utils/storage';

interface ContactPageProps {
  settings: AppSettings;
}

export const ContactPage: React.FC<ContactPageProps> = ({ settings }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Library 4-Hour Shift');
  const [message, setMessage] = useState('');

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const text = `Hello ${settings.instituteName} (Part of SPB),\nName: ${name.trim()}\nPhone: ${phone.trim()}\nInterested in: ${interest}\nMessage: ${message.trim() || 'Please share details.'}`;
    window.open(buildWhatsAppUrl(settings.adminWhatsapp, text), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      {/* Contact Info */}
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="h-2 bg-gradient-to-r from-indigo-600 to-teal-600" />
          <img
            src="/images/contact-desk.jpg"
            alt="SPB Reception and Counseling Desk"
            className="w-full h-44 object-cover border-b border-slate-200"
          />
          <div className="p-6 space-y-5">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Contact Us
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Visit our center or message us directly on WhatsApp for admission, demo class, or library seat booking.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-slate-900">Center Address</div>
                <div className="text-slate-600 text-xs mt-0.5">{settings.address}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-slate-900">Library & Office Timings</div>
                <div className="text-slate-600 text-xs mt-0.5">
                  Daily: 6:00 AM – 10:00 PM (4-hour library shifts)
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-slate-900">Phone & WhatsApp</div>
                <a
                  href={`tel:+91${settings.adminWhatsapp}`}
                  className="text-indigo-700 font-semibold text-xs mt-0.5 hover:underline block"
                >
                  +91 {settings.adminWhatsapp}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-slate-900">Email ID</div>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-teal-700 font-semibold text-xs mt-0.5 hover:underline block break-all"
                >
                  {settings.email}
                </a>
              </div>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(
              settings.adminWhatsapp,
              `Hello ${settings.instituteName}, I would like to visit / enquire about admissions.`
            )}
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition shadow-xs"
          >
            <MessageCircle className="w-4 h-4" />
            Chat Directly on WhatsApp
          </a>
          </div>
        </div>
      </div>

      {/* Inquiry Form */}
      <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <h3 className="text-xl font-bold text-slate-900">
          Send Quick Inquiry / Request Callback
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-5">
          Fill out this form and click Send — it opens WhatsApp with your details pre-filled so we can reply immediately.
        </p>

        <form onSubmit={handleSendWhatsApp} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Student / Parent Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                WhatsApp / Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Interested In
            </label>
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Library 4-Hour Shift">Library 4-Hour Shift (6 AM – 10 PM)</option>
              <option value="Library Full-Day Combo">Library Multi-Shift / Full-Day Combo</option>
              <option value="Coaching Class 5th–8th">Coaching Class 5th–8th</option>
              <option value="Coaching Class 9th–10th">Coaching Class 9th–10th (Board)</option>
              <option value="Coaching Class 11th–12th">Coaching Class 11th–12th (Science/Commerce)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Message / Question
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about batch timings, demo classes, or seat availability..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 transition cursor-pointer shadow-xs"
          >
            <Send className="w-4 h-4" />
            Send Inquiry via WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
};
