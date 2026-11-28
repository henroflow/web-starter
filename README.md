# Web Starter

A simple frontend starter built with plain HTML, CSS and JavaScript. No frameworks, no build step, no dependencies.

It includes a light/dark theme toggle (remembered between visits) and a small counter as an example of JavaScript updating the page.

## Requirements

- A modern web browser
- Optional: Python 3 or Node.js, to run a local server

## Usage

The quickest way is to open `index.html` in your browser.

For a local server (recommended: some browser features, like `fetch` of local files, don't work over `file://`):

    cd web-starter
    python3 -m http.server 8000

Then open http://localhost:8000.

Alternatives: `npx serve .`, or the **Live Server** extension in VS Code for auto-reload on save.

## Project structure

```
web-starter/
├── index.html      ← page markup
├── css/
│   └── styles.css  ← styles; colors and spacing are CSS variables at the top
└── js/
    └── main.js     ← page behavior (loaded as an ES module)
```

## Notes

- Theme colors live in `:root` and `[data-theme="dark"]` in `css/styles.css`. Change them there.
- `main.js` is loaded with `type="module"`, so you can split code into more files with `import`/`export`. Imports must be served over http, so use a local server once you do.
