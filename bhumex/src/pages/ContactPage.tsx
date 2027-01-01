import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarCheck, PhoneCall } from 'lucide-react';
import { HeadingIcon } from '../components/common/HeadingIcon';
import { usePageMeta } from '../hooks/usePageMeta';
import './contact.css';

gsap.registerPlugin(ScrollTrigger);

const countryCodes = [
  { country: 'India', label: 'IN +91', code: '+91' },
  { country: 'United States / Canada', label: 'US +1', code: '+1' },
  { country: 'United Kingdom', label: 'UK +44', code: '+44' },
  { country: 'United Arab Emirates', label: 'AE +971', code: '+971' },
  { country: 'Singapore', label: 'SG +65', code: '+65' },
  { country: 'Australia', label: 'AU +61', code: '+61' },
];
const steps = [
  'We call you to understand the requirement',
  'We share parcel details and documents',
  'We schedule your site visit',
];
const formatNumber = (value: number) => new Intl.NumberFormat('en-IN').format(value);
const minSize = 5000;
const maxSize = 200000;
const NAME_LIMIT = 20;
const MOBILE_LENGTH = 10;
const DETAILS_LIMIT = 10000;

type ValidatedField = 'fullName' | 'company' | 'mobile' | 'email' | 'details' | 'consent';
type FieldErrors = Partial<Record<ValidatedField, string>>;
const validatedFields: ValidatedField[] = ['fullName', 'company', 'mobile', 'email', 'details', 'consent'];

function validateField(field: ValidatedField, raw: string): string {
  const value = raw.trim();
  switch (field) {
    case 'fullName':
      if (!value) return 'Please enter your full name.';
      if (raw.length > NAME_LIMIT) return 'Full name must be 20 characters or less.';
      return '';
    case 'company':
      return raw.length > NAME_LIMIT ? 'Company name must be 20 characters or less.' : '';
    case 'mobile':
      return /^\d{10}$/.test(raw) ? '' : 'Enter exactly 10 digits.';
    case 'email':
      return value && (value.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        ? 'Enter a valid email address.' : '';
    case 'details':
      return raw.length > DETAILS_LIMIT ? 'Maximum 10,000 characters allowed.' : '';
    case 'consent':
      return value ? '' : 'Please agree to be contacted.';
  }
}

function FieldError({ field, errors }: { field: ValidatedField; errors: FieldErrors }) {
  return errors[field] ? <span id={`${field}-error`} className="field-error" role="alert">{errors[field]}</span> : null;
}

export type Enquiry = {
  fullName: string; company: string; phone: string; email: string;
  interest: string; location: string; landSize: number; details: string; consent: boolean;
};

type ContactPageProps = {
  phone?: string;
  enquiryEndpoint?: string;
  onEnquiry?: (enquiry: Enquiry) => Promise<void>;
};

export default function ContactPage({
  phone = import.meta.env.VITE_CONTACT_PHONE || '+91 99826 99827',
  enquiryEndpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT ?? '',
  onEnquiry,
}: ContactPageProps) {
  usePageMeta({
    title: 'Contact BhumeX — Book a Site Visit & Industrial Land Enquiries',
    description:
      'Get in touch with BhumeX to book a site visit, request due diligence, or discuss industrial land acquisition and joint ventures in Tamil Nadu.',
  });
  const rootRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [landSize, setLandSize] = useState(130000);
  const [status, setStatus] = useState<{ kind: 'idle' | 'sending' | 'success' | 'error' | 'preview'; message: string }>({kind:'idle', message:''});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [detailsCount, setDetailsCount] = useState(0);
  const [pendingEnquiry, setPendingEnquiry] = useState<Enquiry | null>(null);

  function checkField(field: ValidatedField, value: string) {
    setErrors(previous => ({ ...previous, [field]: validateField(field, value) }));
  }

  function recheckField(field: ValidatedField, value: string) {
    setErrors(previous => previous[field] === undefined
      ? previous : { ...previous, [field]: validateField(field, value) });
  }

  function fieldProps(field: ValidatedField) {
    return {
      'aria-invalid': Boolean(errors[field]),
      'aria-describedby': errors[field] ? `${field}-error` : undefined,
    };
  }
  const landProgress = ((landSize - minSize) / (maxSize - minSize)) * 100;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.75 } })
          .from('[data-intro]', { y: 24, opacity: 0, stagger: 0.09, clearProps: 'transform,opacity' })
          .from('[data-form-card]', { y: 34, opacity: 0, clearProps: 'transform,opacity' }, 0.12)
          .from('[data-form-reveal]', { y: 10, opacity: 0, stagger: 0.045, duration: 0.45, clearProps: 'transform,opacity' }, 0.36);
        gsap.from('[data-step]', {
          y: 13, opacity: 0, stagger: 0.08, duration: 0.55, ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '[data-step-list]', start: 'top 90%', once: true },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!pendingEnquiry) return;
    const controller = new AbortController();
    let cancelled = false;

    async function sendEnquiry(payload: Enquiry) {
      setStatus({ kind: 'sending', message: 'Sending your enquiry…' });
      try {
        if (onEnquiry) {
          await onEnquiry(payload);
        } else {
          const response = await fetch(enquiryEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal: controller.signal,
          });
          if (!response.ok) throw new Error('Enquiry failed');
        }
        if (cancelled) return;
        formRef.current?.reset();
        setErrors({});
        setDetailsCount(0);
        setLandSize(130000);
        setStatus({
          kind: 'success',
          message: `Thank you, ${payload.fullName}. Your enquiry has reached the Bhumex land desk. We'll call you on ${payload.phone} to take it forward.`,
        });
      } catch (err) {
        if (cancelled || (err instanceof DOMException && err.name === 'AbortError')) return;
        setStatus({ kind: 'error', message: 'We couldn’t send your enquiry. Please try again.' });
      } finally {
        if (!cancelled) setPendingEnquiry(null);
      }
    }

    void sendEnquiry(pendingEnquiry);
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [pendingEnquiry, enquiryEndpoint, onEnquiry]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingEnquiry) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const raw = (name: string) => String(data.get(name) ?? '');
    const read = (name: string) => raw(name).trim();
    const nextErrors: FieldErrors = {};
    for (const field of validatedFields) {
      nextErrors[field] = validateField(field, raw(field));
    }
    const emailInput = form.elements.namedItem('email') as HTMLInputElement;
    if (emailInput.validity.typeMismatch) nextErrors.email = 'Enter a valid email address.';
    setErrors(nextErrors);
    const firstInvalid = validatedFields.find(field => nextErrors[field]);
    if (firstInvalid) {
      setStatus({ kind: 'idle', message: '' });
      const element = form.elements.namedItem(firstInvalid);
      if (element instanceof HTMLElement) element.focus();
      return;
    }
    const enquiry: Enquiry = {
      fullName: read('fullName'), company: read('company'),
      phone: `${read('countryCode')}${raw('mobile')}`, email: read('email'),
      interest: read('interest'), location: read('location'), landSize,
      details: read('details'), consent: data.has('consent'),
    };
    if (!onEnquiry && !enquiryEndpoint) {
      setStatus({ kind: 'preview', message: 'Preview only — no enquiry service is configured. Your details have not been sent.' });
      return;
    }
    setPendingEnquiry(enquiry);
  }

  return (
    <main ref={rootRef} className="contact-section" id="contact">
      <div className="contact-layout">
        <section className="contact-info" aria-labelledby="contact-heading">
          <div data-intro className="section-label"><span aria-hidden="true" />07 · CONTACT</div>
          <h1 data-intro id="contact-heading">Let's find your <em>ground.</em></h1>
          <p data-intro className="intro-copy">Tell us what you need. Whether it’s a site visit, a due diligence check or a JV conversation, our land desk will take it from here.</p>

          <dl data-intro className="contact-details">
            <div><dt>Call / WhatsApp</dt><dd>{phone ? <a href={`https://wa.me/${phone.replace(/\D/g, '')}`}>{phone}</a> : <span className="contact-placeholder">[+91 PHONE NUMBER]</span>}</dd></div>
          </dl>

          <div className="next-steps" aria-labelledby="next-heading" data-step-list>
            <div className="next-steps-eyebrow">NEXT STEPS</div>
            <h2 id="next-heading" className="next-steps-title"><HeadingIcon icon={PhoneCall}>What happens next</HeadingIcon></h2>
            <ol>{steps.map((step, index) => (
              <li key={step} data-step><span aria-hidden="true">{index + 1}</span><span>{step}</span></li>
            ))}</ol>
          </div>
        </section>

        <section className="form-card" data-form-card aria-labelledby="form-heading">
          <header data-form-reveal>
            <h2 id="form-heading"><HeadingIcon icon={CalendarCheck}>Book a <em>site visit</em></HeadingIcon></h2>
            <p>Takes under a minute. Fields marked * are required.</p>
          </header>
          <form ref={formRef} className="enquiry-form" onSubmit={submit} noValidate>
            <div className="form-grid">
              <div className="field" data-form-reveal>
                <label htmlFor="fullName">Full name <span>*</span></label>
                <input id="fullName" name="fullName" placeholder="Your full name" autoComplete="name" required maxLength={NAME_LIMIT} {...fieldProps('fullName')} onBlur={e => checkField('fullName', e.currentTarget.value)} onChange={e => recheckField('fullName', e.currentTarget.value)} />
                <FieldError field="fullName" errors={errors} />
              </div>
              <div className="field" data-form-reveal>
                <label htmlFor="company">Company</label>
                <input id="company" name="company" placeholder="Company name" autoComplete="organization" maxLength={NAME_LIMIT} {...fieldProps('company')} onBlur={e => checkField('company', e.currentTarget.value)} onChange={e => recheckField('company', e.currentTarget.value)} />
                <FieldError field="company" errors={errors} />
              </div>
              <div className="field" data-form-reveal>
                <label htmlFor="mobile">Mobile number <span>*</span></label>
                <div className="phone-group">
                  <div className="select-wrap country-select">
                    <select name="countryCode" aria-label="Country calling code" defaultValue="+91">
                      {countryCodes.map(c => <option key={c.label} value={c.code} title={c.country}>{c.label}</option>)}
                    </select>
                  </div>
                  <input id="mobile" name="mobile" type="tel" autoComplete="tel-national" placeholder="Mobile number" required inputMode="numeric" minLength={MOBILE_LENGTH} maxLength={MOBILE_LENGTH} pattern="[0-9]{10}" {...fieldProps('mobile')} onBlur={e => checkField('mobile', e.currentTarget.value)} onChange={e => {
                    e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '').slice(0, MOBILE_LENGTH);
                    recheckField('mobile', e.currentTarget.value);
                  }} />
                </div>
                <FieldError field="mobile" errors={errors} />
              </div>
              <div className="field" data-form-reveal>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="you@company.com" autoComplete="email" maxLength={254} {...fieldProps('email')} onBlur={e => checkField('email', e.currentTarget.value)} onChange={e => recheckField('email', e.currentTarget.value)} />
                <FieldError field="email" errors={errors} />
              </div>
              <div className="field" data-form-reveal>
                <label htmlFor="interest">I'm looking to</label>
                <div className="select-wrap">
                  <select id="interest" name="interest" defaultValue="Buy industrial land">
                    <option>Buy industrial land</option><option>Lease land</option>
                    <option>Enter a JV partnership</option><option>Sell or list my land</option>
                    <option>Get due diligence done</option><option>Develop site infrastructure</option>
                  </select>
                </div>
              </div>
              <div className="field" data-form-reveal>
                <label htmlFor="location">Preferred location</label>
                <input id="location" name="location" maxLength={150} placeholder="e.g. Kunnavakkam, Oragadam" />
              </div>
            </div>
            <div className="field range-field" data-form-reveal>
              <div className="range-heading">
                <label htmlFor="landSize">Land size</label>
                <output htmlFor="landSize">{formatNumber(landSize)}{landSize === maxSize ? '+' : ''} sq ft</output>
              </div>
              <input className="land-range" id="landSize" type="range" min={minSize} max={maxSize} step={5000} value={landSize} onChange={e => setLandSize(Number(e.target.value))} aria-valuetext={`${formatNumber(landSize)} square feet${landSize === maxSize ? ' or more' : ''}`} style={{'--range-progress':`${landProgress}%`} as CSSProperties} />
              <div className="range-labels" aria-hidden="true"><span>5,000</span><span>2,00,000+</span></div>
            </div>
            <div className="field textarea-field" data-form-reveal>
              <label htmlFor="details">Anything else we should know?</label>
              <textarea id="details" name="details" rows={3} maxLength={DETAILS_LIMIT} aria-invalid={Boolean(errors.details)} aria-describedby={errors.details ? "details-count details-error" : "details-count"} onBlur={e => checkField('details', e.currentTarget.value)} onChange={e => {
                setDetailsCount(e.currentTarget.value.length);
                recheckField('details', e.currentTarget.value);
              }} />
              <div className="details-meta">
                <FieldError field="details" errors={errors} />
                <span id="details-count" className={detailsCount === DETAILS_LIMIT ? "character-count limit-reached" : "character-count"}>{formatNumber(detailsCount)} / 10,000</span>
              </div>
            </div>
            <div className="consent-group" data-form-reveal>
              <label className="consent">
                <input name="consent" type="checkbox" required {...fieldProps('consent')} onChange={e => recheckField('consent', e.currentTarget.checked ? 'on' : '')} />
                <span>I agree to be contacted by Bhumex by phone, WhatsApp or email about my enquiry.</span>
              </label>
              <FieldError field="consent" errors={errors} />
            </div>
            <button className="submit-button" type="submit" data-form-reveal disabled={status.kind === 'sending'}>
              <span>{status.kind === 'sending' ? 'Sending…' : 'Send enquiry'}</span><span className="button-arrow" aria-hidden="true">→</span>
            </button>
            <div aria-live="polite" aria-atomic="true" className={`form-status ${status.kind}`}>{status.message}</div>
          </form>
        </section>
      </div>
    </main>
  );
}
