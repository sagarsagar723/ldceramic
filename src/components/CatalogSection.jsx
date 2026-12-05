import React from 'react';
import { PackageCheck, FileText } from 'lucide-react';

export default function CatalogSection({ t, onRequestCatalogue }) {
  return (
    <section id="catalog" className="bg-[#FAF8F5] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
            {t.catalog.eyebrow}
          </p>
          <h1 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
            {t.catalog.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5A5148] sm:text-base">
            {t.catalog.subtitle}
          </p>
        </div>

        {/* Size-Wise Catalogue Grid (4 Core Sizes Only) */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.catalog.sizeCards.map((item) => (
            <div
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E5DFD5] bg-white transition hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EFEAE1]">
                <img
                  src={item.image}
                  alt={`${item.size} ${item.category} wholesale catalogue by LD CERAMIC Thailand`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#1C4D3A]/90 px-2.5 py-1 text-[10px] font-semibold text-white">
                  <PackageCheck className="h-3 w-3" />
                  {t.catalog.inStock}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A6E3B]">
                  {item.category}
                </p>
                <h2 className="mt-1 font-editorial text-3xl font-bold text-[#1A1816]">
                  {item.size}
                </h2>

                <dl className="mt-4 space-y-2 border-t border-[#F0EAE1] pt-3 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#786D61]">{t.catalog.specs.thickness}</dt>
                    <dd className="font-semibold text-[#1A1816]">{item.thickness}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#786D61]">{t.catalog.specs.coverage}</dt>
                    <dd className="font-medium text-[#1A1816] text-right">{item.coverage}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#786D61]">{t.catalog.specs.finish}</dt>
                    <dd className="font-medium text-[#1A1816] text-right">{item.finishes}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#786D61]">{t.catalog.specs.water}</dt>
                    <dd className="font-medium text-[#1A1816]">{item.waterAbsorption}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#786D61]">{t.catalog.specs.moq}</dt>
                    <dd className="font-semibold text-[#9A6E3B]">{item.moq}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => onRequestCatalogue && onRequestCatalogue(item.size)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-[#1A1816] bg-[#1A1816] py-2.5 text-xs font-semibold text-white transition hover:bg-[#9A6E3B] hover:border-[#9A6E3B]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#D2A872]" />
                  <span>{t.catalog.requestBtn}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
