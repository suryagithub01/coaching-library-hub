export type ExamPrep = 'UPSC' | 'SSC' | 'Banking' | 'State PCS' | 'Railways' | 'Other';

export type SeatZone = 'AC Cabin' | 'Silent Zone' | 'Window Desk';

export interface LibraryShift {
  id: string;
  name: string;
  timeRange: string;
  shortTime: string;
  startHour: number;
  endHour: number;
  monthlyFee: number;
}

export interface LibraryBooking {
  id: string;
  seatId: string;
  seatNumber: string;
  shiftId: string;
  studentName: string;
  phone: string;
  examPrep: ExamPrep;
  startDate: string;
  expiryDate: string;
  feePaid: number;
  utrNumber: string;
  status: 'Active' | 'Expiring Soon' | 'Pending';
}

export interface LibrarySeat {
  id: string;
  seatNumber: string;
  zone: SeatZone;
  row: number;
  col: number;
}

export interface StudyLog {
  id: string;
  studentName: string;
  seatNumber: string;
  examPrep: ExamPrep;
  date: string;
  checkInTime: string;
  checkOutTime?: string;
  hoursLogged: number;
  streakDays: number;
  isActiveNow?: boolean;
}

export interface CoachingBatch {
  id: string;
  className: string;
  group: '5th-8th' | '9th-10th' | '11th-12th';
  stream: string;
  timing: string;
  days: string;
  totalSeats: number;
  occupiedSeats: number;
  monthlyFee: number;
  teacher: string;
}

export interface CoachingStudent {
  id: string;
  studentName: string;
  className: string;
  batchId: string;
  batchLabel: string;
  parentName: string;
  parentWhatsapp: string;
  schoolName: string;
  admissionDate: string;
  feeStatus: 'Paid' | 'Due' | 'Pending Verification';
  feeAmount: number;
  utrNumber?: string;
  attendancePercent: number;
  presentToday: boolean;
}

export interface AppSettings {
  instituteName: string;
  tagline: string;
  upiId: string;
  upiName: string;
  adminWhatsapp: string;
  email: string;
  address: string;
  adminId: string;
  adminPassword: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  category: 'Coaching' | 'Library' | 'Exam Alert';
  date: string;
}
