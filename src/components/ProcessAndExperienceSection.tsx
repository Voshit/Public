import { Check } from 'lucide-react';
import { ABOUT_CONTENT, PROCESS_STEPS } from '../data/siteContent';

export function ProcessAndExperienceSection() {
  return (
    <>
      {/* SECTION: Consultation Process (#process) */}
      <section id="process" className="border-t border-[#dbe2e9] bg-[#ebf3fa]/45 py-16 sm:py-24">
        <div className="mx-auto w-[90%] max-w-[1140px]">
          <div className="mx-auto max-w-[820px] text-center">
            <p className="text-[13px] font-bold uppercase tracking-[3px] text-[#234877]">
              PROCESS
            </p>
            <h2 className="font-serif-display mt-3 text-[34px] leading-[1.18] text-[#131e2b] sm:text-[48px] lg:text-[56px]">
              How the Consultation Process Works
            </h2>
            <p className="mt-4 text-[17px] leading-[1.55] text-[#5f6a77] sm:text-[20px]">
              A clear, structured pathway from initial request to tailored professional advisory —
              designed around the realities of clinical practice.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-[1080px] gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="surface-card flex flex-col justify-between p-7">
                <div>
                  <span className="font-serif-display block text-[46px] leading-none text-[#234877]/30">
                    {step.number}
                  </span>
                  <h3 className="font-serif-display mt-5 text-[24px] leading-[1.25] text-[#131e2b]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#5f6a77]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: Reversed 2-Col Split (Experience & Roles) */}
      <section className="border-t border-[#dbe2e9] bg-[#f8fafd] py-14 sm:py-20">
        <div className="mx-auto w-[90%] max-w-[1140px]">
          <div className="mx-auto max-w-[820px] text-center">
            <p className="text-[13px] font-bold uppercase tracking-[3px] text-[#234877]">
              FORENSIC &amp; CLINICAL TRACK RECORD
            </p>
            <h2 className="font-serif-display mt-3 text-[34px] leading-[1.18] text-[#131e2b] sm:text-[48px] lg:text-[56px]">
              Why Doctors Rely on Specialist Forensic Oversight
            </h2>
            <p className="mt-4 text-[17px] leading-[1.55] text-[#5f6a77] sm:text-[20px]">
              Practical hospital and courtroom experience across complex medico-legal proceedings.
            </p>
          </div>

          <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Experience List + CTA */}
            <div className="lg:col-span-7">
              <h3 className="font-serif-display text-[28px] leading-[1.25] text-[#234877] sm:text-[36px]">
                Experience Built in Emergency Rooms, Autopsy Suites &amp; Courts
              </h3>

              <ul className="mt-6 space-y-3.5">
                {ABOUT_CONTENT.experienceHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[16px] leading-[1.6] text-[#131e2b]/85"
                  >
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#234877]/10 text-[#234877]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <a
                  href="#consultation"
                  className="cta-elevate inline-block px-8 py-4 text-[14px] font-bold uppercase tracking-[2px] sm:px-9 sm:py-5 sm:text-[16px]"
                >
                  SCHEDULE PRIVATE CONSULTATION
                </a>
              </div>
            </div>

            {/* Right Column: Framed Advisory Quote & Note */}
            <div className="lg:col-span-5">
              <div className="surface-card relative p-8 pb-12 sm:p-10 sm:pb-14">
                <div className="flex items-center gap-4">
                  <img
                    src="./images/dr-pawan-shukla.png"
                    alt="Dr. Pawan Kumar Shukla"
                    className="h-16 w-16 rounded-full border border-[#dbe2e9] bg-[#eff4f9] object-cover object-top"
                  />
                  <div>
                    <p className="font-serif-display text-[22px] text-[#131e2b]">
                      Dr. Pawan Kumar Shukla
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-[1.6px] text-[#234877]">
                      Medico-Legal Consultant &amp; Toxicologist
                    </p>
                  </div>
                </div>

                <blockquote className="font-serif-display mt-7 text-[23px] leading-[1.45] text-[#131e2b] sm:text-[26px]">
                  &ldquo;{ABOUT_CONTENT.quote}&rdquo;
                </blockquote>

                <div className="mt-7 border-t border-[#dbe2e9] bg-[#d6ecf9]/35 p-4 text-[14px] leading-[1.6] text-[#13335a]">
                  {ABOUT_CONTENT.advisoryNote}
                </div>

                <p className="font-signature pointer-events-none absolute -bottom-5 right-7 select-none text-[38px] leading-none text-[#234877] drop-shadow-[0_2px_6px_rgba(248,250,253,0.95)]">
                  Confidential Advisory
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
