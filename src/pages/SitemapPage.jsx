import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileCode2 } from 'lucide-react';
import PageSEO from '../components/PageSEO';

export default function SitemapPage({ t }) {
  const routes = [
    { to: '/', label: 'LD CERAMIC Thailand', desc: t.sitemapPage.homeDesc },
    { to: '/india-to-thailand', label: t.nav.heritage, desc: t.sitemapPage.heritageDesc },
    { to: '/collections', label: t.nav.collections, desc: t.sitemapPage.collectionsDesc },
    { to: '/catalog', label: t.nav.catalog, desc: t.sitemapPage.catalogDesc },
    { to: '/warehouse-delivery', label: t.nav.logistics, desc: t.sitemapPage.logisticsDesc },
    { to: '/b2b-trade', label: t.nav.trade, desc: t.sitemapPage.tradeDesc },
    { to: '/privacy-policy', label: t.sitemapPage.privacyLabel, desc: t.sitemapPage.privacyDesc },
    { to: '/terms-and-conditions', label: t.sitemapPage.termsLabel, desc: t.sitemapPage.termsDesc },
  ];

  return (
    <>
      <PageSEO
        title={`${t.sitemapPage.title} | LD CERAMIC Thailand`}
        description={t.sitemapPage.homeDesc}
        keywords="LD Ceramic sitemap, sitemap.xml, Thailand tile catalog pages"
      />
      <section className="bg-[#FAF8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
                {t.sitemapPage.eyebrow}
              </p>
              <h1 className="mt-3 font-editorial text-3xl font-semibold text-[#1A1816] sm:text-4xl">
                {t.sitemapPage.title}
              </h1>
            </div>
            <a
              href="./sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#D8CFC3] bg-white px-4 py-2 text-xs font-semibold text-[#1A1816] transition hover:border-[#9A6E3B]"
            >
              <FileCode2 className="h-4 w-4 text-[#9A6E3B]" />
              <span>{t.sitemapPage.xmlBtn}</span>
            </a>
          </div>

          <div className="mt-8 divide-y divide-[#E5DFD5] overflow-hidden rounded-2xl border border-[#E5DFD5] bg-white">
            {routes.map((route) => (
              <Link
                key={route.to}
                to={route.to}
                className="flex items-center justify-between px-6 py-4 transition hover:bg-[#FAF8F5]"
              >
                <div>
                  <h2 className="font-semibold text-[#1A1816]">{route.label}</h2>
                  <p className="mt-0.5 text-xs text-[#6B6156]">{route.desc}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9A6E3B]" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
