import React from 'react';
import { ArrowRight, Store, Users, BadgeCheck } from 'lucide-react';
import LogisticsAndB2B from '../components/LogisticsAndB2B';
import PageSEO from '../components/PageSEO';

export default function B2BTradePage({ t, onOpenQuote }) {
  const supportIcons = [Store, Users, BadgeCheck];

  return (
    <>
      <PageSEO
        title={`${t.nav.trade} | LD CERAMIC Thailand`}
        description={t.b2b.title}
        keywords="B2B tile supplier Thailand, real estate tile procurement Bangkok, ceramic tile dealer Thailand, construction project tiles Morbi"
      />
      <LogisticsAndB2B t={t} onOpenQuote={onOpenQuote} mode="b2b" />

      {/* 4-Step B2B Onboarding */}
      <section className="bg-[#FAF8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
                {t.b2bExtra.workflowEyebrow}
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
                {t.b2bExtra.workflowTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#1A1816] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#332E29]"
            >
              <span>{t.nav.quoteBtn}</span>
              <ArrowRight className="h-4 w-4 text-[#D2A872]" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.b2bExtra.steps.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-[#E5DFD5] bg-white p-6"
              >
                <span className="font-editorial text-3xl font-bold text-[#C8965A]">
                  {item.num}
                </span>
                <h3 className="mt-3 font-editorial text-xl font-semibold text-[#1A1816]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A5148]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dealer & Developer Support Program */}
      <section className="border-t border-[#E5DFD5] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
              {t.b2bExtra.supportEyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
              {t.b2bExtra.supportTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.b2bExtra.support.map((item, idx) => {
              const Icon = supportIcons[idx] || Store;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-7"
                >
                  <Icon className="h-6 w-6 text-[#9A6E3B]" />
                  <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#1A1816]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5148]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
