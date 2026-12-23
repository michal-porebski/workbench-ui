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
- **Pick** (`wb-pick`): a chip that opens the browser's own list, for one choice out of more than about five. It gets `is-on` once something other than its first option is chosen.
- **Radius** grows with size, always as a multiple of `--radius`: marks 0.4, tiles and menu items 0.6, controls 0.8, cards and menus 1, floating panels 1.6.
- Only things that float cast a shadow (`--wb-shadow`).

## Rows, cards and notices

- **Rows** are the unit of every list: a tile on the left, a title with one muted line under it, and one thing at the end, either a mark or a figure (`wb-row-meta`). A whole row is one link.
- The second line is a phrase, not facts joined with dots. If a row needs three facts, one of them is the mark or the figure at the end.
- **A row that opens** (`wb-expand`) holds the details or forms of one item in place, for settings and admin lists. Its second line says the current state, so most visits need no opening. If an item has a page of its own, its row is a link.
- **Cards** group rows under a heading. Do not nest cards.
- **Notices** are for something that applies to the whole page, and say what to do next. Something about one item is a mark on its row.

## Buttons and words

- One primary button per view. Secondary for the other actions, ghost for actions repeated in every row, danger for deleting. A button with only an icon carries an `aria-label`.
- **Menu** (`wb-menu`): a button that opens a short list of actions, such as formats to download or places to send to. With only one action, use a plain button. For a choice that stays chosen, use chips or a pick.
- A button says what happens ("Save changes"), and the confirmation uses the same word ("Saved").
- Errors say what went wrong and how to fix it. An empty list (`wb-empty`) says what to do to fill it, and a search with no results says how to widen it.

## The page layout (optional)

`shell.css` is for apps that are tools: a sidebar, a header, one content column and a composer. An app that is something else (a reader, a landing page, a game) leaves it out and keeps the rest.

- **Sidebar.** The app's name and monogram, its sections, then a short list of recent items under a group label, and Settings at the bottom. Below 760px it is a drawer.
- **Header.** Breadcrumbs on the left, at most two actions on the right. The last breadcrumb is the page's name, so a list page has no second title under it.
- **Content.** One column of cards and lists. A list in pages ends with a pager (`wb-pager`), left out when there is only one page.
- **Composer.** The app's main question (ask, search) docked at the bottom, on every screen where it applies. Filters for it are chips or picks inside the composer. A search without filters uses the one-line form (`wb-composer--line`).

## Markup

`gallery/index.html` holds the canonical markup for every component. Copy the structure from `gallery/index.src.html`; do not invent variants in an app.

Icons come from `icons` in `index.js`: `icon(name)` for HTML strings, `icons[name]` as the path data in JSX. They are decorative and take the text colour. The names in `filledIcons` (`bookmark-filled`) are drawn with `fill="currentColor"`, which `icon()` does by itself.

In the snippets below, `<svg>…</svg>` stands for an icon. Where it matters which one, the text says so.

### Menu

In `workbench.css`. The items are links or buttons; a button may sit in its own `<form>`. The button that opens it is any `wb-btn`; with only an icon it carries an `aria-label`.

```html
<details class="wb-menu">
  <summary class="wb-btn wb-btn--secondary wb-btn--icon" aria-label="Send to" title="Send to"><svg>…</svg></summary>
  <div class="wb-menu-list">
    <form method="post" action="/send/1"><button class="wb-menu-item" type="submit">Tablet</button></form>
    <a class="wb-menu-item" href="/print/1">Printer</a>
  </div>
</details>
```

- `wb-menu--end` lines the list up with the button's right edge, for a button at the right of the page.
- `wb-menu--up` opens the list upwards, for a button in the composer.
- `wb-menu-bar` goes on the row that holds the buttons, `<div class="wb-cluster wb-menu-bar">`, with each `wb-menu` as its direct child. On a phone the lists then line up with the row, so none runs off the screen.
- `disabled` on a `<button class="wb-menu-item">` dims it.
- An ancestor with `overflow` other than `visible` cuts the list off.

Without a script the button opens and closes it. Give the menus of one page the same `name` attribute (`<details class="wb-menu" name="menu">`) and opening one closes the others. To close a menu on a click outside, after a choice and on Escape, run this once per page; in a React app, once at start-up:

```js
document.addEventListener("click", (event) => {
  const item = event.target.closest(".wb-menu-item");
  for (const menu of document.querySelectorAll(".wb-menu[open]")) {
    if (!menu.contains(event.target) || menu.contains(item)) menu.open = false;
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  for (const menu of document.querySelectorAll(".wb-menu[open]")) {
    if (menu.contains(document.activeElement)) menu.querySelector("summary").focus();
    menu.open = false;
  }
});
```

Do not add `role="menu"`: it promises arrow keys that this list does not have.

### Pick

In `workbench.css`. A native `<select>`, so keyboards and phones get the list they know. The icon is `chevron-down` at 12px.

```html
<label class="wb-pick">
  <select name="year" aria-label="Year"><option value="">Any year</option><option>2026</option></select>
  <svg>…</svg>
</label>
```

The app adds `is-on` to the label when the value is not the first option: `<label class="wb-pick is-on">`. In a form with labelled fields, use `wb-select`.

### Row that opens

In `workbench.css`. The icon is `chevron-right` at 14px and must be the last child of the summary; it turns when the row is open. A tile, a mark or a `wb-row-meta` may stand where they do in any row.

```html
<div class="wb-list">
  <details class="wb-expand" id="language">
    <summary class="wb-row">
      <span class="wb-row-text"><b>Language</b><span>English</span></span>
      <span class="wb-mark">Default</span>
      <svg>…</svg>
    </summary>
    <div class="wb-expand-body">…</div>
  </details>
</div>
```

It also works as `<ul class="wb-list"><li><details class="wb-expand">…`. `open` on the `<details>` shows it open from the start. Rows with the same `name` attribute open one at a time. No script.

### File field

In `workbench.css`. A class on the browser's own file input; `aria-invalid="true"` and `disabled` work as on any field.

```html
<div class="wb-field">
  <label for="export">Export file</label>
  <input class="wb-input wb-input--file" type="file" id="export" accept=".json">
</div>
```

### Pager

In `workbench.css`. The icons are `chevron-left` and `chevron-right` at 14px. On the first page leave out the previous link, on the last page the next one: what remains keeps its place. An app that changes pages in script uses `<button type="button">` in place of the links.

```html
<nav class="wb-pager" aria-label="Pages">
  <a class="wb-btn wb-btn--secondary" href="?page=1" rel="prev"><svg>…</svg>Previous</a>
  <span class="wb-pager-page">Page 2 of 7</span>
  <a class="wb-btn wb-btn--secondary" href="?page=3" rel="next">Next<svg>…</svg></a>
</nav>
```

### Empty state

In `workbench.css`. It takes the place of the list, or of the card around it.

```html
<p class="wb-empty">No documents match. <a href="/documents">Show all</a></p>

<div class="wb-empty">
  <p>No documents yet. Upload one and it appears here once it is read.</p>
  <a class="wb-btn wb-btn--secondary" href="/upload">Upload a document</a>
</div>
```

### One-line search

In `shell.css`. The last child of `wb-main`, like the full composer. The icon is `arrow-up` at 16px. To keep it clear of a phone's home bar, add `viewport-fit=cover` to the page's viewport meta tag.

```html
<form class="wb-composer wb-composer--line" action="/search" method="get" role="search">
  <input class="wb-composer-input" type="search" name="q" placeholder="Search titles and names" aria-label="Search" autocomplete="off" enterkeyhint="search">
  <button class="wb-composer-send" type="submit" aria-label="Search"><svg>…</svg></button>
</form>
```

## Themes

Light is the default and dark follows the system. `data-theme="light"` or `data-theme="dark"` on `<html>` pins one; the `dark` class does the same, which is how shadcn/ui switches. Check every new screen in both.
