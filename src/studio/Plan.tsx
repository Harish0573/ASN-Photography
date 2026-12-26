import { useState, useEffect } from 'react';
import { Chat, iso, toggle, useLocal } from './shared';
import { WEDDING_PACKAGES } from '../data/business';
const events = [
  'Wedding',
  'Engagement',
  'Pre-Wedding',
  'Haldi',
  'Mehendi',
  'Reception',
  'Birthday',
  'Corporate',
  'Maternity',
  'Other',
];
const services = [
  'Traditional Photography',
  'Candid Photography',
  'Cinematic Videography',
  'Traditional Videography',
  'Drone Photography',
  'Drone Videography',
  'Wedding Teaser',
  'Highlight Film',
  'Instagram Reels',
  'Premium Wedding Album',
  'Live Streaming',
];
const initial = {
  event: 'Wedding',
  pack: 'Custom',
  date: '',
  place: '',
  days: '1',
  photo: '1',
  film: '1',
  album: '',
  note: '',
  services: [] as string[],
};
export default function Plan() {
  const [v, set] = useLocal('plan', initial),
    [step, next] = useState(0),
    [error, show] = useState('');
  function field(k: Exclude<keyof typeof initial, 'services'>, label: string, type = 'text') {
    return (
      <label>
        {label}
        <input
          type={type}
          min={type === 'number' ? 1 : type === 'date' ? iso() : undefined}
          value={v[k]}
          onChange={(e) => set({ ...v, [k]: e.target.value })}
        />
      </label>
    );
  }
  useEffect(() => {
    const pack = sessionStorage.getItem('asn.preset');
    if (pack) {
      set((prev) => ({ ...prev, pack }));
      sessionStorage.removeItem('asn.preset');
    }
  }, []);
  const summary = [
    'ASN Photography Memories',
    v.pack + ' · ' + v.event,
    v.date,
    v.place,
    v.days + ' day(s) · ' + v.photo + ' photographer(s) · ' + v.film + ' cinematographer(s)',
    v.services.join(', '),
    v.album && 'Album: ' + v.album,
    v.note,
    'Request a Quote',
  ]
    .filter(Boolean)
    .join('\n');
  const review = step === 2;
  function proceed() {
    if (
      (v.date && v.date < iso()) ||
      [v.days, v.photo, v.film].some((i) => !Number.isInteger(+i) || +i < 1)
    )
      return show('Check the date and team sizes.');
    show('');
    next(step + 1);
  }
  return (
    <div className="split">
      <div className="stack no-print">
        <div className="stack panel">
          {review ? (
            <>
              <h2>Ready to share</h2>
              <p>Review the details before sending. Your request still needs studio confirmation.</p>
              <Chat text={summary} />
              <button onClick={() => next(0)}>Edit details</button>
            </>
          ) : (
            <>
              <div className="eyebrow">{step ? '02 / Coverage' : '01 / Your event'}</div>
              {step === 0 && (
                <>
                  <div className="row">
                    {['Custom', ...WEDDING_PACKAGES.map((p) => p.name)].map((pack) => (
                      <button
                        aria-pressed={v.pack === pack}
                        key={pack}
                        onClick={() => set({ ...v, pack })}
                      >
                        {pack}
                      </button>
                    ))}
                  </div>
                  <p>{WEDDING_PACKAGES.find((p) => p.name === v.pack)?.highlights.join(' · ')}</p>
                  <div className="pair">
                    <label>
                      Event
                      <select value={v.event} onChange={(e) => set({ ...v, event: e.target.value })}>
                        {events.map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                      </select>
                    </label>
                    {field('place', 'Venue / city')}
                    {field('date', 'Event date', 'date')}
                    {field('days', 'Event days', 'number')}
                  </div>
                </>
              )}
              {step === 1 && (
                <>
                  <h2>Coverage</h2>
                  <div className="row">
                    {services.map((x) => (
                      <button
                        key={x}
                        aria-pressed={v.services.includes(x)}
                        onClick={() => set({ ...v, services: toggle(v.services, x) })}
                      >
                        {x}
                      </button>
                    ))}
                  </div>
                  <div className="pair">
                    {field('photo', 'Photographers', 'number')}
                    {field('film', 'Cinematographers', 'number')}
                  </div>
                  {field('album', 'Album preferences')}
                  {field('note', 'Special requests')}
                </>
              )}
              {error && <p role="alert">{error}</p>}
              <div className="row">
                {step > 0 && <button onClick={() => next(0)}>Back</button>}
                <button className="gold" onClick={proceed}>
                  {step ? 'Review request' : 'Choose coverage'} →
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="panel stack">
        <div className="eyebrow">Your selection</div>
        <h2>{v.pack} package</h2>
        <pre>{summary}</pre>
        <div className="rule" />
        <div className="stack no-print">
          <button onClick={() => window.print()}>Print / Save PDF</button>
          <button
            className="link"
            onClick={() => {
              set(initial);
              next(0);
              show('');
            }}
          >
            Reset selection
          </button>
          <small>Event preferences saved on this browser.</small>
        </div>
      </div>
    </div>
  );
}
