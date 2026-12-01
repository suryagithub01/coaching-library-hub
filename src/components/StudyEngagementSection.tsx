import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Clock,
  Flame,
  LogIn,
  LogOut,
  QrCode,
  Trophy,
} from 'lucide-react';
import type { ExamPrep, StudyLog } from '../types';

interface StudyEngagementSectionProps {
  studyLogs: StudyLog[];
  onCheckIn: (studentName: string, seatNumber: string, examPrep: ExamPrep) => void;
  onCheckOut: (logId: string) => void;
}

export const StudyEngagementSection: React.FC<StudyEngagementSectionProps> = ({
  studyLogs,
  onCheckIn,
  onCheckOut,
}) => {
  const [studentName, setStudentName] = useState('');
  const [seatNumber, setSeatNumber] = useState('A1');
  const [examPrep, setExamPrep] = useState<ExamPrep>('UPSC');

  const activeReaders = studyLogs.filter((l) => l.isActiveNow);
  const leaderboard = [...studyLogs].sort((a, b) => b.hoursLogged - a.hoursLogged);

  const handleStartSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !seatNumber.trim()) return;
    onCheckIn(studentName.trim(), seatNumber.trim().toUpperCase(), examPrep);
    setStudentName('');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
            <Flame className="w-3.5 h-3.5" />
            Student Engagement & Daily Study Hours Tracker
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            Library Desk Check-In, Live Hours & Study Streaks
          </h2>
          <p className="text-sm text-slate-500 max-w-2xl">
            Print this Desk QR Code for your library entrance. Students scan it or enter their Seat # to log entry/exit timing and build their study streak.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-xl p-3 shrink-0">
          <div className="bg-white p-1.5 rounded-lg border border-slate-200">
            <QRCodeSVG
              value={typeof window !== 'undefined' ? window.location.href : 'https://library-checkin'}
              size={76}
            />
          </div>
          <div className="text-xs space-y-1">
            <div className="font-bold text-slate-900 flex items-center gap-1">
              <QrCode className="w-3.5 h-3.5 text-indigo-600" />
              Desk Check-In QR
            </div>
            <p className="text-slate-500">Print & paste on reception desk</p>
            <span className="inline-block text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              ₹0 Hardware Needed
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Check-In Form + Active Readers */}
        <div className="lg:col-span-1 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
              <LogIn className="w-4 h-4 text-indigo-600" />
              Quick Desk Check-In
            </h3>
            <form onSubmit={handleStartSession} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Student Name
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Aman Verma"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Seat No.
                  </label>
                  <input
                    type="text"
                    required
                    value={seatNumber}
                    onChange={(e) => setSeatNumber(e.target.value)}
                    placeholder="A1"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Exam Prep
                  </label>
                  <select
                    value={examPrep}
                    onChange={(e) => setExamPrep(e.target.value as ExamPrep)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="UPSC">UPSC</option>
                    <option value="SSC">SSC</option>
                    <option value="Banking">Banking</option>
                    <option value="State PCS">State PCS</option>
                    <option value="Railways">Railways</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition cursor-pointer"
              >
                Start Study Session
              </button>
            </form>
          </div>

          {/* Currently Studying */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600" />
                Studying Right Now
              </span>
              <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">
                {activeReaders.length} Active
              </span>
            </h3>

            {activeReaders.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">
                No active sessions right now. Check in above!
              </p>
            ) : (
              <div className="space-y-2.5">
                {activeReaders.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/60 border border-emerald-100"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {log.studentName}{' '}
                        <span className="text-xs font-semibold text-indigo-700">
                          • Seat {log.seatNumber}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500">
                        In at {log.checkInTime} • {log.examPrep}
                      </div>
                    </div>
                    <button
                      onClick={() => onCheckOut(log.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Out
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Study Hours Leaderboard */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500" />
              Weekly Study Hours & Consistency Leaderboard
            </h3>
            <span className="text-xs text-slate-500">Govt Exam Aspirants</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                  <th className="py-2.5 pr-3">Rank</th>
                  <th className="py-2.5 pr-3">Student</th>
                  <th className="py-2.5 pr-3">Seat</th>
                  <th className="py-2.5 pr-3">Target Exam</th>
                  <th className="py-2.5 pr-3">Today / Last</th>
                  <th className="py-2.5">Streak</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leaderboard.map((log, idx) => (
                  <tr key={log.id} className="hover:bg-slate-50">
                    <td className="py-3 pr-3 font-bold text-slate-700">
                      #{idx + 1}
                    </td>
                    <td className="py-3 pr-3 font-semibold text-slate-900">
                      {log.studentName}
                      {log.isActiveNow && (
                        <span className="ml-2 inline-block w-2 h-2 rounded-full bg-emerald-500" title="Studying Now" />
                      )}
                    </td>
                    <td className="py-3 pr-3 text-xs font-bold text-indigo-700">
                      {log.seatNumber}
                    </td>
                    <td className="py-3 pr-3">
                      <span className="text-xs font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                        {log.examPrep}
                      </span>
                    </td>
                    <td className="py-3 pr-3 font-semibold text-slate-900">
                      {log.hoursLogged.toFixed(1)} hrs
                    </td>
                    <td className="py-3">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                        <Flame className="w-3 h-3" />
                        {log.streakDays}d
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
