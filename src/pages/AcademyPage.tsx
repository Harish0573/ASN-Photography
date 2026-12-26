import { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { ACADEMY_COURSES, STUDENT_PORTFOLIO, UPCOMING_BATCHES } from '../data/academy';
import { BUSINESS } from '../data/business';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import {
  buildWhatsAppUrl,
  formatAcademyMessage,
  openWhatsAppDirect,
  validateAcademyForm,
  type AcademyEnquiryPayload,
} from '../utils/seo';
import { saveAcademyEnquiry, type SavedAcademyEnquiry } from '../utils/storage';

interface AcademyPageProps {
  breadcrumbs: { label: string; path: string }[];
  onNavigate: (path: string) => void;
}

export function AcademyPage({ breadcrumbs, onNavigate }: AcademyPageProps) {
  const [studentName, setStudentName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [courseName, setCourseName] = useState(ACADEMY_COURSES[0].title);
  const [preferredBatch, setPreferredBatch] = useState('Morning Batch');
  const [experience, setExperience] = useState('Beginner');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SavedAcademyEnquiry | null>(null);

  const handleSelectCourse = (title: string) => {
    setCourseName(title);
    setSubmitted(null);
    document.getElementById('academy-enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: AcademyEnquiryPayload = {
      studentName,
      mobileNumber,
      courseName,
      preferredBatch,
      experience,
      message,
    };
    const validation = validateAcademyForm(payload);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    const saved = saveAcademyEnquiry(payload);
    setSubmitted(saved);
    openWhatsAppDirect(formatAcademyMessage(saved));
  };

  return (
    <div>
      <section className="py-12 sm:py-16 bg-[#0A0908] border-b border-[#2A241C]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C]">
                ASN Photography Memories Academy · Nagpur
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#F5F0E6] mt-3 leading-[1.08]">
                Learn. Shoot. Create.
              </h1>
              <p className="text-base text-[#B5AC9E] mt-5 leading-relaxed">
                Hands-on photography, cinema &amp; editing mentorship led by{' '}
                <span className="text-[#F5F0E6]">Amar Nehare</span> in Nagpur.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#academy-enquiry"
                  className="px-6 py-3 bg-[#C9A45C] text-[#0A0908] text-sm font-semibold rounded-md hover:bg-[#E0C383] transition-colors"
                >
                  Apply for Upcoming Batch
                </a>
                <a
                  href="#courses-list"
                  className="px-6 py-3 border border-[#2A241C] text-sm text-[#F5F0E6] rounded-md hover:border-[#C9A45C]/60 transition-colors"
                >
                  Browse All 11 Courses
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#2A241C] bg-[#12100E] min-h-[320px]">
              <SmartImage
                src="/assets/images/photo-1516035069371-29a1b244cc32-3840.webp"
                alt="ASN Photography Academy professional camera training studio in Nagpur"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="courses-list" className="scroll-mt-16 lg:scroll-mt-20 py-16 sm:py-20 bg-[#0E0C0A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C]">Curriculum</p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F0E6] mt-2">
              11 Practical Courses
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACADEMY_COURSES.map((course, idx) => (
              <article
                key={course.id}
                className="flex flex-col justify-between p-6 rounded-xl bg-[#12100E] border border-[#2A241C] hover:border-[#C9A45C]/50 transition-colors"
              >
                <div>
                  <p className="text-xs text-[#C9A45C] tabular-nums">
                    {String(idx + 1).padStart(2, '0')} · {course.duration} · {course.level}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#F5F0E6] mt-2">
                    {course.title}
                  </h3>
                  <p className="text-sm text-[#B5AC9E] mt-2 leading-relaxed">{course.summary}</p>
                  <ul className="mt-4 pt-4 border-t border-[#2A241C] space-y-1.5 text-xs text-[#F5F0E6]/85">
                    {course.topics.map((topic) => (
                      <li key={topic}>· {topic}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectCourse(course.title)}
                  className="mt-6 w-full py-2.5 px-4 border border-[#C9A45C]/50 text-xs font-semibold text-[#E0C383] rounded-md hover:bg-[#C9A45C] hover:text-[#0A0908] transition-colors cursor-pointer"
                >
                  Enquire for This Course
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-[#2A241C] bg-[#0A0908]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F0E6] mb-8">
            Upcoming Batch Schedule
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {UPCOMING_BATCHES.map((batch) => (
              <article key={batch.id} className="p-6 rounded-xl bg-[#12100E] border border-[#2A241C]">
                <p className="text-xs text-[#C9A45C]">{batch.seats}</p>
                <h3 className="font-display text-2xl font-semibold text-[#F5F0E6] mt-1">
                  {batch.course}
                </h3>
                <p className="text-sm text-[#E0C383] mt-3">{batch.schedule}</p>
                <p className="text-xs text-[#B5AC9E] mt-1">{batch.mode}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-[#2A241C] bg-[#0E0C0A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C]">Student Showcase</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F0E6] mt-2">
              Student Portfolio Highlights
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STUDENT_PORTFOLIO.map((work) => (
              <article
                key={work.id}
                className="rounded-xl overflow-hidden bg-[#12100E] border border-[#2A241C]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <SmartImage src={work.image} alt={work.alt} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-xl text-[#F5F0E6]">{work.project}</h3>
                  <p className="text-xs text-[#E0C383] mt-0.5">{work.student}</p>
                  <p className="text-xs text-[#B5AC9E] mt-0.5">{work.batch}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="academy-enquiry" className="py-16 sm:py-20 border-t border-[#2A241C] bg-[#0A0908]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="bg-[#12100E] border border-[#2A241C] rounded-xl p-6 sm:p-10">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C]">Admission Enquiry</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F0E6] mt-1 mb-2">
              Join ASN Photography Academy
            </h2>
            <p className="text-sm text-[#B5AC9E] mb-6">
              Reserve your seat for upcoming batches in Nagpur.
            </p>

            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#C9A45C] mx-auto" />
                <h3 className="font-display text-3xl text-[#F5F0E6]">
                  Application Received, {submitted.studentName}
                </h3>
                <p className="text-sm text-[#B5AC9E]">
                  Reference <span className="text-[#E0C383] tabular-nums">{submitted.id}</span> for{' '}
                  {submitted.courseName} has been directed to WhatsApp ({BUSINESS.phoneDisplay}). Tap
                  below if WhatsApp did not open automatically.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(formatAcademyMessage(submitted))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A45C] text-[#0A0908] text-sm font-semibold rounded-md hover:bg-[#E0C383]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="px-5 py-3 border border-[#2A241C] text-sm text-[#F5F0E6] rounded-md cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ac-name" className="block text-xs text-[#B5AC9E] mb-1.5">
                      Student Name *
                    </label>
                    <input
                      id="ac-name"
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] focus:border-[#C9A45C] outline-none"
                    />
                    {errors.studentName && (
                      <p className="text-xs text-[#E58A7B] mt-1">{errors.studentName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="ac-phone" className="block text-xs text-[#B5AC9E] mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      id="ac-phone"
                      type="tel"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] focus:border-[#C9A45C] outline-none tabular-nums"
                    />
                    {errors.mobileNumber && (
                      <p className="text-xs text-[#E58A7B] mt-1">{errors.mobileNumber}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="ac-course" className="block text-xs text-[#B5AC9E] mb-1.5">
                    Select Course *
                  </label>
                  <select
                    id="ac-course"
                    value={courseName}
                    onChange={(e) => setCourseName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] focus:border-[#C9A45C] outline-none"
                  >
                    {ACADEMY_COURSES.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title} ({c.duration})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ac-batch" className="block text-xs text-[#B5AC9E] mb-1.5">
                      Preferred Batch
                    </label>
                    <select
                      id="ac-batch"
                      value={preferredBatch}
                      onChange={(e) => setPreferredBatch(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] focus:border-[#C9A45C] outline-none"
                    >
                      <option>Morning Batch</option>
                      <option>Evening Batch</option>
                      <option>Weekend Intensive</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="ac-exp" className="block text-xs text-[#B5AC9E] mb-1.5">
                      Current Level
                    </label>
                    <select
                      id="ac-exp"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] focus:border-[#C9A45C] outline-none"
                    >
                      <option>Beginner</option>
                      <option>Hobbyist with Camera</option>
                      <option>Working Freelancer</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="ac-msg" className="block text-xs text-[#B5AC9E] mb-1.5">
                    Questions / Camera Gear (Optional)
                  </label>
                  <textarea
                    id="ac-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you want to learn or if you already own a camera..."
                    className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] focus:border-[#C9A45C] outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-7 py-3 bg-[#C9A45C] text-[#0A0908] text-sm font-semibold rounded-md hover:bg-[#E0C383] transition-colors cursor-pointer"
                >
                  Submit &amp; Send on WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
