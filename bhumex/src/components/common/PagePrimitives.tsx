import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';
import { HeadingIcon } from './HeadingIcon';
import './EditorialStyles.css';

export function HighlightHeading({
  as: Tag = 'h2',
  text,
  highlight,
  className = '',
  suffix,
}: {
  as?: 'h1' | 'h2';
  text: string;
  highlight?: string;
  className?: string;
  suffix?: ReactNode;
}) {
  if (!highlight || !text.includes(highlight)) {
    return (
      <Tag className={className}>
        {text}
        {suffix}
      </Tag>
    );
  }
  const idx = text.indexOf(highlight);
  const before = text.slice(0, idx);
  const after = text.slice(idx + highlight.length);
  return (
    <Tag className={className}>
      {before}
      <em>{highlight}</em>
      {after}
      {suffix}
    </Tag>
  );
}

export function EditorialCta({ label, to }: { label: string; to: string }) {
  return (
    <Link to={to} className="bx-cta">
      <span>{label}</span>
      <span className="bx-cta__arrow" aria-hidden="true">→</span>
    </Link>
  );
}

export function StatsStrip({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="bx-stats bx-anim-card-group">
      {stats.map((s) => {
        const isPureNumber = /^\d+$/.test(s.value);
        const rangeMatch = s.value.match(/^(\d+)\s*([–-])\s*(\d+)$/);
        return (
          <div className="bx-stat bx-anim-card" key={s.label}>
            {isPureNumber ? (
              <span
                className="bx-stat-num"
                data-target={String(parseInt(s.value, 10))}
                data-pad={s.value.startsWith('0') ? String(s.value.length) : undefined}
              >
                {s.value}
              </span>
            ) : rangeMatch ? (
              <span className="bx-stat-num">
                <span data-target={rangeMatch[1]}>{rangeMatch[1]}</span>
                {rangeMatch[2]}
                <span data-target={rangeMatch[3]}>{rangeMatch[3]}</span>
              </span>
            ) : (
              <span className="bx-stat-num">{s.value}</span>
            )}
            <span className="bx-stat-label">{s.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export function FaqSection({
  title = 'Frequently asked questions',
  items,
}: {
  title?: string;
  items: { q: string; a: string }[];
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  if (!items.length) return null;

  return (
    <section className="bx-section bx-section--border">
      <div className="bx-anim-text-group">
        <span className="bx-eyebrow bx-anim-text">FAQS</span>
        <h2 className="bx-h2 bx-anim-text"><HeadingIcon icon={HelpCircle}>{title}</HeadingIcon></h2>
      </div>
      <div className="bx-faq-list">
        {items.map((item, i) => {
          const open = openIdx === i;
          return (
            <div className="bx-faq-item" key={item.q}>
              <button
                type="button"
                className="bx-faq-btn"
                aria-expanded={open}
                onClick={() => setOpenIdx(open ? null : i)}
              >
                <span>{item.q}</span>
                <span className="bx-faq-icon" aria-hidden="true">{open ? '−' : '+'}</span>
              </button>
              {open && <div className="bx-faq-ans">{item.a}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function ImageLightbox({
  src,
  alt,
  caption,
  onClose,
}: {
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="bx-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
    >
      <button type="button" className="bx-lightbox__close" onClick={onClose}>
        Close (Esc)
      </button>
      <img src={src} alt={alt} onClick={(e) => e.stopPropagation()} />
      {caption && <p className="bx-lightbox__cap">{caption}</p>}
    </div>
  );
}
