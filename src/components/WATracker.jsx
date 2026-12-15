// src/components/WATracker.jsx
"use client";

import { useEffect } from "react";

const asphaltPath = "/layanan/infrastruktur/pengaspalan";

export function trackWhatsApp(link) {
  const isAsphalt = window.location.pathname.replace(/\/$/, "") === asphaltPath;
  const cta = isAsphalt ? link?.dataset : undefined;
  try {
    // Clear prior CTA values on subsequent clicks in the same GTM session.
    (window.dataLayer ??= []).push({
      event: "klik_whatsapp",
      source_page_path: isAsphalt ? asphaltPath : undefined,
      cta_position: cta?.ctaPosition,
      cta_id: cta?.ctaId,
      service_type: isAsphalt ? "aspal" : undefined,
      package_id: cta?.packageId,
    });
  } catch {
    // Analytics must never interrupt a native link or the contact form.
  }
}

export default function WATracker() {
  useEffect(() => {
    function trackDestination(link) {
      const { hostname, pathname, search } = link;
      const phone = hostname === "wa.me" ? pathname.slice(1)
        : hostname === "api.whatsapp.com" ? new URLSearchParams(search).get("phone")
        : null;

      // Share links to wa.me have no recipient.
      if (!phone || !/^\+?\d{8,15}\/?$/.test(phone)) return;

      trackWhatsApp(link);
    }

    function handleClick(event) {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (link instanceof HTMLAnchorElement) trackDestination(link);
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
