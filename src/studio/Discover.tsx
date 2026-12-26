import { useState } from 'react';
import { Chat, useLocal, toggle } from './shared';
const places = [
  ['Ambazari Lake', 'Lakes · Nature · Romantic', 'Try a wide sunset silhouette by the water.'],
  [
    'Satpuda Botanical Garden, Seminary Hills',
    'Gardens · Nature',
    'Try soft morning light for portraits among the trees.',
  ],
  ['Futala Lake', 'Lakes · Urban', 'Plan a blue-hour portrait with reflections.'],
  ['Zero Mile Stone', 'Heritage · Urban', 'Try an early morning architectural portrait.'],
];
const languages = [
  [
    'What are you planning?',
    'Engagement',
    'Wedding',
    'Several events',
    'What matters most?',
    'Intimate coverage',
    'Balanced coverage',
    'Extended coverage',
    'Start with',
    'Ask about a short portrait session before the event. Bring an outfit change and a list of family groups.',
    'Ask for album sizes, delivery times and a written quote before booking.',
    'Discuss on WhatsApp',
  ],
  [
    'आप किसकी तैयारी कर रहे हैं?',
    'सगाई',
    'शादी',
    'कई समारोह',
    'आपकी प्राथमिकता?',
    'सीमित बजट',
    'संतुलित पैकेज',
    'विस्तृत कवरेज',
    'इस पैकेज से शुरुआत करें',
    'समारोह से पहले पोर्ट्रेट के लिए समय रखें। परिवार के समूहों की सूची साथ लाएँ।',
    'बुकिंग से पहले एल्बम का आकार, डिलीवरी और कीमत पूछें।',
    'WhatsApp पर पूछें',
  ],
  [
    'कशाचे नियोजन करत आहात?',
    'साखरपुडा',
    'लग्न',
    'अनेक कार्यक्रम',
    'तुमचे प्राधान्य काय आहे?',
    'मर्यादित बजेट',
    'संतुलित पॅकेज',
    'सविस्तर चित्रीकरण',
    'या पॅकेजपासून सुरुवात करा',
    'कार्यक्रमाआधी पोर्ट्रेटसाठी वेळ ठेवा. कुटुंबातील गटांची यादी सोबत आणा.',
    'बुकिंगपूर्वी अल्बमचा आकार, वितरण आणि किंमत विचारा.',
    'WhatsApp वर विचारा',
  ],
];
export default function Discover({ mode }: { mode: string }) {
  const [lang, switchTo] = useState(0),
    [a, ask] = useState(0),
    [b, answer] = useState(0),
    l = languages[lang],
    pkg = ['Bronze', 'Silver', 'Premium'][Math.round((a + b) / 2) - 1];
  const [fav, star] = useLocal<string[]>('spots', []),
    [q, search] = useState(''),
    [filter, choose] = useState('All');
  if (mode === 'guide')
    return (
      <div className="panel stack">
        <div className="line">
          <span className="eyebrow">Package guide</span>
          <div className="row">
            {['English', 'हिंदी', 'मराठी'].map((x, i) => (
              <button key={x} aria-pressed={i === lang} onClick={() => switchTo(i)}>
                {x}
              </button>
            ))}
          </div>
        </div>
        <h2>{l[0]}</h2>
        <div className="row">
          {[1, 2, 3].map((i) => (
            <button
              aria-pressed={a === i}
              key={i}
              onClick={() => {
                ask(i);
                answer(0);
              }}
            >
              {l[i]}
            </button>
          ))}
        </div>
        {!!a && (
          <>
            <h2>{l[4]}</h2>
            <div className="row">
              {[1, 2, 3].map((i) => (
                <button key={i} aria-pressed={b === i} onClick={() => answer(i)}>
                  {l[4 + i]}
                </button>
              ))}
            </div>
          </>
        )}
        {!!b && (
          <>
            <div className="rule" />
            <h2>
              {l[8]} · {pkg}
            </h2>
            <p>
              {l[9]} {l[10]}
            </p>
            <div className="row">
              <Chat label={l[11]} text={l[a] + ' · ' + l[4 + b] + ' · ' + pkg} />
              <a href="/faq">FAQ ↗</a>
            </div>
          </>
        )}
      </div>
    );
  const spots = [...places];
  return (
    <div className="stack">
      <div className="pair">
        <input
          aria-label="Search locations"
          value={q}
          placeholder="Search Nagpur"
          onChange={(e) => search(e.target.value)}
        />
        <select value={filter} aria-label="Category" onChange={(e) => choose(e.target.value)}>
          {['All', 'Favorites', ...new Set(spots.flatMap((p) => p[1].split(' · ')))].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
      <p>
        Check current access, photography permission and travel distance with the venue before planning
        your shoot.
      </p>
      <div className="tiles">
        {spots
          .filter(
            ([name, tags]) =>
              name.toLowerCase().includes(q.toLowerCase()) &&
              (filter === 'All' ||
                (filter === 'Favorites' && fav.includes(name)) ||
                tags.includes(filter)),
          )
          .map(([name, tags, tip]) => {
            return (
              <div className="stack panel" key={name}>
                <div className="eyebrow">{tags}</div>
                <h2>{name}</h2>
                <p>{tip}</p>
                <div className="row">
                  <button aria-pressed={fav.includes(name)} onClick={() => star(toggle(fav, name))}>
                    ♡ Save
                  </button>
                  <a
                    target="_blank"
                    rel="noreferrer"
                    href={
                      'https://www.google.com/maps/dir/?api=1&destination=' +
                      encodeURIComponent(name + ', Nagpur')
                    }
                  >
                    Directions ↗
                  </a>
                </div>
                <Chat label="Ask about a shoot" text={'Can we plan a shoot at ' + name + '?'} />
              </div>
            );
          })}
      </div>
    </div>
  );
}
export { places };
