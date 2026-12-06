import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Clock } from 'lucide-react';
import { LANGUAGES } from '../i18n/translations';
import { WhatsAppIcon, LineIcon } from './FloatingActions';

export default function Footer({ t, lang, setLang }) {
  return (
    <footer className="bg-[#141210] text-[#D8D1C7]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="./images/ld-logo-light.png"
                alt="LD CERAMIC Thailand logo"
                className="h-11 w-auto object-contain"
              />
              <div>
                <span className="block font-editorial text-xl font-bold tracking-[0.14em] text-white">
                  LD CERAMIC
                </span>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#B8864D]">
                  INDIA • THAILAND
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A89F94]">
              {t.footer.tagline}
            </p>

            {/* Quick Language Bar */}
            <div className="mt-6 flex flex-wrap gap-2">
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    lang === item.code
                      ? 'bg-[#C8965A] text-[#141210]'
                      : 'border border-white/15 text-[#BEB6AB] hover:border-white/40'
                  }`}
                >
                  {item.flag} {item.native}
                </button>
              ))}
            </div>
          </div>

          {/* Address */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D2A872]">
              {t.footer.addressTitle}
            </h4>
            <div className="mt-4 space-y-3 text-sm text-[#BEB6AB]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D2A872]" />
                <span>{t.footer.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#D2A872]" />
                <span>{t.footer.hours}</span>
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D2A872]">
              {t.footer.contactTitle}
            </h4>
            <div className="mt-4 space-y-3 text-sm text-[#BEB6AB]">
              <p className="flex items-center gap-2.5">
                <LineIcon className="h-4 w-4 shrink-0 text-[#06C755]" />
                <a
                  href="https://line.me/ti/p/~@ldceramic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  +66 91-737-3970
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                <a
                  href="https://wa.me/919979541812"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  +91 99795-41812
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D2A872]" />
                <a href="mailto:contact@ldceramic.com" className="hover:text-white transition-colors">
                  contact@ldceramic.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-[#8D847A] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <span>{t.footer.rights}</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-[#D2A872] transition-colors">
              {t.footer.privacy}
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#D2A872] transition-colors">
              {t.footer.terms}
            </Link>
            <Link to="/sitemap" className="hover:text-[#D2A872] transition-colors">
              {t.footer.sitemap}
            </Link>
            <a
              href="./sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D2A872] transition-colors"
            >
              {t.footer.xmlSitemap}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
