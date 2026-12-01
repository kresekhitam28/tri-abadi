// src/components/BlogCard.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLang } from "../context/LanguageContext";

const pick = (field, lang) => {
  if (!field) return "";
  if (typeof field === "string") return field;
  return field[lang] || field.id || field.en || "";
};

const formatDate = (iso, lang) => {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString(
      lang === "en" ? "en-US" : "id-ID",
      { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }
    );
  } catch {
    return iso;
  }
};

function CardPhoto({ src, alt, imageClassName, thumbnailSrcSet, thumbnailSizes }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-slate-100 px-3 text-center text-xs font-medium tracking-wide text-slate-400">
        PT Tri Abadi Makmur
      </div>
    );
  }

  return (
    <picture>
      {thumbnailSrcSet && (
        <source
          media="(max-width: 639px)"
          srcSet={thumbnailSrcSet}
          sizes={thumbnailSizes}
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        loading="lazy"
        sizes="(max-width: 639px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className={imageClassName}
        onError={() => setImgError(true)}
      />
    </picture>
  );
}

export default function BlogCard({
  item,
  heading: Heading = "h3",
  compactMobile = false,
  fullCardLink = false,
  thumbnailSrcSet,
  thumbnailSizes = "calc((100vw - 44px) / 2)",
}) {
  const { lang } = useLang();
  if (!item) return null;

  const title = pick(item.title, lang);
  const illustration = pick(item.illustration, lang);
  const desc = pick(item.desc, lang);
  const category = pick(item.category, lang);
  const alt = illustration || title;
  const dateText = formatDate(item.dateISO, lang);
  const readMore = lang === "en" ? "Read Article" : "Baca Artikel";
  const href = `/blog/${item.slug}`;

  // Saat fullCardLink: overlay di judul jadi satu-satunya tab stop.
  // Media & "Baca Artikel" jadi non-link (tidak menggandakan tab stop).
  const MediaWrapper = fullCardLink ? "div" : Link;
  const mediaWrapperProps = fullCardLink ? {} : { href };
  const ReadMoreTag = fullCardLink ? "span" : Link;
  const readMoreProps = fullCardLink ? {} : { href };

  const imageClassName = [
    illustration ? "object-scale-down p-6" : "object-cover",
    "motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]",
    compactMobile && illustration ? "max-sm:p-3" : "",
  ].join(" ");

  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-[#1e88e5]/40 hover:shadow-lg hover:shadow-slate-900/5 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-20 before:h-[3px] before:origin-left before:scale-x-0 before:bg-[#1e88e5] before:content-[''] motion-safe:before:transition-transform motion-safe:before:duration-500 group-hover:before:scale-x-100"
      style={{ contain: "layout paint style" }}
    >
      {/* FOTO */}
      <MediaWrapper
        {...mediaWrapperProps}
        className={`relative block aspect-[16/10] w-full shrink-0 overflow-hidden focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-blue-700 ${illustration ? "bg-slate-50" : "bg-slate-100"} ${compactMobile ? "max-sm:aspect-[4/3]" : ""}`}
      >
        <CardPhoto
          key={JSON.stringify([item.src, thumbnailSrcSet])}
          src={item.src}
          alt={alt}
          imageClassName={imageClassName}
          thumbnailSrcSet={thumbnailSrcSet}
          thumbnailSizes={thumbnailSizes}
        />
      </MediaWrapper>

      <div className={`flex flex-1 flex-col p-5 ${compactMobile ? "max-sm:p-3.5" : ""}`}>
        {/* KATEGORI + TANGGAL */}
        {(category || dateText) && (
          <div className="mb-2.5 flex items-center justify-between gap-3">
            {category ? (
              <span
                className={`text-xs font-semibold text-[#1565c0] ${compactMobile ? "max-sm:text-[11px]" : ""}`}
              >
                {category}
              </span>
            ) : (
              <span />
            )}
            {dateText && (
              <time
                dateTime={item.dateISO}
                className={`shrink-0 text-xs text-slate-400 ${compactMobile ? "max-sm:hidden" : ""}`}
              >
                {dateText}
              </time>
            )}
          </div>
        )}

        {/* JUDUL */}
        <Heading
          className={`line-clamp-2 text-base font-semibold leading-snug tracking-tight text-slate-900 sm:text-lg ${compactMobile ? "max-sm:text-[15px]" : ""}`}
        >
          <Link
            href={href}
            className={`rounded-sm transition-colors hover:text-[#1565c0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${fullCardLink ? "after:absolute after:inset-0 after:content-['']" : ""}`}
          >
            {title}
          </Link>
        </Heading>

        {/* DESKRIPSI */}
        {desc && (
          <p
            className={`mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500 ${compactMobile ? "max-sm:mt-1.5 max-sm:text-xs max-sm:leading-snug" : ""}`}
          >
            {desc}
          </p>
        )}

        {/* TOMBOL BACA */}
        <div className="mt-auto pt-4">
          <div className="border-t border-slate-100 pt-3">
            <ReadMoreTag
              {...readMoreProps}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-sm text-sm font-semibold text-[#1565c0] transition-colors hover:text-[#0d47a1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${compactMobile ? "max-sm:text-xs" : ""}`}
            >
              {readMore}
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5"
              >
                <path d="M3 8h9.5M9 4.5 12.5 8 9 11.5" />
              </svg>
            </ReadMoreTag>
          </div>
        </div>
      </div>
    </article>
  );
}