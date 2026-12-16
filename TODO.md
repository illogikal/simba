# TODO

## Pages
- [ ] Showcase page
- [ ] Layouts page
- [ ] Icon Studio page — don't do now
- [ ] Github link

## Components
- [ ] Static data components
- [ ] Icon field autocomplete

## Bugs
- [ ] Pending buttons show label still
- [ ] new-component scaffold tool only adds text to en.ts, not the other locale files (bun run test:scaffold fails typecheck because de/es/ja/zh don't get the scaffolded component's keys)

## Performance
- [ ] Replace i18n-js in the docs site (~30 kB gzip: it pulls in lodash and bignumber.js) with a small t() of our own — placeholders and one/other plurals are all the site uses.
- [ ] Service worker for the docs site: pre-cache the monaco bundle (3.4 MB, its own folder per build) and the page chunks after the first paint, so opening the Code tab or another page is instant and works offline. The build already writes a hash per asset, so the worker can key its cache on the manifest.
- [ ] Every simba app ships all of Imba's runtime (42 kB gzip): Bun resolves `imba` to the prebuilt dist/imba.mjs, while Imba's own build of the same counter app is 12.5 kB. Point the Bun plugin (packages/components/bun-plugin.ts) at Imba's browser source; the `imba` export condition alone pulls in Node-only serve.imba. Saves ~30 kB per app.

## Cleanup
- [ ] IconStore's `loading` (packages/components/src/components/icon/icon.store.imba) is set but never read: remove it or document it.
- [ ] Drop the @spectrum-css/* dependencies: their CSS is converted into the .styles.imba files by `bun run styles`, so the packages are only needed to regenerate (and for their metadata.json in the docs). Move them to a dev-only install, or vendor the metadata, so an app installing simba doesn't resolve them at all. Their versions are in the root package.json's workspaces.catalog.

rebuild audioplayer with own components when they are implemented
Dial/Slider/Well/Link