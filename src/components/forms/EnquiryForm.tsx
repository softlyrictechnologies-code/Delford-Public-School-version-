import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Mail, Phone } from 'lucide-react';
import { CLASS_OPTIONS, SCHOOL_INFO } from '../../data/school';
import { enquiryService } from '../../services/enquiryService';
import { Button } from '../ui/Button';

interface EnquiryFormProps {
  defaultClass?: string;
  onCancel?: () => void;
  onDone?: () => void;
  doneLabel?: string;
  resetSignal?: number;
}

interface EnquiryFormState {
  parentName: string;
  studentName: string;
  phone: string;
  email: string;
  classInterested: string;
  message: string;
  websiteHoneypot: string;
}

type FieldName = 'parentName' | 'studentName' | 'phone' | 'email' | 'classInterested' | 'message';
type FormErrors = Partial<Record<FieldName | 'form', string>>;

const INITIAL_FORM: EnquiryFormState = {
  parentName: '',
  studentName: '',
  phone: '',
  email: '',
  classInterested: CLASS_OPTIONS[0],
  message: '',
  websiteHoneypot: '',
};

export function EnquiryForm({
  defaultClass,
  onCancel,
  onDone,
  doneLabel = 'Submit Another Enquiry',
  resetSignal,
}: EnquiryFormProps) {
  const [form, setForm] = useState<EnquiryFormState>({
    ...INITIAL_FORM,
    classInterested:
      defaultClass && CLASS_OPTIONS.includes(defaultClass)
        ? defaultClass
        : CLASS_OPTIONS[0],
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);
  const mountTimeRef = useRef<number>(Date.now());

  const parentRef = useRef<HTMLInputElement | null>(null);
  const studentRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const classRef = useRef<HTMLSelectElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    mountTimeRef.current = Date.now();
    setSubmittedReference(null);
    setErrors({});
    setTouched({});
    setForm({
      ...INITIAL_FORM,
      classInterested:
        defaultClass && CLASS_OPTIONS.includes(defaultClass)
          ? defaultClass
          : CLASS_OPTIONS[0],
    });
  }, [defaultClass, resetSignal]);

  const validateField = (name: FieldName, state: EnquiryFormState): string | undefined => {
    switch (name) {
      case 'parentName':
        if (state.parentName.trim().length < 2) {
          return 'Please enter the parent or guardian name (at least 2 characters).';
        }
        return undefined;
      case 'studentName':
        if (state.studentName.trim().length < 2) {
          return 'Please enter the student name (at least 2 characters).';
        }
        return undefined;
      case 'phone': {
        const cleaned = state.phone.replace(/[\s+-]/g, '');
        if (!/^\d{10,13}$/.test(cleaned)) {
          return 'Enter a valid 10–13 digit phone number.';
        }
        return undefined;
      }
      case 'email':
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
          return 'Please enter a valid email address.';
        }
        return undefined;
      case 'classInterested':
        if (!state.classInterested) {
          return 'Please choose a class level.';
        }
        return undefined;
      case 'message':
        if (state.message.length > 500) {
          return 'Message must be 500 characters or fewer.';
        }
        return undefined;
    }
  };

  const validateAll = (state: EnquiryFormState): FormErrors => {
    const next: FormErrors = {};
    (['parentName', 'studentName', 'phone', 'email', 'classInterested', 'message'] as FieldName[]).forEach(
      (field) => {
        const err = validateField(field, state);
        if (err) next[field] = err;
      }
    );
    return next;
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, form);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const focusFirstInvalid = (validationErrors: FormErrors) => {
    const order: Array<[FieldName, HTMLElement | null]> = [
      ['parentName', parentRef.current],
      ['studentName', studentRef.current],
      ['phone', phoneRef.current],
      ['email', emailRef.current],
      ['classInterested', classRef.current],
      ['message', messageRef.current],
    ];
    for (const [key, element] of order) {
      if (validationErrors[key] && element) {
        element.focus();
        break;
      }
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Spam honeypot check
    if (form.websiteHoneypot.trim().length > 0) {
      return;
    }

    const validationErrors = validateAll(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTouched({
        parentName: true,
        studentName: true,
        phone: true,
        email: true,
        classInterested: true,
        message: true,
      });
      focusFirstInvalid(validationErrors);
      return;
    }

    // 3-second minimum dwell spam control
    const elapsed = Date.now() - mountTimeRef.current;
    if (elapsed < 3000) {
      setErrors({
        form: 'Please take a moment to review your details before submitting.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const record = await enquiryService.submitAdmissionEnquiry({
        parentName: form.parentName.trim(),
        studentName: form.studentName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        classInterested: form.classInterested,
        message: form.message.trim(),
      });
      setErrors({});
      setSubmittedReference(record.referenceId);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedReference) {
    return (
      <div className="py-2 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDF5EA] text-[#2E8B57]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-[#174B78]">
          Enquiry Recorded
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
          Thank you, <span className="font-semibold text-[#174B78]">{form.parentName}</span>.
          Your admission enquiry for{' '}
          <span className="font-semibold text-[#174B78]">{form.studentName}</span> (
          {form.classInterested}) has been noted.
        </p>

        <p className="mt-3 text-sm font-semibold text-[#174B78] tabular-nums">
          Reference ID: {submittedReference}
        </p>

        <div className="mt-6 rounded-2xl border border-[#174B78]/10 bg-[#FAFBFD] p-4 text-left text-xs leading-relaxed text-[#4B5563]">
          <p className="font-semibold text-[#174B78]">Direct School Office Contact</p>
          <p className="mt-1">
            For immediate admission guidance or to confirm class availability, call or
            write to our Pattukkottai office:
          </p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:gap-5">
            <a
              href={SCHOOL_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#174B78] hover:text-[#2E8B57]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">Call us: {SCHOOL_INFO.phoneDisplay}</span>
            </a>
            <a
              href={SCHOOL_INFO.emailHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#174B78] hover:text-[#2E8B57]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{SCHOOL_INFO.email}</span>
            </a>
          </div>
        </div>

        <Button
          variant="primary"
          size="lg"
          className="mt-6 w-full"
          onClick={() => {
            if (onDone) {
              onDone();
            } else {
              setSubmittedReference(null);
              setForm({
                ...INITIAL_FORM,
                classInterested:
                  defaultClass && CLASS_OPTIONS.includes(defaultClass)
                    ? defaultClass
                    : CLASS_OPTIONS[0],
              });
              setTouched({});
            }
          }}
        >
          {doneLabel}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Hidden Honeypot Spam Trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="dps-website-trap">Leave this field blank</label>
        <input
          id="dps-website-trap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.websiteHoneypot}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, websiteHoneypot: e.target.value }))
          }
        />
      </div>

      {errors.form && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-[#B91C1C]/20 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#B91C1C]"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errors.form}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="dps-parent-name"
            className="block text-xs font-semibold text-[#174B78]"
          >
            Parent / Guardian Name *
          </label>
          <input
            ref={parentRef}
            id="dps-parent-name"
            type="text"
            required
            aria-invalid={Boolean(errors.parentName)}
            aria-describedby={errors.parentName ? 'err-parent-name' : undefined}
            value={form.parentName}
            onBlur={() => handleBlur('parentName')}
            onChange={(e) => {
              const val = e.target.value;
              setForm((prev) => {
                const next = { ...prev, parentName: val };
                if (touched.parentName) {
                  setErrors((err) => ({
                    ...err,
                    parentName: validateField('parentName', next),
                  }));
                }
                return next;
              });
            }}
            placeholder="Enter full name"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] placeholder:text-[#6B7280]/70 transition-colors focus:border-[#174B78]"
          />
          {errors.parentName && (
            <p
              id="err-parent-name"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.parentName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="dps-student-name"
            className="block text-xs font-semibold text-[#174B78]"
          >
            Student Name *
          </label>
          <input
            ref={studentRef}
            id="dps-student-name"
            type="text"
            required
            aria-invalid={Boolean(errors.studentName)}
            aria-describedby={errors.studentName ? 'err-student-name' : undefined}
            value={form.studentName}
            onBlur={() => handleBlur('studentName')}
            onChange={(e) => {
              const val = e.target.value;
              setForm((prev) => {
                const next = { ...prev, studentName: val };
                if (touched.studentName) {
                  setErrors((err) => ({
                    ...err,
                    studentName: validateField('studentName', next),
                  }));
                }
                return next;
              });
            }}
            placeholder="Enter child's name"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] placeholder:text-[#6B7280]/70 transition-colors focus:border-[#174B78]"
          />
          {errors.studentName && (
            <p
              id="err-student-name"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.studentName}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="dps-phone"
            className="block text-xs font-semibold text-[#174B78]"
          >
            Phone Number *
          </label>
          <input
            ref={phoneRef}
            id="dps-phone"
            type="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            value={form.phone}
            onBlur={() => handleBlur('phone')}
            onChange={(e) => {
              const val = e.target.value;
              setForm((prev) => {
                const next = { ...prev, phone: val };
                if (touched.phone) {
                  setErrors((err) => ({
                    ...err,
                    phone: validateField('phone', next),
                  }));
                }
                return next;
              });
            }}
            placeholder="e.g. 98765 43210"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] placeholder:text-[#6B7280]/70 tabular-nums transition-colors focus:border-[#174B78]"
          />
          {errors.phone && (
            <p
              id="err-phone"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="dps-email"
            className="block text-xs font-semibold text-[#174B78]"
          >
            Email Address *
          </label>
          <input
            ref={emailRef}
            id="dps-email"
            type="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-email' : undefined}
            value={form.email}
            onBlur={() => handleBlur('email')}
            onChange={(e) => {
              const val = e.target.value;
              setForm((prev) => {
                const next = { ...prev, email: val };
                if (touched.email) {
                  setErrors((err) => ({
                    ...err,
                    email: validateField('email', next),
                  }));
                }
                return next;
              });
            }}
            placeholder="parent@example.com"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] placeholder:text-[#6B7280]/70 transition-colors focus:border-[#174B78]"
          />
          {errors.email && (
            <p
              id="err-email"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="dps-class"
          className="block text-xs font-semibold text-[#174B78]"
        >
          Class Interested In *
        </label>
        <select
          ref={classRef}
          id="dps-class"
          value={form.classInterested}
          aria-invalid={Boolean(errors.classInterested)}
          aria-describedby={errors.classInterested ? 'err-class' : undefined}
          onBlur={() => handleBlur('classInterested')}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              classInterested: e.target.value,
            }))
          }
          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] transition-colors focus:border-[#174B78]"
        >
          {CLASS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.classInterested && (
          <p
            id="err-class"
            className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.classInterested}</span>
          </p>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label
            htmlFor="dps-message"
            className="block text-xs font-semibold text-[#174B78]"
          >
            Message or Questions (Optional)
          </label>
          <span className="text-[11px] text-[#6B7280] tabular-nums">
            {form.message.length}/500
          </span>
        </div>
        <textarea
          ref={messageRef}
          id="dps-message"
          rows={3}
          maxLength={500}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'err-message' : undefined}
          value={form.message}
          onBlur={() => handleBlur('message')}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, message: e.target.value }))
          }
          placeholder="Share questions regarding admissions, campus visit timings, or board options."
          className="mt-1.5 w-full resize-none rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] placeholder:text-[#6B7280]/70 transition-colors focus:border-[#174B78]"
        />
        {errors.message && (
          <p
            id="err-message"
            className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-end">
        {onCancel && (
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary" disabled={submitting}>
          <span>{submitting ? 'Submitting…' : 'Submit Enquiry'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
