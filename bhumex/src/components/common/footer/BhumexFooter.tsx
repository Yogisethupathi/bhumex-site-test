import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '../../../routes/paths';
import manropeWoff2 from './assets/Manrope-Variable.woff2';
import newsreaderRegularWoff2 from './assets/Newsreader-Regular-Variable.woff2';
import newsreaderItalicWoff2 from './assets/Newsreader-Italic-Variable.woff2';

const FOOTER_LINKS = [
  { label: 'Home', to: paths.home },
  { label: 'About', to: paths.about },
  { label: 'Properties', to: paths.properties },
  { label: 'Services', to: paths.services },
  { label: 'Land', to: paths.land },
  { label: 'Insights', to: paths.insights },
  { label: 'Contact', to: paths.contact },
];

const ASSET_OPTIONS = [
  'Industrial Land Parcel',
  'Logistics & Warehousing',
  'Manufacturing Campus',
  'Built-to-Suit / JV',
];

const FOOTER_CSS = `
@font-face {
  font-family: 'BhumeX Manrope';
  src: url('${manropeWoff2}') format('woff2');
  font-weight: 200 800;
  font-display: swap;
}

@font-face {
  font-family: 'BhumeX Newsreader';
  src: url('${newsreaderRegularWoff2}') format('woff2');
  font-weight: 200 800;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'BhumeX Newsreader';
  src: url('${newsreaderItalicWoff2}') format('woff2');
  font-weight: 200 800;
  font-style: italic;
  font-display: swap;
}

@keyframes bf-rule-in {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

@keyframes bf-up {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes bf-title-in {
  from { clip-path: inset(100% 0% 0% 0%); opacity: 0; }
  to { clip-path: inset(0% 0% 0% 0%); opacity: 1; }
}

@keyframes bf-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}

.bf-footer {
  width: 100%;
  background: #FFFFFF;
  color: #081E32;
  font-family: 'BhumeX Manrope', 'Inter', system-ui, sans-serif;
  padding: clamp(2.5rem, 4.5vw, 3.75rem) 0 2rem;
  overflow-x: hidden;
}

.bf-wrap {
  width: 90%;
  max-width: 1580px;
  margin: 0 auto;
}

/* Double gold masthead rules */
.bf-rules {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.bf-rule {
  height: 1px;
  background: #6C30FC;
  transform-origin: center;
  transform: scaleX(0);
}

.bf-footer.is-in .bf-rule {
  animation: bf-rule-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

/* Editorial Masthead */
.bf-head {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1.5rem;
  padding: clamp(1.35rem, 2.5vw, 2rem) 0 clamp(2rem, 3.5vw, 2.75rem);
}

.bf-brand-link {
  justify-self: start;
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  opacity: 0;
}

.bf-footer.is-in .bf-brand-link {
  animation: bf-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.1s forwards;
}

.bf-logo-svg {
  height: clamp(46px, 4.6vw, 64px);
  width: auto;
  display: block;
}

.bf-masthead-center {
  text-align: center;
}

.bf-title {
  margin: 0;
  font-family: 'BhumeX Newsreader', Georgia, serif;
  font-weight: 420;
  font-size: clamp(40px, 4.65vw, 82px);
  line-height: 0.96;
  letter-spacing: 0.02em;
  color: #081E32;
  opacity: 0;
}

.bf-footer.is-in .bf-title {
  animation: bf-title-in 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.15s forwards;
}

.bf-subtitle {
  margin: 0.45rem 0 0;
  font-family: 'BhumeX Newsreader', Georgia, serif;
  font-style: italic;
  font-size: clamp(0.92rem, 1.25vw, 1.12rem);
  color: #526576;
  opacity: 0;
}

.bf-footer.is-in .bf-subtitle {
  animation: bf-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.28s forwards;
}

.bf-edition {
  justify-self: end;
  text-align: right;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  line-height: 1.7;
  text-transform: uppercase;
  color: #081E32;
  opacity: 0;
}

.bf-footer.is-in .bf-edition {
  animation: bf-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.2s forwards;
}

/* 4-Column Grid */
.bf-grid {
  display: grid;
  grid-template-columns:
    minmax(0, 1.1fr)
    minmax(0, 0.8fr)
    minmax(0, 1.35fr)
    minmax(0, 1fr);
}

.bf-col {
  padding: clamp(2.5rem, 4vw, 3.25rem) clamp(1.25rem, 2.2vw, 2rem) clamp(1.75rem, 3vw, 2.5rem);
  border-right: 1px solid #D9DFE9;
  opacity: 0;
}

.bf-col:first-child {
  padding-left: 0;
}

.bf-col:last-child {
  padding-right: 0;
  border-right: 0;
}

.bf-footer.is-in .bf-col {
  animation: bf-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.bf-footer.is-in .bf-col--1 { animation-delay: 0.12s; }
.bf-footer.is-in .bf-col--2 { animation-delay: 0.21s; }
.bf-footer.is-in .bf-col--3 { animation-delay: 0.30s; }
.bf-footer.is-in .bf-col--4 { animation-delay: 0.39s; }

.bf-kicker {
  margin: 0 0 1.85rem;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #6C30FC;
}

/* Col 1 — About BhumeX */
.bf-slogan {
  margin: 0 0 0.85rem;
  font-family: 'BhumeX Newsreader', Georgia, serif;
  font-size: clamp(1.25rem, 1.6vw, 1.5rem);
  font-weight: 400;
  line-height: 1.25;
  color: #081E32;
}

.bf-slogan em {
  font-style: italic;
  color: #16a34a;
}

.bf-about-copy {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.68;
  color: #526576;
}

.bf-about-copy::first-letter {
  float: left;
  padding-right: 0.45rem;
  padding-top: 0.08rem;
  font-family: 'BhumeX Newsreader', Georgia, serif;
  font-size: 3.15rem;
  font-weight: 500;
  line-height: 0.82;
  color: #6C30FC;
}

.bf-col-rule {
  height: 1px;
  background: #D9DFE9;
  margin: 1.35rem 0 1rem;
}

.bf-tagline-italic {
  margin: 0;
  font-family: 'BhumeX Newsreader', Georgia, serif;
  font-style: italic;
  font-size: 0.96rem;
  color: #081E32;
}

.bf-socials {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-top: 1.25rem;
}

.bf-social-link {
  width: 38px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #D9DFE9;
  background: #FFFFFF;
  color: #081E32;
  text-decoration: none;
  transition: border-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
}

.bf-social-link:hover,
.bf-social-link:focus-visible {
  outline: none;
  border-color: #6C30FC;
  color: #6C30FC;
  transform: translateY(-2px);
}

.bf-social-link svg {
  width: 18px;
  height: 18px;
}

/* Col 2 — Explore */
.bf-nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.bf-nav-link {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0.62rem 0;
  font-family: 'BhumeX Newsreader', Georgia, serif;
  font-size: 1.06rem;
  font-weight: 400;
  color: #081E32;
  text-decoration: none;
  border-bottom: 1px solid #D9DFE9;
  transition: color 0.3s ease;
}

.bf-nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1.5px;
  background: #6C30FC;
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.bf-nav-link:hover {
  color: #6C30FC;
}

.bf-nav-link:hover::after {
  transform: scaleX(1);
}

.bf-nav-arrow {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.bf-nav-link:hover .bf-nav-arrow {
  transform: translate(3px, -3px);
}

/* Col 3 — Quick Site Brief */
.bf-form {
  display: grid;
  gap: 0.72rem;
}

.bf-field {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  height: 44px;
  padding: 0 0.85rem;
  background: #FFFFFF;
  border: 1px solid #D9DFE9;
  border-radius: 0;
  transition: border-color 0.2s ease;
}

.bf-field:focus-within {
  border-color: #6C30FC;
}

.bf-field-svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.bf-field input,
.bf-field select {
  width: 100%;
  height: 100%;
  border: 0;
  background: transparent;
  background-image: none;
  padding: 0;
  font: inherit;
  font-size: 0.88rem;
  color: #081E32;
  outline: none;
  appearance: none;
}

.bf-dropdown {
  position: relative;
}

.bf-dropdown-trigger {
  width: 100%;
  height: 44px;
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0 0.85rem;
  background: #FFFFFF;
  border: 1px solid #D9DFE9;
  border-radius: 0;
  font: inherit;
  font-size: 0.88rem;
  color: #081E32;
  cursor: pointer;
  text-align: left;
  transition: border-color 0.2s ease;
}

.bf-dropdown.active .bf-dropdown-trigger,
.bf-dropdown-trigger:focus-visible {
  outline: none;
  border-color: #6C30FC;
}

.bf-dropdown-val {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bf-dropdown-trigger .bf-chevron-svg {
  transition: transform 0.3s;
}

.bf-dropdown.active .bf-dropdown-trigger .bf-chevron-svg {
  transform: rotate(180deg);
}

.bf-dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  min-width: 220px;
  width: 100%;
  z-index: 60;
  background: #12121a;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 8px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px) scale(0.95);
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.bf-dropdown.active .bf-dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0) scale(1);
}

.bf-dropdown-option {
  display: block;
  width: 100%;
  padding: 9px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: rgba(255, 255, 255, 0.88);
  font: inherit;
  font-size: 0.86rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.bf-dropdown-option:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #FFFFFF;
}

.bf-dropdown-option.is-selected {
  background: rgba(108, 48, 252, 0.28);
  color: #FFFFFF;
  font-weight: 600;
}

.bf-field input::placeholder {
  color: #7b8a97;
}

.bf-chevron-svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  pointer-events: none;
}

.bf-submit {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 44px;
  padding: 0 1.15rem;
  border: 0;
  border-radius: 0;
  background: #081E32;
  color: #FFFFFF;
  font: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: background 0.25s ease;
}

.bf-submit:hover {
  background: #173650;
}

.bf-send-svg {
  width: 19px;
  height: 19px;
  transition: transform 0.25s ease;
}

.bf-submit:hover .bf-send-svg {
  transform: translateX(4px);
}

.bf-msg {
  margin: 0.15rem 0 0;
  font-size: 0.82rem;
  font-weight: 500;
  color: #16a34a;
}

.bf-msg--err {
  color: #b91c1c;
}

/* Col 4 — Local Time & Warehouse */
.bf-clock-wrap {
  margin-bottom: 1.5rem;
}

.bf-clock-time {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
  font-family: 'BhumeX Newsreader', Georgia, serif;
  font-size: clamp(1.75rem, 2.35vw, 2.25rem);
  font-weight: 400;
  line-height: 1.05;
  color: #081E32;
  font-variant-numeric: tabular-nums;
}

.bf-clock-period {
  font-family: 'BhumeX Manrope', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #6C30FC;
}

.bf-clock-zone {
  margin: 0.45rem 0 0;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #526576;
}

.bf-warehouse-svg {
  width: 100%;
  max-width: 280px;
  height: auto;
  display: block;
}

.bf-warehouse-svg path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}

.bf-footer.is-in .bf-warehouse-svg path {
  animation: bf-draw 1.4s cubic-bezier(0.22, 1, 0.36, 1) 0.45s forwards;
}

.bf-warehouse-sun {
  opacity: 0;
}

.bf-footer.is-in .bf-warehouse-sun {
  animation: bf-up 0.7s ease 0.8s forwards;
}

/* Bottom Bar */
.bf-bottom {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1rem;
  padding-top: 1.35rem;
  border-top: 1px solid #6C30FC;
  font-size: 0.8rem;
  color: #526576;
}

.bf-bottom-privacy {
  justify-self: center;
  color: #081E32;
  text-decoration: none;
  border-bottom: 1px solid #D9DFE9;
  padding-bottom: 1px;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.bf-bottom-privacy:hover {
  color: #6C30FC;
  border-bottom-color: #6C30FC;
}

.bf-bottom-empire {
  justify-self: end;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #081E32;
}

@media (prefers-reduced-motion: reduce) {
  .bf-rule,
  .bf-brand-link,
  .bf-title,
  .bf-subtitle,
  .bf-edition,
  .bf-col,
  .bf-warehouse-sun {
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
    animation: none !important;
  }

  .bf-rule {
    transform: scaleX(1) !important;
  }

  .bf-warehouse-svg path {
    stroke-dashoffset: 0 !important;
    animation: none !important;
  }
}

/* Tablet: 2 columns */
@media (max-width: 1024px) {
  .bf-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .bf-col {
    border-bottom: 1px solid #D9DFE9;
  }

  .bf-col:nth-child(2n) {
    border-right: 0;
    padding-right: 0;
  }

  .bf-col:nth-child(2n + 1) {
    padding-left: 0;
  }

  .bf-col:nth-last-child(-n + 2) {
    border-bottom: 0;
  }
}

/* Mobile: Single-column stacked layout */
@media (max-width: 640px) {
  .bf-head {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
    gap: 0.85rem;
  }

  .bf-brand-link,
  .bf-edition {
    justify-self: center;
    text-align: center;
  }

  .bf-grid {
    grid-template-columns: 1fr;
  }

  .bf-col {
    padding: 1.5rem 0;
    border-right: 0;
    border-bottom: 1px solid #D9DFE9;
  }

  .bf-col:last-child {
    border-bottom: 0;
  }

  .bf-bottom {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
  }

  .bf-bottom-privacy,
  .bf-bottom-empire {
    justify-self: center;
  }
}
`;

function useFooterMotion(ref: RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [ref, inView]);

  return inView;
}

function Clock() {
  const [parts, setParts] = useState(() => formatIST());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setParts(formatIST());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="bf-clock-wrap">
      <div className="bf-clock-time">
        <span>{parts.time}</span>
        <span className="bf-clock-period">{parts.period}</span>
      </div>
      <p className="bf-clock-zone">Chennai, India · IST</p>
    </div>
  );
}

function formatIST() {
  const formatted = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(new Date());

  const [time, period = ''] = formatted.split(' ');
  return { time, period };
}

function Warehouse() {
  return (
    <svg
      className="bf-warehouse-svg"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 103"
      fill="none"
      stroke="#526779"
      strokeWidth="1"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle className="bf-warehouse-sun" cx="245" cy="40" r="25" fill="#fcf5e4" stroke="#c29647" />
      <path pathLength={1} d="M1 94H319M30 99h136m10 0h46M5 81l22-8 20 4m204 0 35-18 29 9" stroke="#aab6c3" />
      <path pathLength={1} fill="#fff" d="M28 94V66L78 48l51 13v33ZM132 94V60l69-23 90 26v31Z" />
      <path pathLength={1} fill="#fff" d="M52 94V50L119 20l85 21v53ZM119 20v74M52 50l67-19 85 18M52 55l67-16 85 16" />
      <path pathLength={1} d="m119 47 85 13m-85-6 85 12m-85-4 85 9m-85-2 85 7m-85 0 85 6m-85 2 85 3M62 94V65l45-9v38M66 94V69l37-7v32M66 76l37-6m-37 12 37-4m-37 10 37-3M211 63l71 9m-71-3 71 8m-71-2 71 7m-71-1 71 5m-71 1 71 3" />
      <path pathLength={1} fill="#fff" d="M289 94V76l11-4 11 5v17H289ZM270 94V83h19v11ZM145 94V81h35v13Z" />
      <path pathLength={1} d="M149 85h27m-27 4h27M15 94V45m0 14L7 47m8 24 9-20M300 72V40m0 13-6-8m6 17 9-14" />
      <path pathLength={1} d="M26 62 77 44M48 48l70-32 89 22m1 12 85 11" stroke="#b88638" strokeWidth="1.6" />
    </svg>
  );
}

function BhumeXLogo() {
  return (
    <svg className="bf-logo-svg" xmlns="http://www.w3.org/2000/svg" viewBox="245 50 784 1107" fill="none">
      <title>BhumeX</title>
      <defs>
        <linearGradient id="bf-top" x2="1" y2=".7">
          <stop stopColor="#6c30fc" />
          <stop offset="1" stopColor="#863bf5" />
        </linearGradient>
        <linearGradient id="bf-side" x2=".1" y2="1">
          <stop stopColor="#6525ff" />
          <stop offset="1" stopColor="#4410cf" />
        </linearGradient>
        <linearGradient id="bf-shine" x2="1" y2=".35">
          <stop stopColor="#edf0f6" />
          <stop offset="1" stopColor="#d9dfe9" />
        </linearGradient>
        <linearGradient id="bf-lime" x2="1" y2=".6">
          <stop stopColor="#e4fe53" />
          <stop offset=".6" stopColor="#adf71b" />
          <stop offset="1" stopColor="#79df04" />
        </linearGradient>
      </defs>
      <path fill="url(#bf-shine)" d="M254 273 436 176V1033L254 1146Z" />
      <path fill="#fcfdff" d="M254 273 436 176V376Z" />
      <path stroke="#b7c0cf" strokeWidth="6" d="M254 273 436 176V1033L254 1146Z" />
      <path fill="url(#bf-side)" d="M444 173 656 58 1019 251 1019 470 786 601V368Z" />
      <path fill="url(#bf-top)" d="M656 58 1019 251 786 369 656 295Z" />
      <path fill="#5919fb" d="M444 173 656 58V295Z" />
      <path fill="url(#bf-shine)" d="M574 719 786 605 1010 732V866L786 1005V844Z" />
      <path fill="#fcfdff" d="M786 605 1010 732 786 856Z" />
      <path stroke="#b7c0cf" strokeWidth="6" d="M574 719 786 605 1010 732V866L786 1005V844Z" />
      <path fill="#eef1f6" stroke="#bcc4d1" strokeWidth="6" d="M455 1029H760L575 1144H455Z" />
      <path fill="#308f03" d="M564 1144 1009 859 1018 868 1018 1144Z" />
      <path fill="url(#bf-lime)" d="M587 1144 1018 868V1144Z" />
    </svg>
  );
}

export default function BhumexFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inView = useFooterMotion(footerRef);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [assetType, setAssetType] = useState(ASSET_OPTIONS[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'error' | 'sent'>('idle');

  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [dropdownOpen]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setStatus('error');
      return;
    }
    setStatus('sent');
    setName('');
    setEmail('');
  };

  return (
    <footer ref={footerRef} className={`bf-footer${inView ? ' is-in' : ''}`}>
      <style>{FOOTER_CSS}</style>
      <div className="bf-wrap">
        <div className="bf-rules" aria-hidden="true">
          <div className="bf-rule" />
          <div className="bf-rule" />
        </div>

        <div className="bf-head">
          <Link to={paths.home} className="bf-brand-link" aria-label="BhumeX Home">
            <BhumeXLogo />
          </Link>

          <div className="bf-masthead-center">
            <h2 className="bf-title">THE BHUMEX DISPATCH</h2>
            <p className="bf-subtitle">Industrial land &amp; enterprise expansion</p>
          </div>

          <div className="bf-edition">
            <div>TAMIL NADU</div>
            <div>INDIA</div>
          </div>
        </div>

        <div className="bf-rules" aria-hidden="true">
          <div className="bf-rule" />
          <div className="bf-rule" />
        </div>

        <div className="bf-grid">
          {/* Column 1: About BhumeX */}
          <div className="bf-col bf-col--1">
            <h4 className="bf-kicker">About BhumeX</h4>
            <p className="bf-slogan">
              Great empires start with <em>the right ground.</em>
            </p>
            <p className="bf-about-copy">
              BhumeX delivers strategic industrial, warehousing, and institutional land solutions across Tamil
              Nadu&apos;s high-growth corridors, assessing sites from road access and utilities to zoning and approvals.
            </p>
            <div className="bf-col-rule" />
            <p className="bf-tagline-italic">One platform. Every service. Zero gaps.</p>
            <div className="bf-socials" aria-label="BhumeX social and contact links">
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="bf-social-link"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  <path d="M9.5 9.5c.3 1.4 1.6 3.2 3.5 4.2.5.2 1 .2 1.3-.1l.6-.6c.3-.3.8-.3 1.1 0l.9.9c.3.3.3.8 0 1.1-.6.6-1.5 1-2.5.9-2.7-.2-5.4-2.8-5.7-5.6-.1-1 .3-1.9.9-2.5.3-.3.8-.3 1.1 0l.9.9c.3.3.3.8 0 1.1l-.5.5c-.2.3-.3.7-.1 1.2z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/buildwithbhumex?fqnt=aHVlMXZzYnFsZjA5"
                target="_blank"
                rel="noopener noreferrer"
                className="bf-social-link"
                aria-label="Instagram"
                title="Instagram"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="mailto:hello@bhumex.com"
                className="bf-social-link"
                aria-label="Email"
                title="Email"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
                  <path d="m3 6 9 7 9-7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="bf-col bf-col--2">
            <h4 className="bf-kicker">Explore</h4>
            <ul className="bf-nav-list">
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="bf-nav-link">
                    <span>{item.label}</span>
                    <svg
                      className="bf-nav-arrow"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="#6C30FC"
                      strokeWidth="1.45"
                      aria-hidden="true"
                    >
                      <path d="M4 16 16 4M5 4h11v11" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Site Brief */}
          <div className="bf-col bf-col--3">
            <h4 className="bf-kicker">Quick Site Brief</h4>
            <form className="bf-form" onSubmit={onSubmit} noValidate>
              <label className="bf-field">
                <svg
                  className="bf-field-svg"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  stroke="#577181"
                  strokeWidth="1.65"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="7.5" r="4" />
                  <path d="M4 21v-1a8 6 0 0 1 16 0v1" />
                </svg>
                <input
                  type="text"
                  placeholder="Your name"
                  aria-label="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label className="bf-field">
                <svg
                  className="bf-field-svg"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  stroke="#577181"
                  strokeWidth="1.65"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
                  <path d="m3 6 9 7 9-7" />
                </svg>
                <input
                  type="email"
                  placeholder="Work email"
                  aria-label="Work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>

              <div
                ref={dropdownRef}
                className={`bf-dropdown${dropdownOpen ? ' active' : ''}`}
              >
                <button
                  type="button"
                  className="bf-dropdown-trigger"
                  aria-haspopup="listbox"
                  aria-expanded={dropdownOpen}
                  aria-label="Requirement type"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                >
                  <svg
                    className="bf-field-svg"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    stroke="#577181"
                    strokeWidth="1.65"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M3 21V9l9-5 9 5v12" />
                    <path d="M9 21v-6h6v6" />
                  </svg>
                  <span className="bf-dropdown-val">{assetType}</span>
                  <svg
                    className="bf-chevron-svg"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    stroke="#577181"
                    strokeWidth="1.65"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <path d="m4 6 4 4 4-4" />
                  </svg>
                </button>

                <div className="bf-dropdown-menu" role="listbox" aria-label="Requirement type">
                  {ASSET_OPTIONS.map((opt) => {
                    const isSelected = opt === assetType;
                    return (
                      <button
                        key={opt}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`bf-dropdown-option${isSelected ? ' is-selected' : ''}`}
                        onClick={() => {
                          setAssetType(opt);
                          setDropdownOpen(false);
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button type="submit" className="bf-submit">
                <span>Send brief</span>
                <svg
                  className="bf-send-svg"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  stroke="#ffbd4c"
                  strokeWidth="1.65"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M2 12h19m-7-7 7 7-7 7" />
                </svg>
              </button>

              {status === 'error' && (
                <p className="bf-msg bf-msg--err">Please enter your name and work email.</p>
              )}
              {status === 'sent' && (
                <p className="bf-msg">Brief received — our team will reach out shortly.</p>
              )}
            </form>
          </div>

          {/* Column 4: Local Time & Warehouse */}
          <div className="bf-col bf-col--4">
            <h4 className="bf-kicker">Local Time</h4>
            <Clock />
            <Warehouse />
          </div>
        </div>

        <div className="bf-bottom">
          <span>© 2026 BhumeX. Tamil Nadu Industrial Land Platform.</span>
          <Link to={paths.contact} className="bf-bottom-privacy">
            Privacy Policy
          </Link>
          <span className="bf-bottom-empire">Earth Creates Empire</span>
        </div>
      </div>
    </footer>
  );
}
