import { CheckCircle2, Clock, FileCheck2, Shield, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ServiceDetail } from '../data/siteContent';

interface ServiceModalProps {
  service: ServiceDetail | null;
  onClose: () => void;
  onRequestConsultation: (serviceTitle: string) => void;
}

export function ServiceModal({ service, onClose, onRequestConsultation }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#131e2b]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto border border-[#dbe2e9] bg-[#f8fafd] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header gradient matching original modal header */}
        <div
          className="relative border-b border-[#dbe2e9] p-6 sm:p-8"
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #ffffff 60%, rgba(214,236,249,0.45) 100%)',
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service overview"
            className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center border border-[#dbe2e9] bg-white text-[#131e2b] hover:border-[#234877] hover:text-[#234877]"
          >
            <X className="h-5 w-5" />
          </button>

          <p className="text-[12px] font-bold uppercase tracking-[2.5px] text-[#234877]">
            SPECIALIST ADVISORY DETAIL
          </p>
          <h3
            id="service-modal-title"
            className="font-serif-display mt-2 pr-10 text-[28px] leading-[1.2] text-[#131e2b] sm:text-[34px]"
          >
            {service.title}
          </h3>
          <p className="mt-2 text-[16px] text-[#5f6a77]">{service.modalSubtitle}</p>
        </div>

        <div className="p-6 sm:p-8">
          {/* Overview */}
          <div className="surface-card p-5">
            <h4 className="text-[12px] font-bold uppercase tracking-[2px] text-[#234877]">
              Advisory Overview
            </h4>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-[#131e2b]/85">
              {service.overview}
            </p>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {/* When Needed */}
            <div className="surface-card p-5">
              <h4 className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[1.8px] text-[#234877]">
                <Shield className="h-4 w-4" />
                <span>When Advisory Is Needed</span>
              </h4>
              <ul className="mt-3 space-y-2.5 text-[14px] leading-[1.55] text-[#5f6a77]">
                {service.whenNeeded.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#234877]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Inclusions & Deliverables */}
            <div className="surface-card p-5">
              <h4 className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[1.8px] text-[#234877]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Key Inclusions &amp; Deliverables</span>
              </h4>
              <ul className="mt-3 space-y-2.5 text-[14px] leading-[1.55] text-[#5f6a77]">
                {service.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#436590]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Documentation & Clinical Safety Focus */}
          <div className="surface-card mt-5 p-5">
            <h4 className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[1.8px] text-[#234877]">
              <FileCheck2 className="h-4 w-4" />
              <span>Documentation &amp; Clinical Safety Focus</span>
            </h4>
            <ul className="mt-3 space-y-2 text-[14px] leading-[1.55] text-[#5f6a77]">
              {service.documentationFocus.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#234877]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Response Window */}
          <div className="mt-5 flex items-center gap-3 border border-[#dbe2e9] bg-[#d6ecf9]/45 px-4 py-3 text-[14px] text-[#13335a]">
            <Clock className="h-4 w-4 shrink-0 text-[#234877]" />
            <span>
              <strong className="text-[#131e2b]">Response Window:</strong> {service.responseWindow}
            </span>
          </div>

          {/* Modal Footer Actions */}
          <div className="mt-7 flex flex-wrap items-center justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="border border-[#dbe2e9] bg-white px-5 py-3.5 text-[13px] font-semibold uppercase tracking-[1.8px] text-[#131e2b] hover:bg-[#d6ecf9] hover:text-[#13335a]"
            >
              Close Overview
            </button>
            <button
              type="button"
              onClick={() => onRequestConsultation(service.title)}
              className="cta-elevate cursor-pointer px-6 py-3.5 text-[13px] font-bold uppercase tracking-[1.8px]"
            >
              Request Consultation for this Service
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
