import { AlertTriangle, FileWarning, GraduationCap, Scale } from 'lucide-react';
import { ABOUT_CONTENT, WHY_MATTERS } from '../data/siteContent';

const PILLAR_ICONS = [Scale, FileWarning, AlertTriangle];

export function AboutAndWhySection() {
  return (
    <>
      {/* SECTION: About Dr. Shukla */}
      <section id="about" className="border-t border-[#dbe2e9] bg-[#f8fafd] py-16 sm:py-24">
        <div className="mx-auto w-[90%] max-w-[1140px]">
          <div className="mx-auto max-w-[820px] text-center">
            <p className="text-[13px] font-bold uppercase tracking-[3px] text-[#234877]">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2 className="font-serif-display mt-3 text-[34px] leading-[1.18] text-[#131e2b] sm:text-[48px] lg:text-[56px]">
              {ABOUT_CONTENT.headline}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.55] text-[#5f6a77] sm:text-[20px]">
              {ABOUT_CONTENT.subtitle}
            </p>
          </div>

          {/* 2-Column Split: Portrait with signature overlay + Bio */}
          <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Portrait Column (45%) */}
            <div className="relative mx-auto w-full max-w-[430px] lg:col-span-5">
              <div className="surface-card relative p-3 pb-10">
                <div className="bg-[#eff4f9]/50">
                  <img
                    src="./images/dr-pawan-shukla.png"
                    alt="Dr. Pawan Kumar Shukla — Medico-Legal Consultant & Toxicologist"
                    className="aspect-[4/4.6] w-full object-cover object-top"
                  />
                </div>
                {/* Status badge row */}
                <div className="mt-4 flex items-center justify-between px-1">
                  <span className="inline-flex items-center gap-2 border border-[#234877]/20 bg-[#234877]/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[1.6px] text-[#234877]">
                    <span className="h-2 w-2 rounded-full bg-[#00bc7d]" />
                    Available for Advisory
                  </span>
                  <span className="text-[12px] font-semibold uppercase tracking-[1.6px] text-[#5f6a77]">
                    10+ Yrs Exp
                  </span>
                </div>

                {/* Handwritten-style signature overlay matching reference in crisp navy */}
                <p className="font-signature pointer-events-none absolute -bottom-6 left-6 select-none text-[42px] leading-none text-[#234877] drop-shadow-[0_2px_6px_rgba(248,250,253,0.95)] sm:text-[50px]">
                  Dr. Pawan Shukla
                </p>
              </div>
            </div>

            {/* Right Narrative Column (55%) */}
            <div className="lg:col-span-7">
              <h3 className="font-serif-display text-[28px] leading-[1.25] text-[#234877] sm:text-[36px]">
                {ABOUT_CONTENT.splitTitle}
              </h3>

              <div className="mt-5 space-y-4 text-[16px] leading-[1.68] text-[#131e2b]/85 sm:text-[18px]">
                {ABOUT_CONTENT.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Qualifications Badges */}
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {ABOUT_CONTENT.education.map((edu) => (
                  <div key={edu.degree} className="surface-card p-4">
                    <div className="inline-flex h-8 w-8 items-center justify-center bg-[#234877]/10 text-[#234877]">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <p className="mt-2.5 text-[14px] font-bold text-[#131e2b]">{edu.degree}</p>
                    <p className="mt-1 text-[12px] leading-[1.45] text-[#5f6a77]">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="#consultation"
                  className="cta-elevate inline-block px-8 py-4 text-[14px] font-bold uppercase tracking-[2px] sm:px-9 sm:py-5 sm:text-[16px]"
                >
                  REQUEST A CONSULTATION
                </a>
              </div>
            </div>
          </div>

          {/* Key Metrics Bar (72px DM Serif Text numerals) */}
          <div className="mx-auto mt-20 grid max-w-[1040px] grid-cols-2 gap-8 border-t border-b border-[#dbe2e9] py-12 lg:grid-cols-4">
            {ABOUT_CONTENT.metrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <p className="font-serif-display text-[44px] leading-none text-[#234877] sm:text-[64px] lg:text-[72px]">
                  {metric.value}
                </p>
                <p className="mt-3 text-[12px] font-semibold uppercase tracking-[2px] text-[#5f6a77] sm:text-[13px]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: Why It Matters (bg-secondary/30 alternating band) */}
      <section className="border-t border-[#dbe2e9] bg-[#ebf3fa]/45 py-14 sm:py-20">
        <div className="mx-auto w-[90%] max-w-[1140px]">
          <div className="mx-auto max-w-[820px] text-center">
            <p className="text-[13px] font-bold uppercase tracking-[3px] text-[#234877]">
              {WHY_MATTERS.eyebrow}
            </p>
            <h2 className="font-serif-display mt-3 text-[34px] leading-[1.18] text-[#131e2b] sm:text-[48px] lg:text-[56px]">
              {WHY_MATTERS.headline}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.55] text-[#5f6a77] sm:text-[20px]">
              {WHY_MATTERS.subtitle}
            </p>
          </div>

          {/* Boxed Narrative Card */}
          <div className="surface-card mx-auto mt-10 max-w-[860px] p-7 sm:p-11">
            <div className="space-y-4 text-[16px] leading-[1.72] text-[#131e2b]/85 sm:text-[18px]">
              {WHY_MATTERS.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="mt-9 text-center">
            <a
              href="#consultation"
              className="cta-elevate inline-block px-9 py-5 text-[15px] font-bold uppercase tracking-[2px] sm:text-[17px]"
            >
              BOOK ADVISORY REVIEW
            </a>
          </div>

          {/* 3-Pillar Cards */}
          <div className="mt-20">
            <div className="mx-auto max-w-[780px] text-center">
              <h2 className="font-serif-display text-[32px] leading-[1.18] text-[#131e2b] sm:text-[46px] lg:text-[52px]">
                Safeguard Every Clinical Decision
              </h2>
              <p className="mt-3 text-[17px] text-[#5f6a77] sm:text-[19px]">
                Three high-exposure areas where specialist medico-legal advisory protects your
                practice.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-[1000px] gap-6 md:grid-cols-3">
              {WHY_MATTERS.cards.map((card, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={card.id}
                    className="surface-card flex flex-col items-center p-7 text-center"
                  >
                    <div className="flex h-[60px] w-[60px] items-center justify-center rounded-xl bg-[#234877]/10 text-[#234877]">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="font-serif-display mt-5 text-[24px] leading-[1.25] text-[#234877] sm:text-[26px]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.6] text-[#5f6a77] sm:text-[17px]">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
