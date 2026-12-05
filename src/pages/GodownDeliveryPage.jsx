import React from 'react';
import { Warehouse, ShieldCheck, Truck } from 'lucide-react';
import LogisticsAndB2B from '../components/LogisticsAndB2B';
import PageSEO from '../components/PageSEO';

export default function GodownDeliveryPage({ t, onOpenQuote }) {
  const capIcons = [Warehouse, Truck, ShieldCheck];

  return (
    <>
      <PageSEO
        title={`${t.nav.logistics} | LD CERAMIC Thailand`}
        description={t.logistics.subtitle}
        keywords="tile warehouse Bangkok, Chonburi ceramic warehouse, fast tile delivery Thailand, wholesale porcelain logistics Thailand"
      />
      <LogisticsAndB2B t={t} onOpenQuote={onOpenQuote} mode="logistics" />

      {/* Warehouse Capabilities */}
      <section className="border-b border-[#E5DFD5] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
              {t.warehouseExtra.capEyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
              {t.warehouseExtra.capTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.warehouseExtra.capabilities.map((cap, idx) => {
              const Icon = capIcons[idx] || Warehouse;
              return (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-7"
                >
                  <Icon className="h-6 w-6 text-[#9A6E3B]" />
                  <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#1A1816]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5148]">{cap.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Nationwide Lead Time Schedule */}
      <section className="bg-[#FAF8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
              {t.warehouseExtra.scheduleEyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
              {t.warehouseExtra.scheduleTitle}
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#E5DFD5] bg-white shadow-sm">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[#E5DFD5] bg-[#F3EFE8] text-xs font-bold uppercase tracking-wider text-[#4A433B]">
                <tr>
                  {t.warehouseExtra.scheduleHeaders.map((header) => (
                    <th key={header} className="px-6 py-4">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE1]">
                {t.warehouseExtra.zones.map((zone) => (
                  <tr key={zone.region} className="hover:bg-[#FAF8F5]">
                    <td className="px-6 py-4 font-semibold text-[#1A1816]">{zone.region}</td>
                    <td className="px-6 py-4 font-bold text-[#9A6E3B]">{zone.dispatch}</td>
                    <td className="px-6 py-4 text-[#4A433B]">{zone.fleet}</td>
                    <td className="px-6 py-4 text-[#5A5148]">{zone.minOrder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
