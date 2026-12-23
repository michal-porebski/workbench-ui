export { shared, light, dark } from "./src/tokens.mjs";

/** Line icons on a 24px grid, as SVG path data. They take the text colour. */
export const icons = {
  home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  file: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  book: "M4 19.5V5a2 2 0 0 1 2-2h14v18H6.5a2.5 2.5 0 0 1 0-5H20",
  layers: "M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5",
  tag: "M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01",
  pen: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  sliders: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
  menu: "M4 6h16M4 12h16M4 18h16",
  upload: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12",
  download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
  "arrow-up": "M12 19V5M5 12l7-7 7 7",
  bookmark: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
  "bookmark-filled": "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
  send: "M22 2 11 13M22 2l-7 20-4-9-9-4z",
  check: "M20 6 9 17l-5-5",
  x: "M18 6 6 18M6 6l12 12",
  plus: "M12 5v14M5 12h14",
  trash: "M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15",
  calendar: "M4 5h16v16H4zM16 3v4M8 3v4M4 11h16",
  "chevron-down": "M6 9l6 6 6-6",
  "chevron-left": "M15 6l-6 6 6 6",
  "chevron-right": "M9 6l6 6-6 6",
};

/** The icons whose shape is filled with the text colour. All others are outlines. */
export const filledIcons = ["bookmark-filled"];

/**
 * One icon as an SVG string, for HTML templates. In JSX, draw the same thing
 * from `icons[name]`, with fill="currentColor" for the names in
 * `filledIcons`. The icon is decorative: label its button or link.
 */
export function icon(name, size = 14) {
  const d = icons[name];
  if (!d) throw new Error(`workbench-ui: no icon named "${name}"`);
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filledIcons.includes(name) ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
}

const RANGES = {
  latin: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
  "latin-ext": "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
};
const FAMILIES = [
  ["Atkinson Hyperlegible Next Variable", "atkinson-hyperlegible-next", "200 800"],
  ["Atkinson Hyperlegible Mono Variable", "atkinson-hyperlegible-mono", "200 800"],
];

/** The font files in fonts/, for an app that serves them itself. */
export const fontFiles = FAMILIES.flatMap(([, file]) => Object.keys(RANGES).map((subset) => `${file}-${subset}-wght-normal.woff2`));

/**
 * The @font-face rules, with the font files under `baseUrl`. For an app that
 * serves the files in fonts/ from its own route; an app with a bundler imports
 * "workbench-ui/fonts.css" instead.
 */
export function fontFaces(baseUrl) {
  const base = baseUrl.replace(/\/$/, "");
  return FAMILIES.flatMap(([family, file, weight]) =>
    Object.entries(RANGES).map(
      ([subset, range]) =>
        `@font-face{font-family:"${family}";font-style:normal;font-display:swap;font-weight:${weight};src:url(${base}/${file}-${subset}-wght-normal.woff2) format("woff2-variations");unicode-range:${range}}`,
    ),
  ).join("\n");
}
