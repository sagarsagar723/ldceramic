import React from 'react';
import { Truck, Map, Building2, Layers, Compass, ArrowRight } from 'lucide-react';

export default function LogisticsAndB2B({ t, onOpenQuote, mode = 'all' }) {
  const logisticsIcons = [Truck, Map, Building2];
  const b2bIcons = [Building2, Layers, Compass];
  const showLogistics = mode === 'all' || mode === 'logistics';
  const showB2B = mode === 'all' || mode === 'b2b';

  return (
    <>
      {/* Logistics & Godown */}
      {showLogistics && (
      <section id="logistics" className="bg-[#181614] py-20 text-[#FAF8F5] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D2A872]">
                {t.logistics.eyebrow}
              </p>
              <h1 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-white sm:text-4xl">
                {t.logistics.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#CFC7BC]">
                {t.logistics.subtitle}
              </p>

              <div className="mt-8 space-y-6">
                {t.logistics.features.map((feat, idx) => {
                  const Icon = logisticsIcons[idx] || Truck;
                  return (
                    <div key={feat.title} className="flex gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D2A872]/30 bg-[#24201C] text-[#D2A872]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white">{feat.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#B9B0A4]">{feat.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onOpenQuote}
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#C8965A] px-7 py-3.5 text-sm font-semibold text-[#141210] transition hover:bg-[#D9AA70]"
              >
                <span>{t.logistics.cta}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#24201C]">
                <img
                  src="./images/showroom-godown.jpg"
                  alt="LD CERAMIC Bangkok wholesale warehouse and tile showroom"
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* B2B Partners */}
      {showB2B && (
      <section id="b2b" className="border-b border-[#E5DFD5] bg-[#F3EFE8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
              {t.b2b.eyebrow}
            </p>
            <h1 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
              {t.b2b.title}
            </h1>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.b2b.cards.map((card, idx) => {
              const Icon = b2bIcons[idx] || Building2;
              return (
                <div
                  key={card.role}
                  className="rounded-2xl border border-[#E2DAD0] bg-white p-7 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F6EFE4] text-[#9A6E3B]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-editorial text-2xl font-semibold text-[#1A1816]">
                    {card.role}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#574E45]">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      )}
    </>
  );
}
