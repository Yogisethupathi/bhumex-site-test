export default function FloatingSocials() {
  return (
    <>
      <style>{`
        .bx-float-socials {
          position: fixed;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 900;
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 6px;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid #D9DFE9;
          border-radius: 999px;
          box-shadow: 0 8px 24px rgba(8, 30, 50, 0.1);
        }

        .bx-float-social {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #081E32;
          background: transparent;
          text-decoration: none;
          transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }

        .bx-float-social:hover,
        .bx-float-social:focus-visible {
          outline: none;
          background: #6C30FC;
          color: #FFFFFF;
          transform: scale(1.06);
        }

        .bx-float-social svg {
          width: 17px;
          height: 17px;
        }

        @media (max-width: 768px) {
          .bx-float-socials {
            right: 12px;
            bottom: 14px;
            top: auto;
            transform: none;
            flex-direction: row;
            padding: 5px;
            gap: 4px;
          }

          .bx-float-social {
            width: 34px;
            height: 34px;
          }
        }
      `}</style>

      <aside className="bx-float-socials" aria-label="Quick social and contact links">
        <a
          href="https://wa.me/"
          target="_blank"
          rel="noopener noreferrer"
          className="bx-float-social"
          aria-label="WhatsApp"
          title="WhatsApp"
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
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            <path d="M9.5 9.5c.3 1.4 1.6 3.2 3.5 4.2.5.2 1 .2 1.3-.1l.6-.6c.3-.3.8-.3 1.1 0l.9.9c.3.3.3.8 0 1.1-.6.6-1.5 1-2.5.9-2.7-.2-5.4-2.8-5.7-5.6-.1-1 .3-1.9.9-2.5.3-.3.8-.3 1.1 0l.9.9c.3.3.3.8 0 1.1l-.5.5c-.2.3-.3.7-.1 1.2z" />
          </svg>
        </a>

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
          href="mailto:hello@bhumex.com"
          className="bx-float-social"
          aria-label="Email"
          title="Email"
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
            <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
            <path d="m3 6 9 7 9-7" />
          </svg>
        </a>
      </aside>
    </>
  );
}
