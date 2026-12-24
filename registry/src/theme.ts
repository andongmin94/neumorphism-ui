export const THEME_STORAGE_KEY = "neumorphism-ui-style-v2";

export const themePresetIds = ["air", "lavender", "sage", "clay", "graphite"] as const;

export const themeDepthIds = ["subtle", "balanced", "deep"] as const;
export const themeLightDirections = [
  "top-left",
  "top-right",
  "bottom-left",
  "bottom-right",
] as const;
export const themeControlShapes = ["rounded", "soft", "pill"] as const;
export const themeMotionValues = [120, 180, 260] as const;

export type ThemePresetId = (typeof themePresetIds)[number];
export type ThemeDepth = (typeof themeDepthIds)[number];
export type ThemeLightDirection = (typeof themeLightDirections)[number];
export type ThemeControlShape = (typeof themeControlShapes)[number];
export type ThemeMotion = (typeof themeMotionValues)[number];
export type ThemeMode = "light" | "dark";

type ThemeModeTokens = {
  background: string;
  surface: string;
  surfaceSoft: string;
  surfaceLow: string;
  popover: string;
  secondary: string;
  foreground: string;
  mutedForeground: string;
  primary: string;
  primaryForeground: string;
  accentInk?: string;
  destructive: string;
  border: string;
  input: string;
  edge: string;
  shadowDark: string;
  shadowLight: string;
};

export type ThemePreset = {
  id: ThemePresetId;
  name: string;
  description: string;
  registryName: string;
  defaults: Pick<
    ThemeSettings,
    "depth" | "lightDirection" | "surfaceRadius" | "controlShape" | "motion"
  >;
  light: ThemeModeTokens;
  dark: ThemeModeTokens;
};

export type ThemeSettings = {
  schemaVersion: 2;
  presetId: ThemePresetId;
  accent: string | null;
  depth: ThemeDepth;
  lightDirection: ThemeLightDirection;
  surfaceRadius: number;
  controlShape: ThemeControlShape;
  motion: ThemeMotion;
};

export const themePresets: readonly ThemePreset[] = [
  {
    id: "air",
    name: "Air",
    description: "차가운 회청색 · 선명한 블루",
    registryName: "style-air",
    defaults: {
      depth: "balanced",
      lightDirection: "top-left",
      surfaceRadius: 12,
      controlShape: "soft",
      motion: 180,
    },
    light: {
      background: "#ebecf0",
      surface: "#ebecf0",
      surfaceSoft: "#f2f3f5",
      surfaceLow: "#dfe1e7",
      popover: "#ebecf0",
      secondary: "#e5e7ed",
      foreground: "#25264b",
      mutedForeground: "#586079",
      primary: "#0768da",
      primaryForeground: "#ffffff",
      destructive: "#b92e43",
      border: "rgb(83 99 123 / 0.18)",
      input: "rgb(83 99 123 / 0.16)",
      edge: "rgb(255 255 255 / 0.72)",
      shadowDark: "rgb(66 72 94 / 0.22)",
      shadowLight: "rgb(255 255 255 / 0.94)",
    },
    dark: {
      background: "#242731",
      surface: "#242731",
      surfaceSoft: "#2b2f3c",
      surfaceLow: "#1c1f28",
      popover: "#292d39",
      secondary: "#2a2e3a",
      foreground: "#e9f0fa",
      mutedForeground: "#aab4c8",
      primary: "#237bff",
      primaryForeground: "#07111f",
      accentInk: "#68a8ff",
      destructive: "#ff7685",
      border: "rgb(255 255 255 / 0.10)",
      input: "rgb(255 255 255 / 0.12)",
      edge: "rgb(255 255 255 / 0.07)",
      shadowDark: "rgb(0 0 0 / 0.34)",
      shadowLight: "rgb(255 255 255 / 0.065)",
    },
  },
  {
    id: "lavender",
    name: "Lavender",
    description: "보랏빛 회색 · 낮은 대비",
    registryName: "style-lavender",
    defaults: {
      depth: "subtle",
      lightDirection: "top-left",
      surfaceRadius: 26,
      controlShape: "pill",
      motion: 260,
    },
    light: {
      background: "#ebe9f4",
      surface: "#ebe9f4",
      surfaceSoft: "#f6f3fb",
      surfaceLow: "#ddd9e9",
      popover: "#f2eff8",
      secondary: "#e0ddea",
      foreground: "#252036",
      mutedForeground: "#625970",
      primary: "#7557df",
      primaryForeground: "#ffffff",
      destructive: "#cf5368",
      border: "rgb(111 102 128 / 0.22)",
      input: "rgb(111 102 128 / 0.18)",
      edge: "rgb(255 255 255 / 0.72)",
      shadowDark: "rgb(45 32 76 / 0.16)",
      shadowLight: "rgb(255 255 255 / 0.96)",
    },
    dark: {
      background: "#171520",
      surface: "#1e1a2a",
      surfaceSoft: "#292339",
      surfaceLow: "#131119",
      popover: "#1e1a2a",
      secondary: "#282237",
      foreground: "#f1edff",
      mutedForeground: "#aaa0bd",
      primary: "#a98cff",
      primaryForeground: "#171022",
      destructive: "#ff7891",
      border: "rgb(255 255 255 / 0.10)",
      input: "rgb(255 255 255 / 0.12)",
      edge: "rgb(255 255 255 / 0.08)",
      shadowDark: "rgb(0 0 0 / 0.44)",
      shadowLight: "rgb(255 255 255 / 0.045)",
    },
  },
  {
    id: "sage",
    name: "Sage",
    description: "차분한 세이지 · 자연스러운 대비",
    registryName: "style-sage",
    defaults: {
      depth: "subtle",
      lightDirection: "top-right",
      surfaceRadius: 18,
      controlShape: "soft",
      motion: 180,
    },
    light: {
      background: "#e7eee9",
      surface: "#e7eee9",
      surfaceSoft: "#f2f7f3",
      surfaceLow: "#d8e3db",
      popover: "#eef5f0",
      secondary: "#dbe6de",
      foreground: "#1a2b24",
      mutedForeground: "#50665b",
      primary: "#23856b",
      primaryForeground: "#ffffff",
      destructive: "#cf5962",
      border: "rgb(95 116 106 / 0.22)",
      input: "rgb(95 116 106 / 0.18)",
      edge: "rgb(255 255 255 / 0.72)",
      shadowDark: "rgb(26 56 43 / 0.15)",
      shadowLight: "rgb(255 255 255 / 0.94)",
    },
    dark: {
      background: "#121b17",
      surface: "#19251f",
      surfaceSoft: "#223129",
      surfaceLow: "#101713",
      popover: "#19251f",
      secondary: "#213028",
      foreground: "#e9f5ee",
      mutedForeground: "#91aa9d",
      primary: "#62c8a7",
      primaryForeground: "#071710",
      destructive: "#ff7b82",
      border: "rgb(255 255 255 / 0.10)",
      input: "rgb(255 255 255 / 0.12)",
      edge: "rgb(255 255 255 / 0.075)",
      shadowDark: "rgb(0 0 0 / 0.44)",
      shadowLight: "rgb(255 255 255 / 0.04)",
    },
  },
  {
    id: "clay",
    name: "Clay",
    description: "따뜻한 베이지 · 코랄",
    registryName: "style-clay",
    defaults: {
      depth: "balanced",
      lightDirection: "top-left",
      surfaceRadius: 14,
      controlShape: "rounded",
      motion: 180,
    },
    light: {
      background: "#efe8df",
      surface: "#efe8df",
      surfaceSoft: "#faf4ec",
      surfaceLow: "#e2d7cb",
      popover: "#f6efe7",
      secondary: "#e5dbd0",
      foreground: "#35271f",
      mutedForeground: "#6a584d",
      primary: "#d46b4c",
      primaryForeground: "#2b140d",
      destructive: "#c84851",
      border: "rgb(128 110 98 / 0.22)",
      input: "rgb(128 110 98 / 0.18)",
      edge: "rgb(255 255 255 / 0.68)",
      shadowDark: "rgb(76 50 33 / 0.16)",
      shadowLight: "rgb(255 255 255 / 0.90)",
    },
    dark: {
      background: "#211814",
      surface: "#2a1f19",
      surfaceSoft: "#382920",
      surfaceLow: "#18120f",
      popover: "#2a1f19",
      secondary: "#37281f",
      foreground: "#f8eee6",
      mutedForeground: "#b8a093",
      primary: "#f08b6b",
      primaryForeground: "#21110b",
      destructive: "#ff7378",
      border: "rgb(255 255 255 / 0.10)",
      input: "rgb(255 255 255 / 0.12)",
      edge: "rgb(255 255 255 / 0.075)",
      shadowDark: "rgb(0 0 0 / 0.46)",
      shadowLight: "rgb(255 255 255 / 0.04)",
    },
  },
  {
    id: "graphite",
    name: "Graphite",
    description: "중성 회색 · 높은 대비",
    registryName: "style-graphite",
    defaults: {
      depth: "deep",
      lightDirection: "top-left",
      surfaceRadius: 8,
      controlShape: "rounded",
      motion: 120,
    },
    light: {
      background: "#e6e8eb",
      surface: "#e6e8eb",
      surfaceSoft: "#f1f3f5",
      surfaceLow: "#d5d9de",
      popover: "#edf0f2",
      secondary: "#d9dde1",
      foreground: "#1d232b",
      mutedForeground: "#55606b",
      primary: "#3f536f",
      primaryForeground: "#ffffff",
      destructive: "#c8545f",
      border: "rgb(98 107 118 / 0.22)",
      input: "rgb(98 107 118 / 0.18)",
      edge: "rgb(255 255 255 / 0.70)",
      shadowDark: "rgb(31 39 50 / 0.17)",
      shadowLight: "rgb(255 255 255 / 0.94)",
    },
    dark: {
      background: "#111419",
      surface: "#181c22",
      surfaceSoft: "#222831",
      surfaceLow: "#0d1014",
      popover: "#181c22",
      secondary: "#20262e",
      foreground: "#edf1f6",
      mutedForeground: "#929ca9",
      primary: "#b2c2d8",
      primaryForeground: "#11161d",
      destructive: "#ff7885",
      border: "rgb(255 255 255 / 0.10)",
      input: "rgb(255 255 255 / 0.12)",
      edge: "rgb(255 255 255 / 0.08)",
      shadowDark: "rgb(0 0 0 / 0.48)",
      shadowLight: "rgb(255 255 255 / 0.045)",
    },
  },
] as const;

export const defaultThemeSettings: ThemeSettings = {
  schemaVersion: 2,
  presetId: "air",
  accent: null,
  depth: "balanced",
  lightDirection: "top-left",
  surfaceRadius: 12,
  controlShape: "soft",
  motion: 180,
};

const depthProfiles: Record<
  ThemeDepth,
  { offset: number; blur: number; smallOffset: number; smallBlur: number }
> = {
  subtle: { offset: 3, blur: 8, smallOffset: 2, smallBlur: 5 },
  balanced: { offset: 6, blur: 14, smallOffset: 3, smallBlur: 7 },
  deep: { offset: 8, blur: 18, smallOffset: 4, smallBlur: 9 },
};

const directionVectors: Record<ThemeLightDirection, [number, number]> = {
  "top-left": [1, 1],
  "top-right": [-1, 1],
  "bottom-left": [1, -1],
  "bottom-right": [-1, -1],
};

function isOneOf<T extends string>(value: unknown, values: readonly T[]): value is T {
  return typeof value === "string" && values.includes(value as T);
}

function isHexColor(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
}

function readableForeground(hex: string) {
  function relativeLuminance(color: string) {
    const channels = [1, 3, 5].map((offset) => {
      const value = Number.parseInt(color.slice(offset, offset + 2), 16) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });

    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  }

  const background = relativeLuminance(hex);
  const light = relativeLuminance("#ffffff");
  const dark = relativeLuminance("#111827");
  const lightContrast = (light + 0.05) / (background + 0.05);
  const darkContrast = (background + 0.05) / (dark + 0.05);

  if (lightContrast >= 4.5 && lightContrast >= darkContrast) return "#ffffff";
  return darkContrast >= 4.5 ? "#111827" : "#000000";
}

export function getThemePreset(id: ThemePresetId) {
  const preset = themePresets.find((preset) => preset.id === id);
  if (!preset) throw new RangeError(`Unknown theme preset: ${id}`);
  return preset;
}

export function parseThemeSettings(value: string | null): ThemeSettings | null {
  if (!value) return null;

  try {
    const parsed = JSON.parse(value) as Partial<ThemeSettings>;
    if (
      parsed.schemaVersion !== 2 ||
      !isOneOf(parsed.presetId, themePresetIds) ||
      !(parsed.accent === null || isHexColor(parsed.accent)) ||
      !isOneOf(parsed.depth, themeDepthIds) ||
      !isOneOf(parsed.lightDirection, themeLightDirections) ||
      !isOneOf(parsed.controlShape, themeControlShapes) ||
      !themeMotionValues.includes(parsed.motion as ThemeMotion) ||
      typeof parsed.surfaceRadius !== "number" ||
      !Number.isFinite(parsed.surfaceRadius) ||
      parsed.surfaceRadius < 8 ||
      parsed.surfaceRadius > 32
    ) {
      return null;
    }

    return parsed as ThemeSettings;
  } catch {
    return null;
  }
}

/** The accent belongs on the face, not necessarily across the whole face. */
function readableAccent(accent: string, surface: string, foreground: string, minimum = 4.5) {
  const channels = (hex: string) =>
    [1, 3, 5].map((offset) => parseInt(hex.slice(offset, offset + 2), 16));
  const luminance = (rgb: number[]) =>
    rgb
      .map((value) => {
        const channel = value / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      })
      .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index]!, 0);
  const a = channels(accent),
    f = channels(foreground),
    b = luminance(channels(surface));
  for (let step = 0; step <= 20; step++) {
    const rgb = a.map((value, index) => Math.round(value + ((f[index]! - value) * step) / 20));
    const l = luminance(rgb);
    if ((Math.max(l, b) + 0.05) / (Math.min(l, b) + 0.05) >= minimum) {
      return "#" + rgb.map((value) => value.toString(16).padStart(2, "0")).join("");
    }
  }
  return foreground;
}

function shadowValue(
  x: number,
  y: number,
  offset: number,
  blur: number,
  dark: string,
  light: string,
  inset = false,
) {
  const prefix = inset ? "inset " : "";
  return `${prefix}${x * offset}px ${y * offset}px ${blur}px ${dark}, ${prefix}${-x * offset}px ${-y * offset}px ${blur}px ${light}`;
}

export function buildThemeVariables(
  settings: ThemeSettings,
  mode: ThemeMode,
): Record<string, string> {
  const preset = getThemePreset(settings.presetId);
  const tokens = preset[mode];
  const primary = settings.accent ?? tokens.primary;
  const primaryForeground = settings.accent
    ? readableForeground(settings.accent)
    : tokens.primaryForeground;
  // Badges and pressed controls also use this ink on a tinted surface.
  const accentInk =
    !settings.accent && tokens.accentInk
      ? tokens.accentInk
      : readableAccent(primary, tokens.surface, tokens.foreground, 5.5);
  const profile = depthProfiles[settings.depth];
  const [x, y] = directionVectors[settings.lightDirection];
  const insetOffset = Math.max(2, Math.round(profile.smallOffset * 0.7));
  const insetBlur = Math.max(5, Math.ceil(profile.smallBlur * 0.9));
  const controlRadius =
    settings.controlShape === "pill" ? "999px" : settings.controlShape === "soft" ? "8px" : "6px";
  // Light mode: less chalky highlights on controls and plates.
  // Retain dark-mode geometry and inset shadows.
  const raisedSmallOffset =
    mode === "light" ? Math.max(1, profile.smallOffset - 1) : profile.smallOffset;
  const raisedDark =
    mode === "light"
      ? `color-mix(in srgb, ${tokens.shadowDark} 92%, transparent)`
      : tokens.shadowDark;
  const raisedLargeLight = `color-mix(in srgb, ${tokens.shadowLight} ${mode === "light" ? 74 : 94}%, transparent)`;
  const raisedSmallLight = `color-mix(in srgb, ${tokens.shadowLight} ${mode === "light" ? 64 : 84}%, transparent)`;
  const raisedPlateLight = `color-mix(in srgb, ${tokens.shadowLight} ${mode === "light" ? 68 : 84}%, transparent)`;
  // A crisp directional rim defines the lit edge without increasing diffuse glow.
  // Dark surfaces need a quieter foreground glint in place of a full outline.
  const litRim = `${-x}px ${-y}px 0px 0px ${
    mode === "light"
      ? `color-mix(in srgb, ${tokens.shadowLight} 82%, transparent)`
      : `color-mix(in srgb, ${tokens.foreground} 10%, transparent)`
  }, `;
  const plateShadow = `${x}px ${y * 2}px 3px -1px ${raisedDark}, ${litRim}${x * (profile.smallOffset + 1)}px ${y * (profile.smallOffset + 1)}px ${profile.smallBlur + 3}px -2px ${raisedDark}, ${-x * profile.smallOffset}px ${-y * profile.smallOffset}px ${profile.smallBlur}px -1px ${raisedPlateLight}`;
  const insetLight = `color-mix(in srgb, ${tokens.shadowLight} 86%, transparent)`;
  const primaryShadow = `${x * raisedSmallOffset}px ${y * (raisedSmallOffset + 1)}px ${profile.smallBlur + 1}px ${raisedDark}, ${-x * raisedSmallOffset}px ${-y * raisedSmallOffset}px ${profile.smallBlur}px ${raisedSmallLight}, inset ${x}px ${y}px 2px color-mix(in srgb, ${primary} 94%, white)`;
  const primaryInsetShadow = shadowValue(
    x,
    y,
    2,
    5,
    `color-mix(in srgb, ${primary} 68%, black)`,
    `color-mix(in srgb, ${primary} 78%, white)`,
    true,
  );

  return {
    "--neu-font-sans": '"Pretendard Variable", Pretendard, sans-serif',
    "--neu-font-mono": "Consolas, monospace",
    "--background": tokens.background,
    "--foreground": tokens.foreground,
    "--card": tokens.surface,
    "--card-foreground": tokens.foreground,
    "--popover": tokens.popover,
    "--popover-foreground": tokens.foreground,
    "--primary": primary,
    "--primary-foreground": primaryForeground,
    "--secondary": tokens.secondary,
    "--secondary-foreground": tokens.foreground,
    "--muted": tokens.surfaceLow,
    "--muted-foreground": tokens.mutedForeground,
    "--neu-select-arrow": `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${tokens.mutedForeground}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`)}")`,
    "--accent": tokens.surfaceSoft,
    "--accent-foreground": readableAccent(
      !settings.accent && tokens.accentInk ? tokens.accentInk : primary,
      tokens.surfaceSoft,
      tokens.foreground,
    ),
    "--destructive": tokens.destructive,
    "--destructive-foreground": readableForeground(tokens.destructive),
    "--success": readableAccent(
      mode === "light" ? "#0a9b78" : "#40d6ad",
      tokens.surface,
      tokens.foreground,
      5.5,
    ),
    "--border": tokens.border,
    "--input": tokens.input,
    "--ring": accentInk,
    "--radius": `${settings.surfaceRadius}px`,
    "--neu-surface": tokens.surface,
    "--neu-surface-soft": tokens.surfaceSoft,
    "--neu-surface-low": tokens.surfaceLow,
    "--neu-edge":
      mode === "light" ? "transparent" : `color-mix(in srgb, ${tokens.foreground} 4%, transparent)`,
    "--neu-shadow-dark": tokens.shadowDark,
    "--neu-shadow-light": tokens.shadowLight,
    "--neu-shadow-raised":
      litRim + shadowValue(x, y, profile.offset, profile.blur, raisedDark, raisedLargeLight),
    "--neu-shadow-raised-sm":
      litRim +
      shadowValue(x, y, raisedSmallOffset, profile.smallBlur, raisedDark, raisedSmallLight),
    "--neu-shadow-inset": shadowValue(
      x,
      y,
      insetOffset,
      insetBlur,
      tokens.shadowDark,
      insetLight,
      true,
    ),
    "--neu-shadow-inset-sm": shadowValue(x, y, 1, 3, tokens.shadowDark, tokens.shadowLight, true),
    "--neu-shadow-plate": plateShadow,
    "--neu-shadow-primary": primaryShadow,
    "--neu-shadow-primary-hover":
      shadowValue(
        x,
        y,
        raisedSmallOffset + 1,
        profile.smallBlur + 3,
        raisedDark,
        raisedSmallLight,
      ) + `, inset ${x}px ${y}px 2px color-mix(in srgb, ${primary} 94%, white)`,
    "--neu-fill-inset": `linear-gradient(${x === y ? (x > 0 ? 135 : 315) : x > 0 ? 45 : 225}deg, color-mix(in srgb, ${tokens.surfaceLow} 35%, ${tokens.surface}), color-mix(in srgb, ${tokens.surfaceSoft} 30%, ${tokens.surface}))`,
    "--neu-shadow-primary-inset": primaryInsetShadow,
    "--neu-shadow-destructive-inset": shadowValue(
      x,
      y,
      2,
      5,
      `color-mix(in srgb, ${tokens.destructive} 68%, black)`,
      `color-mix(in srgb, ${tokens.destructive} 78%, white)`,
      true,
    ),
    "--neu-overlay": mode === "light" ? "rgb(15 23 42 / 0.28)" : "rgb(0 0 0 / 0.55)",
    "--neu-radius-control": controlRadius,
    "--neu-radius-small": "4px",
    "--neu-accent-ink": accentInk,
    "--neu-radius-surface": `${settings.surfaceRadius}px`,
    "--neu-radius-overlay": `${settings.surfaceRadius}px`,
    "--neu-duration": `${settings.motion}ms`,
    "--neu-fill-raised": `linear-gradient(${x === y ? (x > 0 ? 135 : 315) : x > 0 ? 45 : 225}deg, color-mix(in srgb, ${tokens.surfaceSoft} 12%, ${tokens.surface}), ${tokens.surface})`,
    "--neu-fill-primary":
      primaryForeground === "#ffffff"
        ? `linear-gradient(${x === y ? (x > 0 ? 135 : 315) : x > 0 ? 45 : 225}deg, ${primary}, color-mix(in srgb, ${primary} 94%, black))`
        : `linear-gradient(${x === y ? (x > 0 ? 135 : 315) : x > 0 ? 45 : 225}deg, color-mix(in srgb, ${primary} 94%, white), ${primary})`,
    "--neu-selected": `color-mix(in srgb, ${primary} 8%, ${tokens.surface})`,
    "--neu-selected-border": `color-mix(in srgb, ${primary} 44%, ${tokens.border})`,
    "--neu-error-text":
      mode === "light"
        ? `color-mix(in srgb, ${tokens.destructive} 76%, ${tokens.foreground})`
        : tokens.destructive,
    "--neu-shadow-hover":
      litRim +
      shadowValue(x, y, raisedSmallOffset + 1, profile.smallBlur + 3, raisedDark, raisedSmallLight),
    "--neu-shadow-floating": `0 16px 40px ${tokens.shadowDark}, 0 3px 8px ${tokens.shadowDark}, inset ${x}px ${y}px 0 color-mix(in srgb, ${tokens.edge} 45%, transparent)`,
  };
}

function formatVariables(variables: Record<string, string>) {
  return Object.entries(variables)
    .map(([property, value]) => `  ${property}: ${value};`)
    .join("\n");
}

export function buildThemeCss(settings: ThemeSettings) {
  const preset = getThemePreset(settings.presetId);
  const label = `${preset.name} · ${settings.depth} · ${settings.lightDirection}`;

  return `/* Neumorphism UI theme — ${label} */
:root {
${formatVariables(buildThemeVariables(settings, "light"))}
}

.dark {
${formatVariables(buildThemeVariables(settings, "dark"))}
}`;
}
