import type {
  AppSettings,
  CoachingBatch,
  CoachingStudent,
  LibraryBooking,
  LibraryShift,
  NoticeItem,
  StudyLog,
} from '../types';

const STORAGE_KEYS = {
  BOOKINGS: 'clh_library_bookings_v1',
  STUDY_LOGS: 'clh_study_logs_v1',
  BATCHES: 'clh_coaching_batches_v1',
  STUDENTS: 'clh_coaching_students_v1',
  SETTINGS: 'clh_app_settings_v1',
  SHIFTS: 'clh_library_shifts_v1',
  NOTICES: 'clh_notices_v1',
};

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

export const storage = {
  getBookings: (fallback: LibraryBooking[]) =>
    loadFromStorage(STORAGE_KEYS.BOOKINGS, fallback),
  setBookings: (val: LibraryBooking[]) =>
    saveToStorage(STORAGE_KEYS.BOOKINGS, val),

  getStudyLogs: (fallback: StudyLog[]) =>
    loadFromStorage(STORAGE_KEYS.STUDY_LOGS, fallback),
  setStudyLogs: (val: StudyLog[]) =>
    saveToStorage(STORAGE_KEYS.STUDY_LOGS, val),

  getBatches: (fallback: CoachingBatch[]) =>
    loadFromStorage(STORAGE_KEYS.BATCHES, fallback),
  setBatches: (val: CoachingBatch[]) =>
    saveToStorage(STORAGE_KEYS.BATCHES, val),

  getStudents: (fallback: CoachingStudent[]) =>
    loadFromStorage(STORAGE_KEYS.STUDENTS, fallback),
  setStudents: (val: CoachingStudent[]) =>
    saveToStorage(STORAGE_KEYS.STUDENTS, val),

  getSettings: (fallback: AppSettings): AppSettings => {
    const saved = loadFromStorage<Partial<AppSettings>>(STORAGE_KEYS.SETTINGS, {});
    const merged: AppSettings = {
      ...fallback,
      ...saved,
      adminId: saved.adminId?.trim() ? saved.adminId : fallback.adminId,
      adminPassword: saved.adminPassword?.trim() ? saved.adminPassword : fallback.adminPassword,
    };
    if (merged.instituteName.toLowerCase().includes('vidyasagar')) {
      merged.instituteName = fallback.instituteName;
      merged.upiId = fallback.upiId;
      merged.upiName = fallback.upiName;
    }
    if (merged.adminWhatsapp === '9876543210') {
      merged.adminWhatsapp = fallback.adminWhatsapp;
    }
    if (!merged.email?.trim()) {
      merged.email = fallback.email;
    }
    if (merged.address.includes('Main Market Road')) {
      merged.address = fallback.address;
    }
    return merged;
  },
  setSettings: (val: AppSettings) =>
    saveToStorage(STORAGE_KEYS.SETTINGS, val),

  getShifts: (fallback: LibraryShift[]) =>
    loadFromStorage(STORAGE_KEYS.SHIFTS, fallback),
  setShifts: (val: LibraryShift[]) =>
    saveToStorage(STORAGE_KEYS.SHIFTS, val),

  getNotices: (fallback: NoticeItem[]) =>
    loadFromStorage(STORAGE_KEYS.NOTICES, fallback),
  setNotices: (val: NoticeItem[]) =>
    saveToStorage(STORAGE_KEYS.NOTICES, val),

  resetAll: () => {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
  },
};

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, '');
  const formatted =
    digits.length === 10 ? `91${digits}` : digits.startsWith('0') ? `91${digits.slice(1)}` : digits;
  return `https://wa.me/${formatted}?text=${encodeURIComponent(message)}`;
}

export function buildUpiUri(
  upiId: string,
  payeeName: string,
  amount: number,
  note: string
): string {
  const params = new URLSearchParams({
    pa: upiId,
    pn: payeeName,
    am: String(amount),
    cu: 'INR',
    tn: note,
  });
  return `upi://pay?${params.toString()}`;
}
