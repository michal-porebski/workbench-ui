// The design tokens. `npm run build` turns each key into a custom property
// named --<key> in dist/tokens.css.
//
// Names without a prefix are the ones shadcn/ui uses, so its components pick
// up this theme unchanged. Names that start with `wb-` are what shadcn has no
// name for.

/** Values that are the same in both themes. */
export const shared = {
  // One family. The mono cut is for identifiers a person copies or compares
  // (numbers on a document, codes, keys), not for labels or dates.
  "font-sans": '"Atkinson Hyperlegible Next Variable", "Atkinson Hyperlegible Next", system-ui, -apple-system, "Segoe UI", sans-serif',
  "font-mono": '"Atkinson Hyperlegible Mono Variable", "Atkinson Hyperlegible Mono", ui-monospace, "SF Mono", Menlo, monospace',
  // Every corner is a multiple of this: marks 0.4, tiles 0.6, controls 0.8, cards 1, floating panels 1.6.
  radius: "10px",
  // Focus rings take the app's brand colour.
  ring: "var(--wb-brand)",
  "sidebar-ring": "var(--wb-brand)",
  // A 5:4 scale around the 13px body.
  "wb-text-xs": "11px",
  "wb-text-sm": "12px",
  "wb-text-md": "13px",
  "wb-text-lg": "16px",
  "wb-text-xl": "20px",
  "wb-space-1": "4px",
  "wb-space-2": "8px",
  "wb-space-3": "12px",
  "wb-space-4": "16px",
  "wb-space-5": "24px",
  "wb-control-h": "30px",
  "wb-sidebar-w": "216px",
};

const theme = (c) => ({
  background: c.paper,
  foreground: c.ink,
  card: c.surface,
  "card-foreground": c.ink,
  popover: c.surface,
  "popover-foreground": c.ink,
  // The main action is ink on paper. The brand colour is not a button colour.
  primary: c.ink,
  "primary-foreground": c.surface,
  secondary: c.raised,
  "secondary-foreground": c.ink,
  muted: c.raised,
  "muted-foreground": c.quiet,
  accent: c.raised,
  "accent-foreground": c.ink,
  destructive: c.bad,
  border: c.line,
  input: c.line,
  sidebar: c.sidebar,
  "sidebar-foreground": c.ink,
  "sidebar-primary": c.ink,
  "sidebar-primary-foreground": c.surface,
  "sidebar-accent": c.raised,
  "sidebar-accent-foreground": c.ink,
  "sidebar-border": c.line,
  "wb-destructive-surface": c.badSurface,
  "wb-warning": c.warn,
  "wb-warning-surface": c.warnSurface,
  "wb-success": c.ok,
  "wb-shadow": c.shadow,
  // An app sets --wb-brand-light and --wb-brand-dark once. Without them the brand is ink.
  "wb-brand": `var(--wb-brand-${c.name}, ${c.ink})`,
});

// The neutrals lean slightly green, after ledger paper and the ink used on it.
export const light = theme({
  name: "light",
  paper: "#f3f5f1",
  sidebar: "#e9ede6",
  surface: "#fbfcfa",
  raised: "#e5e9e2",
  line: "#d3d9cf",
  ink: "#16201b",
  quiet: "#5c6860",
  warn: "#8a4b00",
  warnSurface: "#f6e8cd",
  bad: "#ab2318",
  badSurface: "#f7dfda",
  ok: "#1c6a43",
  shadow: "0 1px 0 rgba(22, 32, 27, 0.04), 0 8px 24px rgba(22, 32, 27, 0.1)",
});

export const dark = theme({
  name: "dark",
  paper: "#111614",
  sidebar: "#0c110f",
  surface: "#171d1a",
  raised: "#212925",
  line: "#2d3732",
  ink: "#e6ebe6",
  quiet: "#8d998f",
  warn: "#eaa95a",
  warnSurface: "#33270f",
  bad: "#f0908a",
  badSurface: "#3b1d1a",
  ok: "#7fc79a",
  shadow: "0 1px 0 rgba(0, 0, 0, 0.3), 0 8px 24px rgba(0, 0, 0, 0.4)",
});
