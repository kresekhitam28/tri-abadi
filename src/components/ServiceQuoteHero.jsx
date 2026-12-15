const copy = {
  id: {
    request: "Minta Estimasi via WhatsApp",
    prices: "Lihat Paket Harga",
  },
  en: {
    request: "Request a Quote on WhatsApp",
    prices: "View Price Packages",
  },
};

export default function ServiceQuoteHero({ lang, quoteHref, title, subtitle, description, priceNote, pricesId, pricesLabel, estimateHint, ctaId }) {
  const t = copy[lang];

  return (
    <section aria-labelledby="service-title" className="border-b border-slate-200 bg-white pb-8 pt-24 sm:pb-12 sm:pt-32 lg:pt-36">
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <h1 id="service-title" className="text-balance text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-base font-medium leading-relaxed text-slate-800 sm:text-lg">
          {subtitle}
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">
          {description}
        </p>
        {priceNote && <p className="mt-4 text-sm font-semibold text-blue-800 sm:text-base">{priceNote}</p>}
        {estimateHint && <p className="mx-auto mt-3 max-w-xl text-pretty text-sm font-medium leading-relaxed text-slate-800">{estimateHint}</p>}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={quoteHref}
            data-cta-id={ctaId}
            data-cta-position={ctaId ? "hero" : undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 active:bg-blue-900"
          >
            {t.request}
          </a>
          <a
            href={`#${pricesId}`}
            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 active:bg-blue-100"
          >
            {pricesLabel ?? t.prices}
          </a>
        </div>
      </div>
    </section>
  );
}
