import { useState } from 'react';
import { CheckCircle2, MessageCircle, Plus, Printer, Trash2 } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  buildWhatsAppUrl,
  formatEventScheduleMessage,
  openWhatsAppDirect,
  validateEventSchedule,
  type EventScheduleItem,
  type EventSchedulePayload,
} from '../utils/seo';
import { getSavedEventSchedule, saveEventSchedule, type SavedEventSchedule } from '../utils/storage';

interface EventDetailsPageProps {
  breadcrumbs: { label: string; path: string }[];
  onNavigate: (path: string) => void;
}

function makeEmptyEvent(idx: number): EventScheduleItem {
  return {
    id: `ev-${Date.now()}-${idx}`,
    eventName: '',
    eventDate: '',
    startTime: '',
    endTime: '',
    venue: '',
    notes: '',
  };
}

export function EventDetailsPage({ breadcrumbs, onNavigate }: EventDetailsPageProps) {
  const existing = getSavedEventSchedule();
  const [form, setForm] = useState<EventSchedulePayload>(() =>
    existing
      ? {
          brideName: existing.brideName,
          brideMobile: existing.brideMobile,
          brideEmail: existing.brideEmail,
          groomName: existing.groomName,
          groomMobile: existing.groomMobile,
          groomEmail: existing.groomEmail,
          familyContact: existing.familyContact,
          weddingDate: existing.weddingDate,
          mainVenue: existing.mainVenue,
          mainAddress: existing.mainAddress,
          additionalInstructions: existing.additionalInstructions,
          events: existing.events.length ? existing.events : [makeEmptyEvent(1)],
        }
      : {
          brideName: '',
          brideMobile: '',
          brideEmail: '',
          groomName: '',
          groomMobile: '',
          groomEmail: '',
          familyContact: '',
          weddingDate: '',
          mainVenue: '',
          mainAddress: '',
          additionalInstructions: '',
          events: [makeEmptyEvent(1)],
        },
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedRecord, setSavedRecord] = useState<SavedEventSchedule | null>(existing);

  const updateEvent = (id: string, field: keyof EventScheduleItem, value: string) => {
    setForm((prev) => ({
      ...prev,
      events: prev.events.map((ev) => (ev.id === id ? { ...ev, [field]: value } : ev)),
    }));
  };

  const addEvent = () => {
    if (form.events.length >= 30) return;
    setForm((prev) => ({
      ...prev,
      events: [...prev.events, makeEmptyEvent(prev.events.length + 1)],
    }));
  };

  const removeEvent = (id: string) => {
    if (form.events.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      events: prev.events.filter((ev) => ev.id !== id),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateEventSchedule(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    const saved = saveEventSchedule(form);
    setSavedRecord(saved);
    openWhatsAppDirect(formatEventScheduleMessage(form, saved.id));
  };

  const shareSummary = formatEventScheduleMessage(form, savedRecord?.id);

  return (
    <div className="py-12 sm:py-16 bg-[#0A0908]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="no-print mb-6">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
        </div>

        <div className="print-card bg-[#12100E] border border-[#2A241C] rounded-xl p-6 sm:p-10">
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F0E6] mt-2">
            Wedding Event Details Form
          </h1>

          {savedRecord && (
            <div className="mt-6 p-4 rounded-lg bg-[#191612] border border-[#C9A45C]/40 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#E0C383]">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>
                  Saved &amp; directed to WhatsApp ({BUSINESS.phoneDisplay}) · Reference{' '}
                  <strong className="tabular-nums">{savedRecord.id}</strong>
                </span>
              </div>
              <div className="no-print flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#2A241C] rounded-md text-xs text-[#F5F0E6] hover:border-[#C9A45C] cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <a
                  href={buildWhatsAppUrl(shareSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#C9A45C] text-[#0A0908] rounded-md text-xs font-semibold hover:bg-[#E0C383]"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Share on WhatsApp
                </a>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-8">
            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#E0C383] mb-4">
                Bride & Groom Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ev-bride-name" className="block text-xs text-[#B5AC9E] mb-1.5">
                    Bride Name *
                  </label>
                  <input
                    id="ev-bride-name"
                    type="text"
                    value={form.brideName}
                    onChange={(e) => setForm({ ...form, brideName: e.target.value })}
                    placeholder="Bride full name"
                    className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C]"
                  />
                  {errors.brideName && <p className="text-xs text-[#E58A7B] mt-1">{errors.brideName}</p>}
                </div>
                <div>
                  <label htmlFor="ev-bride-phone" className="block text-xs text-[#B5AC9E] mb-1.5">
                    Bride Mobile Number
                  </label>
                  <input
                    id="ev-bride-phone"
                    type="tel"
                    value={form.brideMobile}
                    onChange={(e) => setForm({ ...form, brideMobile: e.target.value })}
                    placeholder="10-digit mobile"
                    className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C] tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="ev-bride-email" className="block text-xs text-[#B5AC9E] mb-1.5">
                    Bride Email ID
                  </label>
                  <input
                    id="ev-bride-email"
                    type="email"
                    value={form.brideEmail}
                    onChange={(e) => setForm({ ...form, brideEmail: e.target.value })}
                    placeholder="Email address"
                    className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label htmlFor="ev-groom-name" className="block text-xs text-[#B5AC9E] mb-1.5">
                    Groom Name *
                  </label>
                  <input
                    id="ev-groom-name"
                    type="text"
                    value={form.groomName}
                    onChange={(e) => setForm({ ...form, groomName: e.target.value })}
                    placeholder="Groom full name"
                    className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C]"
                  />
                  {errors.groomName && <p className="text-xs text-[#E58A7B] mt-1">{errors.groomName}</p>}
                </div>
                <div>
                  <label htmlFor="ev-groom-phone" className="block text-xs text-[#B5AC9E] mb-1.5">
                    Groom Mobile Number
                  </label>
                  <input
                    id="ev-groom-phone"
                    type="tel"
                    value={form.groomMobile}
                    onChange={(e) => setForm({ ...form, groomMobile: e.target.value })}
                    placeholder="10-digit mobile"
                    className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C] tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="ev-groom-email" className="block text-xs text-[#B5AC9E] mb-1.5">
                    Groom Email ID
                  </label>
                  <input
                    id="ev-groom-email"
                    type="email"
                    value={form.groomEmail}
                    onChange={(e) => setForm({ ...form, groomEmail: e.target.value })}
                    placeholder="Email address"
                    className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C]"
                  />
                </div>
                {errors.contact && (
                  <p className="sm:col-span-2 text-xs text-[#E58A7B]">{errors.contact}</p>
                )}
                <div className="sm:col-span-2">
                  <label htmlFor="ev-family" className="block text-xs text-[#B5AC9E] mb-1.5">
                    Family Contact Person / Phone
                  </label>
                  <input
                    id="ev-family"
                    type="text"
                    value={form.familyContact}
                    onChange={(e) => setForm({ ...form, familyContact: e.target.value })}
                    placeholder="Name and phone number of coordinator"
                    className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label htmlFor="ev-main-date" className="block text-xs text-[#B5AC9E] mb-1.5">
                    Main Wedding Date *
                  </label>
                  <input
                    id="ev-main-date"
                    type="date"
                    value={form.weddingDate}
                    onChange={(e) => setForm({ ...form, weddingDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C] [color-scheme:dark]"
                  />
                  {errors.weddingDate && (
                    <p className="text-xs text-[#E58A7B] mt-1">{errors.weddingDate}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="ev-main-venue" className="block text-xs text-[#B5AC9E] mb-1.5">
                    Main Wedding Venue
                  </label>
                  <input
                    id="ev-main-venue"
                    type="text"
                    value={form.mainVenue}
                    onChange={(e) => setForm({ ...form, mainVenue: e.target.value })}
                    placeholder="Venue / Lawn name"
                    className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ev-address" className="block text-xs text-[#B5AC9E] mb-1.5">
                    Main Venue Full Address
                  </label>
                  <textarea
                    id="ev-address"
                    rows={2}
                    value={form.mainAddress}
                    onChange={(e) => setForm({ ...form, mainAddress: e.target.value })}
                    placeholder="Full venue address"
                    className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ev-notes" className="block text-xs text-[#B5AC9E] mb-1.5">
                    Additional Instructions
                  </label>
                  <textarea
                    id="ev-notes"
                    rows={2}
                    value={form.additionalInstructions}
                    onChange={(e) => setForm({ ...form, additionalInstructions: e.target.value })}
                    placeholder="Special family moments or instructions for the crew"
                    className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C]"
                  />
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#E0C383]">
                  Complete Event Schedule ({form.events.length}/30)
                </h2>
              </div>
              {errors.events && <p className="text-xs text-[#E58A7B] mb-3">{errors.events}</p>}

              <div className="space-y-4">
                {form.events.map((ev, index) => (
                  <div
                    key={ev.id}
                    className="p-5 rounded-xl bg-[#0A0908] border border-[#2A241C] space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-sm font-semibold text-[#E0C383] tabular-nums">
                        Event {index + 1}
                      </strong>
                      {form.events.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeEvent(ev.id)}
                          aria-label={`Remove Event ${index + 1}`}
                          className="no-print text-xs text-[#B5AC9E] hover:text-[#E58A7B] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        aria-label={`Event ${index + 1} name`}
                        value={ev.eventName}
                        onChange={(e) => updateEvent(ev.id, 'eventName', e.target.value)}
                        placeholder="e.g. Mehendi / Haldi / Sangeet / Wedding"
                        className="w-full px-3.5 py-2.5 bg-[#12100E] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C]"
                      />
                      <input
                        type="date"
                        aria-label={`Event ${index + 1} date`}
                        value={ev.eventDate}
                        onChange={(e) => updateEvent(ev.id, 'eventDate', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#12100E] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C] [color-scheme:dark]"
                      />
                      <input
                        type="time"
                        aria-label={`Event ${index + 1} start time`}
                        value={ev.startTime}
                        onChange={(e) => updateEvent(ev.id, 'startTime', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#12100E] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C] [color-scheme:dark]"
                      />
                      <input
                        type="time"
                        aria-label={`Event ${index + 1} end time`}
                        value={ev.endTime}
                        onChange={(e) => updateEvent(ev.id, 'endTime', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#12100E] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C] [color-scheme:dark]"
                      />
                      <input
                        type="text"
                        aria-label={`Event ${index + 1} venue`}
                        value={ev.venue}
                        onChange={(e) => updateEvent(ev.id, 'venue', e.target.value)}
                        placeholder="Event venue and address"
                        className="sm:col-span-2 w-full px-3.5 py-2.5 bg-[#12100E] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C]"
                      />
                      <input
                        type="text"
                        aria-label={`Event ${index + 1} special instructions`}
                        value={ev.notes}
                        onChange={(e) => updateEvent(ev.id, 'notes', e.target.value)}
                        placeholder="Important rituals or special instructions"
                        className="sm:col-span-2 w-full px-3.5 py-2.5 bg-[#12100E] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] outline-none focus:border-[#C9A45C]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="no-print flex flex-wrap gap-3">
              <button
                type="button"
                onClick={addEvent}
                disabled={form.events.length >= 30}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#2A241C] text-sm text-[#F5F0E6] rounded-md hover:border-[#C9A45C] disabled:opacity-40 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Another Event
              </button>
              <button
                type="submit"
                className="px-7 py-3 bg-[#C9A45C] text-[#0A0908] text-sm font-semibold rounded-md hover:bg-[#E0C383] transition-colors cursor-pointer"
              >
                Save &amp; Send on WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
