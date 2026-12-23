# Design rules

The stylesheets say how things look. This file says when to use them. Read it before building or changing a screen in an app that uses workbench-ui.

## What is here and what is not

workbench-ui holds the main direction only: the colours, the typeface, the basic controls and an optional page layout. It knows nothing about any one app.

Everything specific to an app lives in that app, in its own stylesheet on top of this one. `examples/` shows two such layers.

## How an app extends it

- **Set the brand colour once.** `:root { --wb-brand-light: …; --wb-brand-dark: …; }`. Without it the brand is ink.
- **Add components under the app's own prefix** (`doc-`, `lib-`), never `wb-`, so it is clear where a class comes from.
- **Build them only from tokens.** No colour values, font names or radius values in an app. If a token is missing, add it here first.
- **Do not restyle `wb-` classes in an app.** If a core component is wrong for every app, change it here. If it is wrong for one app, that app needs its own component.
- **Move something into the core** only when a second app needs the same thing.

## Colour

- The neutrals lean slightly green. The main action is ink on paper (`--primary`), never the brand colour.
- The brand colour marks what is the app's own: the monogram, progress, focus rings, links in running text.
- `--wb-warning` means a person should look at something. `--destructive` means something failed or will be destroyed. `--wb-success` confirms something was checked. None of them decorate, and the brand colour never stands in for them.
- Token names without a prefix are the names shadcn/ui uses, so its components take this theme unchanged. Names with `wb-` are what shadcn has no name for.

## Type

- Atkinson Hyperlegible Next for everything, in five sizes: 11 for marks, 12 for second lines, 13 for body, 16 for emphasis, 20 for a page title. Weight does the rest: 700 for titles and headings, 600 for row titles and buttons.
- Figures that sit in a column (the end of a row, table cells, marks) are tabular. Do not reach for the mono cut to line numbers up.
- Atkinson Hyperlegible Mono only for identifiers a person copies or compares: reference numbers, codes, keys, keyboard shortcuts.
- Sentence case everywhere, including labels and marks. No capitals for emphasis.
- Inputs are 16px on touch screens, so phones do not zoom when a field is focused.

## Shape carries meaning

- **Mark** (`wb-mark`): a square outline that states a fact about one item. It cannot be pressed.
- **Chip** (`wb-chip`): a round outline that is a choice a person switches. The chosen one has `aria-pressed="true"`.
- **Radius** grows with size, always as a multiple of `--radius`: marks 0.4, tiles 0.6, controls 0.8, cards 1, floating panels 1.6.
- Only things that float cast a shadow (`--wb-shadow`).

## Rows, cards and notices

- **Rows** are the unit of every list: a tile on the left, a title with one muted line under it, and one thing at the end, either a mark or a figure (`wb-row-meta`). A whole row is one link.
- The second line is a phrase, not facts joined with dots. If a row needs three facts, one of them is the mark or the figure at the end.
- **Cards** group rows under a heading. Do not nest cards.
- **Notices** are for something that applies to the whole page, and say what to do next. Something about one item is a mark on its row.

## Buttons and words

- One primary button per view. Secondary for the other actions, ghost for actions repeated in every row, danger for deleting. A button with only an icon carries an `aria-label`.
- A button says what happens ("Save changes"), and the confirmation uses the same word ("Saved").
- Errors say what went wrong and how to fix it. An empty list says what to do to fill it.

## The page layout (optional)

`shell.css` is for apps that are tools: a sidebar, a header, one content column and a composer. An app that is something else (a reader, a landing page, a game) leaves it out and keeps the rest.

- **Sidebar.** The app's name and monogram, its sections, then a short list of recent items under a group label, and Settings at the bottom. Below 760px it is a drawer.
- **Header.** Breadcrumbs on the left, at most two actions on the right. The last breadcrumb is the page's name, so a list page has no second title under it.
- **Content.** One column of cards and lists.
- **Composer.** The app's main question (ask, search) docked at the bottom, on every screen where it applies. Filters for it are chips inside the composer.

## Markup

`gallery/index.html` holds the canonical markup for every component. Copy the structure from `gallery/index.src.html`; do not invent variants in an app.

Icons come from `icons` in `index.js`: `icon(name)` for HTML strings, `icons[name]` as the path data in JSX. They are decorative and take the text colour.

## Themes

Light is the default and dark follows the system. `data-theme="light"` or `data-theme="dark"` on `<html>` pins one; the `dark` class does the same, which is how shadcn/ui switches. Check every new screen in both.
