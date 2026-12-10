"use client";

import { useEffect } from "react";
import Script from "next/script";
import { useConsent } from "@/lib/consent";

/**
 * Le conteneur Google Tag Manager est chargé uniquement après « Accepter ».
 */
const GTM_ID = "GTM-5L4555DL";

/** Supprime les cookies _ga déposés par Google Analytics */
function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

function updateAnalyticsConsent(value: "granted" | "denied") {
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("consent", "update", { analytics_storage: value });
}

export function Analytics() {
  const consent = useConsent();

  useEffect(() => {
    if (consent === "denied") {
      updateAnalyticsConsent("denied");
      clearAnalyticsCookies();
    } else if (consent === "granted") {
      updateAnalyticsConsent("granted");
    }
  }, [consent]);

  if (consent !== "granted") return null;

  return (
    <Script id="google-tag-manager" strategy="afterInteractive">
      {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('consent', 'update', { analytics_storage: 'granted' });
var googleTagScript = document.createElement('script');
googleTagScript.async = true;
googleTagScript.src = 'https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
document.head.appendChild(googleTagScript);`}
    </Script>
  );
}
