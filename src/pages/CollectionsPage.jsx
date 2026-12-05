import React from 'react';
import { Sparkles } from 'lucide-react';
import CollectionsSection from '../components/CollectionsSection';
import PageSEO from '../components/PageSEO';

export default function CollectionsPage({ t }) {
  return (
    <>
      <PageSEO
        title={`${t.nav.collections} | 600x1200, 600x600 Porcelain & 300x600, 300x450 Wall Tiles | LD CERAMIC`}
        description={t.collections.subtitle}
        keywords="600x1200mm glazed porcelain tiles Thailand, 600x600mm porcelain tiles Bangkok, 300x600mm ceramic wall tiles, 300x450mm ceramic wall tiles wholesale"
      />
      <CollectionsSection t={t} />

      {/* Technical Size & Packaging Matrix */}
      <section className="border-t border-[#E5DFD5] bg-[#FAF8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
              {t.collectionsExtra.matrixEyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
              {t.collectionsExtra.matrixTitle}
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E5DFD5] bg-white shadow-sm">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-[#E5DFD5] bg-[#F3EFE8] text-xs font-bold uppercase tracking-wider text-[#4A433B]">
                <tr>
                  {t.collectionsExtra.headers.map((header) => (
                    <th key={header} className="px-6 py-4">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE1]">
                {t.collectionsExtra.matrixRows.map((row) => (
                  <tr key={row.size} className="hover:bg-[#FAF8F5]">
                    <td className="px-6 py-4 font-bold text-[#1A1816]">{row.size}</td>
                    <td className="px-6 py-4 font-medium text-[#9A6E3B]">{row.type}</td>
                    <td className="px-6 py-4 text-[#4A433B]">{row.thickness}</td>
                    <td className="px-6 py-4 text-[#4A433B]">{row.pcsPerBox}</td>
                    <td className="px-6 py-4 text-[#4A433B]">{row.finishes}</td>
                    <td className="px-6 py-4 text-[#5A5148]">{row.applications}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Surface Finishes Guide */}
      <section className="border-t border-[#E5DFD5] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
              {t.collectionsExtra.finishesEyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
              {t.collectionsExtra.finishesTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.collectionsExtra.finishes.map((finish) => (
              <div
                key={finish.name}
                className="rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-6"
              >
                <Sparkles className="h-5 w-5 text-[#9A6E3B]" />
                <h3 className="mt-4 font-editorial text-xl font-semibold text-[#1A1816]">
                  {finish.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#9A6E3B]">{finish.spec}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A5148]">{finish.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
