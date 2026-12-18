import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/school';
import { enquiryService } from '../../services/enquiryService';
import { Button } from '../ui/Button';

type FieldName = 'name' | 'phone' | 'email' | 'message';
type FormErrors = Partial<Record<FieldName | 'form', string>>;

export function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredVisitDate, setPreferredVisitDate] = useState('');
  const [purpose, setPurpose] = useState('Campus Visit Request');
  const [message, setMessage] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const mountTimeRef = useRef<number>(Date.now());
  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    mountTimeRef.current = Date.now();
  }, [submittedRef]);

  const validateField = (
    field: FieldName,
    vals: { name: string; phone: string; email: string; message: string }
  ): string | undefined => {
    switch (field) {
      case 'name':
        if (vals.name.trim().length < 2) {
          return 'Please enter your full name.';
        }
        return undefined;
      case 'phone': {
        const digits = vals.phone.replace(/[\s+-]/g, '');
        if (!/^\d{10,13}$/.test(digits)) {
          return 'Enter a valid 10–13 digit telephone or mobile number.';
        }
        return undefined;
      }
      case 'email':
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email.trim())) {
          return 'Please enter a valid email address.';
        }
        return undefined;
      case 'message':
        if (vals.message.trim().length < 5) {
          return 'Please enter a brief message.';
        }
        if (vals.message.length > 500) {
          return 'Message must be 500 characters or fewer.';
        }
        return undefined;
    }
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, { name, phone, email, message });
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (websiteTrap.trim().length > 0) return;

    const vals = { name, phone, email, message };
    const nextErrors: FormErrors = {};
    (['name', 'phone', 'email', 'message'] as FieldName[]).forEach((f) => {
      const err = validateField(f, vals);
      if (err) nextErrors[f] = err;
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setTouched({ name: true, phone: true, email: true, message: true });
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    if (Date.now() - mountTimeRef.current < 3000) {
      setErrors({
        form: 'Please take a moment to review your message before sending.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const record = await enquiryService.submitContactEnquiry({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        preferredVisitDate: preferredVisitDate || undefined,
        purpose,
        message: message.trim(),
      });
      setErrors({});
      setSubmittedRef(record.referenceId);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="mt-6 rounded-2xl border border-[#2E8B57]/25 bg-[#EDF5EA] p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#2E8B57]" aria-hidden="true" />
        <h3 className="mt-3 text-lg font-bold text-[#174B78]">Message Recorded</h3>
        <p className="mt-2 text-sm text-[#4B5563]">
          Thank you, <span className="font-semibold text-[#174B78]">{name}</span>. Your{' '}
          {purpose.toLowerCase()} has been noted.
        </p>
        <p className="mt-2 text-sm font-semibold text-[#174B78] tabular-nums">
          Reference ID: {submittedRef}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Button variant="outline" href={SCHOOL_INFO.phoneHref}>
            <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
            <span className="tabular-nums">Call {SCHOOL_INFO.phoneDisplay}</span>
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              setSubmittedRef(null);
              setName('');
              setPhone('');
              setEmail('');
              setPreferredVisitDate('');
              setMessage('');
              setTouched({});
            }}
          >
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="cnt-website-trap">Leave blank</label>
        <input
          id="cnt-website-trap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteTrap}
          onChange={(e) => setWebsiteTrap(e.target.value)}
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
          <label htmlFor="cnt-name" className="block text-xs font-semibold text-[#174B78]">
            Your Name *
          </label>
          <input
            ref={nameRef}
            id="cnt-name"
            type="text"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'cnt-err-name' : undefined}
            value={name}
            onBlur={() => handleBlur('name')}
            onChange={(e) => {
              const v = e.target.value;
              setName(v);
              if (touched.name) {
                setErrors((err) => ({
                  ...err,
                  name: validateField('name', { name: v, phone, email, message }),
                }));
              }
            }}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] focus:border-[#174B78]"
            placeholder="Full name"
          />
          {errors.name && (
            <p id="cnt-err-name" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cnt-phone" className="block text-xs font-semibold text-[#174B78]">
            Phone Number *
          </label>
          <input
            ref={phoneRef}
            id="cnt-phone"
            type="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'cnt-err-phone' : undefined}
            value={phone}
            onBlur={() => handleBlur('phone')}
            onChange={(e) => {
              const v = e.target.value;
              setPhone(v);
              if (touched.phone) {
                setErrors((err) => ({
                  ...err,
                  phone: validateField('phone', { name, phone: v, email, message }),
                }));
              }
            }}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] tabular-nums focus:border-[#174B78]"
            placeholder="10-digit mobile number"
          />
          {errors.phone && (
            <p id="cnt-err-phone" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cnt-email" className="block text-xs font-semibold text-[#174B78]">
            Email Address *
          </label>
          <input
            ref={emailRef}
            id="cnt-email"
            type="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'cnt-err-email' : undefined}
            value={email}
            onBlur={() => handleBlur('email')}
            onChange={(e) => {
              const v = e.target.value;
              setEmail(v);
              if (touched.email) {
                setErrors((err) => ({
                  ...err,
                  email: validateField('email', { name, phone, email: v, message }),
                }));
              }
            }}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] focus:border-[#174B78]"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p id="cnt-err-email" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cnt-visit-date" className="block text-xs font-semibold text-[#174B78]">
            Preferred Visit Date (Optional)
          </label>
          <input
            id="cnt-visit-date"
            type="date"
            value={preferredVisitDate}
            onChange={(e) => setPreferredVisitDate(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] tabular-nums focus:border-[#174B78]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="cnt-purpose" className="block text-xs font-semibold text-[#174B78]">
          Purpose
        </label>
        <select
          id="cnt-purpose"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] focus:border-[#174B78]"
        >
          <option value="Campus Visit Request">Campus Visit Request</option>
          <option value="Admissions Guidance">Admissions Guidance</option>
          <option value="General Office Enquiry">General Office Enquiry</option>
          <option value="Teaching / Staff Careers">Teaching / Staff Careers</option>
        </select>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="cnt-message" className="block text-xs font-semibold text-[#174B78]">
            Message *
          </label>
          <span className="text-[11px] text-[#6B7280] tabular-nums">
            {message.length}/500
          </span>
        </div>
        <textarea
          ref={messageRef}
          id="cnt-message"
          rows={4}
          maxLength={500}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'cnt-err-message' : undefined}
          value={message}
          onBlur={() => handleBlur('message')}
          onChange={(e) => {
            const v = e.target.value;
            setMessage(v);
            if (touched.message) {
              setErrors((err) => ({
                ...err,
                message: validateField('message', { name, phone, email, message: v }),
              }));
            }
          }}
          className="mt-1.5 w-full resize-none rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] focus:border-[#174B78]"
          placeholder="How can our school office assist you?"
        />
        {errors.message && (
          <p id="cnt-err-message" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={submitting}>
        <span>{submitting ? 'Sending…' : 'Send Message'}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </form>
  );
}
