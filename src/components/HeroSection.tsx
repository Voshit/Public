import { CheckCircle2, Play, ShieldCheck, Video, X } from 'lucide-react';
import { useState } from 'react';
import { CREDENTIAL_STRIP, HERO_CONTENT } from '../data/siteContent';

export function HeroSection() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section id="home" className="hero-dot-grid relative pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="mx-auto w-[90%] max-w-[1140px] text-center">
        {/* Trust Eyebrow Pill */}
        <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2.5 border border-[#dbe2e9] bg-white/80 px-4 py-1.5 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-[#234877]" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[2.4px] text-[#5f6a77] sm:text-[12px]">
            {HERO_CONTENT.eyebrow}
          </span>
        </div>

        {/* Hero H1 (72px DM Serif Text on desktop, original #131e2b foreground) */}
        <h1 className="font-serif-display mx-auto max-w-[960px] text-[36px] leading-[1.12] tracking-normal text-[#131e2b] sm:text-[54px] lg:text-[72px] lg:leading-[1.08]">
          {HERO_CONTENT.headline}
        </h1>

        <p className="mx-auto mt-6 max-w-[760px] text-[16px] leading-[1.65] text-[#5f6a77] sm:text-[19px]">
          {HERO_CONTENT.subheadline}
        </p>

        {/* Centered Video Placeholder Container (Exact reference VSL frame placement, mobile-safe layout) */}
        <div className="surface-card mx-auto mt-10 max-w-[680px] p-2.5 sm:mt-12">
          <button
            type="button"
            onClick={() => setVideoModalOpen(true)}
            aria-label="Preview introduction video placeholder"
            className="group relative flex aspect-video w-full cursor-pointer flex-col items-center justify-between overflow-hidden bg-[#131e2b] p-4 text-center sm:p-6"
          >
            {/* Subtle deep clinical navy studio gradient */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(35, 72, 119, 0.72) 0%, rgba(19, 30, 43, 0.94) 68%, #0f1823 100%)',
              }}
            />

            {/* Subtle architectural grid lines */}
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(214,236,249,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(214,236,249,0.16) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
              }}
            />

            {/* Top bar inside flex column so it NEVER overlaps play button on mobile */}
            <div className="relative z-10 flex w-full items-center justify-between text-[10px] font-semibold uppercase tracking-[1.8px] text-[#d6ecf9] sm:text-[11px]">
              <span className="inline-flex items-center gap-1.5">
                <Video className="h-3.5 w-3.5 text-[#d6ecf9]" />
                <span>Video Placeholder</span>
              </span>
              <span className="hidden sm:inline text-[#a8c5db]">16:9 Briefing Slot</span>
            </div>

            {/* Centered Translucent Play Button */}
            <div className="relative z-10 my-2 flex h-13 w-13 items-center justify-center rounded-full border border-[#d6ecf9]/40 bg-white/15 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-white group-hover:bg-[#234877] sm:h-20 sm:w-20">
              <Play className="ml-0.5 h-5 w-5 fill-current sm:ml-1 sm:h-8 sm:w-8" />
            </div>

            {/* Bottom Caption */}
            <div className="relative z-10 px-2">
              <p className="font-serif-display text-[17px] leading-snug text-white sm:text-[24px]">
                Dr. Pawan Kumar Shukla — Advisory Briefing
              </p>
              <p className="mt-0.5 hidden text-[13px] text-[#d6ecf9]/85 sm:block sm:text-[14px]">
                Video overview on MLC protocols, documentation &amp; risk protection (Placeholder)
              </p>
            </div>
          </button>
        </div>

        {/* Hero Primary CTA + Secondary Link */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4">
          <a
            href="#consultation"
            className="cta-elevate inline-block px-9 py-5 text-[15px] font-bold uppercase tracking-[2px] sm:px-11 sm:text-[17px]"
          >
            {HERO_CONTENT.primaryCta}
          </a>

          <a
            href="#services"
            className="text-[13px] font-semibold uppercase tracking-[2px] text-[#234877] underline-offset-4 transition-colors hover:text-[#13335a] hover:underline"
          >
            {HERO_CONTENT.secondaryCta}
          </a>
        </div>

        {/* Trust Bullets */}
        <div className="mx-auto mt-8 flex max-w-[820px] flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-[13px] font-medium text-[#131e2b]/85">
          {HERO_CONTENT.trustBullets.map((bullet) => (
            <span key={bullet} className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#234877]" />
              <span>{bullet}</span>
            </span>
          ))}
        </div>

        {/* Reference Micro-Quote Row */}
        <div className="mx-auto mt-10 flex max-w-[660px] flex-col items-center gap-4 border-t border-[#dbe2e9] pt-8 text-center sm:flex-row sm:text-left">
          <img
            src="./images/dr-pawan-shukla.png"
            alt="Dr. Pawan Kumar Shukla"
            className="h-[74px] w-[74px] shrink-0 rounded-full border border-[#dbe2e9] bg-white object-cover object-top p-0.5"
          />
          <div>
            <p className="text-[17px] font-bold text-[#131e2b]">
              &ldquo;{HERO_CONTENT.microQuote.headline}&rdquo;
            </p>
            <p className="mt-1 text-[14px] leading-[1.55] text-[#5f6a77]">
              {HERO_CONTENT.microQuote.body}
            </p>
            <p className="mt-1 text-[12px] font-semibold uppercase tracking-[1.4px] text-[#234877]">
              {HERO_CONTENT.microQuote.author}
            </p>
          </div>
        </div>

        {/* Academic & Clinical Credentials Strip */}
        <div className="mt-16 border-t border-b border-[#dbe2e9] bg-[#ebf3fa]/45 py-8">
          <p className="text-[13px] font-bold uppercase tracking-[3px] text-[#234877]">
            ACADEMIC &amp; CLINICAL CREDENTIALS
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 text-[13px] font-semibold uppercase tracking-[1.8px] text-[#5f6a77] sm:text-[14px]">
            {CREDENTIAL_STRIP.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#234877]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Video Placeholder Modal */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#131e2b]/65 p-4 backdrop-blur-sm"
          onClick={() => setVideoModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
        >
          <div
            className="relative w-full max-w-[680px] border border-[#dbe2e9] bg-[#f8fafd] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              aria-label="Close video placeholder modal"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center border border-[#dbe2e9] bg-white text-[#131e2b] hover:border-[#234877] hover:text-[#234877]"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[12px] font-bold uppercase tracking-[2.5px] text-[#234877]">
              VIDEO PLACEHOLDER
            </p>
            <h3
              id="video-modal-title"
              className="font-serif-display mt-2 text-[28px] text-[#131e2b]"
            >
              Dr. Pawan Kumar Shukla — Video Briefing
            </h3>
            <div className="mt-5 flex aspect-video w-full flex-col items-center justify-center border border-[#dbe2e9] bg-white p-6 text-center">
              <Video className="h-12 w-12 text-[#234877]" />
              <p className="mt-4 max-w-[440px] text-[15px] leading-[1.6] text-[#5f6a77]">
                This slot is reserved for your embedded introduction or consultation briefing video
                (YouTube, Vimeo, or hosted MP4).
              </p>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="border border-[#dbe2e9] bg-white px-5 py-3 text-[13px] font-semibold uppercase tracking-[1.8px] text-[#131e2b] hover:bg-[#d6ecf9] hover:text-[#13335a]"
              >
                Close
              </button>
              <a
                href="#consultation"
                onClick={() => setVideoModalOpen(false)}
                className="cta-elevate px-6 py-3 text-[13px] font-bold uppercase tracking-[1.8px]"
              >
                Request Consultation
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
