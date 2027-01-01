import './FloatingSocials.css';

export default function FloatingSocials() {
  return (
    <aside className="bx-float-socials" aria-label="Quick social links">
      <a
        href="https://www.instagram.com/buildwithbhumex?fqnt=aHVlMXZzYnFsZjA5"
        target="_blank"
        rel="noopener noreferrer"
        className="bx-float-social"
        aria-label="Instagram"
        title="Instagram"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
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
        href="https://www.linkedin.com/company/buildwithbhumex/"
        target="_blank"
        rel="noopener noreferrer"
        className="bx-float-social"
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      </a>

      <a
        href="https://www.facebook.com/share/1SHYEd42BW/?mibextid=wwXIfr"
        target="_blank"
        rel="noopener noreferrer"
        className="bx-float-social"
        aria-label="Facebook"
        title="Facebook"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      </a>
    </aside>
  );
}
