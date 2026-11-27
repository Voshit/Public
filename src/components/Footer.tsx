import { CONTACT_INFO, NAV_LINKS } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="border-t border-[#dbe2e9] bg-[#ebf3fa]/55 py-10">
      <div className="mx-auto w-[90%] max-w-[1170px]">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-[#dbe2e9] pb-8 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="border border-[#dbe2e9] bg-white p-0.5">
              <img
                src="./images/emblem.jpg"
                alt="Dr. Pawan Shukla Emblem"
                className="h-10 w-10 object-cover"
              />
            </div>
            <div>
              <p className="font-serif-display text-[20px] text-[#131e2b]">
                Dr. Pawan Kumar Shukla
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#5f6a77]">
                {CONTACT_INFO.location}
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-6" aria-label="Footer Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[12px] font-semibold uppercase tracking-[1.8px] text-[#5f6a77] transition-colors hover:text-[#131e2b]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="mx-auto mt-7 max-w-[880px] text-center text-[12px] leading-[1.7] text-[#5f6a77]">
          {CONTACT_INFO.disclaimer}
        </p>

        <p className="mt-5 text-center text-[13px] font-semibold uppercase tracking-[2px] text-[#5f6a77]">
          {CONTACT_INFO.copyright} | STRICT PROFESSIONAL PRIVACY
        </p>
      </div>
    </footer>
  );
}
