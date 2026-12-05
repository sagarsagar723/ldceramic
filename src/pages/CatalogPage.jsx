import React from 'react';
import { Package, Container, FileCheck2 } from 'lucide-react';
import CatalogSection from '../components/CatalogSection';
import PageSEO from '../components/PageSEO';

export default function CatalogPage({ t, onRequestCatalogue }) {
  const orderingIcons = [Package, Container, FileCheck2];

  return (
    <>
      <PageSEO
        title={`${t.nav.catalog} | LD CERAMIC Thailand`}
        description={t.catalog.subtitle}
        keywords="tile catalog Thailand, wholesale porcelain SKU Bangkok, 600x1200 PGVT price Thailand, 300x600 wall tile supplier"
      />
      <CatalogSection t={t} onRequestCatalogue={onRequestCatalogue} />

      {/* Wholesale Ordering & Pallet Guide */}
      <section className="border-t border-[#E5DFD5] bg-[#F3EFE8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
              {t.catalogExtra.eyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
              {t.catalogExtra.title}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.catalogExtra.items.map((item, idx) => {
              const Icon = orderingIcons[idx] || Package;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E2DAD0] bg-white p-7"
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
