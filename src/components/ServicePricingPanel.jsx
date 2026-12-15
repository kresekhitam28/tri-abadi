// src/components/ServicePricingPanel.jsx
"use client";

import { memo } from "react";
import Link from "next/link";
import { useLang } from "../context/LanguageContext";
import { asphaltPackagePrices, formatAsphaltPrice } from "../data/asphaltPricing";
import { pricingConfig } from "../data/pricingConfig";
import { WHATSAPP_URL } from "../lib/quote";

// ─── KATEGORI BILINGUAL ─────────────────────
const categories = [
  {
    code: "A",
    accent: "#e11d48",
    name: { id: "KATEGORI A", en: "CATEGORY A" },
    tag: {
      id: "Overlay / pelapisan ulang hotmix",
      en: "Overlay / hotmix resurfacing",
    },
    unit: { id: "Per Meter²", en: "Per Square Meter" },
    items: [
      { id: "Pembersihan badan jalan", en: "Road surface cleaning" },
      { id: "Di siram cairan emulsi (lem aspal)", en: "Sprayed with emulsion liquid (asphalt glue)" },
      { id: "Gelar aspal hotmix", en: "Lay hotmix asphalt" },
      { id: "Di padatkan dengan mesin wales / BB roller", en: "Compacted with wales / BB roller machine" },
    ],
  },
  {
    code: "B",
    accent: "#16a34a",
    name: { id: "KATEGORI B", en: "CATEGORY B" },
    tag: {
      id: "Pecingan / tambal sulam batu split / makadam dan hotmix",
      en: "Patching / split stone / macadam and hotmix patching",
    },
    unit: { id: "Per Meter²", en: "Per Square Meter" },
    items: [
      { id: "Pembersihan lokasi pekerjaan", en: "Cleaning the work area" },
      { id: "Gelar batu split / batu makadam pada yang berlubang", en: "Lay split stone / macadam stone on potholes" },
      { id: "Pemadatan dengan mesin giling / Koting aspal", en: "Compaction with roller machine / asphalt coating" },
      { id: "Gelar aspal hotmix", en: "Lay hotmix asphalt" },
      { id: "Pemadatan finising sampai rapi", en: "Finishing compaction until neat" },
    ],
  },
  {
    code: "C",
    accent: "#eab308",
    name: { id: "KATEGORI C", en: "CATEGORY C" },
    tag: { id: "Pengaspalan penetrasi", en: "Penetration asphalt paving" },
    unit: { id: "Per Meter²", en: "Per Square Meter" },
    items: [
      { id: "Pemadatan tanah dengan mesin giling", en: "Soil compaction with roller machine" },
      { id: "Gelar batu makadam 15 cm", en: "Lay 15 cm macadam stone" },
      { id: "Koting aspal bakar (lem aspal)", en: "Burned asphalt coating (asphalt glue)" },
      { id: "Gelar batu split 3 cm", en: "Lay 3 cm split stone" },
      { id: "Di siram aspal bakar (lem aspal)", en: "Sprayed with burned asphalt (asphalt glue)" },
      { id: "Gelar abu batu", en: "Lay stone dust" },
      { id: "Pemadatan finising pekerjaan", en: "Finishing compaction of work" },
    ],
  },
  {
    code: "D",
    accent: "#f97316",
    name: { id: "KATEGORI D", en: "CATEGORY D" },
    tag: {
      id: "Tahap dasar bikin baru dari pemadatan tanah / 0%",
      en: "Base stage of making new from soil compaction / 0%",
    },
    unit: { id: "Per Meter²", en: "Per Square Meter" },
    items: [
      { id: "Pengupasan / perataan tanah", en: "Soil stripping / leveling" },
      { id: "Pemadatan tanah dengan mesin giling", en: "Soil compaction with roller machine" },
      { id: "Gelar batu makadam 15 cm", en: "Lay 15 cm macadam stone" },
      { id: "Gelar batu split", en: "Lay split stone" },
      { id: "Di siram aspal emulsi (lem aspal)", en: "Sprayed with emulsion asphalt (asphalt glue)" },
      { id: "Gelar aspal hotmix", en: "Lay hotmix asphalt" },
      { id: "Pemadatan finising pekerjaan", en: "Finishing compaction of work" },
    ],
  },
];

// ─── KONTEN BILINGUAL ────────────────────────
const content = {
  id: {
    headerBadge: "Paket Harga",
    headerTitle: "Berikut kami tawarkan harga paket jasa perbaikan & pengaspalan",
    footerNote: "Harga dapat berubah sesuai kondisi lapangan & volume pekerjaan (minimal order berlaku).",
    ctaLabel: "Selengkapnya",
    cardWaBtn: "Pesan Paket Ini",
  },
  en: {
    headerBadge: "Price Package",
    headerTitle: "Here we offer price packages for asphalt paving & repair services",
    footerNote: "Prices may change according to field conditions & work volume (minimum order applies).",
    ctaLabel: "Learn More",
    cardWaBtn: "Select This Package",
  },
};

// ─── HELPER: pick bilingual ─────────────────
const pick = (field, lang) => {
  if (!field) return "";
  if (typeof field === "string") return field;
  return field[lang] || field.id || field.en || "";
};

// ─── IKON ────────────────────────────────────
function IconArrowRight({ className = "w-3.5 h-3.5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function IconWhatsApp({ className = "w-3.5 h-3.5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

// ─────────────────────────────────────────────
// CATEGORY CARD (memoized)
// ─────────────────────────────────────────────
function packageQuoteHref(c, lang, price) {
  const pkgName = pick(c.name, lang);
  const pkgTag = pick(c.tag, lang);
  const waMsg =
    lang === "en"
      ? `Hello PT Tri Abadi Makmur, I am interested in ${pkgName} (${pkgTag} - ${price}/m²). Could you provide an estimate and site survey schedule?\n\nProject location: \nApproximate area (m²): \nPreferred start date: `
      : `Halo PT Tri Abadi Makmur, saya tertarik dengan Paket ${pkgName} (${pkgTag} - ${price}/m²). Mohon info estimasi biaya dan jadwal survei.\n\nLokasi proyek: \nPerkiraan luas (m²): \nTarget mulai: `;

  return `${WHATSAPP_URL}?text=${encodeURIComponent(waMsg)}`;
}

const CategoryCard = memo(function CategoryCard({ c, lang, btnLabel }) {
  const pkgName = pick(c.name, lang);
  const pkgTag = pick(c.tag, lang);
  const price = formatAsphaltPrice(asphaltPackagePrices[c.code], lang);
  const waHref = packageQuoteHref(c, lang, price);

  return (
    <article className="relative flex flex-col h-full overflow-hidden bg-white border border-slate-200 rounded-xl hover:border-slate-300 hover:shadow-md transition-all duration-200">
      {/* Aksen atas */}
      <span
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{ backgroundColor: c.accent }}
        aria-hidden="true"
      />

      {/* Angka kategori dekoratif */}
      <div
        className="absolute top-2 right-3 leading-none opacity-[0.06] select-none pointer-events-none font-black"
        style={{
          color: c.accent,
          fontSize: "clamp(2.5rem, 5vw, 3rem)",
        }}
        aria-hidden="true"
      >
        {c.code}
      </div>

      <div className="relative flex flex-col flex-1 p-4 sm:p-5">
        {/* Header kategori */}
        <div className="mb-3 sm:mb-4">
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: c.accent }}
              aria-hidden="true"
            />
            <span className="text-[11px] font-bold tracking-[0.15em] text-slate-700 uppercase">
              {pkgName}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 leading-snug italic">
            {pkgTag}
          </p>
        </div>

        {/* Harga */}
        <div className="mb-3 pb-3 sm:mb-4 sm:pb-4 border-b border-slate-100">
          <div className="flex items-baseline gap-1 flex-wrap">
            <span
              className="font-extrabold text-slate-900 tracking-tight leading-none"
              style={{ fontSize: "clamp(1.35rem, 3vw, 1.5rem)" }}
            >
              {price}
            </span>
            <span className="text-[11px] text-slate-400 font-medium">/ m²</span>
          </div>
          <div className="text-[11px] text-slate-500 font-medium mt-1.5">
            {pick(c.unit, lang)}
          </div>
        </div>

        {/* Rincian pekerjaan */}
        <ul className="space-y-1.5 sm:space-y-2 flex-1 mb-5">
          {c.items.map((it, i) => {
            const text = pick(it, lang);
            return (
              <li
                key={i}
                className="flex gap-2 sm:gap-2.5 text-[11.5px] text-slate-600 leading-snug"
              >
                <span
                  className="mt-1.5 w-1 h-1 rounded-full shrink-0"
                  style={{ backgroundColor: c.accent }}
                  aria-hidden="true"
                />
                <span>{text}</span>
              </li>
            );
          })}
        </ul>

        {/* Tombol WA langsung per paket */}
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="mt-auto w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 min-h-[40px] rounded-lg bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366] hover:text-white border border-[#25D366]/30 font-bold text-[11.5px] tracking-wide transition-colors duration-200"
        >
          <IconWhatsApp className="w-3.5 h-3.5 shrink-0" />
          {btnLabel}
        </a>
      </div>
    </article>
  );
});

// ─────────────────────────────────────────────
// PANEL
// ─────────────────────────────────────────────
const suitableConditions = {
  A: { id: "Aspal eksisting masih layak dilapisi ulang", en: "Existing asphalt suitable for resurfacing" },
  B: { id: "Lubang atau kerusakan setempat", en: "Potholes or localized damage" },
  C: { id: "Area yang sesuai untuk perkerasan penetrasi setelah survei", en: "Sites suitable for penetration paving after a survey" },
  D: { id: "Jalan baru yang memerlukan pondasi agregat", en: "New roads that need an aggregate base" },
};

function PackageTable({ lang, label }) {
  const en = lang === "en";
  const headings = en
    ? ["Package & work type", "Suitable site conditions", "Scope of work", "Estimated rate", "Maintenance warranty"]
    : ["Paket & Jenis Pekerjaan", "Kondisi Lokasi Sesuai", "Lingkup Pekerjaan", "Estimasi Tarif", "Garansi Pemeliharaan"];
  const caption = en ? "Compare asphalt paving packages A–D" : "Perbandingan Paket Pengaspalan A–D";

  return (
    <div role="region" aria-label={caption} tabIndex={0} className="min-w-0 overflow-x-auto rounded-lg border border-slate-200 focus-visible:outline-2 focus-visible:outline-blue-700">
      <table className="w-full min-w-[50rem] text-left text-sm">
        <caption className="p-3 text-left font-semibold text-slate-950">{caption}</caption>
        <thead className="bg-slate-100 text-slate-900">
          <tr>{headings.map((heading) => <th key={heading} scope="col" className="p-3 align-top">{heading}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {categories.map((category) => {
            const { code, tag, items } = category;
            const { ratePerM2, warrantyMonths, warrantyMaxMonths } = pricingConfig.asphalt.packages[code];
            const price = formatAsphaltPrice(ratePerM2, lang);
            const warranty = warrantyMaxMonths
              ? (en ? `Up to ${warrantyMaxMonths / 12} years` : `Hingga ${warrantyMaxMonths / 12} tahun`)
              : `${warrantyMonths.join("–")} ${en ? "months" : "bulan"}`;

            return (
              <tr key={code} className="align-top even:bg-slate-50">
                <th scope="row" className="p-3 text-slate-950">
                  {en ? "Package" : "Paket"} {code}
                  <span className="mt-1 block font-medium">{code === "D" ? (en ? "Full construction / new road" : "Konstruksi penuh / jalan baru") : pick(tag, lang)}</span>
                  <a
                    href={packageQuoteHref(category, lang, price)}
                    data-cta-id={`aspal_package_${code.toLowerCase()}_estimate`}
                    data-cta-position={`package_${code.toLowerCase()}`}
                    data-package-id={code}
                    aria-label={`${label} · ${en ? "Package" : "Paket"} ${code}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex min-h-11 items-center text-blue-800 underline focus-visible:outline-2"
                  >
                    {label}
                  </a>
                </th>
                <td className="p-3">{pick(suitableConditions[code], lang)}</td>
                <td className="p-3"><ul className="list-disc space-y-1 pl-4">{items.map((item) => <li key={item.id}>{pick(item, lang)}</li>)}</ul></td>
                <td className="whitespace-nowrap p-3">{en ? "From" : "Mulai"} {price}/m²</td>
                <td className="p-3">{warranty}{warrantyMaxMonths ? (en ? " (see terms below)" : " (lihat syarat di bawah)") : ""}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function ServicePricingPanel({ hideCta = false, comparison = false }) {
  const { lang } = useLang();
  const t = content[lang] || content.id;

  return (
    <section
      className="w-full bg-white border border-slate-200 rounded-2xl overflow-hidden"
      aria-labelledby="pricing-panel-title"
    >
      {/* Header */}
      <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white">
        <div className="flex items-start gap-3">
          <span
            className="w-1 h-6 rounded-full bg-[#1e88e5] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.25em] text-[#1e88e5] font-semibold">
              {t.headerBadge}
            </div>
            <h3
              id="pricing-panel-title"
              className="text-slate-900 font-semibold leading-snug mt-1"
              style={{ fontSize: "clamp(0.9rem, 2vw, 1rem)" }}
            >
              {t.headerTitle}
            </h3>
          </div>
        </div>
      </div>

      {/* Grid kartu */}
      <div className="p-4 sm:p-5 lg:p-6">
        {comparison ? <PackageTable lang={lang} label={t.cardWaBtn} /> : <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 items-stretch">
          {categories.map((c) => (
            <CategoryCard key={c.code} c={c} lang={lang} btnLabel={t.cardWaBtn} />
          ))}
        </div>}
      </div>

      {/* Footer */}
      <div
        className={`px-4 sm:px-6 py-4 border-t border-slate-200 bg-slate-50/60 ${
          hideCta
            ? ""
            : "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        }`}
      >
        <span className="text-[11px] text-slate-500 leading-relaxed">
          {t.footerNote}
        </span>

        {!hideCta && (
          <Link
            href="/layanan/infrastruktur/pengaspalan"
            aria-label={t.ctaLabel}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 rounded-lg shrink-0 bg-slate-900 text-white text-[12px] font-medium hover:bg-[#1e88e5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e88e5] focus-visible:ring-offset-2"
          >
            {t.ctaLabel}
            <IconArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </section>
  );
}
