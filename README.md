# Headings Indicator

An Obsidian plugin that displays heading level markers before headings, matching the heading depth:

![Headings Indicator demo](image/demo.png)

- `#` before H1
- `##` before H2
- `###` before H3
- up to H6

The indicator appears in Live Preview and Reading view.

## Manual Install

1. Download `main.js`, `manifest.json`, and `styles.css` from the latest GitHub Release.
2. Create this folder in your Obsidian vault:

```text
<vault>/.obsidian/plugins/headings-indicator/
```

3. Put the downloaded files into that folder:

```text
<vault>/.obsidian/plugins/headings-indicator/
  main.js
  manifest.json
  styles.css
```

4. Restart Obsidian or reload community plugins.
5. Enable **Headings Indicator** in Obsidian community plugins.

## Build

```bash
npm install
npm run build
```
