import React, { useMemo, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  CheckCircle2,
  Clock,
  Info,
  MessageCircle,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { LIBRARY_SEATS } from '../data/seedData';
import type {
  AppSettings,
  ExamPrep,
  LibraryBooking,
  LibrarySeat,
  LibraryShift,
} from '../types';
import { buildUpiUri, buildWhatsAppUrl } from '../utils/storage';

interface LibrarySectionProps {
  shifts: LibraryShift[];
  bookings: LibraryBooking[];
  onAddBookings: (newBookings: LibraryBooking[]) => void;
  settings: AppSettings;
}

const EXAM_OPTIONS: ExamPrep[] = [
  'UPSC',
  'SSC',
  'Banking',
  'State PCS',
  'Railways',
  'Other',
];

export const LibrarySection: React.FC<LibrarySectionProps> = ({
  shifts,
  bookings,
  onAddBookings,
  settings,
}) => {
  const [selectedShiftIds, setSelectedShiftIds] = useState<string[]>(['shift-1']);
  const [multiShiftMode, setMultiShiftMode] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState<LibrarySeat | null>(null);

  // Booking form state
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [examPrep, setExamPrep] = useState<ExamPrep>('SSC');
  const [utrNumber, setUtrNumber] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<{
    seatNumber: string;
    shiftsText: string;
    totalFee: number;
    studentName: string;
    phone: string;
  } | null>(null);

  const toggleShift = (shiftId: string) => {
    setSelectedSeat(null);
    if (!multiShiftMode) {
      setSelectedShiftIds([shiftId]);
      return;
    }
    setSelectedShiftIds((prev) => {
      if (prev.includes(shiftId)) {
        return prev.length > 1 ? prev.filter((id) => id !== shiftId) : prev;
      }
      return [...prev, shiftId];
    });
  };

  // Determine seat status across all selected shifts
  const seatStatusMap = useMemo(() => {
    const map = new Map<
      string,
      {
        status: 'available' | 'expiring' | 'booked';
        booking?: LibraryBooking;
      }
    >();

    for (const seat of LIBRARY_SEATS) {
      const seatBookings = bookings.filter(
        (b) => b.seatId === seat.id && selectedShiftIds.includes(b.shiftId)
      );
      if (seatBookings.length === 0) {
        map.set(seat.id, { status: 'available' });
      } else {
        const hasActive = seatBookings.some((b) => b.status === 'Active' || b.status === 'Pending');
        const expiring = seatBookings.find((b) => b.status === 'Expiring Soon');
        if (hasActive) {
          map.set(seat.id, {
            status: 'booked',
            booking: seatBookings[0],
          });
        } else if (expiring) {
          map.set(seat.id, {
            status: 'expiring',
            booking: expiring,
          });
        }
      }
    }
    return map;
  }, [bookings, selectedShiftIds]);

  const counts = useMemo(() => {
    let available = 0;
    let booked = 0;
    let expiring = 0;
    seatStatusMap.forEach((v) => {
      if (v.status === 'available') available++;
      else if (v.status === 'expiring') expiring++;
      else booked++;
    });
    return { available, booked, expiring, total: LIBRARY_SEATS.length };
  }, [seatStatusMap]);

  const selectedShifts = shifts.filter((s) =>
    selectedShiftIds.includes(s.id)
  );
  const totalFee = selectedShifts.reduce((sum, s) => sum + s.monthlyFee, 0);

  const rows = [0, 1, 2, 3];

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSeat || !studentName.trim() || !phone.trim()) return;

    const today = new Date();
    const expiry = new Date(today);
    expiry.setDate(expiry.getDate() + 30);

    const startDate = today.toISOString().split('T')[0];
    const expiryDate = expiry.toISOString().split('T')[0];

    const newBookings: LibraryBooking[] = selectedShifts.map((shift, idx) => ({
      id: `lb-${Date.now()}-${idx}`,
      seatId: selectedSeat.id,
      seatNumber: selectedSeat.seatNumber,
      shiftId: shift.id,
      studentName: studentName.trim(),
      phone: phone.trim(),
      examPrep,
      startDate,
      expiryDate,
      feePaid: shift.monthlyFee,
      utrNumber: utrNumber.trim() || 'CASH/PENDING',
      status: utrNumber.trim() ? 'Active' : 'Pending',
    }));

    onAddBookings(newBookings);
    setConfirmedBooking({
      seatNumber: selectedSeat.seatNumber,
      shiftsText: selectedShifts.map((s) => s.shortTime).join(', '),
      totalFee,
      studentName: studentName.trim(),
      phone: phone.trim(),
    });
    setShowPaymentModal(false);
    setSelectedSeat(null);
    setStudentName('');
    setPhone('');
    setUtrNumber('');
  };

  return (
    <div className="space-y-6">
      {/* Header & Shift Selector */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="h-2 bg-gradient-to-r from-teal-600 via-emerald-500 to-sky-500" />
        <div className="p-5 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-teal-600 px-3 py-1 rounded-md">
                <Clock className="w-3.5 h-3.5" />
                Open Daily: 6:00 AM – 10:00 PM (4-Hour Shift Batches)
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Library Live Seat & Shift Availability
              </h2>
              <p className="text-sm text-slate-500">
                Pick a 4-hour shift below (or enable Multi-Shift Combo) and click any green seat to book instantly.
              </p>

              <label className="inline-flex items-center gap-2.5 bg-teal-50 border border-teal-200 px-3.5 py-2 rounded-lg cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={multiShiftMode}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setMultiShiftMode(checked);
                    if (!checked && selectedShiftIds.length > 1) {
                      setSelectedShiftIds([selectedShiftIds[0]]);
                    }
                  }}
                  className="w-4 h-4 accent-teal-600 rounded"
                />
                <span className="text-sm font-semibold text-teal-900">
                  Multi-Shift / Full-Day Combo
                </span>
              </label>
            </div>

            <div className="lg:col-span-4">
              <img
                src="/images/library-wing.jpg"
                alt="Silent Study Library"
                className="w-full h-40 object-cover rounded-xl border border-slate-200 shadow-xs"
              />
            </div>
          </div>

        {/* 4 Shift Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {shifts.map((shift) => {
            const isSelected = selectedShiftIds.includes(shift.id);
            const occupiedInShift = bookings.filter(
              (b) => b.shiftId === shift.id
            ).length;
            const freeInShift = LIBRARY_SEATS.length - occupiedInShift;

            return (
              <button
                key={shift.id}
                onClick={() => toggleShift(shift.id)}
                className={`text-left p-3.5 rounded-xl border-2 transition cursor-pointer ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/70 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-xs font-bold uppercase tracking-wide ${
                      isSelected ? 'text-indigo-700' : 'text-slate-500'
                    }`}
                  >
                    {shift.name}
                  </span>
                  <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">
                    ₹{shift.monthlyFee}/mo
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900">
                  {shift.timeRange}
                </div>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold">
                    {freeInShift} seats free
                  </span>
                  <span className="text-slate-400">
                    {occupiedInShift}/{LIBRARY_SEATS.length} booked
                  </span>
                </div>
              </button>
            );
          })}
        </div>
        </div>
      </div>

      {/* Confirmation Banner */}
      {confirmedBooking && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-emerald-900">
                Seat {confirmedBooking.seatNumber} Booked for {confirmedBooking.studentName}!
              </h3>
              <p className="text-sm text-emerald-800">
                Shifts: <strong>{confirmedBooking.shiftsText}</strong> • Fee: ₹{confirmedBooking.totalFee}/month
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={buildWhatsAppUrl(
                settings.adminWhatsapp,
                `Hi, I booked Library Seat *${confirmedBooking.seatNumber}* (${confirmedBooking.shiftsText}) for *${confirmedBooking.studentName}* (Phone: ${confirmedBooking.phone}). Fee: ₹${confirmedBooking.totalFee}. Please confirm.`
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition"
            >
              <MessageCircle className="w-4 h-4" />
              Send on WhatsApp
            </a>
            <button
              onClick={() => setConfirmedBooking(null)}
              className="p-2 text-emerald-700 hover:bg-emerald-100 rounded-lg cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Grid: Movie-Hall Seat Map + Booking Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Movie-Hall Style Seat Map */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          {/* Legend + Live Stats */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-4 rounded border-2 border-emerald-500 bg-emerald-50 inline-block" />
                Available ({counts.available})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-indigo-600 inline-block" />
                Selected
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-amber-100 border border-amber-400 inline-block" />
                Expiring Soon ({counts.expiring})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-4 rounded bg-slate-200 border border-slate-300 inline-block" />
                Booked ({counts.booked})
              </span>
            </div>
            <span className="text-xs text-slate-500">
              Showing: <strong>{selectedShifts.map((s) => s.shortTime).join(' + ')}</strong>
            </span>
          </div>

          {/* Screen / Front Desk Indicator */}
          <div className="mb-6 text-center">
            <div className="mx-auto max-w-md h-2 bg-gradient-to-r from-indigo-200 via-indigo-500 to-indigo-200 rounded-full mb-1.5" />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              Front Study Desk & Silent Zone (No Talking)
            </p>
          </div>

          {/* Seat Rows */}
          <div className="space-y-4 overflow-x-auto pb-2">
            {rows.map((rowIdx) => {
              const rowSeats = LIBRARY_SEATS.filter((s) => s.row === rowIdx);
              const zoneLabel = rowSeats[0]?.zone;
              const leftSeats = rowSeats.slice(0, 5);
              const rightSeats = rowSeats.slice(5, 10);

              const renderSeat = (seat: LibrarySeat) => {
                const info = seatStatusMap.get(seat.id);
                const isSelected = selectedSeat?.id === seat.id;
                const status = info?.status ?? 'available';

                let classes =
                  'border-2 border-emerald-500 bg-emerald-50/60 text-emerald-900 hover:bg-emerald-100 cursor-pointer';
                if (isSelected) {
                  classes =
                    'border-2 border-indigo-700 bg-indigo-600 text-white shadow-sm scale-105 cursor-pointer';
                } else if (status === 'booked') {
                  classes =
                    'border border-slate-300 bg-slate-200 text-slate-400 cursor-not-allowed';
                } else if (status === 'expiring') {
                  classes =
                    'border border-amber-400 bg-amber-100 text-amber-900 cursor-not-allowed';
                }

                return (
                  <button
                    key={seat.id}
                    disabled={status !== 'available'}
                    onClick={() => setSelectedSeat(seat)}
                    title={
                      status === 'available'
                        ? `Seat ${seat.seatNumber} (${seat.zone}) - Available`
                        : status === 'expiring'
                        ? `Seat ${seat.seatNumber} - Expiring Soon`
                        : `Seat ${seat.seatNumber} - Booked`
                    }
                    className={`w-11 h-11 rounded-lg flex flex-col items-center justify-center text-xs font-bold transition ${classes}`}
                  >
                    <span>{seat.seatNumber}</span>
                    {status !== 'available' && (
                      <span className="text-[8px] font-medium leading-none opacity-75">
                        {status === 'expiring' ? 'Soon' : 'Full'}
                      </span>
                    )}
                  </button>
                );
              };

              return (
                <div key={rowIdx} className="min-w-[540px]">
                  <div className="flex items-center justify-between mb-1.5 px-1">
                    <span className="text-[11px] font-semibold text-slate-500">
                      Row {String.fromCharCode(65 + rowIdx)} • {zoneLabel}
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <div className="flex gap-1.5">{leftSeats.map(renderSeat)}</div>
                    <div className="w-8 text-center text-[10px] font-semibold text-slate-300 select-none">
                      AISLE
                    </div>
                    <div className="flex gap-1.5">{rightSeats.map(renderSeat)}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Selected Seat Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs sticky top-24">
          <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            Seat Booking Summary
          </h3>

          {!selectedSeat ? (
            <div className="text-center py-8 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <Info className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-700">
                No seat selected yet
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Tap any green seat on the map to reserve it for your chosen 4-hour shift(s).
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-indigo-700 uppercase">
                    Selected Seat
                  </span>
                  <span className="text-xs font-medium text-indigo-700 bg-white px-2 py-0.5 rounded-full">
                    {selectedSeat.zone}
                  </span>
                </div>
                <div className="text-2xl font-extrabold text-indigo-950 mt-1">
                  Seat {selectedSeat.seatNumber}
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="font-semibold text-slate-700">
                  Selected Shifts ({selectedShifts.length * 4} hrs/day):
                </div>
                {selectedShifts.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between text-xs bg-slate-50 px-3 py-2 rounded-lg"
                  >
                    <span className="font-medium text-slate-800">
                      {s.timeRange}
                    </span>
                    <span className="font-bold text-slate-900">
                      ₹{s.monthlyFee}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2 border-t border-slate-200 font-bold text-base">
                  <span>Monthly Total</span>
                  <span className="text-indigo-700">₹{totalFee}</span>
                </div>
              </div>

              <button
                onClick={() => setShowPaymentModal(true)}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition shadow-xs cursor-pointer flex items-center justify-center gap-2"
              >
                <UserCheck className="w-4 h-4" />
                Book Seat {selectedSeat.seatNumber} Now
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Booking + Dynamic UPI QR Modal */}
      {showPaymentModal && selectedSeat && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                Confirm Seat {selectedSeat.seatNumber} Booking
              </h3>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Student Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. Rahul Kumar"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Preparing For (Govt Exam)
                </label>
                <select
                  value={examPrep}
                  onChange={(e) => setExamPrep(e.target.value as ExamPrep)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {EXAM_OPTIONS.map((ex) => (
                    <option key={ex} value={ex}>
                      {ex}
                    </option>
                  ))}
                </select>
              </div>

              {/* Zero-Fee UPI QR Box */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
                <div className="bg-white p-2 rounded-xl border border-slate-200 shrink-0">
                  <QRCodeSVG
                    value={buildUpiUri(
                      settings.upiId,
                      settings.upiName,
                      totalFee,
                      `Lib Seat ${selectedSeat.seatNumber}`
                    )}
                    size={110}
                  />
                </div>
                <div className="text-xs space-y-1.5 text-slate-600">
                  <p className="font-bold text-slate-900 text-sm">
                    Pay ₹{totalFee} via any UPI App (0% Fee)
                  </p>
                  <p>
                    UPI ID: <code className="bg-white px-1.5 py-0.5 rounded border">{settings.upiId}</code>
                  </p>
                  <p>Scan QR or pay at the library counter, then enter UTR below (optional for counter payment).</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  UPI Transaction / UTR No. (optional if paying at desk)
                </label>
                <input
                  type="text"
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  placeholder="e.g. 432198765432"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 cursor-pointer"
                >
                  Confirm Seat Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
