import { X } from 'lucide-react';
import { SCHOOL_INFO } from '../data/school';
import { EnquiryForm } from './forms/EnquiryForm';
import { Modal } from './ui/Modal';

interface EnquiryModalProps {
  isOpen: boolean;
  defaultClass?: string;
  onClose: () => void;
}

export function EnquiryModal({
  isOpen,
  defaultClass,
  onClose,
}: EnquiryModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy="enquiry-modal-title"
      maxWidthClass="max-w-xl"
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#174B78]/10 bg-[#FFF9EF] px-6 py-5 sm:px-8">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#2E8B57]">
            {SCHOOL_INFO.name}
          </p>
          <h2
            id="enquiry-modal-title"
            className="mt-1 text-xl font-bold text-[#174B78] sm:text-2xl"
          >
            Admission Enquiry
          </h2>
          <p className="mt-1 text-xs text-[#4B5563]">
            {SCHOOL_INFO.educationLevels} · {SCHOOL_INFO.shortLocation}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close admission enquiry form"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#174B78]/15 bg-white text-[#174B78] transition-colors hover:bg-[#EAF3F8] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="px-6 py-6 sm:px-8">
        <EnquiryForm
          defaultClass={defaultClass}
          onCancel={onClose}
          onDone={onClose}
          doneLabel="Return to Page"
        />
      </div>
    </Modal>
  );
}
