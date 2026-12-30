import { useEffect, useRef, useState, type ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

export interface DropdownSubItem {
  label: string;
  description: string;
  icon: ReactNode;
  link?: string;
}

export interface DropdownSubMenu {
  title: string;
  items: DropdownSubItem[];
}

export interface DropdownNavItem {
  id: number;
  label: string;
  link?: string;
  alignRight?: boolean;
  subMenus?: DropdownSubMenu[];
}

interface DropdownNavigationProps {
  logo?: ReactNode;
  navItems: DropdownNavItem[];
  ctaLabel?: string;
  ctaLink?: string;
}

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      className={`dd-nav__chevron${open ? ' dd-nav__chevron--open' : ''}`}
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function DropdownNavigation({ logo, navItems, ctaLabel, ctaLink }: DropdownNavigationProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [mobileOpen]);

  const handleDesktopLeave = () => {
    setOpenMenu(null);
    setHoveredId(null);
  };

  const handleClose = () => {
    setOpenMenu(null);
    setHoveredId(null);
    setMobileOpen(false);
  };

  return (
    <nav ref={navRef} className="dd-nav" onMouseLeave={handleDesktopLeave}>
      {logo && (
        <NavLink
          to="/"
          className="dd-nav__logo"
          aria-label="Bhumex Home"
          onClick={handleClose}
          style={{ display: 'inline-flex', alignItems: 'center', marginRight: '0.65rem', flexShrink: 0 }}
        >
          {logo}
        </NavLink>
      )}
      <ul className="dd-nav__list">
        {navItems.map((navItem) => {
          const isOpen = openMenu === navItem.label;
          const isHovered = hoveredId === navItem.id || isOpen;

          return (
            <li
              key={navItem.label}
              className="dd-nav__item"
              onMouseEnter={() => {
                setOpenMenu(navItem.subMenus ? navItem.label : null);
                setHoveredId(navItem.id);
              }}
              onMouseLeave={() => {
                setOpenMenu(null);
                setHoveredId(null);
              }}
            >
              {navItem.link ? (
                <NavLink
                  to={navItem.link}
                  className={({ isActive }) =>
                    `dd-nav__trigger${isHovered ? ' dd-nav__trigger--hover' : ''}${isActive ? ' active' : ''}`
                  }
                  onClick={handleClose}
                >
                  <span>{navItem.label}</span>
                  {navItem.subMenus && <ChevronDown open={isOpen} />}
                </NavLink>
              ) : (
                <button
                  type="button"
                  className={`dd-nav__trigger${isHovered ? ' dd-nav__trigger--hover' : ''}`}
                  aria-expanded={isOpen}
                >
                  <span>{navItem.label}</span>
                  {navItem.subMenus && <ChevronDown open={isOpen} />}
                </button>
              )}

              {isOpen && navItem.subMenus && (
                <div className={`dd-nav__popover${navItem.alignRight ? ' dd-nav__popover--right' : ''}`}>
                  <div className="dd-nav__panel" role="region" aria-label={navItem.label}>
                    <div className="dd-nav__cols">
                      {navItem.subMenus.map((sub) => (
                        <div className="dd-nav__col" key={sub.title}>
                          <h4 className="dd-nav__heading">{sub.title}</h4>
                          <ul className="dd-nav__sublist">
                            {sub.items.map((item) => (
                              <li key={item.label}>
                                {item.link ? (
                                  <NavLink
                                    to={item.link}
                                    className="dd-nav__subitem"
                                    onClick={handleClose}
                                  >
                                    <span className="dd-nav__icon">{item.icon}</span>
                                    <span className="dd-nav__meta">
                                      <strong>{item.label}</strong>
                                      <small>{item.description}</small>
                                    </span>
                                  </NavLink>
                                ) : (
                                  <a
                                    href="#"
                                    className="dd-nav__subitem"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleClose();
                                    }}
                                  >
                                    <span className="dd-nav__icon">{item.icon}</span>
                                    <span className="dd-nav__meta">
                                      <strong>{item.label}</strong>
                                      <small>{item.description}</small>
                                    </span>
                                  </a>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {ctaLabel && ctaLink && (
        <NavLink className="contact-button dd-nav__cta" to={ctaLink} onClick={handleClose}>
          {ctaLabel}
        </NavLink>
      )}

      <button
        type="button"
        className="dd-nav__mobile-btn"
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((prev) => !prev)}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {mobileOpen ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            <>
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </>
          )}
        </svg>
      </button>

      {mobileOpen && (
        <div className="dd-nav__mobile-menu" role="region" aria-label="Mobile navigation">
          <ul className="dd-nav__mobile-list">
            {navItems.map((navItem) => {
              const linkedSubItems =
                navItem.subMenus?.flatMap((s) => s.items).filter((i) => Boolean(i.link)) ?? [];
              return (
                <li key={navItem.label} className="dd-nav__mobile-item">
                  {navItem.link && (
                    <NavLink
                      to={navItem.link}
                      className={({ isActive }) =>
                        `dd-nav__mobile-link${isActive ? ' active' : ''}`
                      }
                      onClick={handleClose}
                    >
                      {navItem.label}
                    </NavLink>
                  )}
                  {linkedSubItems.length > 0 && (
                    <div className="dd-nav__mobile-subs">
                      {linkedSubItems.map((sub) => (
                        <NavLink
                          key={sub.label}
                          to={sub.link!}
                          className="dd-nav__mobile-sublink"
                          onClick={handleClose}
                        >
                          {sub.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
