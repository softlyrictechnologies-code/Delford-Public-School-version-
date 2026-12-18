import { ArrowRight, Check, X } from 'lucide-react';
import type { EducationStage } from '../data/stages';
import { OfficeConfirmNote } from './school/OfficeConfirmNote';
import { StageArtwork } from './StageArtwork';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';

interface StageDetailModalProps {
  stage: EducationStage | null;
  onClose: () => void;
  onEnquireForStage: (defaultClass: string) => void;
}

export function StageDetailModal({
  stage,
  onClose,
  onEnquireForStage,
}: StageDetailModalProps) {
  return (
    <Modal
      isOpen={Boolean(stage)}
      onClose={onClose}
      ariaLabelledBy="stage-modal-title"
      maxWidthClass="max-w-lg"
    >
      {stage && (
        <>
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#174B78]/10">
            <StageArtwork stageId={stage.id} title={stage.title} />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close stage overview"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#174B78]/15 bg-white text-[#174B78] shadow-sm hover:bg-[#FFF9EF] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold text-[#2E8B57] tabular-nums">
              Stage {stage.index} · {stage.classInfo}
            </p>
            <h2
              id="stage-modal-title"
              className="mt-1.5 text-2xl font-bold text-[#174B78]"
            >
              {stage.title}
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#4B5563]">
              {stage.description}
            </p>

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#174B78]">
                Learning Focus
              </h3>
              <ul className="mt-3 space-y-2.5">
                {stage.focusHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-[#4B5563]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-[#EDF5EA] text-[#2E8B57]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <OfficeConfirmNote detail={stage.confirmationNote} className="mt-6" />

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  const prefilledClass = stage.defaultEnquiryClass;
                  onClose();
                  onEnquireForStage(prefilledClass);
                }}
              >
                <span>Enquire for This Stage</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </>
      )}
    </Modal>
  );
}
