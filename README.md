# workbench-ui

A small design system that holds the main direction only: colours, a typeface, basic components and an optional page layout. Each app adds its own layer on top. It is plain CSS, so a React app and a server that renders HTML strings can share it.

- `src/tokens.mjs`: the colours, type and spacing, for light and dark. The source of truth.
- `src/core.css`: the basic components (buttons, menus, fields, marks, chips, notices, cards, rows, rows that open, tables, pagers, empty states), all prefixed `wb-`.
- `src/shell.css`: an optional page layout with a sidebar, a header and a composer, which also comes as a one-line search.
- `index.js`: the icons, the tokens as JavaScript, and the font rules.
- `fonts/`: Atkinson Hyperlegible Next and Mono (latin and latin-ext), with their licences.
- `examples/`: two example app layers, for a document vault and a book library.
- `gallery/index.html`: every component in the markup apps should copy.
- [`DESIGN.md`](DESIGN.md): when to use what, how an app extends it, and markup to copy for menus, rows that open, file fields, pagers, empty states and the one-line search.

## Install

Pin a tag, so an app changes only when its pin does:

```sh
npm install github:<owner>/workbench-ui#v0.2.0
```

## Use

With a bundler (Vite and similar):

```js
import "workbench-ui/fonts.css";
import "workbench-ui/workbench.css"; // tokens and core components
import "workbench-ui/shell.css"; // only if the app uses the page layout
import "./app.css"; // the app's own layer
```

On a server that inlines its CSS:

```js
import css, { shell } from "workbench-ui/css";
import { fontFaces, icon } from "workbench-ui";

const style = `<style>${fontFaces("/fonts")}${css}${shell}</style>`;
const button = `<button class="wb-btn">${icon("upload")}Upload</button>`;
```

Serve the files listed in `fontFiles` from `fonts/` under the path given to `fontFaces`, and allow `font-src 'self'` if the app sends a content security policy.

Every component works without a script. An app that uses menus (`wb-menu`) adds one short listener so they also close on a click outside and on Escape; it is in [`DESIGN.md`](DESIGN.md#menu).

```html
<details class="wb-menu">
  <summary class="wb-btn wb-btn--secondary">Download</summary>
  <div class="wb-menu-list">
    <a class="wb-menu-item" href="/files/1.pdf" download>PDF, 2.1 MB</a>
    <a class="wb-menu-item" href="/files/1.txt" download>Plain text, 40 KB</a>
  </div>
</details>
```

## The app's own layer

An app keeps one stylesheet of its own. It sets the brand colour and adds what only that app needs, built from the tokens, under its own prefix:

```css
:root { --wb-brand-light: #80590f; --wb-brand-dark: #dcb56c; }

.doc-stamp { border: 1.5px solid currentColor; border-radius: calc(var(--radius) * 0.6); color: var(--foreground); }
```

`examples/documents.css` and `examples/library.css` are complete examples. Copy one into an app as a starting point; do not import them from the package.

## With shadcn/ui

The tokens use shadcn's names (`--background`, `--primary`, `--border`, `--radius` and the rest), so a React app can use shadcn components and they take this theme. Import `workbench-ui/tokens.css` in place of the `:root` and `.dark` blocks that shadcn generates, and keep its `@theme inline` block. The `dark` class switches the theme, as shadcn expects. Chart colours (`--chart-1` to `--chart-5`) are not defined here; an app that draws charts sets its own.

## Change it

```sh
npm run build   # writes dist/, fonts/fonts.css and gallery/index.html
npm run check   # fails if those are out of date
```

Edit `src/` and `gallery/index.src.html`, build, open `gallery/index.html` in a browser, and commit the built files with the change. The package has no dependencies and no install step: apps read the committed `dist/`. Release by bumping `version` in `package.json` and tagging the commit `v<version>`.

A pre-commit hook in `.githooks/` runs the check and refuses a commit with stale built files. Turn it on once per clone:

```sh
git config core.hooksPath .githooks
```

## Licence

The code is MIT. The fonts are under the SIL Open Font License; see `fonts/OFL-*.txt`.
