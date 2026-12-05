import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Factory,
  Layers,
  Grid,
  Truck,
  Building2,
  ShieldCheck,
  Clock,
  Award,
  ChevronDown,
  Hotel,
  Home,
  Store,
  Landmark,
} from 'lucide-react';
import Hero from '../components/Hero';
import PageSEO from '../components/PageSEO';

export default function HomePage({ t }) {
  const [openFaq, setOpenFaq] = useState(0);

  const quickLinks = [
    { to: '/india-to-thailand', icon: Factory, title: t.nav.heritage, desc: t.heritage.title },
    { to: '/collections', icon: Layers, title: t.nav.collections, desc: t.collections.title },
    { to: '/catalog', icon: Grid, title: t.nav.catalog, desc: t.catalog.title },
    { to: '/warehouse-delivery', icon: Truck, title: t.nav.logistics, desc: t.logistics.title },
    { to: '/b2b-trade', icon: Landmark, title: t.nav.trade, desc: t.b2b.title },
  ];

  const advantageIcons = [ShieldCheck, Clock, Award];
  const sectorIcons = [Building2, Hotel, Home, Store];

  return (
    <>
      <PageSEO
        title={t.seo.title}
        description={t.seo.description}
        keywords="LD Ceramic, ceramic tiles Thailand, porcelain tiles wholesale Bangkok, Morbi India tiles importer Thailand, 600x1200 glazed porcelain, 600x600 porcelain, 300x600 ceramic wall, 300x450 ceramic wall"
      />
      <Hero t={t} />

      {/* Explore Dedicated Pages */}
      <section className="bg-[#FAF8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {quickLinks.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5DFD5] bg-white p-6 transition hover:-translate-y-1 hover:border-[#9A6E3B] hover:shadow-lg"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3ECE1] text-[#9A6E3B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 font-editorial text-2xl font-semibold text-[#1A1816]">
                      {card.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A5148]">{card.desc}</p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9A6E3B] group-hover:text-[#1A1816]">
                    <span>{card.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Stocked Formats in Thailand */}
      <section className="border-t border-[#E5DFD5] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
                {t.homeExtra.formatsEyebrow}
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
                {t.homeExtra.formatsTitle}
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9A6E3B] hover:text-[#1A1816]"
            >
              <span>{t.nav.collections}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.collectionsExtra.matrixRows.map((item) => (
              <Link
                key={item.size}
                to="/catalog"
                className="rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-6 transition hover:border-[#9A6E3B] hover:bg-white hover:shadow-md"
              >
                <span className="inline-block rounded-full bg-[#1A1816] px-3 py-1 text-[11px] font-semibold text-[#E6C496]">
                  {item.thickness}
                </span>
                <h3 className="mt-4 font-editorial text-3xl font-bold text-[#1A1816]">
                  {item.size}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#9A6E3B]">
                  {item.type}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#5A5148]">{item.applications}</p>
                <p className="mt-4 border-t border-[#E5DFD5] pt-3 text-[11px] font-medium text-[#786D61]">
                  {t.homeExtra.boxLabel} {item.pcsPerBox}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Thailand Builders & Wholesalers Choose LD CERAMIC */}
      <section className="border-y border-[#E5DFD5] bg-[#F3EFE8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
              {t.homeExtra.advantageEyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
              {t.homeExtra.advantageTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#574E45] sm:text-base">
              {t.homeExtra.advantageDesc}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.homeExtra.advantages.map((adv, idx) => {
              const Icon = advantageIcons[idx] || ShieldCheck;
              return (
                <div key={adv.title} className="rounded-2xl border border-[#E2DAD0] bg-white p-7">
                  <Icon className="h-7 w-7 text-[#9A6E3B]" />
                  <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#1A1816]">
                    {adv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5148]">{adv.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Sectors */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
              {t.homeExtra.sectorsEyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
              {t.homeExtra.sectorsTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.homeExtra.sectors.map((sector, idx) => {
              const Icon = sectorIcons[idx] || Building2;
              return (
                <div
                  key={sector.title}
                  className="rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-6"
                >
                  <Icon className="h-6 w-6 text-[#9A6E3B]" />
                  <h3 className="mt-4 font-editorial text-xl font-semibold text-[#1A1816]">
                    {sector.title}
                  </h3>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#9A6E3B]">
                    {sector.surfaces}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5A5148]">{sector.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEO Wholesale FAQ Section */}
      <section className="border-t border-[#E5DFD5] bg-[#FAF8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
              {t.homeExtra.faqEyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
              {t.homeExtra.faqTitle}
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {t.homeExtra.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#E5DFD5] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#1A1816] sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9A6E3B] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#F0EAE1] px-6 py-4 text-sm leading-relaxed text-[#574E45]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
