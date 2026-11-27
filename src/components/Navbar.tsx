import {useEffect, useRef, useState} from 'react';
import {LocaleCode, LocaleDictionary, NavSectionId} from '../data/harborluxContent';

interface NavbarProps {
  copy: LocaleDictionary['nav'];
  activeSection: NavSectionId;
  locale: LocaleCode;
  isScrolledPastTop: boolean;
  onNavigate: (section: NavSectionId) => void;
  onLocaleChange: (locale: LocaleCode) => void;
  onOpenEnquire: () => void;
}

const LOCALE_OPTIONS: Array<{code: LocaleCode; label: string; native: string}> = [
  {code: 'en', label: 'Eng', native: 'English'},
  {code: 'fr', label: 'Fra', native: 'Français'},
  {code: 'ja', label: 'Jpn', native: '日本語'},
];

export default function Navbar({
  copy,
  activeSection,
  locale,
  isScrolledPastTop,
  onNavigate,
  onLocaleChange,
  onOpenEnquire,
}: NavbarProps) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [langMenuOpen]);

  const navItems: Array<{id: NavSectionId; label: string}> = [
    {id: 'home', label: copy.home},
    {id: 'firm', label: copy.firm},
    {id: 'homes', label: copy.homes},
    {id: 'contact', label: copy.contact},
  ];

  return (
    <header
      className={`hl-nav ${isScrolledPastTop ? 'hl-nav-scrolled' : ''}`}
      aria-label="Primary Navigation">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('home');
        }}
        className="hl-nav-wordmark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        HARBORLUX
      </a>

      <nav className="hl-nav-pillbar" aria-label="Primary sections">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`hl-nav-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isActive ? 'is-active' : ''
              }`}>
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="hl-nav-right">
        <div className="relative" ref={langMenuRef}>
          <button
            type="button"
            onClick={() => setLangMenuOpen((prev) => !prev)}
            aria-expanded={langMenuOpen}
            aria-haspopup="menu"
            aria-label="Select language"
            className="hl-lang-btn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            {/* Globe outline icon: circle, equator line, and lens-shaped meridian */}
            <svg
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="hl-lang-icon"
              aria-hidden="true">
              <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
              <line x1="2" y1="10" x2="18" y2="10" stroke="currentColor" strokeWidth="1.5" />
              <ellipse
                cx="10"
                cy="10"
                rx="3.6"
                ry="8"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            <span>{copy.langLabel}</span>
          </button>

          {langMenuOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-36 rounded-2xl border border-white/15 bg-[#141030]/95 p-1.5 shadow-2xl backdrop-blur-xl">
              {LOCALE_OPTIONS.map((option) => {
                const selected = option.code === locale;
                return (
                  <button
                    key={option.code}
                    type="button"
                    role="menuitemradio"
                    aria-checked={selected}
                    onClick={() => {
                      onLocaleChange(option.code);
                      setLangMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                      selected
                        ? 'bg-white font-semibold text-[#180F3C]'
                        : 'text-white/85 hover:bg-white/10 hover:text-white'
                    }`}>
                    <span>{option.native}</span>
                    <span className="opacity-70">{option.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenEnquire}
          className="hl-enquire-btn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          {copy.enquire}
        </button>
      </div>
    </header>
  );
}
