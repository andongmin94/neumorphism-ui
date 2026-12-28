"use client";

import * as React from "react";
import { useRouter } from "fumapress/client";
import { localeHref } from "@/i18n/config";
import { useLocale } from "@/i18n/locale-provider";
import { formatMessage } from "@/i18n/messages";
import { getReferenceSearchEntries } from "@/i18n/reference-search-copy";
import type { ComponentDoc } from "./component-docs-data";
import { useHydrated } from "./preview-controls";
import { templateCopy } from "./template-copy";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@neumorphism-ui/registry/ui/dialog";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@neumorphism-ui/registry/ui/command";
import styles from "./docs-search.module.css";

const referenceCopy = {
  ko: {
    search: "검색",
    charts: "차트",
    chartKeywords: "Recharts 매출 전환율 운영 지표 CSV",
    navigate: "탐색",
    retry: "상세 검색을 사용할 수 없습니다. 다시 시도",
  },
  en: {
    search: "Search",
    charts: "Charts",
    chartKeywords: "Recharts revenue conversion operational charts CSV",
    navigate: "Navigate",
    retry: "Detailed search unavailable. Retry",
  },
  ja: {
    search: "検索",
    charts: "チャート",
    chartKeywords: "Recharts 売上 転換率 運用 指標 CSV",
    navigate: "移動",
    retry: "詳細検索を利用できません。再試行",
  },
  zh: {
    search: "搜索",
    charts: "图表",
    chartKeywords: "Recharts 收入 转化率 运营 指标 CSV",
    navigate: "导航",
    retry: "详细搜索不可用。重试",
  },
} as const;

type SearchDetails = Pick<ComponentDoc, "description" | "accessibility"> & {
  props: Pick<ComponentDoc["props"][number], "name" | "description">[];
};

type SearchEntry = {
  href: string;
  key: string;
  title: string;
  summary: string;
  category: string;
  aliases?: string[];
  search?: SearchDetails;
};

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

export function DocsSearch() {
  const router = useRouter();
  const { blocks, componentDocGroups, locale, messages } = useLocale();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState("");
  const ready = useHydrated();
  const selectedResult = React.useRef(false);
  const previousField = React.useRef<HTMLElement | null>(null);
  const [index, setIndex] = React.useState<{
    locale: string;
    items: Record<string, SearchDetails>;
  }>();
  const [failed, setFailed] = React.useState(false);
  const details = index?.locale === locale ? index.items : undefined;

  React.useEffect(() => {
    if (!open || details || failed) return;
    const controller = new AbortController();
    void fetch(`/search/${locale}/components.json`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(response.statusText);
        return response.json();
      })
      .then((items) => setIndex({ locale, items }))
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [open, locale, details, failed]);
  const copy = referenceCopy[locale];
  const templates = templateCopy[locale];
  const entries = React.useMemo<SearchEntry[]>(() => {
    const componentDocs = componentDocGroups.flatMap(({ category, items }) =>
      items.map((item) => ({
        href: localeHref(locale, `/components/${item.slug}`),
        key: item.slug,
        title: item.title,
        summary: item.summary,
        category: category.label,
        search: details?.[item.slug],
      })),
    );
    const referencePages = getReferenceSearchEntries(locale);
    const reference = referencePages.map(({ slug, title, summary }) => ({
      href: localeHref(locale, `/docs/${slug}`),
      key: `docs-${slug}`,
      title,
      summary,
      category: messages.search.gettingStarted,
    }));
    const referenceSections = referencePages.flatMap(({ slug, title: category, sections }) =>
      sections.map(({ id, title }) => ({
        href: `${localeHref(locale, `/docs/${slug}`)}#${id}`,
        key: `docs-${slug}-${id}`,
        title,
        summary: "",
        category,
      })),
    );
    const charts = blocks.flatMap(({ name, title, chartTitle }) =>
      chartTitle
        ? [
            {
              href: `${localeHref(locale, "/charts")}#${name}`,
              key: name,
              title: chartTitle,
              aliases: [title],
              summary: "",
              category: copy.charts,
            },
          ]
        : [],
    );
    const screens = [
      ["dashboard", templates.dashboard, templates.dashboardBody],
      ["settings", templates.settings, templates.settingsBody],
      ["data-manager", templates.records, templates.recordsBody],
      ["link-hub", templates.links, templates.linksBody],
      ["portfolio", templates.portfolio, templates.portfolioBody],
      ["blog", templates.blog, templates.blogBody],
      ["blog-post", templates.blogPost, templates.blogPostBody],
      ["cms", templates.cms, templates.cmsBody],
    ].map(([slug, title, summary]) => ({
      href: localeHref(locale, `/templates/${slug}`),
      key: `template-${slug}`,
      aliases: blocks
        .filter(
          ({ name }) => name === (slug === "dashboard" ? "template-analytics" : `template-${slug}`),
        )
        .flatMap(({ name, title }) => [name, title]),
      title,
      summary,
      category: templates.title,
    }));
    return [
      {
        href: localeHref(locale, "/docs"),
        key: "introduction",
        title: messages.navigation.introduction,
        summary: messages.search.introSummary,
        category: messages.search.gettingStarted,
      },
      {
        href: localeHref(locale, "/docs/installation"),
        key: "installation",
        title: messages.navigation.installation,
        summary: messages.search.installSummary,
        category: messages.search.gettingStarted,
      },
      {
        href: localeHref(locale, "/components"),
        key: "components",
        title: messages.navigation.components,
        summary: messages.search.componentsSummary,
        category: messages.navigation.components,
      },
      {
        href: localeHref(locale, "/customize"),
        key: "theme-studio",
        title: messages.navigation.themeStudio,
        summary: messages.search.themeSummary,
        category: messages.search.customization,
      },
      {
        href: localeHref(locale, "/charts"),
        key: "charts",
        title: copy.charts,
        summary: copy.chartKeywords,
        category: messages.navigation.components,
      },
      {
        href: localeHref(locale, "/templates"),
        key: "templates",
        title: templates.title,
        summary: templates.intro,
        category: templates.title,
      },
      ...reference,
      ...componentDocs,
      ...charts,
      ...screens,
      ...referenceSections,
    ];
  }, [blocks, componentDocGroups, locale, messages, copy, templates, details]);

  const handleOpenChange = React.useCallback((value: boolean) => {
    if (value) {
      selectedResult.current = false;
      setFailed(false);
      const active = document.activeElement;
      previousField.current =
        active instanceof HTMLElement &&
        active.closest('[role="dialog"],[role="alertdialog"],dialog[open]')
          ? active
          : null;
    }
    setOpen(value);
    if (!value) {
      setQuery("");
      setSelected("");
    }
  }, []);

  React.useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      // The directory owns '/'. Respect its document-level preventDefault before
      // this window listener runs; never steal composition or an editable field.
      if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return;
      const target = event.target as HTMLElement | null;
      const typing = Boolean(
        target?.isContentEditable || target?.closest("input, textarea, select"),
      );
      const modifier = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (
        modifier ||
        (!typing && !event.metaKey && !event.ctrlKey && !event.altKey && event.key === "/")
      ) {
        event.preventDefault();
        handleOpenChange(!open);
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [handleOpenChange, open]);

  const normalized = query.trim().toLocaleLowerCase(locale);
  const results = normalized
    ? entries
        .flatMap((entry) => {
          const lower = (value: string) => value.toLocaleLowerCase(locale);
          const names = [entry.title, entry.key, ...(entry.aliases ?? [])].map(lower);
          const nameScore = names.includes(normalized)
            ? 6
            : names.some((value) => value.includes(normalized))
              ? 4
              : 0;
          const matchedProp =
            entry.search?.props.find((prop) =>
              prop.name.split(" / ").some((name) => lower(name) === normalized),
            ) ?? entry.search?.props.find((prop) => lower(prop.name).includes(normalized));
          const propScore = matchedProp
            ? matchedProp.name.split(" / ").some((name) => lower(name) === normalized)
              ? 5
              : 3
            : 0;
          if (matchedProp && propScore > nameScore)
            return [
              {
                score: propScore,
                entry: {
                  ...entry,
                  href: `${entry.href}#api-reference`,
                  title: `${entry.title} · ${matchedProp.name}`,
                },
              },
            ];
          if (nameScore) return [{ score: nameScore, entry }];
          if (entry.search?.props.some((prop) => lower(prop.description).includes(normalized))) {
            return [
              {
                score: 2,
                entry: {
                  ...entry,
                  href: `${entry.href}#api-reference`,
                  title: `${entry.title} · ${messages.common.apiReference}`,
                },
              },
            ];
          }
          if (entry.search?.accessibility.some((value) => lower(value).includes(normalized))) {
            return [
              {
                score: 2,
                entry: {
                  ...entry,
                  href: `${entry.href}#accessibility`,
                  title: `${entry.title} · ${messages.common.accessibility}`,
                },
              },
            ];
          }
          if (entry.search && lower(entry.search.description).includes(normalized)) {
            return [
              {
                score: 2,
                entry: {
                  ...entry,
                  href: `${entry.href}#api-reference`,
                  title: `${entry.title} · ${messages.common.apiReference}`,
                },
              },
            ];
          }
          return [entry.summary, entry.category].some((value) => lower(value).includes(normalized))
            ? [{ score: 1, entry }]
            : [];
        })
        .sort((a, b) => b.score - a.score)
        .map((result) => result.entry)
    : entries.slice(0, 12);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <button
            aria-label={messages.search.trigger}
            className="docs-search-trigger"
            disabled={!ready}
            type="button"
          />
        }
      >
        <span aria-hidden="true">
          <SearchIcon />
        </span>
        <span>{copy.search}</span>
        <kbd>Ctrl K</kbd>
      </DialogTrigger>
      <DialogContent
        className={`docs-search-dialog ${styles.dialog}`}
        showCloseButton={false}
        finalFocus={() => {
          if (!selectedResult.current) return previousField.current ?? true;
          // Focus the persistent main landmark after the dialog releases focus,
          // without moving the router's scroll position for section results.
          queueMicrotask(() =>
            document.getElementById("main-content")?.focus({ preventScroll: true }),
          );
          return false;
        }}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{messages.search.title}</DialogTitle>
          <DialogDescription>{messages.search.description}</DialogDescription>
        </DialogHeader>
        <Command
          className={styles.palette}
          shouldFilter={false}
          value={results.find((result) => result.key === selected)?.key ?? results[0]?.key ?? ""}
          onValueChange={setSelected}
          loop
          onKeyDownCapture={(event) => {
            if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) {
              event.stopPropagation();
              return;
            }
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
              event.preventDefault();
              event.stopPropagation();
              handleOpenChange(false);
            }
          }}
        >
          <div className={styles.inputRow}>
            <SearchIcon />
            <CommandInput
              aria-label={messages.search.label}
              placeholder={messages.search.placeholder}
              value={query}
              onValueChange={(value) => {
                setQuery(value);
                setSelected("");
              }}
              autoFocus
            />
            <DialogClose className={styles.close} aria-label={messages.search.close}>
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="m6 6 12 12M6 18 18 6" />
              </svg>
            </DialogClose>
          </div>
          <p className={styles.resultCount} aria-live="polite">
            {normalized
              ? formatMessage(messages.search.resultCount, { count: results.length })
              : messages.search.quickJump}
          </p>
          {failed && (
            <output className={styles.resultCount}>
              <button
                type="button"
                className="underline"
                onClick={(event) => {
                  event.currentTarget.closest('[role="dialog"]')?.querySelector("input")?.focus();
                  setFailed(false);
                }}
              >
                {copy.retry}
              </button>
            </output>
          )}
          <CommandList className={styles.list}>
            <CommandEmpty>{messages.search.empty}</CommandEmpty>
            {results.map((entry) => (
              <CommandItem
                className={styles.result}
                key={entry.key}
                value={entry.key}
                data-href={entry.href}
                onSelect={() => {
                  selectedResult.current = true;
                  handleOpenChange(false);
                  void router.push(entry.href);
                }}
              >
                <span>
                  <small>{entry.category}</small>
                  <strong>{entry.title}</strong>
                </span>
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 12h16m-6-6 6 6-6 6" />
                </svg>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
        <footer className={styles.footer}>
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> {copy.navigate}
          </span>
          <span>
            <kbd>Enter</kbd> {messages.search.open}
          </span>
          <span>
            <kbd>Esc</kbd> {messages.search.closeAction}
          </span>
        </footer>
      </DialogContent>
    </Dialog>
  );
}
