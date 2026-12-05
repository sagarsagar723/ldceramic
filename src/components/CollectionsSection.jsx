import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CollectionsSection({ t }) {
  return (
    <section id="collections" className="bg-[#F3EFE8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A6E3B]">
            {t.collections.eyebrow}
          </p>
          <h1 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-[#1A1816] sm:text-4xl">
            {t.collections.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#574E45]">
            {t.collections.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {t.collections.items.map((col) => (
            <article
              key={col.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2DAD0] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#E9E2D8]">
                <img
                  src={col.image.replace('.png', '.jpg')}
                  alt={`${col.name} — ${col.sizes} | LD CERAMIC Thailand`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#1A1816]/85 px-3 py-1 text-[11px] font-semibold text-[#F7F3ED] backdrop-blur-sm">
                  {col.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-editorial text-2xl font-semibold text-[#1A1816]">
                  {col.name}
                </h3>
                <p className="mt-1.5 text-xs font-semibold tracking-wide text-[#9A6E3B]">
                  {col.sizes}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5A5148]">{col.desc}</p>
                <Link
                  to="/catalog"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1816] transition group-hover:text-[#9A6E3B]"
                >
                  <span>{t.nav.catalog}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
