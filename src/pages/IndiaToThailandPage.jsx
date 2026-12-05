import React from 'react';
import { CheckCircle2, Layers, Cpu, Shield } from 'lucide-react';
import HeritageSection from '../components/HeritageSection';
import PageSEO from '../components/PageSEO';

export default function IndiaToThailandPage({ t }) {
  const pillarIcons = [Cpu, Layers, Shield];

  return (
    <>
      <PageSEO
        title={`${t.nav.heritage} | LD CERAMIC Thailand`}
        description={t.heritage.p2}
        keywords="Morbi tiles to Thailand, India ceramic tiles importer Thailand, PGVT manufacturer Thailand, wholesale tile supply chain Chonburi"
      />
      <HeritageSection t={t} />

      {/* 4-Step Supply Chain */}
      <section className="bg-[#F3EFE8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
              {t.indiaExtra.supplyEyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
              {t.indiaExtra.supplyTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.indiaExtra.supplySteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E2DAD0] bg-white p-6"
              >
                <span className="font-editorial text-3xl font-bold text-[#C8965A]">
                  {item.step}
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

      {/* Manufacturing Capabilities */}
      <section className="bg-[#FAF8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
              {t.indiaExtra.standardsEyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
              {t.indiaExtra.standardsTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.indiaExtra.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] || Cpu;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#E5DFD5] bg-white p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3ECE1] text-[#9A6E3B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#1A1816]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5148]">{pillar.desc}</p>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#2B664C]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{t.indiaExtra.verifiedLabel}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Standards */}
      <section className="bg-[#181614] py-16 text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.indiaExtra.techSpecs.map((spec) => (
              <div key={spec.label} className="border-l border-[#D2A872]/40 pl-5">
                <div className="font-editorial text-3xl font-bold text-[#E6C496]">
                  {spec.metric}
                </div>
                <div className="mt-1 text-sm text-[#CFC7BC]">{spec.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
