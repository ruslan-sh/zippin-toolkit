# Zippin's Toolkit

[![Build and deploy to GitHub Pages](https://github.com/ruslan-sh/zippin-toolkit/actions/workflows/pages.yml/badge.svg)](https://github.com/ruslan-sh/zippin-toolkit/actions/workflows/pages.yml)

[Open Zippin's Toolkit](https://ruslan-sh.github.io/zippin-toolkit/)

Zippin's Toolkit is a collection of focused, framework-free TypeScript tools for
tabletop role-playing games.

## Tools

- [Fantasy Calendar](docs/calendar/) —
  [open app](https://ruslan-sh.github.io/zippin-toolkit/apps/calendar/)
- [Encounter Difficulty Calculator](docs/encounters/) —
  [open app](https://ruslan-sh.github.io/zippin-toolkit/apps/encounters/)
- [Map Drawing Tool](https://github.com/ruslan-sh/ttprg-map-editor) —
  [open app](https://ruslan-sh.github.io/ttprg-map-editor/)

## Development

Use Node.js 24 or later.

```sh
npm install
npm run start
npm run build
npm test
npm run lint
npm run lint:styles
```

All dependencies and commands are managed from the repository root. The build
produces one deployable `dist/` artifact with the landing page, the local tools,
and redirects to the Map Drawing Tool.

Generated files in `dist/` should not be edited directly.

## Documentation

- [Contribution, branch, and commit conventions](docs/contributing.md)

## Deployment

GitHub Pages publishes the production `dist/` artifact. Use the links under
**Tools** to open each deployed page.
