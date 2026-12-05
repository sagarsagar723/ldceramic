import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';

export default function Hero({ t }) {
  return (
    <section id="top" className="relative overflow-hidden bg-[#161412] text-[#FAF8F5]">
      {/* Background Architectural Image */}
      <div className="absolute inset-0">
        <img
          src="./images/hero-porcelain.jpg"
          alt="LD CERAMIC luxury large-format porcelain slab installation in Thailand"
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141210]/95 via-[#141210]/75 to-[#141210]/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-3xl animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D2A872]/40 bg-[#1F1C18]/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6C496]">
            <MapPin className="h-3.5 w-3.5 text-[#D2A872]" />
            <span>{t.hero.eyebrow}</span>
          </div>

          <h1 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.hero.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#DDD6CC] sm:text-lg">
            {t.hero.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C8965A] px-7 py-3.5 text-sm font-semibold text-[#141210] transition hover:bg-[#D9AA70]"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/warehouse-delivery"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F5]/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              <span>{t.hero.ctaSecondary}</span>
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-7 text-xs font-medium text-[#E2DBD1] sm:text-sm">
            {[t.hero.trust1, t.hero.trust2, t.hero.trust3].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#D2A872]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Metrics Strip */}
      <div className="relative border-t border-white/10 bg-[#1C1916]/95">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-4 sm:divide-y-0">
          {t.metrics.map((metric) => (
            <div key={metric.label} className="px-6 py-6 text-center sm:text-left">
              <div className="font-editorial text-3xl font-bold text-[#E6C496] sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-medium text-[#BFB7AC] sm:text-sm">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
