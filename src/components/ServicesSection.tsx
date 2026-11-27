import {
  Activity,
  ArrowUpRight,
  Building2,
  ClipboardCheck,
  FileText,
  Gavel,
  Microscope,
  ShieldAlert,
} from 'lucide-react';
import { SERVICES, type ServiceDetail } from '../data/siteContent';

interface ServicesSectionProps {
  onSelectService: (service: ServiceDetail) => void;
}

const SERVICE_ICONS = [
  Activity,
  Microscope,
  Gavel,
  ClipboardCheck,
  ShieldAlert,
  Building2,
  FileText,
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-t border-[#dbe2e9] bg-[#f8fafd] py-16 sm:py-24">
      <div className="mx-auto w-[90%] max-w-[1140px]">
        <div className="mx-auto max-w-[840px] text-center">
          <p className="text-[13px] font-bold uppercase tracking-[3px] text-[#234877]">
            CORE SERVICES
          </p>
          <h2 className="font-serif-display mt-3 text-[34px] leading-[1.18] text-[#131e2b] sm:text-[48px] lg:text-[56px]">
            Specialist Medico-Legal Services for Medical Professionals
          </h2>
          <p className="mt-4 text-[17px] leading-[1.55] text-[#5f6a77] sm:text-[20px]">
            Structured, confidential advisory across the full spectrum of medico-legal practice.
            Click any card to view complete inclusions and documentation protocols.
          </p>
        </div>

        {/* 2-Column Card Grid matching Reference layout in Original light palette */}
        <div className="mx-auto mt-12 grid max-w-[1040px] gap-6 md:grid-cols-2">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            const isLastOdd = idx === SERVICES.length - 1 && SERVICES.length % 2 === 1;

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                className={`surface-card-interactive group flex cursor-pointer flex-col justify-between p-7 text-left ${
                  isLastOdd ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)]' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#234877]/10 text-[#234877] transition-colors duration-200 group-hover:bg-[#234877] group-hover:text-[#f8fafd]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[1.8px] text-[#5f6a77] transition-colors group-hover:text-[#234877]">
                      <span>Advisory Protocol</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-5 text-[24px] leading-[1.25] text-[#234877] sm:text-[26px]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[16px] leading-[1.6] text-[#5f6a77]">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#dbe2e9] pt-4">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#dbe2e9] bg-[#ebf3fa]/70 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[1px] text-[#13335a]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-11 text-center">
          <a
            href="#consultation"
            className="cta-elevate inline-block px-9 py-5 text-[15px] font-bold uppercase tracking-[2px] sm:text-[17px]"
          >
            DISCUSS YOUR REQUIREMENT
          </a>
        </div>
      </div>
    </section>
  );
}
