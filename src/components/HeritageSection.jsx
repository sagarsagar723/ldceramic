import React from 'react';
import { Factory, ShieldCheck } from 'lucide-react';

export default function HeritageSection({ t }) {
  return (
    <section id="heritage" className="border-b border-[#E8E1D7] bg-[#FAF8F5] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Visual Column */}
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#DFD7CB] bg-[#EFEAE1] shadow-lg">
              <img
                src="./images/showroom-godown.jpg"
                alt="LD CERAMIC wholesale warehouse and architectural showroom in Thailand"
                className="aspect-[16/11] w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E5DFD5] bg-white px-5 py-4 shadow-sm sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-xs">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F3ECE1] text-[#9A6E3B]">
                  <Factory className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1A1816]">
                    Morbi → Bangkok
                  </p>
                  <p className="text-xs text-[#6B6156]">Direct Kiln Supply Chain</p>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
              {t.heritage.eyebrow}
            </p>
            <h1 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-[#1A1816] sm:text-4xl">
              {t.heritage.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4F473F]">{t.heritage.p1}</p>
            <p className="mt-4 text-base leading-relaxed text-[#4F473F]">{t.heritage.p2}</p>

            <ul className="mt-7 space-y-3.5">
              {t.heritage.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6E3B]" />
                  <span className="text-sm font-medium text-[#2A2520]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
