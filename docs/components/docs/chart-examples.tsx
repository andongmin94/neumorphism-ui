"use client";
import { lazy } from "react";
import type { Locale } from "@/i18n/config";
import { PreviewControls } from "./preview-controls";
import { PreviewBoundary } from "./preview-boundary";

const Workbench = lazy(() =>
  import("./chart-workbench").then((m) => ({ default: m.ChartWorkbench })),
);
const Gallery = lazy(() =>
  import("./operational-chart-gallery").then((m) => ({ default: m.OperationalChartGallery })),
);

export function ChartExamples({
  locale,
  operational = false,
}: {
  locale: Locale;
  operational?: boolean;
}) {
  const Examples = operational ? Gallery : Workbench;
  return (
    <PreviewBoundary locale={locale} suspense={false}>
      <PreviewControls>
        <Examples locale={locale} />
      </PreviewControls>
    </PreviewBoundary>
  );
}
