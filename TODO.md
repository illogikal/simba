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
- [ ] Every simba app ships all of Imba's runtime (42 kB gzip): Bun resolves `imba` to the prebuilt dist/imba.mjs, while Imba's own build of the same counter app is 12.5 kB. Point the Bun plugin (packages/components/bun-plugin.ts) at Imba's browser source; the `imba` export condition alone pulls in Node-only serve.imba. Saves ~30 kB per app.

## Cleanup
- [ ] IconStore's `loading` (packages/components/src/components/icon/icon.store.imba) is set but never read: remove it or document it.
