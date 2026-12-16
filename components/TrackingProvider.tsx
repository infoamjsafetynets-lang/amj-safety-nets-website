"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { captureAttributionFromUrl, trackPhoneClick, trackWhatsAppClick } from "@/lib/tracking";

const GA4_ID = (process.env.NEXT_PUBLIC_GA4_ID || "").trim();
const ADS_ID = (process.env.NEXT_PUBLIC_ADS_ID || "").trim();

function buildBootstrapCode(ids: string[]): string {
  const cfgCalls = ids.map((id) => `gtag('config', ${JSON.stringify(id)});`).join(" ");
  return [
    "window['dataLayer'] = window['dataLayer'] || [];",
    "window['gtag'] = window['gtag'] || function(){ window['dataLayer'].push(arguments); };",
    "window['gtag']('js', new Date());",
    cfgCalls,
  ].join(" ");
}

export default function TrackingProvider() {
  const pathname = usePathname();

  useEffect(() => {
    captureAttributionFromUrl();
  }, [pathname]);

  useEffect(() => {
    const onDocumentClick = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const hrefVal = anchor.getAttribute("href") || "";
      const svc = anchor.getAttribute("data-track-service") || undefined;
      const area = anchor.getAttribute("data-track-locality") || undefined;
      const src = anchor.getAttribute("data-track-source") || undefined;

      if (hrefVal.startsWith("tel:")) {
        trackPhoneClick({
          page: window.location.pathname,
          service: svc,
          locality: area,
          source: src,
          phoneNumber: hrefVal.replace(/^tel:/, "").trim(),
        });
      } else if (hrefVal.includes("wa.me/")) {
        trackWhatsAppClick({
          page: window.location.pathname,
          service: svc,
          locality: area,
          source: src,
        });
      }
    };

    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

  const configuredIds = [GA4_ID, ADS_ID].filter(Boolean);
  if (configuredIds.length === 0) {
    return null;
  }

  return (
    <>
      <Script
        id="amj-gtag-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(configuredIds[0])}`}
        strategy="afterInteractive"
      />
      <Script id="amj-analytics-config" strategy="afterInteractive">
        {buildBootstrapCode(configuredIds)}
      </Script>
    </>
  );
}
