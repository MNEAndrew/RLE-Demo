/**
 * Programmatic mirror of CSS design tokens in globals.css.
 * Prefer CSS variables / Tailwind theme tokens in components;
 * use this map for docs, charts, or non-CSS contexts.
 */
export const colors = {
  rleCyan: "#00B6CC",
  rleCyanDark: "#006F7C",
  rleCyanBright: "#20B9B2",
  rleGreen: "#59BE84",
  rleGreenSoft: "#61CE70",
  carbon950: "#070808",
  carbon900: "#0C0D0E",
  carbon800: "#141516",
  carbon700: "#1C1E21",
  carbon600: "#27292D",
  offwhite50: "#F8F8F6",
  offwhite100: "#F2F2EF",
  offwhite200: "#E8E8E3",
  white: "#FFFFFF",
  ink950: "#0C0D0E",
  ink800: "#1F2124",
  ink600: "#5A5E66",
  ink500: "#6F747C",
  ink400: "#8B9098",
  ink300: "#B4B8BF",
  ink200: "#D6D8DC",
} as const;

export const fonts = {
  display: "Archivo",
  body: "Instrument Sans",
} as const;

export const layout = {
  containerMax: "72rem",
  containerWide: "84rem",
  headerHeight: "4.5rem",
  radius: 0,
} as const;
