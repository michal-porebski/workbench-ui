/** Token values that are the same in both themes, keyed by custom property name without the leading `--`. */
export const shared: Record<string, string>;
/** Light theme values, keyed the same way. */
export const light: Record<string, string>;
/** Dark theme values, keyed the same way. */
export const dark: Record<string, string>;

export type IconName =
  | "home" | "file" | "users" | "user" | "lock" | "book" | "layers" | "tag" | "pen" | "search"
  | "sliders" | "menu" | "upload" | "download" | "arrow-up" | "bookmark" | "bookmark-filled" | "send" | "check"
  | "x" | "plus" | "trash" | "calendar" | "chevron-down" | "chevron-left" | "chevron-right";

/** Line icons on a 24px grid, as SVG path data. */
export const icons: Record<IconName, string>;
/** The icons whose shape is filled with the text colour: draw them with fill="currentColor", all others with fill="none". */
export const filledIcons: IconName[];
/** One icon as an SVG string, for HTML templates. */
export function icon(name: IconName, size?: number): string;

/** The font files in fonts/. */
export const fontFiles: string[];
/** The @font-face rules, with the font files under `baseUrl`. */
export function fontFaces(baseUrl: string): string;
