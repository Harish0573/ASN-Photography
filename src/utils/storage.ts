import type { AcademyEnquiryPayload, EnquiryPayload, EventSchedulePayload } from './seo';

export interface SavedEnquiry extends EnquiryPayload {
  id: string;
  createdAt: string;
}

export interface SavedAcademyEnquiry extends AcademyEnquiryPayload {
  id: string;
  createdAt: string;
}

export interface SavedEventSchedule extends EventSchedulePayload {
  id: string;
  updatedAt: string;
}

const KEYS = {
  enquiries: 'asn_wedding_enquiries_v1',
  academy: 'asn_academy_enquiries_v1',
  schedule: 'asn_event_schedule_v1',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function getSavedEnquiries(): SavedEnquiry[] {
  return readJson<SavedEnquiry[]>(KEYS.enquiries, []);
}

export function saveEnquiry(payload: EnquiryPayload): SavedEnquiry {
  const entry: SavedEnquiry = {
    ...payload,
    id: `ASN-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: new Date().toISOString(),
  };
  const current = getSavedEnquiries();
  writeJson(KEYS.enquiries, [entry, ...current].slice(0, 20));
  return entry;
}

export function getSavedAcademyEnquiries(): SavedAcademyEnquiry[] {
  return readJson<SavedAcademyEnquiry[]>(KEYS.academy, []);
}

export function saveAcademyEnquiry(payload: AcademyEnquiryPayload): SavedAcademyEnquiry {
  const entry: SavedAcademyEnquiry = {
    ...payload,
    id: `ACD-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: new Date().toISOString(),
  };
  const current = getSavedAcademyEnquiries();
  writeJson(KEYS.academy, [entry, ...current].slice(0, 20));
  return entry;
}

export function getSavedEventSchedule(): SavedEventSchedule | null {
  return readJson<SavedEventSchedule | null>(KEYS.schedule, null);
}

export function saveEventSchedule(payload: EventSchedulePayload): SavedEventSchedule {
  const existing = getSavedEventSchedule();
  const entry: SavedEventSchedule = {
    ...payload,
    id: existing?.id || `EVD-${Math.floor(1000 + Math.random() * 9000)}`,
    updatedAt: new Date().toISOString(),
  };
  writeJson(KEYS.schedule, entry);
  return entry;
}
