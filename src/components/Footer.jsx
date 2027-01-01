// src/components/Footer.jsx
"use client";

import Link from "next/link";
import { useLang } from "../context/LanguageContext";
import { useMemo } from "react";

// ─────────────────────────────────────────────
// IKON
// ─────────────────────────────────────────────
function IconMap({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function IconMail({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  );
}
function IconPhone({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
function IconLandline({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 3C7.2 3 3.2 4.6 2 7.2c-.3.7.1 1.5.9 1.7l2.3.6c.7.2 1.4-.2 1.6-.9l.3-1.2c.1-.4.4-.7.8-.8C9 6.3 10.5 6.1 12 6.1s3 .2 4.1.5c.4.1.7.4.8.8l.3 1.2c.2.7.9 1.1 1.6.9l2.3-.6c.8-.2 1.2-1 .9-1.7C20.8 4.6 16.8 3 12 3z" />
      <path fillRule="evenodd" clipRule="evenodd" d="M7.5 10.5h9l3.2 8.6c.3.9-.3 1.9-1.3 1.9H5.6c-1 0-1.6-1-1.3-1.9l3.2-8.6zM12 13.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z" />
    </svg>
  );
}
function IconYouTube({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.5 15.5v-7l6.5 3.5-6.5 3.5z" />
    </svg>
  );
}
function IconTikTok({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.87a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.3z" />
    </svg>
  );
}
function IconInstagram({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" />
    </svg>
  );
}

// ─────────────────────────────────────────────
// DATA STATIS
// ─────────────────────────────────────────────
const socials = [
  { name: "YouTube",   href: "https://www.youtube.com/@TriAbadiMakmur",     Icon: IconYouTube   },
  { name: "TikTok",    href: "https://www.tiktok.com/@spesialisaspal",       Icon: IconTikTok    },
  { name: "Instagram", href: "https://www.instagram.com/triabadi.makmur/",  Icon: IconInstagram },
];

const layananLinks = [
  { label: { id: "Pengaspalan",          en: "Asphalt Paving" },        href: "/layanan/infrastruktur/pengaspalan" },
  { label: { id: "Pasang Kanstin",       en: "Curb Installation" },     href: "/layanan/infrastruktur/pasang-kanstin" },
  { label: { id: "Cor Beton Ready Mix",  en: "Ready-Mix Concrete" },    href: "/layanan/infrastruktur/cor-beton-ready-mix" },
  { label: { id: "Pasang Paving Block",  en: "Paving Block" },          href: "/layanan/infrastruktur/pasang-paving-block" },
  { label: { id: "Pasang Grass Block",   en: "Grass Block" },           href: "/layanan/infrastruktur/pasang-grass-block" },
  { label: { id: "Pasang Pagar Panel",   en: "Precast Panel" },         href: "/layanan/infrastruktur/pasang-pagar-panel" },
  { label: { id: "Pasang Tiang Pancang", en: "Pile Driving" },          href: "/layanan/infrastruktur/pasang-tiang-pancang" },
  { label: { id: "Konstruksi Bangunan",  en: "Building Construction" }, href: "/layanan/bangunan" },
  { label: { id: "Jasa Arsitektur",      en: "Architecture Services" }, href: "/layanan/arsitektur" },
];

const perusahaanLinks = [
  { label: { id: "Tentang Kami", en: "About Us" },  href: "/tentang-kami" },
  { label: { id: "Layanan",      en: "Services" },  href: "/layanan" },
  { label: { id: "Proyek",       en: "Projects" },  href: "/proyek" },
  { label: { id: "Supplier",     en: "Supplier" },  href: "/supplier" },
  { label: { id: "Kontak",       en: "Contact" },   href: "/kontak" },
];

const supplierLinks = [
  { label: { id: "Supplier Abu Batu", en: "Stone Dust Supplier" }, href: "/supplier/abu-batu" },
  { label: { id: "Supplier Base Course", en: "Base Course Supplier" }, href: "/supplier/base-course" },
  { label: { id: "Supplier Batu Kali", en: "River Stone Supplier" }, href: "/supplier/batu-kali" },
  { label: { id: "Supplier Batu Makadam", en: "Macadam Stone Supplier" }, href: "/supplier/batu-makadam" },
  { label: { id: "Supplier Batu Split", en: "Split Stone Supplier" }, href: "/supplier/batu-split" },
  { label: { id: "Supplier Kerikil", en: "Gravel Supplier" }, href: "/supplier/kerikil" },
  { label: { id: "Supplier Pasir Beton", en: "Concrete Sand Supplier" }, href: "/supplier/pasir-beton" },
  { label: { id: "Supplier Pasir Pasang", en: "Masonry Sand Supplier" }, href: "/supplier/pasir-pasang" },
  { label: { id: "Supplier Sirtu", en: "Sirtu Supplier" }, href: "/supplier/sirtu" },
  { label: { id: "Supplier Tanah Urug", en: "Fill Soil Supplier" }, href: "/supplier/tanah-urug" },
  { label: { id: "Alat Berat Excavator", en: "Excavator Heavy Equipment" }, href: "/heavy-equipment/excavator" },
  { label: { id: "Alat Berat Dozer", en: "Dozer Heavy Equipment" }, href: "/heavy-equipment/dozer" },
];

// ─────────────────────────────────────────────
// KONTEN BILINGUAL
// ─────────────────────────────────────────────
const content = {
  id: {
    visitUs: "Kunjungi Kami",
    emailUs: "Email Kami",
    callUs: "WhatsApp / Telepon",
    callSublabel: "Fast Response · Survei Gratis",
    labelWaPrimary: "WhatsApp Utama (Fast Response)",
    labelWaSecondary: "WhatsApp ",
    labelOffice: "Telepon Kantor",
    labelAddress: "Alamat Kantor",
    labelEmail: "Email",
    cityLine: "Jl. Al Hidayah RT.06 RW.02, Pondok Jaya, Pondok Aren, Tangerang Selatan",
    brandTagline: "GENERAL CONTRACTOR & SUPPLIER",
    brandDesc:
      "Perusahaan konstruksi berpengalaman di bidang pengaspalan jalan, paving block, dan infrastruktur. Melayani Jabodetabek, Banten, dan berbagai wilayah Indonesia.",
    sectionLayanan: "Layanan",
    sectionPerusahaan: "Perusahaan",
    sectionKontak: "Hubungi Kami",
  },
  en: {
    visitUs: "Visit Us",
    emailUs: "Email Us",
    callUs: "WhatsApp / Phone",
    callSublabel: "Fast Response · Free Survey",
    labelWaPrimary: "Primary WhatsApp (Fast Response)",
    labelWaSecondary: "Secondary WhatsApp",
    labelOffice: "Office Phone",
    labelAddress: "Office Address",
    labelEmail: "Email",
    cityLine: "Jl. Al Hidayah RT.06 RW.02, Pondok Jaya, Pondok Aren, South Tangerang",
    brandTagline: "GENERAL CONTRACTOR & SUPPLIER",
    brandDesc:
      "An experienced construction company specializing in asphalt paving, paving blocks, and infrastructure. Serving Jabodetabek, Banten, and across Indonesia.",
    sectionLayanan: "Services",
    sectionPerusahaan: "Company",
    sectionKontak: "Contact Us",
  },
};

// ─────────────────────────────────────────────
// KONTAK
// ─────────────────────────────────────────────
const EMAIL = "triabadimakmur@gmail.com";

const EMAIL_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Konsultasi Proyek"
)}&body=${encodeURIComponent(
  "Halo Tri Abadi Makmur,\n\nSaya ingin berkonsultasi mengenai:\n\n\n\nTerima kasih."
)}`;

const ALAMAT =
  "Jl. Al Hidayah RT.06 RW.02, Pondok Jaya, Pondok Aren, Tangerang Selatan";

const MAPS_HREF =
  "https://www.google.com/maps/place/Jasa+Pengaspalan+Tri+Abadi+Makmur/@-6.26941,106.718938,3a,76.8y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgID8vIfQ4gE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FAABkmLeU-c-ojdzGX1qc673FoBPUi_RCWADNdNqTnzJwYi5eCPGLk3K6jkLQYiGmRkZwzCwVEkX_Vxw_sA__wTHnkXO1IwDyDWi6iwbmkKNUaKMOU-T_PBWwM48fgdT7ggIV2VWhlVVy_Q%3Dw114-h86-k-no!7i1032!8i774!4m7!3m6!1s0x2e69fa837518530d:0x6f054f333f762104!8m2!3d-6.26941!4d106.718938!10e5!16s%2Fg%2F11f3tjdqdc?entry=ttu&g_ep=EgoyMDI2MTAxMy4wIKXMDSoASAFQAw%3D%3D";

// ─────────────────────────────────────────────
// KONFIGURASI COPYRIGHT
// ─────────────────────────────────────────────
const COMPANY_START_YEAR = 2016;
const COMPANY_LEGAL_NAME = "PT. Tri Abadi Makmur Indonesia";

// ─────────────────────────────────────────────
// SUB-KOMPONEN: Section Heading
// ─────────────────────────────────────────────
function SectionHeading({ children, compactMobile = false }) {
  return (
    <div className={compactMobile ? "mb-2 sm:mb-5" : "mb-5"}>
      <p
        className={`inline-block text-white font-bold uppercase tracking-[0.18em] pb-1.5 border-b-2 border-[#4da3ff] ${
          compactMobile ? "max-sm:leading-snug max-sm:tracking-[0.1em]" : ""
        }`}
        style={{ fontSize: "clamp(0.7rem, 1.2vw, 0.75rem)" }}
      >
        {children}
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────
// SUB-KOMPONEN: Kontak Card
// ─────────────────────────────────────────────
function ContactCard({ href, Icon, label, value, secondary }) {
  const isExternal = href.startsWith("http");
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="group flex items-start gap-3 sm:gap-4 p-4 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-[#1e88e5]/40 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4da3ff] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
    >
      <span className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl flex items-center justify-center bg-[#1e88e5]/15 text-[#4da3ff] group-hover:bg-[#1e88e5] group-hover:text-white transition-colors duration-200">
        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300 transition-colors group-hover:text-[#4da3ff]">
          {label}
        </p>
        <p
          className="text-white leading-relaxed break-words"
          style={{ fontSize: "clamp(0.8125rem, 1.5vw, 0.875rem)" }}
        >
          {value}
        </p>
        {secondary && (
          <p
            className="text-slate-400 leading-relaxed mt-0.5 break-words"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 0.8125rem)" }}
          >
            {secondary}
          </p>
        )}
      </div>
    </a>
  );
}

// ─────────────────────────────────────────────
// SUB-KOMPONEN: Link Column
// ─────────────────────────────────────────────
function LinkColumn({ title, links, t, onNavigate, compactMobile = false }) {
  return (
    <div className={compactMobile ? "min-w-0" : undefined}>
      <SectionHeading compactMobile={compactMobile}>{title}</SectionHeading>
      <ul className={compactMobile ? "space-y-0.5 sm:space-y-3" : "space-y-2.5 sm:space-y-3"}>
        {links.map((item, i) => (
          <li key={i}>
            <Link
              href={item.href}
              onClick={onNavigate}
              className={`rounded transition-colors hover:text-[#4da3ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4da3ff] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
                item.href === "/kontak"
                  ? "inline-flex min-h-11 items-center border border-white/20 bg-white/5 px-3 font-semibold text-white"
                  : "-my-1 inline-block py-1 text-slate-400"
              } ${
                compactMobile
                  ? "max-sm:my-0 max-sm:inline-flex max-sm:min-h-8 max-sm:items-center max-sm:py-0.5 max-sm:leading-snug"
                  : ""
              }`}
              style={{ fontSize: "clamp(0.8125rem, 1.5vw, 0.875rem)" }}
            >
              {t(item.label)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─────────────────────────────────────────────
// SUB-KOMPONEN: Contact Info Row
// ─────────────────────────────────────────────
function ContactRow({ href, Icon, label, children, external }) {
  return (
    <li>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="group flex min-h-11 items-start gap-3 rounded py-2 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4da3ff] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
      >
        <span className="shrink-0 mt-1 text-[#4da3ff]">
          <Icon className="w-4 h-4" />
        </span>
        <span className="min-w-0 flex-1">
          {label && (
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              {label}
            </span>
          )}
          <span
            className="block break-words leading-relaxed text-slate-200 transition-colors group-hover:text-[#4da3ff]"
            style={{ fontSize: "clamp(0.8125rem, 1.5vw, 0.875rem)" }}
          >
            {children}
          </span>
        </span>
      </a>
    </li>
  );
}

// ─────────────────────────────────────────────
// SUB-KOMPONEN: Social Icon
// ─────────────────────────────────────────────
function SocialIcon({ name, href, Icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      title={name}
      className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg bg-white/5 text-slate-400 ring-1 ring-white/10 hover:bg-[#1e88e5] hover:text-white hover:ring-[#1e88e5] transition-colors duration-200 relative z-10 cursor-pointer touch-manipulation select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4da3ff] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
      style={{ WebkitTapHighlightColor: "transparent" }}
    >
      <Icon className="w-4 h-4 pointer-events-none" />
    </a>
  );
}

// ─────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────
export default function Footer() {
  const { lang } = useLang();
  const data = content[lang] || content.id;

  const currentYear = useMemo(() => new Date().getFullYear(), []);

  const t = useMemo(() => {
    return (field) => {
      if (!field) return "";
      if (typeof field === "string") return field;
      return field[lang] || field.id || field.en || "";
    };
  }, [lang]);

  const handleNavigate = useMemo(
    () => () => window.scrollTo({ top: 0, behavior: "instant" }),
    []
  );

  return (
    <footer className="relative bg-slate-950">
      {/* ═══════════ KONTAK CARDS ═══════════ */}
      <div className="max-w-6xl md:max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 pt-14 sm:pt-16 lg:pt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          <ContactCard
            href={MAPS_HREF}
            Icon={IconMap}
            label={data.visitUs}
            value={data.cityLine}
          />
          <ContactCard
            href={EMAIL_HREF}
            Icon={IconMail}
            label={data.emailUs}
            value={EMAIL}
          />
          <ContactCard
            href="tel:+6282258089367"
            Icon={IconPhone}
            label={data.callUs}
            value="+62 822-5808-9367"
            secondary={data.callSublabel}
          />
        </div>
      </div>

      {/* ═══════════ MAIN FOOTER ═══════════ */}
      <div className="max-w-6xl md:max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 pt-12 sm:pt-14 lg:pt-20 pb-10 sm:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-6 lg:gap-8">

          {/* Kolom 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-3">
            <div className="mb-4 sm:mb-5">
              <div
                className="font-extrabold tracking-tight leading-tight text-white"
                style={{ fontSize: "clamp(1rem, 2vw, 1.0625rem)" }}
              >
                TRI ABADI MAKMUR
              </div>
              <div className="text-[10px] tracking-[0.22em] text-[#4da3ff] font-semibold mt-1.5">
                {data.brandTagline}
              </div>
            </div>

            <p
              className="text-slate-400 leading-[1.8] max-w-md"
              style={{ fontSize: "clamp(0.8125rem, 1.5vw, 0.875rem)" }}
            >
              {data.brandDesc}
            </p>

            <div className="flex items-center gap-2 mt-5 sm:mt-6">
              {socials.map(({ name, href, Icon }) => (
                <SocialIcon key={name} name={name} href={href} Icon={Icon} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 sm:contents">
            <div className="min-w-0 lg:col-span-2">
              <LinkColumn
                title={data.sectionLayanan}
                links={layananLinks}
                t={t}
                onNavigate={handleNavigate}
                compactMobile
              />
            </div>
            <div className="min-w-0 lg:col-span-3">
              <LinkColumn
                title={t({ id: "Supplier & Alat Berat", en: "Supplier & Heavy Equip" })}
                links={supplierLinks}
                t={t}
                onNavigate={handleNavigate}
                compactMobile
              />
            </div>
          </div>

          {/* Kolom 4 — Perusahaan */}
          <div className="lg:col-span-2">
            <LinkColumn
              title={data.sectionPerusahaan}
              links={perusahaanLinks}
              t={t}
              onNavigate={handleNavigate}
            />
          </div>

          {/* Kolom 5 — Kontak */}
          <div className="sm:col-span-2 lg:col-span-2">
            <SectionHeading>{data.sectionKontak}</SectionHeading>
            <ul className="space-y-1">
              <ContactRow href={MAPS_HREF} Icon={IconMap} label={data.labelAddress} external>
                {ALAMAT}
              </ContactRow>
              <ContactRow href="tel:+6282258089367" Icon={IconPhone} label={data.labelWaPrimary}>
                +62 822-5808-9367
              </ContactRow>
              <ContactRow href="tel:+6282112999002" Icon={IconPhone} label={data.labelWaSecondary}>
                +62 821-1299-9002
              </ContactRow>
              <ContactRow href="tel:+622127840353" Icon={IconLandline} label={data.labelOffice}>
                (021) 2784 0353
              </ContactRow>
              <ContactRow href={EMAIL_HREF} Icon={IconMail} label={data.labelEmail}>
                {EMAIL}
              </ContactRow>
            </ul>
          </div>

        </div>
      </div>

      {/* ═══════════ BOTTOM BAR ═══════════ */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-5 sm:px-5 sm:py-6 md:max-w-7xl lg:px-8">
          <p
            className="text-slate-400 text-center leading-relaxed"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 0.8125rem)" }}
          >
            © {COMPANY_START_YEAR}–{currentYear}{" "}
            <span className="text-slate-200 font-medium">
              {COMPANY_LEGAL_NAME}
            </span>
            . All Rights Reserved
          </p>
        </div>
      </div>

    </footer>
  );
}