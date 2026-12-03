import { X } from 'lucide-react';
import { useEffect } from 'react';
import { POLICY_DOCUMENTS } from '../data/policies';
import { PolicyType } from '../types/store';

interface PolicyModalProps {
  policyType: PolicyType | null;
  onClose: () => void;
}

export function PolicyModal({ policyType, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!policyType) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [policyType, onClose]);

  if (!policyType) return null;

  const doc = POLICY_DOCUMENTS[policyType];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
    >
      <div className="fixed inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col bg-white border border-neutral-200">
        <div className="px-6 h-16 border-b border-neutral-200 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-sm font-semibold text-black">{doc.title}</h2>
            <p className="text-[11px] text-neutral-500 mt-0.5">{doc.updatedAt}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-2 -mr-2 text-black hover:text-neutral-500 cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 text-xs sm:text-[13px] leading-relaxed text-neutral-700">
          {doc.sections.map((section) => (
            <section key={section.heading} className="space-y-2">
              <h3 className="text-xs sm:text-sm font-semibold text-black">{section.heading}</h3>
              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-neutral-200 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-black text-white text-xs font-medium hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
