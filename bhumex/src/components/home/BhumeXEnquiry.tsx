'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import manropeWoff2 from '../common/footer/assets/Manrope-Variable.woff2';
import newsreaderRegularWoff2 from '../common/footer/assets/Newsreader-Regular-Variable.woff2';
import newsreaderItalicWoff2 from '../common/footer/assets/Newsreader-Italic-Variable.woff2';

/**
 * <BhumeXEnquiry /> renders a local preview. In production pass privacyUrl
 * and an async onSend callback. Resolve after the server has accepted the
 * enquiry and throw on failure. Validate again on your server.
 * All styles, icons and licensed fonts are contained in this file.
 */
export type EnquiryData = {
  name: string;
  country: string;
  dialCode: string;
  mobile: string;
  email: string;
  consent: boolean;
};

export type BhumeXEnquiryProps = {
  onSend?: (enquiry: EnquiryData) => Promise<void>;
  privacyUrl?: string;
  /** Optional list of country abbreviations and calling codes. */
  countries?: ReadonlyArray<readonly [string, string]>;
  description?: string;
  animated?: boolean;
};

const defaultCountries = [
  ['IN', '+91'], ['AE', '+971'], ['AU', '+61'], ['BH', '+973'],
  ['CA', '+1'], ['CN', '+86'], ['DE', '+49'], ['FR', '+33'],
  ['GB', '+44'], ['HK', '+852'], ['ID', '+62'], ['JP', '+81'],
  ['KR', '+82'], ['KW', '+965'], ['LK', '+94'], ['MY', '+60'],
  ['NL', '+31'], ['NZ', '+64'], ['OM', '+968'], ['QA', '+974'],
  ['SA', '+966'], ['SG', '+65'], ['US', '+1'], ['ZA', '+27'],
] as const;

type Field = 'name' | 'mobile' | 'email' | 'consent';
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'error' | 'preview';

const NAME_LIMIT = 20;

// National mobile formats for the built-in selector, without the country code.
// Custom countries fall back to a length check against the E.164 maximum.
const mobileFormats: Record<string, RegExp> = {
  IN: /^[6-9]\d{9}$/, AE: /^5\d{8}$/, AU: /^4\d{8}$/, BH: /^[36]\d{7}$/,
  CA: /^[2-9]\d{2}[2-9]\d{6}$/, CN: /^1[3-9]\d{9}$/, DE: /^1[5-7]\d{8,9}$/,
  FR: /^[67]\d{8}$/, GB: /^7\d{9}$/, HK: /^[4-9]\d{7}$/, ID: /^8\d{8,11}$/,
  JP: /^[789]0\d{8}$/, KR: /^1\d{8,9}$/, KW: /^[4569]\d{7}$/, LK: /^7\d{8}$/,
  MY: /^1\d{8,9}$/, NL: /^6\d{8}$/, NZ: /^2\d{7,9}$/, OM: /^[79]\d{7}$/,
  QA: /^[3567]\d{7}$/, SA: /^5\d{8}$/, SG: /^[89]\d{7}$/,
  US: /^[2-9]\d{2}[2-9]\d{6}$/, ZA: /^[6-8]\d{8}$/,
};

function parseMobile(input: string, country: string, dialCode: string) {
  const prefix = dialCode.replace(/\D/g, '');
  const format = mobileFormats[country];
  let digits = input.replace(/[\s().-]/g, '');
  if (digits.startsWith('+' + prefix)) digits = digits.slice(prefix.length + 1);
  else if (digits.startsWith('+')) return '';
  // Accept the local trunk prefix when it produces a valid national number.
  if (['IN', 'AE', 'AU', 'DE', 'FR', 'GB', 'ID', 'JP', 'KR', 'LK', 'MY', 'NL', 'NZ', 'SA', 'ZA'].includes(country) &&
      digits.startsWith('0') && format?.test(digits.slice(1))) digits = digits.slice(1);
  if (!prefix || !/^\d{6,14}$/.test(digits) || digits.length + prefix.length > 15) return '';
  if (/^(\d)\1+$/.test(digits) || (format && !format.test(digits))) return '';
  return digits;
}

function validate(form: HTMLFormElement, options: NonNullable<BhumeXEnquiryProps['countries']>) {
  const values = new FormData(form);
  const read = (key: string) => String(values.get(key) ?? '').trim();
  const country = read('country');
  const dialCode = options.find(([iso]) => iso === country)?.[1] ?? '';
  const mobile = parseMobile(read('mobile'), country, dialCode);
  const name = read('name');
  const email = read('email');
  const consent = values.has('consent');
  const issues: Errors = {};

  if (!name) issues.name = 'Enter your full name.';
  else if (name.length > NAME_LIMIT) issues.name = 'Use 20 characters or fewer.';
  else if (!/^\p{L}[\p{L}\p{M}\p{Zs}.'’\u200c\u200d-]*$/u.test(name))
    issues.name = 'Use letters, spaces, periods, hyphens or apostrophes.';

  if (!read('mobile')) issues.mobile = 'Enter your mobile number.';
  else if (!mobile) issues.mobile = country === 'IN'
    ? 'Enter a valid 10-digit number starting with 6, 7, 8 or 9.'
    : 'Enter a valid mobile number for ' + country + ' (' + dialCode + ').';

  const emailInput = form.elements.namedItem('email') as HTMLInputElement;
  const local = email.split('@')[0];
  if (!email) issues.email = 'Enter your email address.';
  else if (!emailInput.validity.valid || email.length > 254 || local.length > 64 ||
    local.startsWith('.') || local.endsWith('.') || email.includes('..') ||
    !/\.(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/i.test(email))
    issues.email = 'Use an address like name@company.com.';

  if (!consent) issues.consent = 'Please confirm your agreement before sending.';
  return { issues, data: { name, country, dialCode, mobile, email, consent } };
}

function WarehouseSketch() {
  return (
    <svg
      aria-hidden="true"
      className="bxe-warehouse"
      viewBox="0 0 380 120"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 108 H368" stroke="#CBD5E1" strokeWidth="1" />
      <path
        d="M52 108 V64 L132 32 L212 64 V108"
        stroke="#64748B"
        strokeWidth="1.2"
      />
      <path
        d="M212 108 V58 L302 74 V108"
        stroke="#64748B"
        strokeWidth="1.2"
      />
      <path
        d="M132 32 L222 48 L302 74"
        stroke="#94A3B8"
        strokeWidth="1"
      />
      <rect x="108" y="76" width="48" height="32" stroke="#64748B" strokeWidth="1.1" />
      <path d="M114 84 H150 M114 92 H150 M114 100 H150" stroke="#94A3B8" strokeWidth="0.9" />
      <rect x="234" y="80" width="26" height="28" stroke="#64748B" strokeWidth="1" />
      <path d="M68 74 H92 V86 H68 Z M172 74 H196 V86 H172 Z" stroke="#94A3B8" strokeWidth="0.95" />
      <path d="M268 82 H290 V92 H268 Z" stroke="#94A3B8" strokeWidth="0.95" />
      <circle cx="32" cy="90" r="12" stroke="#94A3B8" strokeWidth="1" />
      <path d="M32 90 V108" stroke="#64748B" strokeWidth="1" />
      <circle cx="332" cy="92" r="10" stroke="#94A3B8" strokeWidth="1" />
      <path d="M332 92 V108" stroke="#64748B" strokeWidth="1" />
    </svg>
  );
}

function Icon({ kind }: { kind: 'name' | 'email' | 'arrow' | 'down' }) {
  return (
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.55"
      strokeLinecap="round" strokeLinejoin="round">
      {kind === 'name' && <><circle cx="12" cy="7.5" r="4" /><path d="M4.5 21c0-8.5 15-8.5 15 0" /></>}
      {kind === 'email' && <><rect x="2.5" y="4.5" width="19" height="15" rx="2.5" /><path d="m3 6 9 7 9-7" /></>}
      {kind === 'arrow' && <path d="M2 12h19m-7-7 7 7-7 7" />}
      {kind === 'down' && <path d="m6 9 6 6 6-6" />}
    </svg>
  );
}

export default function BhumeXEnquiry({
  onSend,
  privacyUrl,
  countries = defaultCountries,
  description = 'Share your details to discuss pricing, availability or a site visit.',
  animated = true,
}: BhumeXEnquiryProps) {
  const uid = useId();
  const root = useRef<HTMLElement>(null);
  const privacy = useRef<HTMLDialogElement>(null);
  const sending = useRef(false);
  const [status, setStatus] = useState<Status>('idle');
  const [length, setLength] = useState(0);
  const touched = useRef(new Set<Field>());
  const [errors, setErrors] = useState<Errors>({});
  const options = countries.length ? countries : defaultCountries;
  const ids = (field: Field) => ({
    id: uid + field,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? uid + field + '-error' : undefined,
  });

  useEffect(() => {
    const section = root.current;
    if (!section || !animated || !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      section.classList.add('bxe-enter');
    });
    const finish = () => {
      observer.disconnect();
      section.classList.remove('bxe-enter');
    };
    section.addEventListener('focusin', finish);
    observer.observe(section);
    return () => {
      section.removeEventListener('focusin', finish);
      finish();
    };
  }, [animated]);

  function checkField(form: HTMLFormElement, target: EventTarget, blur: boolean) {
    if (sending.current || !(target instanceof HTMLInputElement || target instanceof HTMLSelectElement)) return;
    const key = target.name;
    const field = (key === 'country' ? 'mobile' : key) as Field;
    if (!blur) {
      setStatus('idle');
      if (key === 'name') setLength(target.value.length);
    }
    if (key === 'country' && !touched.current.has(field) && !new FormData(form).get('mobile')) return;
    if (blur || key === 'country') touched.current.add(field);
    if (!touched.current.has(field)) return;
    const { issues } = validate(form, options);
    setErrors(previous => ({ ...previous, [field]: issues[field] }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const { issues, data } = validate(form, options);
    touched.current = new Set<Field>(['name', 'mobile', 'email', 'consent']);
    setStatus('idle');
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLInputElement)?.focus();
      return;
    }
    if (!onSend) {
      setStatus('preview');
      return;
    }
    sending.current = true;
    setStatus('sending');
    try {
      await onSend(data);
      form.reset();
      setLength(0);
      touched.current.clear();
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      sending.current = false;
    }
  }

  function error(field: Field) {
    return errors[field] && <span id={uid + field + '-error'} className="bxe-error" role="alert">{errors[field]}</span>;
  }

  return (
    <section ref={root} className="bxe" aria-labelledby={uid + '-heading'}>
      <style>{baseStyles + fontFaces}</style>
      <div className="bxe-wrap">
        <div className="bxe-left">
          <div className="bxe-intro">
            <h2 id={uid + '-heading'}><span>Enquire <em>now</em></span></h2>
            <p>{description}</p>
          </div>

          <div className="bxe-visual">
            <WarehouseSketch />
            <img
              className="bxe-mascot"
              src={`${import.meta.env.BASE_URL}assets/bhumex/web/bhumex-call-mascot.webp`}
              alt=""
              aria-hidden="true"
            />
          </div>
        </div>

        <form noValidate onSubmit={submit} aria-busy={status === 'sending'}
          onBlur={event => checkField(event.currentTarget, event.target, true)}
          onChange={event => checkField(event.currentTarget, event.target, false)}>
          <fieldset disabled={status === 'sending'} className="bxe-row">
            <div className="bxe-field">
              <label htmlFor={uid + 'name'}>Full name <span className="bxe-count" aria-hidden="true">{length} / {NAME_LIMIT}</span></label>
              <div className="bxe-box">
                <Icon kind="name" />
                <input {...ids('name')} name="name" maxLength={NAME_LIMIT} autoComplete="name" required placeholder="Your full name" />
              </div>
              {error('name')}
            </div>
            <div className="bxe-field">
              <label htmlFor={uid + 'mobile'}>Mobile number</label>
              <div className="bxe-box">
                <div className="bxe-code">
                  <select aria-label="Country and calling code" name="country" autoComplete="country" defaultValue={options[0][0]}>
                    {options.map(([iso, code]) => <option key={iso} value={iso}>{iso} {code}</option>)}
                  </select>
                  <Icon kind="down" />
                </div>
                <input {...ids('mobile')} name="mobile" type="tel" inputMode="tel" autoComplete="tel-national" required placeholder="Mobile number" />
              </div>
              {error('mobile')}
            </div>
            <div className="bxe-field bxe-field--full">
              <label htmlFor={uid + 'email'}>Email address</label>
              <div className="bxe-box">
                <Icon kind="email" />
                <input {...ids('email')} name="email" maxLength={254} type="email" autoComplete="email" required placeholder="you@company.com" />
              </div>
              {error('email')}
            </div>
            <div className="bxe-actions">
              <div className="bxe-consent">
                <div>
                  <input {...ids('consent')} type="checkbox" name="consent" required />
                  <span><label htmlFor={uid + 'consent'}>I agree to the </label>
                    {privacyUrl
                      ? <a href={privacyUrl} target="_blank" rel="noopener noreferrer">Privacy Policy</a>
                      : <button type="button" onClick={() => privacy.current?.showModal()}>Privacy Policy</button>}.
                  </span>
                </div>
                {error('consent')}
              </div>
              <button className="bxe-submit" type="submit">
                {status === 'sending' ? 'Sending…' : 'Send enquiry'} <Icon kind="arrow" />
              </button>
            </div>
          </fieldset>
          <div className="bxe-status" role="status" aria-live="polite">
            {status === 'preview' && 'Preview only. No information was sent.'}
            {status === 'sent' && 'Thank you. Your enquiry has been sent.'}
            {status === 'error' && 'We couldn’t send your enquiry. Please try again.'}
          </div>
        </form>
      </div>
      {!privacyUrl && <dialog ref={privacy} aria-label="Privacy policy">
        <p>{onSend ? 'A privacy policy link has not been provided.' : 'This preview does not store or send your contact details.'}</p>
        <button type="button" onClick={() => privacy.current?.close()}>Close</button>
      </dialog>}
    </section>
  );
}

const baseStyles = `
.bxe {
  --ink: #081E32;
  --gold: #6C30FC;
  --soft: #526576;
  --line: #D9DFE9;
  --height: 52px;
  position: relative;
  isolation: isolate;
  padding: clamp(44px, 4.5vw, 72px) 0;
  border-block: 1px solid #D9DFE9;
  background: linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%);
  color: var(--ink);
  font: 500 15px/1.55 BXEnquirySans,Arial,sans-serif;
  -webkit-font-smoothing: antialiased;
}
.bxe *, .bxe *::before, .bxe *::after { box-sizing: border-box }
.bxe-wrap {
  width: min(90%, 1240px);
  margin: auto;
  display: grid;
  grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
  gap: clamp(28px, 4.5vw, 68px);
  align-items: center;
}
.bxe-left {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
}
.bxe-intro { text-align: left; }
.bxe-intro h2 {
  font: 450 clamp(42px, 3.6vw, 62px)/1.02 BXEnquirySerif,Georgia,serif;
  letter-spacing: -.04em;
  margin: 0;
  color: var(--ink);
  text-transform: none;
}
.bxe-intro h2 em { font: inherit; font-style: italic; color: #6C30FC; }
.bxe-intro p {
  color: var(--soft);
  font: inherit;
  font-size: clamp(15px, 1.05vw, 17.5px);
  line-height: 1.5;
  margin: 12px 0 0;
  max-width: 30ch;
}
.bxe-visual {
  position: relative;
  display: flex;
  align-items: flex-end;
  gap: 0;
  margin-top: 8px;
  min-height: 120px;
}
.bxe-warehouse {
  width: min(82%, 340px);
  height: auto;
  display: block;
}
.bxe-mascot {
  height: clamp(118px, 10vw, 148px);
  width: auto;
  margin-left: -28px;
  pointer-events: none;
  object-fit: contain;
}
.bxe form, .bxe fieldset { margin: 0; padding: 0; border: 0; min-inline-size: 0; }
.bxe-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px 18px;
  align-items: start;
}
.bxe-field { min-width: 0; }
.bxe-field--full { grid-column: 1 / -1; }
.bxe-field label {
  display: block;
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 700;
  letter-spacing: .005em;
  margin-bottom: 8px;
  color: var(--ink);
}
.bxe-box {
  display: flex;
  align-items: center;
  gap: 12px;
  height: var(--height);
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding-inline: 16px;
  transition: box-shadow .22s, border-color .22s;
}
.bxe-box:hover { border-color: #8b9caa; }
.bxe-box:focus-within { border-color: var(--gold); box-shadow: 0 0 0 3px #6c30fc18; }
.bxe-box:has([aria-invalid=true]) { border-color: #ac402b; }
.bxe :is(button,input,select) { font: inherit; letter-spacing: normal; text-transform: none; color: inherit; background: none; border: 0; padding: 0; margin: 0; }
.bxe :is(button,select,a,[type=checkbox],.bxe-consent label) { cursor: pointer; }
.bxe :is(button,select,a,[type=checkbox]):focus-visible { outline: 2px solid #4410CF; outline-offset: 3px; }
.bxe-box input { height: 100%; min-width: 0; width: 100%; outline: none; box-shadow: none; }
.bxe-box input::placeholder { color: #677785; opacity: 1; }
.bxe-box svg { flex: none; color: #647787; width: 18px; height: 18px; }
.bxe-code { position: relative; display: flex; align-items: center; flex: none; height: 100%; }
.bxe-code select { width: 88px; height: 100%; appearance: none; font-size: 14.5px; font-weight: 700; padding-right: 18px; }
.bxe-code::after { content: ''; height: 22px; width: 1px; background: #dbe0e3; }
.bxe-code svg { position: absolute; right: 8px; pointer-events: none; width: 15px; color: var(--ink); }
.bxe-actions {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 4px;
}
.bxe .bxe-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding-inline: 28px;
  color: #fff;
  background: var(--ink);
  border-radius: 999px;
  height: var(--height);
  font-size: 14.5px;
  font-weight: 700;
  transition: background .2s;
  white-space: nowrap;
  flex-shrink: 0;
}
.bxe-submit svg { width: 20px; height: 20px; color: #ADF71B; transition: transform .24s; }
.bxe-submit:hover { background: #4410CF; }
.bxe-submit:hover svg { transform: translateX(4px); }
.bxe-submit:disabled { opacity: .75; cursor: progress; }
.bxe-consent { color: #081E32; font-size: 13.5px; text-align: left; }
.bxe-consent>div { display: flex; align-items: center; justify-content: flex-start; gap: 10px; }
.bxe-consent label { display: inline; color: #081E32; white-space: nowrap; margin: 0; font-size: 13.5px; font-weight: 500; }
.bxe-consent input { flex: none; width: 17px; height: 17px; accent-color: var(--ink); border-radius: 4px; }
.bxe-consent :is(a,button) { color: var(--ink); font-weight: 700; text-decoration: underline; text-decoration-color: #6C30FC; text-underline-offset: 4px; }
.bxe-consent :is(a,button):hover { color: #4410CF; }
.bxe-error { display: block; font-size: 12.5px; line-height: 1.4; color: #a23d21; margin-top: 6px; }
.bxe-status:not(:empty) { margin: 14px 0 0; text-align: left; font-size: 14.5px; }
.bxe dialog { max-width: min(400px,88vw); border: none; color: var(--ink); padding: 28px; }
.bxe dialog::backdrop { background: #10273a80; }
.bxe dialog p { margin: 0 0 18px; }
.bxe dialog button { font-weight: 750; text-decoration: underline; }
@media(max-width:960px){
  .bxe-wrap { grid-template-columns: 1fr; gap: 28px; }
  .bxe-visual { display: none; }
}
@media(max-width:640px){
  .bxe-wrap { width: min(90%, 520px); }
  .bxe-row { grid-template-columns: minmax(0, 1fr); row-gap: 16px; }
  .bxe-actions { flex-direction: column; align-items: stretch; }
  .bxe .bxe-submit { width: 100%; }
  .bxe-intro h2 { font-size: clamp(34px, 10vw, 48px); }
  .bxe-box { padding-inline: 13px; gap: 10px; }
  .bxe-code select { font-size: 15px; width: 88px; }
  .bxe { --height: 50px; }
}
@keyframes bxe-in { from { transform: translateY(12px); opacity: 0; } to { transform: none; opacity: 1; } }
@media(prefers-reduced-motion:no-preference){
  .bxe-enter:not(:focus-within) .bxe-intro,
  .bxe-enter:not(:focus-within) .bxe-visual,
  .bxe-enter:not(:focus-within) .bxe-row>* { animation: bxe-in .56s var(--delay, 0s) cubic-bezier(.22,.8,.22,1) backwards; }
  .bxe-visual { --delay: .08s; }
  .bxe-field:first-child { --delay: .12s; }
  .bxe-field:nth-child(2) { --delay: .18s; }
  .bxe-field:nth-child(3) { --delay: .24s; }
  .bxe-actions { --delay: .3s; }
}
@media(prefers-reduced-motion:reduce){
  .bxe *, .bxe .bxe-submit { transition: none; }
  .bxe-submit:hover svg { transform: none; }
}

.bxe-count { float: right; font-weight: 500; font-size: 12px; font-variant-numeric: tabular-nums; color: var(--soft); }
`;

const fontFaces = `
@font-face{font-family:BXEnquirySerif;font-weight:200 800;font-style:normal;font-display:swap;src:url('${newsreaderRegularWoff2}') format("woff2")}
@font-face{font-family:BXEnquirySerif;font-weight:200 800;font-style:italic;font-display:swap;src:url('${newsreaderItalicWoff2}') format("woff2")}
@font-face{font-family:BXEnquirySans;font-weight:200 800;font-style:normal;font-display:swap;src:url('${manropeWoff2}') format("woff2")}
`;
