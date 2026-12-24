"use client";
import { lazy } from "react";
import { PreviewControls } from "./preview-controls";
import { PreviewBoundary } from "./preview-boundary";
import { demoBlogArticles } from "@/components/docs/blog-demo";
import { localeHref, type Locale } from "@/i18n/config";

const AnalyticsExample = lazy(() =>
  import("@neumorphism-ui/registry/blocks/analytics-dashboard").then((m) => ({
    default: m.AnalyticsExample,
  })),
);
const Blog = lazy(() =>
  import("@neumorphism-ui/registry/blocks/blog").then((m) => ({ default: m.Blog })),
);
const BlogPost = lazy(() =>
  import("@neumorphism-ui/registry/blocks/blog-post").then((m) => ({ default: m.BlogPost })),
);
const CmsExample = lazy(() =>
  import("@neumorphism-ui/registry/blocks/cms").then((m) => ({ default: m.CmsExample })),
);
const DataManagerExample = lazy(() =>
  import("@neumorphism-ui/registry/blocks/data-manager").then((m) => ({
    default: m.DataManagerExample,
  })),
);
const LinkHubExample = lazy(() =>
  import("@neumorphism-ui/registry/blocks/link-hub").then((m) => ({ default: m.LinkHubExample })),
);
const PortfolioExample = lazy(() =>
  import("@neumorphism-ui/registry/blocks/portfolio").then((m) => ({
    default: m.PortfolioExample,
  })),
);
const SettingsExample = lazy(() =>
  import("@neumorphism-ui/registry/blocks/settings-panel").then((m) => ({
    default: m.SettingsExample,
  })),
);

export type TemplateSlug =
  | "dashboard"
  | "settings"
  | "data-manager"
  | "link-hub"
  | "portfolio"
  | "blog"
  | "blog-post"
  | "cms";

export function TemplatePreview({ slug, locale }: { slug: TemplateSlug; locale: Locale }) {
  let content;

  switch (slug) {
    case "dashboard":
      content = <AnalyticsExample locale={locale} />;
      break;
    case "settings":
      content = <SettingsExample locale={locale} />;
      break;
    case "data-manager":
      content = <DataManagerExample locale={locale} />;
      break;
    case "link-hub":
      content = <LinkHubExample locale={locale} />;
      break;
    case "portfolio":
      content = <PortfolioExample locale={locale} />;
      break;
    case "blog":
      content = (
        <Blog
          posts={demoBlogArticles[locale]}
          locale={locale}
          basePath={localeHref(locale, "/templates/blog")}
        />
      );
      break;
    case "blog-post":
      content = (
        <BlogPost
          post={demoBlogArticles[locale][0]}
          locale={locale}
          backHref={localeHref(locale, "/templates/blog")}
        />
      );
      break;
    case "cms":
      content = <CmsExample locale={locale} />;
      break;
  }

  return (
    <div className="min-w-0 py-4" data-template={slug}>
      <PreviewBoundary key={slug} locale={locale} suspense={false}>
        <PreviewControls>{content}</PreviewControls>
      </PreviewBoundary>
    </div>
  );
}
