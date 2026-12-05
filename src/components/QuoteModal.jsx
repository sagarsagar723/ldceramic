import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

const THAI_PROVINCES = [
  'Bangkok (กรุงเทพมหานคร)',
  'Samut Prakan / Bangna',
  'Nonthaburi / Pathum Thani',
  'Chonburi / Pattaya / EEC',
  'Phuket',
  'Chiang Mai',
  'Khon Kaen',
  'Songkhla / Hat Yai',
  'Other Thai Province',
  'Export (Cambodia / Indonesia / Vietnam)',
];

export default function QuoteModal({ isOpen, onClose, t, requestedSize }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    province: THAI_PROVINCES[0],
    volume: '',
    notes: '',
  });

  if (!isOpen) return null;

  const modalTitle = requestedSize
    ? `${t.quoteModal.catalogueTitlePrefix} ${requestedSize}`
    : t.quoteModal.title;

  const submitLabel = requestedSize ? t.quoteModal.submitCatalogue : t.quoteModal.submit;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2DAD0] bg-[#FAF8F5] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleClose}
          aria-label={t.quoteModal.close}
          className="absolute right-4 top-4 rounded-full p-2 text-[#6B6156] transition hover:bg-[#EFEAE1] hover:text-[#1A1816]"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E5F2EB] text-[#2B664C]">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h3 className="mt-5 font-editorial text-3xl font-semibold text-[#1A1816]">
              {t.quoteModal.successTitle}
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#574E45]">
              {t.quoteModal.successMsg}
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-7 rounded-full bg-[#1A1816] px-7 py-2.5 text-sm font-semibold text-white transition hover:bg-[#332E29]"
            >
              {t.quoteModal.close}
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-editorial text-3xl font-semibold text-[#1A1816] pr-8">
              {modalTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[#6B6156]">{t.quoteModal.subtitle}</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#3F3831]">
                    {t.quoteModal.name} *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#D8CFC3] bg-white px-3.5 py-2.5 text-sm text-[#1A1816] focus:border-[#9A6E3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3F3831]">
                    {t.quoteModal.company} *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#D8CFC3] bg-white px-3.5 py-2.5 text-sm text-[#1A1816] focus:border-[#9A6E3B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#3F3831]">
                    {t.quoteModal.phone} *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#D8CFC3] bg-white px-3.5 py-2.5 text-sm text-[#1A1816] focus:border-[#9A6E3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3F3831]">
                    {t.quoteModal.province}
                  </label>
                  <select
                    value={form.province}
                    onChange={(e) => setForm({ ...form, province: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#D8CFC3] bg-white px-3.5 py-2.5 text-sm text-[#1A1816] focus:border-[#9A6E3B] focus:outline-none"
                  >
                    {THAI_PROVINCES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3F3831]">
                  {t.quoteModal.volume}
                </label>
                <input
                  type="text"
                  placeholder={t.quoteModal.volumePlaceholder}
                  value={form.volume}
                  onChange={(e) => setForm({ ...form, volume: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#D8CFC3] bg-white px-3.5 py-2.5 text-sm text-[#1A1816] focus:border-[#9A6E3B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3F3831]">
                  {t.quoteModal.notes}
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#D8CFC3] bg-white px-3.5 py-2.5 text-sm text-[#1A1816] focus:border-[#9A6E3B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#1A1816] py-3.5 text-sm font-semibold text-white transition hover:bg-[#332E29]"
              >
                {submitLabel}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
