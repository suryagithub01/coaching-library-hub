import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  Users,
  X,
} from 'lucide-react';
import type { AppSettings, CoachingBatch, CoachingStudent } from '../types';
import { buildUpiUri, buildWhatsAppUrl } from '../utils/storage';

interface CoachingSectionProps {
  batches: CoachingBatch[];
  onAddStudent: (student: CoachingStudent, batchId: string) => void;
  settings: AppSettings;
}

export const CoachingSection: React.FC<CoachingSectionProps> = ({
  batches,
  onAddStudent,
  settings,
}) => {
  const [groupFilter, setGroupFilter] = useState<'all' | '5th-8th' | '9th-10th' | '11th-12th'>('all');
  const [selectedBatch, setSelectedBatch] = useState<CoachingBatch | null>(null);

  // Admission form state
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentWhatsapp, setParentWhatsapp] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [utrNumber, setUtrNumber] = useState('');
  const [submittedStudent, setSubmittedStudent] = useState<CoachingStudent | null>(null);

  const filteredBatches =
    groupFilter === 'all'
      ? batches
      : batches.filter((b) => b.group === groupFilter);

  const handleAdmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBatch || !studentName.trim() || !parentName.trim() || !parentWhatsapp.trim()) return;

    const newStudent: CoachingStudent = {
      id: `cs-${Date.now()}`,
      studentName: studentName.trim(),
      className: selectedBatch.className,
      batchId: selectedBatch.id,
      batchLabel: selectedBatch.timing,
      parentName: parentName.trim(),
      parentWhatsapp: parentWhatsapp.trim(),
      schoolName: schoolName.trim() || 'Not specified',
      admissionDate: new Date().toISOString().split('T')[0],
      feeStatus: utrNumber.trim() ? 'Pending Verification' : 'Due',
      feeAmount: selectedBatch.monthlyFee,
      utrNumber: utrNumber.trim() || undefined,
      attendancePercent: 100,
      presentToday: true,
    };

    onAddStudent(newStudent, selectedBatch.id);
    setSubmittedStudent(newStudent);
    setSelectedBatch(null);
    setStudentName('');
    setParentName('');
    setParentWhatsapp('');
    setSchoolName('');
    setUtrNumber('');
  };

  return (
    <div className="space-y-6">
      {/* Header & Class Group Filter */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="h-2 bg-gradient-to-r from-indigo-600 via-blue-600 to-amber-500" />
        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-indigo-600 px-3 py-1 rounded-md">
              <GraduationCap className="w-3.5 h-3.5" />
              Class 5th to 10th • Class 11th & 12th (Science & Commerce)
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Coaching Batches, Seat Availability & Online Admission
            </h2>
            <p className="text-sm text-slate-500">
              Check live seats in every class batch, apply online, and connect parent WhatsApp for fee receipts & attendance.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {(
                [
                  { id: 'all', label: 'All Classes' },
                  { id: '5th-8th', label: 'Class 5th–8th' },
                  { id: '9th-10th', label: 'Class 9th–10th' },
                  { id: '11th-12th', label: 'Class 11th–12th' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setGroupFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                    groupFilter === tab.id
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-4">
            <img
              src="/images/coaching-wing.jpg"
              alt="Coaching Classroom"
              className="w-full h-40 object-cover rounded-xl border border-slate-200 shadow-xs"
            />
          </div>
        </div>
      </div>

      {/* Admission Confirmation Banner */}
      {submittedStudent && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-emerald-900">
                Online Admission Submitted for {submittedStudent.studentName}!
              </h3>
              <p className="text-sm text-emerald-800">
                Batch: <strong>{submittedStudent.className}</strong> ({submittedStudent.batchLabel}) • Parent WhatsApp: {submittedStudent.parentWhatsapp}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={buildWhatsAppUrl(
                settings.adminWhatsapp,
                `New Coaching Admission!\nStudent: ${submittedStudent.studentName}\nClass: ${submittedStudent.className} (${submittedStudent.batchLabel})\nParent: ${submittedStudent.parentName} (${submittedStudent.parentWhatsapp})\nFee: ₹${submittedStudent.feeAmount} (${submittedStudent.feeStatus})`
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition"
            >
              <MessageCircle className="w-4 h-4" />
              Notify on WhatsApp
            </a>
            <button
              onClick={() => setSubmittedStudent(null)}
              className="p-2 text-emerald-700 hover:bg-emerald-100 rounded-lg cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Batches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredBatches.map((batch) => {
          const seatsLeft = Math.max(0, batch.totalSeats - batch.occupiedSeats);
          const fillPercent = Math.min(
            100,
            Math.round((batch.occupiedSeats / batch.totalSeats) * 100)
          );
          const isLow = seatsLeft <= 6 && seatsLeft > 0;
          const isFull = seatsLeft === 0;

          return (
            <div
              key={batch.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:border-indigo-300 transition"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                    {batch.group}
                  </span>
                  <span className="text-sm font-extrabold text-slate-900">
                    ₹{batch.monthlyFee}
                    <span className="text-xs font-normal text-slate-500">/mo</span>
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  {batch.className}
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  {batch.stream}
                </p>

                <div className="mt-4 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>
                      <strong>{batch.timing}</strong> • {batch.days}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-slate-400" />
                    <span>Faculty: {batch.teacher}</span>
                  </div>
                </div>

                {/* Seat Availability Bar */}
                <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                      <Users className="w-3.5 h-3.5 text-indigo-600" />
                      Batch Seats
                    </span>
                    <span
                      className={`font-bold ${
                        isFull
                          ? 'text-rose-600'
                          : isLow
                          ? 'text-amber-600'
                          : 'text-emerald-700'
                      }`}
                    >
                      {isFull ? 'Batch Full' : `${seatsLeft} / ${batch.totalSeats} seats left`}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isFull
                          ? 'bg-rose-500'
                          : isLow
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${fillPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                disabled={isFull}
                onClick={() => setSelectedBatch(batch)}
                className={`mt-4 w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition ${
                  isFull
                    ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer shadow-xs'
                }`}
              >
                {isFull ? 'Waitlist Only' : 'Apply Online & Pay Fee'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Online Admission Modal */}
      {selectedBatch && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Online Admission • {selectedBatch.className}
                </h3>
                <p className="text-xs text-slate-500">
                  {selectedBatch.timing} • ₹{selectedBatch.monthlyFee}/month
                </p>
              </div>
              <button
                onClick={() => setSelectedBatch(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdmissionSubmit} className="space-y-4">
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
                    placeholder="e.g. Aarav Sharma"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    School Name
                  </label>
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="e.g. Kendriya Vidyalaya"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Parent / Guardian Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="e.g. Rajesh Sharma"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Parent WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={parentWhatsapp}
                    onChange={(e) => setParentWhatsapp(e.target.value)}
                    placeholder="For fee receipts & attendance"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Dynamic UPI QR */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
                <div className="bg-white p-2 rounded-xl border border-slate-200 shrink-0">
                  <QRCodeSVG
                    value={buildUpiUri(
                      settings.upiId,
                      settings.upiName,
                      selectedBatch.monthlyFee,
                      `Admission ${selectedBatch.className}`
                    )}
                    size={105}
                  />
                </div>
                <div className="text-xs space-y-1.5 text-slate-600">
                  <p className="font-bold text-slate-900 text-sm">
                    1st Month Fee: ₹{selectedBatch.monthlyFee} (0% UPI Fee)
                  </p>
                  <p>
                    UPI ID: <code className="bg-white px-1.5 py-0.5 rounded border">{settings.upiId}</code>
                  </p>
                  <p>Scan to pay now or pay at coaching desk on Day 1.</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  UPI UTR / Reference No. (optional)
                </label>
                <input
                  type="text"
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  placeholder="Enter 12-digit UTR if paid online"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedBatch(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 cursor-pointer"
                >
                  Submit Admission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
