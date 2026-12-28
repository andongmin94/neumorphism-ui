"use client";
import * as React from "react";
import {
  workflowSlugs,
  expandedSlugs,
  type WorkflowSlug,
  type ExpandedSlug,
} from "./component-preview-slugs";
import { PreviewBoundary } from "./preview-boundary";

import type { Locale } from "@/i18n/config";
import type { ComponentPreviewMessages } from "@/i18n/component-preview-messages";
import { Button } from "@neumorphism-ui/registry/ui/button";

const ChartPreview = React.lazy(() =>
  import("./chart-preview").then((module) => ({ default: module.ChartPreview })),
);
const NavigationPreview = React.lazy(() =>
  import("./navigation-preview").then((module) => ({ default: module.NavigationPreview })),
);
const WorkflowComponentPreview = React.lazy(() =>
  import("./workflow-component-preview").then((module) => ({
    default: module.WorkflowComponentPreview,
  })),
);
const ExpandedComponentPreview = React.lazy(() =>
  import("./expanded-component-preview").then((module) => ({
    default: module.ExpandedComponentPreview,
  })),
);

const ComponentDetailPreview = React.lazy(() =>
  import("./component-detail-preview").then((module) => ({
    default: module.ComponentDetailPreview,
  })),
);

type ComponentPreviewProps = {
  copy: ComponentPreviewMessages;
  locale: Locale;
  slug: string;
};

export function ComponentPreview({ copy, locale, slug }: ComponentPreviewProps) {
  let deferredPreview: React.ReactNode;
  switch (slug) {
    case "button":
      return (
        <div className="component-preview-stack">
          <div className="component-preview-row component-preview-row-wrap">
            <Button>Default</Button>
            <Button variant="primary">Primary</Button>
            <Button variant="soft">Soft</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">{copy.button.delete}</Button>
          </div>
          <div className="component-preview-row component-preview-row-wrap">
            <Button size="sm">{copy.button.small}</Button>
            <Button>Default</Button>
            <Button size="lg">{copy.button.large}</Button>
            <Button size="icon" aria-label={copy.button.addItem}>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5v14" />
              </svg>
            </Button>
            <Button disabled>{copy.button.disabled}</Button>
          </div>
        </div>
      );

    case "chart":
      deferredPreview = <ChartPreview locale={locale} />;
      break;
    case "navigation-menu":
    case "menubar":
      deferredPreview = <NavigationPreview slug={slug} locale={locale} />;
      break;
    default:
      if (workflowSlugs.includes(slug as WorkflowSlug))
        deferredPreview = <WorkflowComponentPreview slug={slug as WorkflowSlug} locale={locale} />;
      else if (expandedSlugs.includes(slug as ExpandedSlug))
        deferredPreview = <ExpandedComponentPreview slug={slug as ExpandedSlug} locale={locale} />;
      else deferredPreview = <ComponentDetailPreview copy={copy} locale={locale} slug={slug} />;
  }

  // The chart data table needs to be present in the initial document.
  return (
    <PreviewBoundary key={slug} locale={locale} suspense={slug !== "chart"}>
      {deferredPreview}
    </PreviewBoundary>
  );
}
