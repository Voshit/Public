import { CheckCircle2, Lock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { CONTACT_INFO, SERVICES, TIME_SLOTS } from '../data/siteContent';

interface ConsultationSectionProps {
  preselectedCategory: string;
}

interface FormState {
  fullName: string;
  specialty: string;
  contactNumber: string;
  email: string;
  category: string;
  timeSlot: string;
  overview: string;
}

export function ConsultationSection({ preselectedCategory }: ConsultationSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    specialty: '',
    contactNumber: '',
    email: '',
    category: preselectedCategory || '',
    timeSlot: '',
    overview: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedCategory) {
      setForm((prev) => ({ ...prev, category: preselectedCategory }));
    }
  }, [preselectedCategory]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoFallback = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Consultation Request: ${form.category || 'Medico-Legal Advisory'} — ${form.fullName}`
  )}&body=${encodeURIComponent(
    `Doctor's Full Name: ${form.fullName}\nMedical Specialty: ${form.specialty}\nContact Number: ${form.contactNumber}\nEmail: ${form.email}\nRequirement Category: ${form.category}\nPreferred Time Slot: ${form.timeSlot}\n\nBrief Overview:\n${form.overview}`
  )}`;

  const inputClass =
    'mt-2 w-full border border-[#dbe2e9] bg-[#f8fafd] px-4 py-3.5 text-[15px] text-[#131e2b] placeholder-[#5f6a77] outline-none transition-colors focus:border-[#234877] focus:ring-1 focus:ring-[#436590]';

  return (
    <section id="consultation" className="border-t border-[#dbe2e9] bg-[#f8fafd] py-16 sm:py-24">
      <div className="mx-auto w-[90%] max-w-[1140px]">
        <div className="mx-auto max-w-[820px] text-center">
          <p className="text-[13px] font-bold uppercase tracking-[3px] text-[#234877]">
            CONSULTATION REQUEST
          </p>
          <h2 className="font-serif-display mt-3 text-[34px] leading-[1.18] text-[#131e2b] sm:text-[48px] lg:text-[56px]">
            Request a Consultation
          </h2>
          <p className="mt-4 text-[17px] leading-[1.55] text-[#5f6a77] sm:text-[20px]">
            Share the details below and our office will reach out to schedule your consultation. All
            inquiries are handled with strict professional privacy.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Direct Contact & Guidelines Panel */}
          <div id="contact" className="space-y-6 lg:col-span-4">
            <div className="surface-card p-7">
              <p className="text-[12px] font-bold uppercase tracking-[2.5px] text-[#234877]">
                DIRECT CONTACT
              </p>
              <h3 className="font-serif-display mt-2 text-[26px] text-[#131e2b]">
                Advisory Office
              </h3>

              <div className="mt-6 space-y-5 text-[15px]">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-start gap-3.5 font-medium text-[#234877] transition-colors hover:text-[#13335a]"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#234877]" />
                  <span className="break-all">{CONTACT_INFO.email}</span>
                </a>

                <div className="flex items-start gap-3.5 text-[#5f6a77]">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#234877]" />
                  <span>{CONTACT_INFO.phoneLabel}</span>
                </div>

                <div className="flex items-start gap-3.5 text-[#5f6a77]">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#234877]" />
                  <span>{CONTACT_INFO.location}</span>
                </div>
              </div>
            </div>

            <div className="border border-[#dbe2e9] bg-[#d6ecf9]/40 p-7">
              <div className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[2px] text-[#13335a]">
                <Lock className="h-4 w-4 text-[#234877]" />
                <span>Communication Guidelines</span>
              </div>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#131e2b]/85">
                All inquiries are handled with strict professional privacy. Consultation services
                provide professional advisory guidance and do not guarantee specific legal outcomes.
              </p>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#5f6a77]">
                Advisory is intended to support — not replace — formal legal representation. Avoid
                sharing identifiable patient records in initial submissions.
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="surface-card p-7 sm:p-10 lg:col-span-8">
            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-[#234877]/10 text-[#234877]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-serif-display mt-5 text-[32px] text-[#131e2b]">
                  Consultation Request Prepared
                </h3>
                <p className="mx-auto mt-3 max-w-[540px] text-[16px] leading-[1.6] text-[#5f6a77]">
                  Thank you, <strong className="text-[#131e2b]">{form.fullName}</strong>. Your
                  inquiry for <strong className="text-[#234877]">{form.category}</strong> (
                  {form.timeSlot}) has been recorded locally. Use the button below to dispatch it
                  directly via your email client, or submit another request.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={mailtoFallback}
                    className="cta-elevate inline-flex items-center gap-2.5 px-7 py-4 text-[14px] font-bold uppercase tracking-[2px]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send via Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="cursor-pointer border border-[#dbe2e9] bg-white px-6 py-4 text-[13px] font-semibold uppercase tracking-[1.8px] text-[#131e2b] hover:bg-[#d6ecf9] hover:text-[#13335a]"
                  >
                    Edit / New Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#131e2b]"
                    >
                      Doctor&apos;s Full Name <span className="text-[#234877]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      placeholder="Dr. Full Name"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="specialty"
                      className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#131e2b]"
                    >
                      Medical Specialty <span className="text-[#234877]">*</span>
                    </label>
                    <input
                      id="specialty"
                      name="specialty"
                      type="text"
                      required
                      placeholder="e.g. Surgery, Emergency Medicine"
                      value={form.specialty}
                      onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contactNumber"
                      className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#131e2b]"
                    >
                      Contact Number <span className="text-[#234877]">*</span>
                    </label>
                    <input
                      id="contactNumber"
                      name="contactNumber"
                      type="tel"
                      required
                      placeholder="+91 ..."
                      value={form.contactNumber}
                      onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#131e2b]"
                    >
                      Email Address <span className="text-[#234877]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@hospital.in"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Equalized label alignment on desktop */}
                <div className="grid items-end gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="category"
                      className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#131e2b]"
                    >
                      Requirement Category <span className="text-[#234877]">*</span>
                    </label>
                    <select
                      id="category"
                      name="category"
                      required
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select a category
                      </option>
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="timeSlot"
                      className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#131e2b]"
                    >
                      Preferred Callback Time <span className="text-[#234877]">*</span>
                    </label>
                    <select
                      id="timeSlot"
                      name="timeSlot"
                      required
                      value={form.timeSlot}
                      onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select a time slot
                      </option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="overview"
                    className="block text-[12px] font-bold uppercase tracking-[1.6px] text-[#131e2b]"
                  >
                    Brief Overview of Request <span className="text-[#234877]">*</span>
                  </label>
                  <p className="mt-1 text-[12px] text-[#5f6a77]">
                    Please provide a high-level summary. Avoid sharing highly sensitive patient
                    records or confidential details in this initial form.
                  </p>
                  <textarea
                    id="overview"
                    name="overview"
                    rows={4}
                    required
                    placeholder="A high-level summary of your requirement..."
                    value={form.overview}
                    onChange={(e) => setForm({ ...form, overview: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div className="border border-[#dbe2e9] bg-[#d6ecf9]/45 px-4 py-3 text-[13px] text-[#13335a]">
                  All submissions are confidential. Initial acknowledgment is sent within one
                  business day.
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="cta-elevate w-full cursor-pointer px-8 py-5 text-[15px] font-bold uppercase tracking-[2px] sm:text-[16px]"
                  >
                    SUBMIT CONSULTATION REQUEST
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
