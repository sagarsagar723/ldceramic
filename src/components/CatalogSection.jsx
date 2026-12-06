import React, { useState } from 'react';
import { PackageCheck, FileText, Layers } from 'lucide-react';

export default function CatalogSection({ t, onRequestCatalogue }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGroupId, setSelectedGroupId] = useState('all');

  const categoryTabs = [
    { id: 'all', label: t.catalog.allCategories },
    { id: 'wall', label: t.catalog.ceramicWall },
    { id: 'porcelain', label: t.catalog.porcelainFloor },
  ];

  const categoryFilteredGroups =
    selectedCategory === 'all'
      ? t.catalog.sizeGroups
      : t.catalog.sizeGroups.filter((g) => g.categoryType === selectedCategory);

  const visibleGroups =
    selectedGroupId === 'all'
      ? categoryFilteredGroups
      : categoryFilteredGroups.filter((g) => g.id === selectedGroupId);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setSelectedGroupId('all');
  };

  return (
    <section id="catalog" className="bg-[#FAF8F5] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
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

        {/* Two-Tier Filter Bar: Category Tabs + Size Pills */}
        <div className="mt-8 space-y-3.5 rounded-2xl border border-[#E5DFD5] bg-white p-4 sm:p-5">
          {/* Primary Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categoryTabs.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'bg-[#9A6E3B] text-white shadow-sm'
                      : 'border border-[#DDD5C9] bg-[#FAF8F5] text-[#4E463E] hover:border-[#9A6E3B] hover:text-[#1A1816]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Secondary Size Filter */}
          <div className="flex flex-wrap items-center gap-2 border-t border-[#F0EAE1] pt-3.5">
            <button
              type="button"
              onClick={() => setSelectedGroupId('all')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                selectedGroupId === 'all'
                  ? 'bg-[#1A1816] text-[#FAF8F5] shadow-sm'
                  : 'border border-[#DDD5C9] bg-white text-[#4E463E] hover:border-[#9A6E3B]'
              }`}
            >
              {t.catalog.allSizes}
            </button>
            {categoryFilteredGroups.map((group) => {
              const isActive = selectedGroupId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedGroupId(group.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'bg-[#1A1816] text-[#FAF8F5] shadow-sm'
                      : 'border border-[#DDD5C9] bg-white text-[#4E463E] hover:border-[#9A6E3B]'
                  }`}
                >
                  {group.size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Size-by-Size Stacked Finish-Wise Catalogues */}
        <div className="mt-8 space-y-12">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-3xl border border-[#E5DFD5] bg-white p-6 shadow-sm sm:p-8"
            >
              {/* Size Heading Row */}
              <div className="flex flex-col justify-between gap-4 border-b border-[#EFEAE1] pb-5 md:flex-row md:items-end">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3ECE1] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9A6E3B]">
                    <Layers className="h-3.5 w-3.5" />
                    {group.category}
                  </span>
                  <h2 className="mt-2.5 font-editorial text-3xl font-bold text-[#1A1816] sm:text-4xl">
                    {group.size}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#6B6156] sm:text-sm">
                    {group.meta}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#1C4D3A] px-3.5 py-1.5 text-xs font-semibold text-white md:self-auto">
                  <PackageCheck className="h-3.5 w-3.5" />
                  {t.catalog.inStock}
                </span>
              </div>

              {/* Finish-Wise Catalogue List Under This Size */}
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {group.finishes.map((finish) => (
                  <div
                    key={`${group.id}-${finish.name}`}
                    className="flex flex-col justify-between rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-5 transition hover:border-[#9A6E3B] hover:bg-white hover:shadow-md"
                  >
                    <div>
                      <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-xl bg-[#EFEAE1]">
                        <img
                          src={finish.image || group.image}
                          alt={`${group.size} ${finish.name} ${group.category} | LD CERAMIC Thailand`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-[#1A1816]/85 px-2.5 py-1 text-[10px] font-semibold text-[#E6C496] backdrop-blur-sm">
                          {group.size}
                        </span>
                      </div>

                      <h3 className="font-editorial text-2xl font-semibold text-[#1A1816]">
                        {finish.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#5A5148]">
                        {finish.desc}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onRequestCatalogue &&
                        onRequestCatalogue(`${group.size} — ${finish.name}`)
                      }
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#1A1816] py-2.5 text-xs font-semibold text-white transition hover:bg-[#9A6E3B]"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#D2A872]" />
                      <span>{t.catalog.requestBtn}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
