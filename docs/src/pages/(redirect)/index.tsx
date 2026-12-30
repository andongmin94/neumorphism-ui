import type { WakuRouteConfig } from "fumapress";

import { defaultLocale, localeHref, locales } from "@/i18n/config";

export function getConfig(): WakuRouteConfig {
  return { autoI18n: false, data: { title: "Neumorphism UI", noindex: true } };
}

export default function LanguageRedirect() {
  const fallback = localeHref(defaultLocale);
  return (
    <>
      <script>{`
        const supported = ${JSON.stringify(locales)};
        const lang = navigator.languages
          .map(tag => tag.split("-")[0].toLowerCase())
          .find(code => supported.includes(code)) ?? ${JSON.stringify(defaultLocale)};
        location.replace("/" + lang + location.search + location.hash);
      `}</script>
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${fallback}`} />
        <a href={fallback}>Neumorphism UI</a>
      </noscript>
    </>
  );
}
