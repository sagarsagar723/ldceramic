import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Globe, ChevronDown, FileText, Menu, X } from 'lucide-react';
import { LANGUAGES } from '../i18n/translations';

export default function Navbar({ lang, setLang, t, quoteCount, onOpenQuote }) {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLang = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { to: '/india-to-thailand', label: t.nav.heritage },
    { to: '/collections', label: t.nav.collections },
    { to: '/catalog', label: t.nav.catalog },
    { to: '/warehouse-delivery', label: t.nav.logistics },
    { to: '/b2b-trade', label: t.nav.trade },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DFD5] bg-[#FAF8F5]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="./images/ld-logo.png"
            alt="LD CERAMIC India to Thailand architectural logo"
            className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-editorial text-xl font-bold tracking-[0.14em] text-[#1A1816]">
              LD CERAMIC
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#786D61]">
              INDIA • THAILAND
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'font-semibold text-[#9A6E3B] underline decoration-[#9A6E3B]/50 underline-offset-8'
                    : 'text-[#4A433B] hover:text-[#1A1816]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions: Language Switcher + Quote CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              aria-label="Select language"
              className="flex items-center gap-1.5 rounded-full border border-[#D8CFC3] bg-white px-3 py-1.5 text-xs font-semibold text-[#1A1816] transition hover:border-[#9A7B56]"
            >
              <Globe className="h-3.5 w-3.5 text-[#9A7B56]" />
              <span>{currentLang.flag}</span>
              <span className="hidden sm:inline">{currentLang.label}</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#786D61]" />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-[#E5DFD5] bg-white shadow-xl">
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setLang(item.code);
                      setLangOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition hover:bg-[#FAF8F5] ${
                      lang === item.code ? 'bg-[#F3EFE8] font-semibold text-[#1A1816]' : 'text-[#4A433B]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span>{item.flag}</span>
                      <span>{item.native}</span>
                    </span>
                    <span className="text-[11px] uppercase text-[#8A7F73]">{item.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quote Button */}
          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex items-center gap-2 rounded-full bg-[#1A1816] px-4 py-2 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#332E29] sm:px-5 sm:text-sm"
          >
            <FileText className="h-3.5 w-3.5 text-[#D2A872]" />
            <span className="hidden sm:inline">{t.nav.quoteBtn}</span>
            <span className="sm:hidden">{t.nav.quoteShort}</span>
            {quoteCount > 0 && (
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#B8864D] px-1.5 text-[11px] font-bold text-white">
                {quoteCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg border border-[#D8CFC3] p-2 text-[#1A1816] lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5DFD5] bg-[#FAF8F5] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-[#EFEAE1] font-semibold text-[#9A6E3B]' : 'text-[#1A1816] hover:bg-[#EFEAE1]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
