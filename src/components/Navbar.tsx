import { Mail, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { CONTACT_INFO, NAV_LINKS } from '../data/siteContent';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full border-b border-[#dbe2e9]/70 bg-[#f8fafd]/85 pt-5 pb-4 backdrop-blur-xl">
      <div className="mx-auto flex w-[90%] max-w-[1220px] items-center justify-between gap-4">
        {/* Left Brand */}
        <a href="#home" className="group flex items-center gap-3">
          <div className="overflow-hidden border border-[#dbe2e9] bg-white p-0.5 shadow-xs">
            <img
              src="./images/emblem.jpg"
              alt="Dr. Pawan Shukla Emblem"
              className="h-9 w-9 object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="font-serif-display block text-[22px] tracking-normal text-[#131e2b] transition-colors group-hover:text-[#234877]">
              Dr. Pawan Shukla
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[2.2px] text-[#234877]">
              Medico-Legal Consultant
            </span>
          </div>
        </a>

        {/* Desktop Minimal Nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-2.5 py-1.5 text-[12px] font-semibold uppercase tracking-[1.6px] text-[#5f6a77] transition-colors hover:bg-[#d6ecf9]/70 hover:text-[#13335a]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Email Contact (Reference Structure + Original Colors) */}
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[1.8px] text-[#234877] transition-colors hover:text-[#13335a] sm:flex"
          >
            <Mail className="h-3.5 w-3.5 text-[#436590]" />
            <span>{CONTACT_INFO.email.toUpperCase()}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#dbe2e9] bg-white text-[#131e2b] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-3 w-[90%] border border-[#dbe2e9] bg-white p-5 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#dbe2e9]/80 pb-2.5 text-[13px] font-semibold uppercase tracking-[1.8px] text-[#131e2b] hover:text-[#234877]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#consultation"
              onClick={() => setMobileOpen(false)}
              className="cta-elevate mt-2 inline-block px-5 py-3 text-center text-[13px] font-bold uppercase tracking-[2px]"
            >
              Request Consultation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
